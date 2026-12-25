// 게시판이 Firebase와 주고받는 부분만 모아 둔 파일입니다.
// pending: 주민이 보낸 승인 대기 글(의원실만 읽음) / posts: 승인되어 공개된 글
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getFirestore, collection, doc, addDoc, deleteDoc, getDoc, getDocs, writeBatch,
  query, orderBy, limit, startAfter, serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore-lite.js";
import { firebaseConfig } from "./firebase-config.js";

export const PAGE_SIZE = 10;
export const isConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
export const app = isConfigured ? initializeApp(firebaseConfig) : null;
const db = app ? getFirestore(app) : null;

// 글 목록을 한 쪽씩 가져옵니다. 한 건 더 읽어서 다음 쪽이 있는지 확인합니다.
async function listPage(name, direction, after) {
  const parts = [orderBy("createdAt", direction)];
  if (after) parts.push(startAfter(after));
  parts.push(limit(PAGE_SIZE + 1));
  const snap = await getDocs(query(collection(db, name), ...parts));
  const docs = snap.docs.slice(0, PAGE_SIZE);
  return {
    items: docs.map(d => ({ id: d.id, ...d.data() })),
    next: snap.docs.length > PAGE_SIZE ? docs[docs.length - 1] : null
  };
}
export const listPosts = after => listPage("posts", "desc", after);
export const listPending = after => listPage("pending", "asc", after);

// 주민 글은 항상 승인 대기 칸으로만 들어갑니다.
export const submitPost = ({ name, title, body }) =>
  addDoc(collection(db, "pending"), { name, title, body, createdAt: serverTimestamp() });

// 글을 한 칸에서 다른 칸으로 옮깁니다. 복사와 삭제가 함께 성공하거나 함께 실패합니다.
async function move(item, from, to) {
  const { name, title, body, createdAt } = item;
  const batch = writeBatch(db);
  batch.set(doc(db, to, item.id), { name, title, body, createdAt });
  batch.delete(doc(db, from, item.id));
  await batch.commit();
}
export const approvePost = item => move(item, "pending", "posts");
export const unpublishPost = item => move(item, "posts", "pending");
export const removePost = (item, from) => deleteDoc(doc(db, from, item.id));

// 관리자 명단(admins)에 이 계정의 UID가 있는지 확인합니다.
export const isAdmin = async uid => (await getDoc(doc(db, "admins", uid))).exists();
