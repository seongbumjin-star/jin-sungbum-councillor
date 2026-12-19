(()=>{const b=document.querySelector('.menu-btn'),n=document.getElementById('gnb');if(!b||!n)return;
const set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o));b.textContent=o?'닫기':'메뉴';};
b.addEventListener('click',()=>set(!n.classList.contains('open')));
n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>set(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus();}});})();
