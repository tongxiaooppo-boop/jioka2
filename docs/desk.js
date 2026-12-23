// 電腦打開＝畫面中間一個手機框（照 D:/ok/lotto/js/desk.js）。框裡用 iframe 載入同一網址加 ?app=1；手機完全不變。
// 在 <head> 用一般 script 載入（不是 module），才不會先閃一下寬版畫面。套框時 <html> 有 desk 這個 class，app.js 看到就不啟動。
// 同網域的 iframe 共用 Firebase 登入狀態，電腦上原本登入過的不用重登。guide.html 不載入本檔，維持寬版。
(() => {
  const root = document.documentElement, q = new URLSearchParams(location.search);
  if (window.top !== window) { root.classList.add('in-desk'); return; }   // 框裡不顯示捲軸，滾輪照樣能捲
  if (q.has('app') || !matchMedia('(pointer: fine)').matches || innerWidth < 700) return;
  root.classList.add('desk');
  q.set('app', '1');
  addEventListener('DOMContentLoaded', () => {
    const frame = document.createElement('iframe'), wrap = document.createElement('div');
    frame.className = 'desk-phone';
    frame.title = document.title;
    frame.allow = 'clipboard-write; identity-credentials-get';   // 後者給 Google 登入按鈕用
    frame.src = `${location.pathname}?${q}${location.hash}`;
    // 框裡換頁，外層網址跟著換（重新整理、複製網址都是同一頁）；replaceState 不會觸發 hashchange，不會互相呼叫
    frame.addEventListener('load', () => {
      const w = frame.contentWindow;
      const sync = () => history.replaceState(null, '', location.pathname + location.search + w.location.hash);
      w.addEventListener('hashchange', sync);
      sync();
    });
    // 在同一個分頁的網址列貼上別場活動的連結（只有 # 不同，不會重新載入），框裡也要跟著換
    addEventListener('hashchange', () => { frame.contentWindow.location.hash = location.hash || '#/'; });
    wrap.className = 'desk-wrap';
    wrap.append(frame);
    document.body.replaceChildren(wrap);
  });
})();
