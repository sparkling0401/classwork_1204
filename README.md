# 譜集｜免費鋼琴譜分享平台前端

以 HTML、CSS、JavaScript ES Modules 製作的響應式前端。Firebase Authentication Google 登入已接上；曲目、收藏、投稿、留言等資料仍使用本機 `localStorage` 模擬服務，尚未串接 Firestore 或 Storage。

## 本機啟動

請在專案資料夾啟動靜態 HTTP 伺服器（不要以 `file://` 直接開啟 ES Modules）：

```powershell
py -3 -m http.server 8000
```

接著瀏覽 `http://localhost:8000`。Firebase 設定尚未填入時，本機可使用一般使用者或管理者示範帳號測試其他流程。

## 啟用 Firebase Google 登入

1. 在 Firebase Console 建立或選取專案，新增一個 Web App。
2. 將 Web App 設定中的 `apiKey`、`authDomain`、`projectId`、`appId` 填入 `js/firebase-config.js`。
3. 在 Firebase Console 的 Authentication > Sign-in method 啟用 Google，並設定支援電子郵件。
4. 在 Authentication > Settings > Authorized domains 加入 `localhost` 和 `sparkling0401.github.io`（只填網域，不加協定或連接埠）。
5. 重新部署網站後，登入視窗即可使用 Google 帳戶登入；Firebase Auth 負責保存登入狀態。

Firebase Web App 設定會出現在瀏覽器程式碼中，並非服務帳戶金鑰。不要把服務帳戶金鑰或私密憑證放進前端。若尚未填入設定，GitHub Pages 會顯示尚未完成 Firebase 設定的提示；正式網域不會顯示本機示範管理者登入。

## 示範資料

- 本機且 Firebase 設定未填時：林同學與預先設定的管理者示範帳號。
- Firebase 設定完成時：只提供 Google 登入，前端不提供使用者自行升級管理者權限。
- 曲庫與互動資料存於目前瀏覽器的 `localStorage`。若要重設，可在瀏覽器開發者工具執行：

```js
localStorage.removeItem('pianopile-demo-v1');
location.reload();
```

## 測試

```powershell
node --test
```

測試涵蓋搜尋、公開狀態、角色限制、收藏、評分、留言、投稿審核、管理紀錄，以及首頁／難度分區／星級控制呈現。

## 檔案分層

- `index.html`：頁面入口與共用掛載點。
- `css/styles.css`：視覺樣式及 360 px 起的響應式排版。
- `js/app.js`：頁面呈現、互動事件與瀏覽器路由。
- `js/firebase-config.js`、`js/firebase-auth.js`：Firebase Web App 設定、Google 登入、登入狀態監聽及登出。
- `js/data.js`：種子資料、前端驗證及模擬資料存取／管理服務。

## 後續 Firebase 工作

登入目前由 Firebase Authentication 驗證；資料服務仍是本機模擬實作。要完成規格書中的正式後端，仍需串接 Firestore 和 Storage、部署安全規則與複合索引，並以 Firebase 自訂聲明或受保護的管理者 UID 授權管理操作。
