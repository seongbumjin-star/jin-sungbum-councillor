/* 첫 화면 알림 팝업: 2026.12.28 충남 AI 대응 전략 모색 의정토론회
   - 토론회가 끝나면(2026-12-28 16:30 한국시간) 자동으로 나오지 않습니다.
   - '오늘 하루 보지 않기'를 누르면 그날은 다시 뜨지 않습니다. */
(function () {
  var END = Date.parse('2026-12-28T16:30:00+09:00');
  var KEY = 'jin-popup-aiforum-20261228';
  if (Date.now() > END) return;
  var today = new Date().toISOString().slice(0, 10);
  try { if (localStorage.getItem(KEY) === today) return; } catch (e) {}

  var css = document.createElement('style');
  css.textContent =
    '.jpop{position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(10,18,30,.62)}' +
    '.jpop-box{position:relative;width:min(420px,100%);max-height:calc(100vh - 32px);display:flex;flex-direction:column;background:#fff;box-shadow:0 20px 60px rgba(0,0,0,.35)}' +
    '.jpop-box img{display:block;width:100%;height:auto;min-height:0;object-fit:contain;flex:1 1 auto}' +
    '.jpop-bar{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;border-top:1px solid #D6DBE1;font:500 14px/1.3 "IBM Plex Sans KR","Malgun Gothic",sans-serif}' +
    '.jpop-doc{display:block;padding:13px 12px;background:#1D4FA0;color:#fff;text-align:center;font:700 16px/1.3 "IBM Plex Sans KR","Malgun Gothic",sans-serif;text-decoration:none}.jpop-doc:hover{background:#163C7A}.jpop-doc:focus-visible{outline:3px solid #F6DB6B;outline-offset:-3px}' +
    '.jpop-bar button{border:0;background:none;color:#1C2430;cursor:pointer;font:inherit;padding:8px 6px}' +
    '.jpop-bar .jpop-close{font-weight:700;color:#1D4FA0}' +
    '.jpop-x{position:absolute;top:-44px;right:0;width:36px;height:36px;border:0;border-radius:50%;background:rgba(0,0,0,.55);color:#fff;font-size:18px;cursor:pointer}' +
    '.jpop button:focus-visible{outline:3px solid #F6DB6B;outline-offset:2px}';
  document.head.appendChild(css);

  var wrap = document.createElement('div');
  wrap.className = 'jpop';
  wrap.setAttribute('role', 'dialog');
  wrap.setAttribute('aria-modal', 'true');
  wrap.setAttribute('aria-label', '의정토론회 안내');
  wrap.innerHTML =
    '<div class="jpop-box">' +
    '<img src="images/2026-12-28-ai-forum-poster.jpg?v=1630" width="942" height="1280" alt="AI 수도 충남의 성공적인 실현, 충남 AI 대응 전략 모색 의정토론회. 2026년 12월 28일(월) 14시~16시 30분, 천안 한들문화센터(천안시 서북구 음봉로 861-50). 좌장 진성범 충청남도의회 의원, 기조강연 전창완 순천향대학교 연구산학부총장, 발제 문규식 한국AI공공정책전략연구원 대표, 토론 최인수 소상공인연합회 천안지부 사무국장, 방효훈 (사)내 일의 내일 대표, 엄정훈 (주)아이리녹스 대표, 손영진 충청남도청 AI산업육성과장. 주최 충청남도의회">' +
    '<button type="button" class="jpop-x" aria-label="닫기">✕</button>' +
    '<a class="jpop-doc" href="forum-ai-20261228.html">발제·토론 요약과 자료집 보기</a>' +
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
