# KSJ.DEV 포트폴리오

흰 화면(라이트)과 검은 화면(다크)을 오가는 픽셀 스타일의 반응형 포트폴리오입니다.
바닐라 HTML/CSS/JavaScript로 만들었고, GitHub API로 제 저장소 목록을 불러와 보여줍니다.
이 과제의 목적은 화면의 화려함보다 "이벤트 → 상태 변경 → 화면 갱신" 흐름을 직접 구현하며 이해하는 것입니다.

- 배포 URL: https://kimdudin.github.io/portfolio/
- GitHub 저장소: https://github.com/kimdudin/portfolio

## 스크린샷
![데스크톱 화면 스크린샷](images/screenshot.png)
![다크 모드 스크린샷](images/screenshot-dark.png)
![모바일 화면 스크린샷](images/screenshot-mobile.png)
-->

## 사용 기술
- HTML5: 시맨틱 태그(header, nav, main, section, article, footer)
- CSS3: CSS 변수, Flexbox, Grid, 미디어 쿼리(모바일 퍼스트)
- JavaScript ES6+: fetch, async/await, Intersection Observer, localStorage
- 외부 서비스: GitHub API(저장소 목록), Formspree(폼 전송)
- 배포: GitHub Pages

## 주요 기능
- 반응형 레이아웃과 모바일 햄버거 메뉴
- 다크 모드 토글(새로고침 후에도 유지)
- 부드러운 스크롤, 맨 위로 버튼, 스크롤 시 네비게이션 배경 변경
- 스크롤 애니메이션
- GitHub API 연동 프로젝트 목록(로딩, 성공, 에러와 재시도, 빈 상태)
- 문의 폼 유효성 검사(필수값, 이메일 형식)와 Formspree 연동 이메일 전송

## 폴더 구조
```
index.html
css/style.css
js/main.js
images/   프로필 이미지, 스크린샷
```

## 로컬에서 실행하기
1. 저장소를 내려받습니다.
2. VS Code에서 폴더를 열고 `index.html`을 Live Server로 실행합니다.

## 기준값
| 항목 | 값 |
|---|---|
| 네비게이션 배경 변경 | 스크롤 60px 초과 |
| 맨 위로 버튼 표시 | 스크롤 300px 초과 |
| 스크롤 애니메이션 threshold | 0.2 |
| 브레이크포인트 | 768px(태블릿), 1024px(데스크톱) |

참고: 인증 없는 GitHub API는 시간당 60회 제한이 있어, 403 응답이 오면 에러 상태 UI와 안내 문구를 보여줍니다.

## 설계 설명

### 1. HTML 시맨틱 태그를 쓴 이유와 구조 설계 기준
`div`로만 감싸면 브라우저, 스크린리더, 검색엔진이 각 영역의 역할을 알 수 없습니다. 태그 이름 자체가 역할을 알려 주도록 **내용의 역할**을 기준으로 골랐습니다.

| 태그 | 사용한 곳 | 선택 이유 |
|---|---|---|
| `header` + `nav` | 로고, 메뉴, 테마 토글 | 페이지 상단 영역과 그 안의 이동 링크 묶음이라서 |
| `main` | Hero ~ Contact | 페이지의 핵심 내용이고 문서에 하나만 있어야 해서. 스크린리더가 "본문으로 건너뛰기"를 할 수 있음 |
| `section` | About, Skills, Projects, Contact | 제목(h2)을 가진 주제별 구역이고, `id`로 앵커 이동이 가능해서 |
| `article` | 프로젝트 카드, Hero의 정보 창 | 떼어 내서 따로 두어도 의미가 통하는 독립된 덩어리라서 |
| `footer` | 저작권, 소셜 링크 | 페이지 하단 부가 정보라서 |

그 밖의 기준은 다음과 같습니다.
- 제목은 Hero에 `h1` 하나, 각 섹션에 `h2`를 써서 문서 계층을 맞췄습니다.
- 입력칸은 `<label for>`와 `<input id>`를 연결해, 라벨을 눌러도 입력칸이 선택되고 스크린리더도 읽을 수 있게 했습니다.
- 의미 없이 묶기만 필요한 곳에만 `div`를 썼습니다.

### 2. 이벤트를 `addEventListener`로 연결한 이유
HTML에 `onclick="..."`을 쓰지 않고 JS에서 `querySelector`로 요소를 선택한 뒤 `addEventListener`로 연결했습니다.

- **관심사 분리:** HTML은 구조, CSS는 모양, JS는 동작만 맡습니다. 동작을 고치려면 `main.js`만 보면 됩니다.
- **여러 핸들러 가능:** `onclick`은 한 요소에 하나만 붙일 수 있지만, `addEventListener`는 같은 이벤트에 핸들러를 여러 개 붙일 수 있습니다. (예: 앵커 링크는 부드러운 스크롤과 메뉴 닫기를 함께 처리)
- **제거와 재사용이 쉬움:** `removeEventListener`로 해제할 수 있고, 같은 함수를 여러 요소에 연결할 수 있습니다.
- **일관된 흐름:** 모든 상호작용을 "요소 선택 → 이벤트 연결 → 상태 변경 → 화면 갱신" 한 가지 흐름으로 작성해 읽기 쉽습니다.

### 3. 이벤트 위임을 쓴 이유 (언어 필터)
필터 버튼은 GitHub 데이터를 받은 뒤 JS로 만들기 때문에 처음에는 존재하지 않고, 목록이 바뀔 때마다 다시 그려집니다. 버튼마다 리스너를 달면 다시 그릴 때마다 새로 연결해야 합니다. 대신 **부모 요소(`filters`)에 `click` 리스너를 한 번만** 달고 `closest('.filter')`로 누른 버튼을 찾았습니다.
- 동적으로 생성되는 요소에도 코드 수정 없이 동작합니다.
- 리스너가 한 개라서 메모리와 관리 부담이 적습니다.

### 4. 클래스 토글 방식을 쓴 이유
메뉴 열기, 다크 모드 같은 변화는 JS에서 `style`을 직접 바꾸지 않고 `classList.toggle`이나 `data-theme` 속성만 바꿉니다. 실제 모양은 CSS가 정하므로 JS와 스타일이 섞이지 않고, 인라인 스타일을 쓰지 않아도 됩니다.

### 5. Flexbox와 Grid를 나눠 쓴 기준
- **Flexbox는 1차원(한 줄 또는 한 열) 정렬**, **Grid는 2차원(행과 열) 배치**에 씁니다.
- Flexbox: 네비게이션(`justify-content: space-between`으로 로고는 왼쪽, 메뉴는 오른쪽), Hero의 세로 중앙 정렬, 폼 입력칸 묶음, 필터 버튼 줄. 모두 "한 방향으로 늘어놓고 정렬"하는 문제입니다.
- Grid: 프로젝트 카드 목록(`repeat(auto-fit, minmax(260px, 1fr))`), Skills 3열 표, About의 이미지+글 2열. 모두 행과 열이 있는 배치입니다.
- 카드 목록은 `auto-fit`과 `minmax`를 써서, 미디어 쿼리 없이도 화면 폭에 맞게 열 수가 자동으로 바뀝니다.
- 선택 기준: 한 방향으로 정렬하면 Flexbox, 칸을 나눠 배치하면 Grid. 둘은 함께 쓸 수 있습니다.

### 6. 화살표 함수, 구조분해 할당, map/filter를 쓴 이유
- **화살표 함수:** 콜백과 짧은 도우미 함수를 간결하게 씁니다. (예: `const $ = (selector) => document.querySelector(selector)`)
- **구조분해 할당:** GitHub 저장소 객체에는 속성이 매우 많은데, `({ name, description, language, html_url })`처럼 필요한 값만 꺼내 `repo.name`을 반복하지 않게 했습니다.
- **`map`:** 저장소 배열을 카드 HTML 문자열 배열로 변환합니다. `repos.map(repoCard).join('')` 한 줄로 "데이터 → 화면 조각"이 드러납니다.
- **`filter`:** 선택한 언어의 저장소만 골라냅니다. 원본 배열은 그대로라서 필터를 해제하면 전체 목록으로 돌아갑니다.
- **`forEach`:** 여러 요소에 이벤트를 연결하거나 관찰을 시작하는 등 결과 배열이 필요 없고 실행만 할 때 씁니다.

### 7. fetch와 async/await, 로딩/성공/실패 상태를 UI로 표현한 방법
네트워크 응답을 기다리는 동안 화면이 멈추면 안 되므로 비동기로 처리했습니다. `async/await`는 Promise 체인보다 위에서 아래로 읽혀서 흐름이 분명하고, `try/catch`로 실패를 한곳에서 처리할 수 있습니다.

`fetch`는 404나 403 같은 HTTP 에러에서도 실패하지 않으므로, `res.ok`를 직접 확인해 에러를 던지고 `catch`로 보냈습니다.

| 상태 | 언제 | 화면 |
|---|---|---|
| loading | 요청 시작 | 스피너와 "로딩 중..." |
| success | 데이터 도착 | 카드 목록과 언어 필터 |
| empty | 성공인데 저장소가 0개 | "표시할 프로젝트가 없습니다" |
| error | 네트워크 실패, HTTP 에러 | "프로젝트를 불러올 수 없습니다"와 [다시 시도] 버튼 |
| error(기본 제한) | 403/429 + `X-RateLimit-Remaining: 0` | 위 내용에 "한도를 모두 사용했습니다. 약 N분 뒤(HH:MM)에 다시 시도" 안내 추가 (`X-RateLimit-Reset` 사용) |
| error(보조 제한) | 응답 메시지에 `secondary rate limit` 또는 `Retry-After` | 위 내용에 "N초 후에 다시 시도" 안내 추가 (`Retry-After` 사용) |
| error(그 외 403/429) | 위 두 경우로 확인되지 않음 | 제한 안내 없이 일반 API 오류로 표시 |

### 8. 이벤트 → 상태 변경 → DOM 업데이트 흐름
DOM을 직접 고치지 않고 **상태(데이터)를 먼저 바꾸고**, 그 상태를 읽어 화면을 그리는 함수가 DOM을 갱신합니다. 상태가 화면의 단일 기준이라 "지금 화면이 왜 이런지" 추적하기 쉽습니다.
 
| 기능 | 이벤트 | 상태 | 화면 갱신 |
|---|---|---|---|
| 다크 모드 | 토글 클릭 | `theme` | `renderTheme()`이 `data-theme`을 바꿔 CSS 변수 전환, localStorage에 저장 |
| 프로젝트 | 페이지 로드, 재시도 클릭 | `projectState.status` | `renderProjects()`가 로딩/카드/에러/빈 상태 렌더링 |
| 폼 | 입력, 제출 | 필드별 검증 결과 | `validateField()`가 에러 문구와 `invalid` 스타일 표시·숨김 |
| 필터 | 언어 버튼 클릭 | `projectState.filter` | `renderProjects()`가 `filter()`로 걸러 목록 다시 렌더링 |
 
프로젝트 기능은 모든 변경이 `setProjectState()` 한곳을 지나고, 그 안에서 `renderProjects()`가 상태만 보고 화면을 다시 그립니다. React의 `setState`와 컴포넌트 렌더링의 기초가 되는 구조입니다.
 
## 보너스 과제
- 언어별 프로젝트 필터
- Hero 글자 낙하 효과와 소개 문장 타이핑 효과(한 글자씩 등장)
- `prefers-color-scheme`로 시스템 다크 모드 감지(사용 중 OS 테마가 바뀌면 자동 반영. 단, 직접 고른 테마가 저장돼 있으면 그 설정이 우선)
- Formspree를 이용한 문의 폼 실제 이메일 전송
 
## 배포
GitHub 저장소 Settings → Pages에서 Branch `main`, 폴더 `/ (root)`로 설정해 배포했습니다.
