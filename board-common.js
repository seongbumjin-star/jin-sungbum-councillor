// 게시판 화면과 승인 화면이 함께 쓰는 도구입니다.

// 전화번호·주민등록번호 형태가 있으면 true. firestore.rules에도 같은 검사가 있습니다.
const PRIVATE = [
  /01[0-9][-. ]?[0-9]{3,4}[-. ]?[0-9]{4}/,
  /[0-9]{6}[- ]?[1-8][0-9]{6}/
];
export const hasPrivateInfo = text => PRIVATE.some(re => re.test(text));

// 글 한 건을 화면 요소로 만듭니다. textContent만 써서 글 속의 코드가 실행되지 않게 합니다.
export function renderPost(item) {
  const el = document.createElement("article");
  el.className = "bd-post";
  const h = document.createElement("h2");
  h.textContent = item.title;
  const meta = document.createElement("p");
  meta.className = "bd-meta";
  const date = item.createdAt.toDate();
  const time = document.createElement("time");
  time.dateTime = date.toISOString();
  time.textContent = date.toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });
  meta.append(item.name, " · ", time);
  const body = document.createElement("p");
  body.className = "bd-body";
  body.textContent = item.body;
  el.append(h, meta, body);
  return el;
}
