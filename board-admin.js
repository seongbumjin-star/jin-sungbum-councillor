// 의원실 승인 화면: 관리자만 글을 승인·내리기·삭제합니다. 실제 권한은 firestore.rules가 막습니다.
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged }
  from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { app, isConfigured, isAdmin, listPending, listPosts, approvePost, unpublishPost, removePost } from "./board-store.js";
import { renderPost } from "./board-common.js";

const $ = id => document.getElementById(id);
const state = $("ad-state");
const say = text => { state.textContent = text; state.hidden = !text; };

function button(label, className, onClick) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = label;
  b.className = className;
  b.addEventListener("click", onClick);
  return b;
}

// 한 칸(승인 대기 또는 공개 중)의 목록을 그립니다.
function section(name, fetchPage, moveLabel, moveItem) {
  const list = $(`ad-${name}`), more = $(`ad-${name}-more`);
  let next = null;
  async function load(reset) {
    if (reset) next = null;
    const page = await fetchPage(next);
    if (reset) list.replaceChildren();
    next = page.next;
    more.hidden = !next;
    page.items.forEach(item => {
      const el = renderPost(item);
      const act = document.createElement("div");
      act.className = "bd-act";
      const run = async work => {
        act.querySelectorAll("button").forEach(b => { b.disabled = true; });
        try { await work(); await refresh(); }
        catch (e) {
          console.error(e);
          say("처리하지 못했습니다. 새로고침한 뒤 다시 시도해 주세요.");
          act.querySelectorAll("button").forEach(b => { b.disabled = false; });
        }
      };
      act.append(
        button(moveLabel, "bd-btn", () => run(() => moveItem(item))),
        button("삭제", "bd-btn line", () => {
          if (confirm(`'${item.title}' 글을 삭제할까요? 되돌릴 수 없습니다.`)) run(() => removePost(item, name));
        })
      );
      el.append(act);
      list.append(el);
    });
    if (!list.children.length) {
      const p = document.createElement("p");
      p.className = "lib-empty";
      p.textContent = "글이 없습니다.";
      list.append(p);
    }
  }
  more.addEventListener("click", () => load(false).catch(fail));
  return load;
}
const fail = e => { console.error(e); say("글을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."); };

const loadPending = section("pending", listPending, "승인하고 공개", approvePost);
const loadPosts = section("posts", listPosts, "공개 내리기", unpublishPost);
async function refresh() {
  await Promise.all([loadPending(true), loadPosts(true)]);
  say("");
}

if (!isConfigured) {
  say("firebase-config.js에 Firebase 설정값을 먼저 넣어 주세요.");
} else {
  const auth = getAuth(app);
  $("ad-login").addEventListener("click", () =>
    signInWithPopup(auth, new GoogleAuthProvider()).catch(e => { console.error(e); say(`로그인하지 못했습니다. (${e.code})`); }));
  $("ad-logout").addEventListener("click", () => signOut(auth));
  onAuthStateChanged(auth, async user => {
    $("ad-login").hidden = Boolean(user);
    $("ad-logout").hidden = !user;
    $("ad-panel").hidden = true;
    if (!user) return say("의원실 계정으로 로그인해 주세요.");
    say("확인하는 중입니다.");
    try {
      if (!await isAdmin(user.uid))
        return say(`이 계정은 관리자로 등록되어 있지 않습니다. 등록할 UID: ${user.uid}`);
      await refresh();
      $("ad-panel").hidden = false;
    } catch (e) { fail(e); }
  });
}
