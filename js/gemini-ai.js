import { firebaseConfig, isFirebaseConfigured } from './firebase-config.js';

const FIREBASE_SDK_VERSION = '11.10.0';
const SDK_ROOT = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}`;
const GEMINI_MODEL = 'gemini-3.8-flash';
let chatPromise;
let appCheckPromise;

async function createChat() {
  if (!isFirebaseConfigured) throw new Error('Firebase Web App 尚未完成設定。');
  if (!firebaseConfig.appCheckSiteKey) throw new Error('需要先設定 Firebase App Check 的 reCAPTCHA Enterprise 網站金鑰，才能安全使用 Gemini。');
  const [appSdk, aiSdk, appCheckSdk] = await Promise.all([
    import(`${SDK_ROOT}/firebase-app.js`),
    import(`${SDK_ROOT}/firebase-ai.js`),
    import(`${SDK_ROOT}/firebase-app-check.js`)
  ]);
  const app = appSdk.getApps().length ? appSdk.getApp() : appSdk.initializeApp(firebaseConfig);
  if (!appCheckPromise) appCheckPromise = Promise.resolve(appCheckSdk.initializeAppCheck(app, {
    provider: new appCheckSdk.ReCaptchaEnterpriseProvider(firebaseConfig.appCheckSiteKey),
    isTokenAutoRefreshEnabled: true
  })).catch((error) => { appCheckPromise = null; throw error; });
  await appCheckPromise;
  const ai = aiSdk.getAI(app, {
    backend: new aiSdk.GoogleAIBackend(),
    useLimitedUseAppCheckTokens: true
  });
  const model = aiSdk.getGenerativeModel(ai, {
    model: GEMINI_MODEL,
    generationConfig: { maxOutputTokens: 1000, temperature: 0.45 },
    systemInstruction: '你是「譜集」網站內的 Gemini 鋼琴助理。請以繁體中文（台灣用語）清楚回答，協助鋼琴練習規劃、樂理與曲目難度理解、網站操作。曲庫是本機模擬資料，除非使用者提供頁面內容，否則不要聲稱某首曲目一定在本站、某 PDF 真實可用、或來源與授權狀態已查證；請引導使用者查看網站曲目頁。法律、版權與醫療等專業問題需提醒使用者向合格專業人士確認。答案務實精簡，避免捏造資料。'
  });
  return model.startChat();
}

export async function sendGeminiMessage(message, onUpdate = () => {}) {
  if (!chatPromise) chatPromise = createChat().catch((error) => { chatPromise = null; throw error; });
  const chat = await chatPromise;
  const result = await chat.sendMessageStream(message);
  let text = '';
  for await (const chunk of result.stream) {
    text += chunk.text();
    onUpdate(text);
  }
  const response = await result.response;
  return response.text() || text;
}

export function geminiErrorMessage(error) {
  const message = String(error?.message || error || '');
  if (/reCAPTCHA Enterprise 網站金鑰/.test(message)) return message;
  if (/PERMISSION_DENIED|permission-denied|AI Logic.*enable|service.*disabled/i.test(message)) return 'Firebase AI Logic 尚未啟用。請先在此專案完成 AI Logic 服務設定，再試一次。';
  if (/app.?check|recaptcha|403/i.test(message)) return 'Firebase App Check 尚未完成或未通過驗證。請確認 reCAPTCHA Enterprise 網站金鑰、網域與 App Check 註冊設定。';
  if (/quota|resource exhausted/i.test(message)) return 'Gemini 使用額度已達上限，請稍後再試或檢查 Firebase AI Logic 用量。';
  if (/network|fetch/i.test(message)) return '目前無法連線 Gemini，請檢查網路後再試。';
  return 'Gemini 暫時無法回覆，請稍後再試。';
}
