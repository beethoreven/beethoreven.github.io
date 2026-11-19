// 舊網址轉到新網址。這幾個網站已經搬到各自的 GitHub 組織，
// 每個組織有自己的 <組織>.github.io，登入資料不再和同一個網域上的其他網站共用。
(function () {
  var moved = {
    "fireless-war-web": "https://fireless-war.github.io/fireless-war-web/",
    "minyou-t-forum-web": "https://minyou-t-forum.github.io/minyou-t-forum-web/",
    "all-mo-diary-web": "https://all-mo-diary.github.io/all-mo-diary-web/",
    "group-judge-web": "https://group-judge.github.io/group-judge-web/",
    "mama-fufood-web": "https://mama-fufood.github.io/mama-fufood-web/"
  };
  var parts = location.pathname.split("/");
  var target = moved[parts[1]];
  if (!target) return;
  var rest = parts.slice(2).join("/");
  location.replace(target + rest + location.search + location.hash);
})();
