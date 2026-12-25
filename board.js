// 자유게시판: 공개된 글 보기와 글쓰기
import { isConfigured, listPosts, submitPost } from "./board-store.js";
import { hasPrivateInfo, renderPost } from "./board-common.js";

const $ = id => document.getElementById(id);
const list = $("bd-list"), state = $("bd-state"), more = $("bd-more");
const form = $("bd-form"), msg = $("bd-msg"), send = $("bd-send");
const WAIT_MS = 60000;
let next = null;

async function load() {
  more.disabled = true;
  try {
    const page = await listPosts(next);
    page.items.forEach(item => list.append(renderPost(item)));
    next = page.next;
    more.hidden = !next;
    state.textContent = list.children.length ? "" : "아직 공개된 글이 없습니다. 첫 의견을 남겨 주세요.";
  } catch (e) {
    console.error(e);
    state.textContent = "글을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.";
  }
  state.hidden = !state.textContent;
  more.disabled = false;
}

function say(text, isError) {
  msg.textContent = text;
  msg.classList.toggle("err", Boolean(isError));
}

// 같은 브라우저에서 연달아 보내는 것을 막습니다. 저장소를 못 쓰는 환경이면 건너뜁니다.
function lastSent(value) {
  try {
    if (value) localStorage.setItem("bd-last", String(value));
    return Number(localStorage.getItem("bd-last")) || 0;
  } catch { return 0; }
}

form.addEventListener("submit", async ev => {
  ev.preventDefault();
  const data = new FormData(form);
  const post = {};
  for (const key of ["name", "title", "body"]) post[key] = String(data.get(key)).replace(/\r\n/g, "\n").trim();
  if (!post.name || post.title.length < 2 || post.body.length < 5)
    return say("별명, 제목(2자 이상), 내용(5자 이상)을 적어 주세요.", true);
  if (hasPrivateInfo(`${post.name}\n${post.title}\n${post.body}`))
    return say("전화번호나 주민등록번호로 보이는 숫자가 있습니다. 지우고 다시 보내 주세요.", true);
  if (Date.now() - lastSent() < WAIT_MS)
    return say("방금 글을 보내셨습니다. 1분 뒤에 다시 보내 주세요.", true);
  send.disabled = true;
  say("보내는 중입니다.");
  try {
    // 사람 눈에 안 보이는 칸이 채워졌으면 자동 광고 프로그램이므로 저장하지 않습니다.
    if (!data.get("website")) await submitPost(post);
    lastSent(Date.now());
    form.reset();
    say("의견을 보냈습니다. 의원실에서 확인한 뒤 공개합니다.");
  } catch (e) {
    console.error(e);
    say("보내지 못했습니다. 적으신 내용은 그대로 있으니 잠시 후 다시 눌러 주세요.", true);
  }
  send.disabled = false;
});

more.addEventListener("click", load);
if (isConfigured) {
  $("bd-write").hidden = false;
  load();
} else {
  state.textContent = "게시판을 준비하고 있습니다. 의견은 전화나 이메일로 보내 주세요.";
}
