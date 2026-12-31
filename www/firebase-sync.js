import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD6ngmKwFcEatTIGoXg5q5lj5sjtnWhMsE",
  appId: "1:940454408219:web:76c60d067da72614a5c8be",
  authDomain: "radiant-aegis-w3zd3.firebaseapp.com",
  messagingSenderId: "940454408219",
  projectId: "radiant-aegis-w3zd3",
  storageBucket: "radiant-aegis-w3zd3.firebasestorage.app",
  firestoreDatabaseId: "softhour-db"
};

const app = initializeApp(FIREBASE_CONFIG);
const db = getFirestore(app, FIREBASE_CONFIG.firestoreDatabaseId);
const auth = getAuth(app);

let unsubSync = null;
let lastPushedHash = "";
let pushTimer = null;
let currentUser = null;
let hooks = null;

function utf8Bytes(str) {
  try { return new Blob([str]).size; } catch (e) { return str.length * 2; }
}

function capJsonString(str, maxChars) {
  let out = typeof str === "string" ? str : JSON.stringify(str || null);
  if (out.length <= maxChars && utf8Bytes(out) <= maxChars * 2) return out;
  return "";
}

function safeHttpsUrl(url) {
  const s = typeof url === "string" ? url.trim() : "";
  if (!s || s.length > 1024) return "";
  return /^https:\/\/([A-Za-z0-9-]+\.)+[A-Za-z]{2,}(:[0-9]{1,5})?(\/[^\s"'<>]*)?$/.test(s) ? s : "";
}

function deviceLabelText() {
  const ua = (navigator.userAgent || "").toLowerCase();
  const os = ua.indexOf("android") >= 0 ? "Android" : ua.indexOf("iphone") >= 0 ? "iPhone" : ua.indexOf("ipad") >= 0 ? "iPad" : ua.indexOf("mac") >= 0 ? "Mac" : ua.indexOf("windows") >= 0 ? "Windows" : "Device";
  const host = (location.hostname || "app").slice(0, 30);
  return (os + " · " + host).slice(0, 80);
}

function buildErrorInfo(error, operationType, path) {
  const u = auth.currentUser;
  const info = {
    error: error && error.message ? error.message : String(error),
    operationType: operationType,
    path: path || null,
    authInfo: {
      userId: u ? u.uid : null,
      email: u ? u.email : null,
      emailVerified: u ? u.emailVerified : null,
      isAnonymous: u ? u.isAnonymous : null,
      tenantId: u ? u.tenantId : null,
      providerInfo: u && u.providerData ? u.providerData.map(p => ({ providerId: p.providerId, email: p.email })) : []
    }
  };
  console.error("Firestore Error: ", JSON.stringify(info));
  return info;
}

function sanitizeSlices(raw) {
  const draft = raw.draft && typeof raw.draft === "object" ? Object.assign({}, raw.draft) : {};
  // Never sync device-local API keys
  delete draft.geminiKey;
  delete draft.openPeeks;
  delete draft.searchQuery;
  const reqs = Array.isArray(draft.customRequests) ? draft.customRequests.slice(0, 25) : [];
  draft.customRequests = reqs;

  const orders = Array.isArray(raw.orders) ? raw.orders.slice(0, 20) : [];
  const recipients = Array.isArray(raw.recipients) ? raw.recipients.slice(0, 20) : [];
  const favs = {
    items: Array.isArray(raw.favItemIds) ? raw.favItemIds.slice(0, 60) : [],
    combos: Array.isArray(raw.favCombos) ? raw.favCombos.slice(0, 20) : []
  };
  const recent = Array.isArray(raw.recentIds) ? raw.recentIds.slice(0, 10) : [];
  const planner = raw.planner && typeof raw.planner === "object" ? raw.planner : {};
  const chat = Array.isArray(raw.aiMessages) ? raw.aiMessages.slice(-20).map(m => ({ role: m.role === "user" ? "user" : "bot", text: String(m.text || "").slice(0, 800) })) : [];

  const slices = {
    draftJson: capJsonString(JSON.stringify(draft), 24000) || "{}",
    ordersJson: capJsonString(JSON.stringify(orders), 140000) || "[]",
    recipientsJson: capJsonString(JSON.stringify(recipients), 28000) || "[]",
    favsJson: capJsonString(JSON.stringify(favs), 9500) || "{\"items\":[],\"combos\":[]}",
    recentJson: capJsonString(JSON.stringify(recent), 4500) || "[]",
    plannerJson: capJsonString(JSON.stringify(planner), 4500) || "{}",
    chatJson: capJsonString(JSON.stringify(chat), 55000) || "[]",
    blinkitJson: capJsonString(JSON.stringify(reqs), 18000) || "[]",
    appVersion: String(raw.appVersion || "v37").slice(0, 20),
    deviceLabel: deviceLabelText()
  };
  // Trim oldest orders/chat if somehow still near limits
  let ordCopy = orders.slice();
  while (utf8Bytes(slices.ordersJson) > 140000 && ordCopy.length > 1) {
    ordCopy.pop();
    slices.ordersJson = JSON.stringify(ordCopy);
  }
  let chatCopy = chat.slice();
  while (utf8Bytes(slices.chatJson) > 55000 && chatCopy.length > 1) {
    chatCopy.shift();
    slices.chatJson = JSON.stringify(chatCopy);
  }
  return slices;
}

function slicesHash(s) {
  return [s.draftJson, s.ordersJson, s.recipientsJson, s.favsJson, s.recentJson, s.plannerJson, s.chatJson, s.blinkitJson].join("|").length + ":" + s.ordersJson.slice(0, 64) + ":" + s.draftJson.slice(0, 64);
}

async function ensureUserProfile(user) {
  const path = "users/" + user.uid;
  const ref = doc(db, "users", user.uid);
  const displayName = typeof user.displayName === "string" ? user.displayName.slice(0, 100) : "";
  const photoURL = safeHttpsUrl(user.photoURL);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        uid: user.uid,
        email: String(user.email || "").slice(0, 320),
        displayName: displayName,
        photoURL: photoURL,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } else {
      await updateDoc(ref, {
        displayName: displayName,
        photoURL: photoURL,
        updatedAt: serverTimestamp()
      });
    }
  } catch (err) {
    buildErrorInfo(err, "write", path);
    throw err;
  }
}

async function pushNow(silent) {
  if (!currentUser || !hooks) return false;
  const path = "users/" + currentUser.uid + "/sync/state";
  const ref = doc(db, "users", currentUser.uid, "sync", "state");
  const slices = sanitizeSlices(hooks.exportState());
  const h = slicesHash(slices);
  if (silent && h === lastPushedHash) return false;
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, Object.assign({ uid: currentUser.uid }, slices, { updatedAt: serverTimestamp() }));
    } else {
      await updateDoc(ref, Object.assign({}, slices, { updatedAt: serverTimestamp() }));
    }
    lastPushedHash = h;
    hooks.onSyncStatus("synced", new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    return true;
  } catch (err) {
    const info = buildErrorInfo(err, "write", path);
    hooks.onSyncStatus("error", info.error);
    return false;
  }
}

async function pullNow(autoMode) {
  if (!currentUser || !hooks) return false;
  const path = "users/" + currentUser.uid + "/sync/state";
  const ref = doc(db, "users", currentUser.uid, "sync", "state");
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await pushNow(false);
      return false;
    }
    const data = snap.data();
    lastPushedHash = slicesHash(data);
    hooks.applyCloudState(data, !!autoMode);
    const ts = data.updatedAt && typeof data.updatedAt.toDate === "function" ? data.updatedAt.toDate().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";
    hooks.onSyncStatus("synced", ts);
    return true;
  } catch (err) {
    const info = buildErrorInfo(err, "get", path);
    hooks.onSyncStatus("error", info.error);
    return false;
  }
}

function attachListener(user) {
  if (unsubSync) { unsubSync(); unsubSync = null; }
  const ref = doc(db, "users", user.uid, "sync", "state");
  unsubSync = onSnapshot(ref, snap => {
    if (!snap.exists() || snap.metadata.hasPendingWrites || !hooks) return;
    const data = snap.data();
    const h = slicesHash(data);
    if (h === lastPushedHash) return;
    lastPushedHash = h;
    hooks.applyCloudState(data, true);
    const ts = data.updatedAt && typeof data.updatedAt.toDate === "function" ? data.updatedAt.toDate().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";
    hooks.onSyncStatus("synced", ts);
  }, err => {
    buildErrorInfo(err, "get", "users/" + user.uid + "/sync/state");
    if (hooks) hooks.onSyncStatus("error", "Sync listener disconnected");
  });
}

window.SoftHourCloud = {
  available: true,
  init: function (cb) {
    hooks = cb;
    onAuthStateChanged(auth, async user => {
      if (unsubSync) { unsubSync(); unsubSync = null; }
      currentUser = user || null;
      if (!user) {
        lastPushedHash = "";
        hooks.onAuthChange(null);
        return;
      }
      hooks.onAuthChange({
        uid: user.uid,
        email: user.email || "",
        displayName: user.displayName || "",
        photoURL: safeHttpsUrl(user.photoURL)
      });
      try {
        await ensureUserProfile(user);
        await pullNow(true);
        attachListener(user);
      } catch (e) {
        hooks.onSyncStatus("error", e && e.message ? e.message : "Could not initialize cloud sync");
      }
    });
  },
  signInGoogle: async function () {
    const standaloneUrl = new URL(window.location.href);
    if (standaloneUrl.hostname === "127.0.0.1") {
      standaloneUrl.hostname = "localhost";
      window.location.replace(standaloneUrl.toString());
      return { redirecting: true };
    }
    if (window.self !== window.top) {
      return { popupFallback: true, url: standaloneUrl.toString(), reason: "Sign-in popups are blocked inside embedded previews." };
    }
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      await signInWithPopup(auth, provider);
      return { ok: true };
    } catch (err) {
      const code = err && err.code ? err.code : "";
      const needsBrowser = code === "auth/popup-blocked" || code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request" || code === "auth/unauthorized-domain" || code === "auth/operation-not-supported-in-this-environment";
      return {
        ok: false,
        code: code,
        popupFallback: needsBrowser,
        url: standaloneUrl.toString(),
        reason: err && err.message ? err.message : "Sign-in cancelled or unavailable."
      };
    }
  },
  signOutUser: async function () {
    if (unsubSync) { unsubSync(); unsubSync = null; }
    await signOut(auth);
  },
  schedulePush: function () {
    if (!currentUser) return;
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(() => { pushNow(true); }, 1200);
  },
  pushNow: pushNow,
  pullNow: pullNow,
  deleteCloudData: async function () {
    if (!currentUser) return false;
    const uid = currentUser.uid;
    try {
      await deleteDoc(doc(db, "users", uid, "sync", "state"));
    } catch (e) { /* state doc may not exist */ }
    try {
      await deleteDoc(doc(db, "users", uid));
    } catch (err) {
      buildErrorInfo(err, "delete", "users/" + uid);
      throw err;
    }
    if (unsubSync) { unsubSync(); unsubSync = null; }
    await signOut(auth);
    return true;
  }
};
if (typeof window.onSoftHourCloudReady === "function") {
  window.onSoftHourCloudReady(window.SoftHourCloud);
}
