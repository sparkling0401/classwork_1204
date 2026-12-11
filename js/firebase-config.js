// Firebase Web App 設定會隨前端公開；請勿在此放置服務帳戶金鑰或私密憑證。
// 從 Firebase Console > 專案設定 > 一般 > 你的應用程式，複製 Web App 設定填入。
export const firebaseConfig = Object.freeze({
  apiKey: '',
  authDomain: '',
  projectId: '',
  appId: ''
});

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.authDomain &&
  firebaseConfig.projectId &&
  firebaseConfig.appId
);
