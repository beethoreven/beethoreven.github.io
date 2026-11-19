# beethoreven.github.io

舊網址的轉址頁。fireless-war、minyou-t-forum、all-mo-diary、group-judge、mama-fufood 的網站已經搬到各自 GitHub 組織的 `<組織>.github.io`，讓每個網站有自己的來源（origin），登入資料不和同一個網域上的其他網站共用。

`https://beethoreven.github.io/<repo>/<路徑>?<參數>#<錨點>` 會轉到新網址的同一個路徑，參數與錨點保留。沒有搬家的網站（例如 zh-cn-to-tw-web）不受影響：它們自己的 project site 優先於這個 repo。

- `404.html`：舊網址底下所有找不到的路徑都會落到這裡，由 `redirect.js` 轉址。
- `index.html`：網域根目錄，列出新網址。
