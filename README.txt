Soul Blueprint — Web Programming Project

【如何開啟網站】
1. 解壓縮 ZIP 檔案。
2. 打開 Soul_Blueprint_Website 資料夾。
3. 直接雙擊 index.html，即可在 Chrome 或 Edge 操作網站。
4. 如果要編輯程式，開啟 VS Code → File → Open Folder → 選取該資料夾。
   若有安裝 Live Server，可在 index.html 按右鍵 → Open with Live Server。
   不需要安裝 Node.js、資料庫或其他套件，也不需要連線。

【檔案說明】
index.html：網站架構（首頁、測驗、結果）。
style.css：黑金視覺、Flexbox、響應式版面與動畫。
script.js：8 道題目的陣列、事件監聽、DOM 更新、前後題操作、計分與重測。

【計分】
每個答案對應 Doer / Observer / Guardian / Explorer 其中一種，計 1 分。
8 題作答後，統計四種性格分數，最高分為結果；同分時顯示所有最高分類型。
答案可以回上一題修改，最後才統計分數，避免重複計分。
重測會清空作答及結果，回到首頁。

【報告展示】
開啟首頁 → Begin your journey → 選擇答案 → Continue → View my result → Retake quiz。
所有網頁介面為英文。此網站為純前端專題，沒有帳號、後端或資料庫。
測驗為自訂規則，僅供娛樂與自我探索，並非心理診斷或經驗證的心理測驗。
