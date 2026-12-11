import test from 'node:test';
import assert from 'node:assert/strict';

const storage = new Map();
globalThis.localStorage = {
  getItem: (key) => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, String(value)),
  removeItem: (key) => storage.delete(key)
};
const appRoot = { innerHTML: '', listeners: {}, addEventListener(type, fn) { this.listeners[type] = fn; }, querySelector() { return null; }, querySelectorAll() { return []; } };
const toast = { textContent: '', className: '' };
globalThis.document = { querySelector(selector) { return selector === '#app' ? appRoot : toast; } };
globalThis.location = { hash: '' };
globalThis.window = { onHashChange: null, addEventListener(type, fn) { if (type === 'hashchange') this.onHashChange = fn; }, scrollTo() {} };

const { api } = await import('../js/data.js');
const firebaseAuth = await import('../js/firebase-auth.js');
const geminiAi = await import('../js/gemini-ai.js');
await import('../js/app.js');
const navigate = (hash) => { location.hash = hash; window.onHashChange(); };

test('首頁與目錄依難度分組，曲目詳情提供 YouTube 和互動星級評分', async () => {
  assert.match(appRoot.innerHTML, /依難度探索/);
  assert.match(appRoot.innerHTML, /gemini-assistant/);
  assert.match(appRoot.innerHTML, /問 Gemini/);
  assert.match(geminiAi.geminiErrorMessage(new Error('需要先設定 Firebase App Check 的 reCAPTCHA Enterprise 網站金鑰，才能安全使用 Gemini。')), /網站金鑰/);
  assert.match(appRoot.innerHTML, /初級/);
  assert.match(appRoot.innerHTML, /中級/);
  assert.match(appRoot.innerHTML, /高級/);

  navigate('#/browse');
  const beginner = appRoot.innerHTML.indexOf('初級樂譜');
  const intermediate = appRoot.innerHTML.indexOf('中級樂譜');
  const advanced = appRoot.innerHTML.indexOf('高級樂譜');
  assert.ok(beginner >= 0 && beginner < intermediate && intermediate < advanced, '目錄分區依初、中、高級排序');

  navigate('#/work?id=w1');
  assert.match(appRoot.innerHTML, /YouTube 演奏網址/);
  assert.match(appRoot.innerHTML, /star-rating/);
  assert.equal([...appRoot.innerHTML.matchAll(/class="star-input"/g)].length, 10, '兩個版本各有 1 至 5 顆星選項');

  api.setFirebaseUser({ uid: 'render-test-user', displayName: '測試使用者' });
  navigate('#/submit');
  assert.match(appRoot.innerHTML, /繁體中文來源頁面/);
  assert.match(appRoot.innerHTML, /YouTube 演奏網址（選填）/);

  api.signOut();
  navigate('#/home');
  const loginButton = { dataset: { action: 'login' }, hasAttribute: () => false };
  await appRoot.listeners.click({ target: { closest: () => loginButton } });
  assert.match(appRoot.innerHTML, /以 Google 登入/);
  assert.match(appRoot.innerHTML, /data-google-login/);
  assert.doesNotMatch(appRoot.innerHTML, /data-demo-login/);
  assert.equal(firebaseAuth.isFirebaseConfigured, true);
});
