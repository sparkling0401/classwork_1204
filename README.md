# 譜集｜免費鋼琴譜分享平台前端

以 HTML、CSS、JavaScript ES Modules 製作的響應式前端原型，依《免費鋼琴譜分享平台－最終系統規格書》實作可操作的主要流程。尚未連線 Firebase 或 Google OAuth；資料由 `js/data.js` 的模擬資料服務管理，存在目前瀏覽器的 `localStorage`。

## 本機啟動

請在專案資料夾啟動靜態 HTTP 伺服器（不要以 `file://` 直接開啟 ES Modules）：

```powershell
py -3 -m http.server 8000
```

接著瀏覽 `http://localhost:8000`。第一次開啟會載入示範資料；若需重設資料，可在瀏覽器開發者工具執行：

```js
localStorage.removeItem('pianopile-demo-v1');
location.reload();
```

執行模擬資料服務驗收測試：

```powershell
node --test
```

## 示範帳號

- 使用者：林同學（登入視窗中的「以 Google 登入」示範選項）
- 管理者：預先設定的「管理者示範登入」選項

管理者身分固定記錄在模擬資料層，不提供帳號自行升權。這僅供前端流程驗收；正式環境仍須由 Firebase Authentication、Firestore Rules、Storage Rules 與受保護的管理者 UID 名單授權。

## 已實作的前端流程

- 首頁、曲名／作曲者搜尋、難度／類型／PDF 或外連組合篩選、結果載入更多。
- 曲目詳細頁、版本來源與授權資訊、PDF 示範預覽／下載、外部來源點擊、YouTube 連結。
- 模擬登入／登出、收藏、1–5 分評分、留言編輯／刪除、留言檢舉及失效連結回報。
- PDF／外部連結投稿、前端檔案類型與 20 MB 驗證、權利確認、個人投稿狀態及補件重送。
- 管理者投稿審核、留言處理、回報處理、曲目與版本編輯／下架／重新公開、固定分類名稱與啟用狀態、使用者互動權限、成效統計與管理紀錄。

## 檔案分層

- `index.html`：頁面入口與共用掛載點。
- `css/styles.css`：視覺樣式及 360 px 起的響應式排版。
- `js/app.js`：頁面呈現、互動事件與瀏覽器路由。
- `js/data.js`：種子資料、前端驗證及模擬資料存取／管理服務。後續可用 Firebase repository 實作替換此模組的資料呼叫。

## 正式串接前待完成

移除示範帳號與 localStorage 服務，改以 Firebase Authentication Google Provider、Cloud Firestore、Cloud Storage；建立 Firestore／Storage Security Rules 及複合索引，確保只有 published 版本公開；將模擬 PDF 換成 Storage 上傳、預覽與下載；補上正式 GitHub Pages 網域設定及權限測試。


