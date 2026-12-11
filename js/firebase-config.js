// Firebase Web App 設定會隨前端公開；請勿在此放置服務帳戶金鑰或私密憑證。
// 從 Firebase Console > 專案設定 > 一般 > 你的應用程式，複製 Web App 設定填入。
export const firebaseConfig = Object.freeze({
  apiKey: 'AIzaSyBalcTTiCPoP2SmFv0cpNPhkPKBkSCwm08',
  authDomain: 'classwork-1211.firebaseapp.com',
  projectId: 'classwork-1211',
  appId: '1:257479694143:web:5078257a71dfbe2e4ea58a',
  appCheckSiteKey: ''
});

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.authDomain &&
  firebaseConfig.projectId &&
  firebaseConfig.appId
);
