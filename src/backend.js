// Firebase 연결 모듈. index.html / admin.html 이 이 파일 하나만 사용한다.
// 빌드: npx esbuild backend.js --bundle --format=esm --minify --outfile=../ps-hints/js/backend.js
import { initializeApp } from 'firebase/app';
import {
  getFirestore, doc, getDoc, getDocs, collection, setDoc, deleteDoc, writeBatch
} from 'firebase/firestore';
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged
} from 'firebase/auth';

let db, auth;

export function init(config) {
  const app = initializeApp(config);
  db = getFirestore(app);
  auth = getAuth(app);
}

// ---- 학생 화면 (로그인 없음) ----
// 문제는 번호로 하나씩만 읽을 수 있다 (전체 목록 읽기는 보안 규칙으로 막힘)
export async function getProblem(site, id) {
  const s = await getDoc(doc(db, 'problems', `${site}-${id}`));
  return s.exists() ? s.data() : null;
}
// 제목 검색용 목록 (번호와 제목만 들어 있음)
export async function getIndex() {
  const s = await getDoc(doc(db, 'meta', 'index'));
  return s.exists() ? s.data() : { items: {} };
}
export async function listGrammar() {
  const s = await getDocs(collection(db, 'grammar'));
  return s.docs.map(d => d.data());
}

// ---- 관리자 ----
export function onUser(cb) { return onAuthStateChanged(auth, cb); }
export function login() { return signInWithPopup(auth, new GoogleAuthProvider()); }
export function logout() { return signOut(auth); }
export async function listAll(col) {
  const s = await getDocs(collection(db, col));
  return s.docs.map(d => ({ _id: d.id, ...d.data() }));
}
export function save(col, id, data) { return setDoc(doc(db, col, id), data); }
export function remove(col, id) { return deleteDoc(doc(db, col, id)); }
export async function saveMany(col, items, idOf) {
  for (let i = 0; i < items.length; i += 400) {
    const b = writeBatch(db);
    items.slice(i, i + 400).forEach(x => b.set(doc(db, col, idOf(x)), x));
    await b.commit();
  }
}
