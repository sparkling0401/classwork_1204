import { firebaseConfig, isFirebaseConfigured } from './firebase-config.js';

const FIREBASE_SDK_VERSION = '11.10.0';
const firebaseAppUrl = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-app.js`;
const firebaseAuthUrl = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-auth.js`;
let sdkPromise;
let authObserver;

export { isFirebaseConfigured };

async function getAuthClient() {
  if (!isFirebaseConfigured) throw new Error('請先填入 Firebase Web App 設定。');
  if (!sdkPromise) {
    sdkPromise = Promise.all([import(firebaseAppUrl), import(firebaseAuthUrl)]).then(([appSdk, authSdk]) => {
      const app = appSdk.getApps().length ? appSdk.getApp() : appSdk.initializeApp(firebaseConfig);
      const auth = authSdk.getAuth(app);
      return { auth, authSdk };
    }).catch((error) => {
      sdkPromise = null;
      throw error;
    });
  }
  return sdkPromise;
}

export async function initializeFirebaseAuth(onUser, onError = () => {}) {
  if (!isFirebaseConfigured) return false;
  const { auth, authSdk } = await getAuthClient();
  await authSdk.setPersistence(auth, authSdk.browserLocalPersistence);
  try {
    await authSdk.getRedirectResult(auth);
  } catch (error) {
    onError(error);
  }
  if (authObserver) authObserver();
  authObserver = authSdk.onAuthStateChanged(auth, onUser, onError);
  return true;
}

export async function signInWithGoogle() {
  const { auth, authSdk } = await getAuthClient();
  const provider = new authSdk.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  try {
    return await authSdk.signInWithPopup(auth, provider);
  } catch (error) {
    if (error.code === 'auth/popup-blocked' || error.code === 'auth/operation-not-supported-in-this-environment') {
      await authSdk.signInWithRedirect(auth, provider);
      return { redirecting: true };
    }
    throw error;
  }
}

export async function signOutFirebase() {
  const { auth, authSdk } = await getAuthClient();
  await authSdk.signOut(auth);
}

export function firebaseAuthErrorMessage(error) {
  const messages = {
    'auth/unauthorized-domain': '此網站網域尚未加入 Firebase Authentication 的授權網域。',
    'auth/popup-closed-by-user': 'Google 登入視窗已關閉，尚未登入。',
    'auth/cancelled-popup-request': '另一個登入視窗已開啟，請在新視窗完成登入。',
    'auth/network-request-failed': '目前無法連線 Firebase，請檢查網路後再試。',
    'auth/operation-not-allowed': 'Firebase 尚未啟用 Google 登入提供者。',
    'auth/invalid-api-key': 'Firebase Web App API 金鑰無效，請檢查設定。'
  };
  return messages[error?.code] || error?.message || 'Google 登入失敗，請稍後再試。';
}
