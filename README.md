# 문제별 힌트 (정올 · 백준) · 씨큐브코딩

학생이 막혔을 때 문제 번호로 찾아서 보는 힌트 사이트입니다.

- 학생: 로그인 없이 번호(또는 제목)로 검색. 힌트는 1 핵심 아이디어 → 2 구현 팁 → 3 알고리즘 순서 차례로 열림. 정답 코드 없음.
- 관리자: `admin.html`에서 구글 로그인 후 문제·문법·필드를 추가·수정·삭제, 백업 내보내기·가져오기.

## 구조

| 파일 | 역할 |
|---|---|
| `index.html` | 학생 화면 |
| `admin.html` | 관리자 화면 |
| `js/config.js` | Firebase 프로젝트 설정과 관리자 이메일 |
| `js/backend.js` | Firebase 연결 (빌드된 파일, `src/backend.js`에서 만듦) |
| `firestore.rules` | 데이터베이스 보안 규칙 (Firebase 콘솔에 붙여 넣음) |

데이터는 Firebase Firestore에 있습니다.

- `problems`: 문제 (문서 이름 `jungol-2074`, `boj-1000`). 학생은 번호로 하나씩만 읽을 수 있고 전체 목록은 못 읽습니다.
- `meta/index`: 제목 검색용 번호·제목 목록
- `grammar`, `fields`: 문법 사전, 필드

## backend.js 다시 빌드 (Firebase 버전을 올릴 때만)

```
npm i firebase esbuild
npx esbuild src/backend.js --bundle --format=esm --minify --outfile=js/backend.js
```
