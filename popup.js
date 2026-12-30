/* 첫 화면 알림 팝업: 2027년 새해 인사 연하장
   - 2027-01-10이 지나면(한국시간) 자동으로 나오지 않습니다.
   - '오늘 하루 보지 않기'를 누르면 그날은 다시 뜨지 않습니다. */
(function () {
  var END = Date.parse('2027-01-11T00:00:00+09:00');
  var KEY = 'jin-popup-newyear-2027';
  if (Date.now() > END) return;
  var today = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
  try { if (localStorage.getItem(KEY) === today) return; } catch (e) {}

  var css = document.createElement('style');
  css.textContent =
    '.jpop{position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(10,18,30,.62)}' +
    '.jpop-box{position:relative;width:min(420px,100%,calc((100vh - 150px) * 2 / 3));display:flex;flex-direction:column;background:#fff;box-shadow:0 20px 60px rgba(0,0,0,.35)}' +
    '.jpop-box img{display:block;width:100%;height:auto;min-height:0;object-fit:contain;flex:1 1 auto}' +
    '.jpop-bar{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;border-top:1px solid #D6DBE1;font:500 14px/1.3 "IBM Plex Sans KR","Malgun Gothic",sans-serif}' +
    '.jpop-bar button{border:0;background:none;color:#1C2430;cursor:pointer;font:inherit;padding:8px 6px}' +
    '.jpop-bar .jpop-close{font-weight:700;color:#1D4FA0}' +
    '.jpop-x{position:absolute;top:-44px;right:0;width:36px;height:36px;border:0;border-radius:50%;background:rgba(0,0,0,.55);color:#fff;font-size:18px;cursor:pointer}' +
    '.jpop button:focus-visible{outline:3px solid #F6DB6B;outline-offset:2px}';
  document.head.appendChild(css);

  var wrap = document.createElement('div');
  wrap.className = 'jpop';
  wrap.setAttribute('role', 'dialog');
  wrap.setAttribute('aria-modal', 'true');
  wrap.setAttribute('aria-label', '새해 인사');
  wrap.innerHTML =
    '<div class="jpop-box">' +
    '<img src="images/2027-new-year-card.jpg" width="1000" height="1500" alt="새해 복 많이 받으십시오. 큰 그릇에 도민의 소망을 담겠습니다. 새해 품으신 뜻, 모두 이루시길 응원합니다. 저도 부지런한 일꾼으로 더욱 노력하겠습니다. 충청남도의원 진성범. 양산 통도사 봉발탑에 두 손을 얹고 선 진성범 의원 사진">' +
    '<button type="button" class="jpop-x" aria-label="닫기">✕</button>' +
    '<div class="jpop-bar"><button type="button" class="jpop-today">오늘 하루 보지 않기</button><button type="button" class="jpop-close">닫기</button></div>' +
    '</div>';

  function close(remember) {
    if (remember) { try { localStorage.setItem(KEY, today); } catch (e) {} }
    wrap.remove();
    document.removeEventListener('keydown', onKey);
  }
  function onKey(e) { if (e.key === 'Escape') close(false); }
  wrap.querySelector('.jpop-x').addEventListener('click', function () { close(false); });
  wrap.querySelector('.jpop-close').addEventListener('click', function () { close(false); });
  wrap.querySelector('.jpop-today').addEventListener('click', function () { close(true); });
  wrap.addEventListener('click', function (e) { if (e.target === wrap) close(false); });
  document.addEventListener('keydown', onKey);

  function show() { document.body.appendChild(wrap); wrap.querySelector('.jpop-close').focus(); }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
