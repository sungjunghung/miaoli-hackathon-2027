// 在畫面出現前套用深色模式。獨立成檔案，網站的安全規則（CSP）才能禁止網頁內嵌程式
try { if (localStorage.getItem('mlhack-theme') === 'dark') document.documentElement.dataset.theme = 'poster' } catch (e) {}
