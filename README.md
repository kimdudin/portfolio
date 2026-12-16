# KSJ.DEV 포트폴리오

흰 화면(라이트)과 검은 화면(다크)을 오가는 픽셀 스타일의 반응형 포트폴리오입니다.
바닐라 HTML/CSS/JavaScript로 만들었고, GitHub API로 제 저장소 목록을 불러와 보여줍니다.

- 배포 URL: https://kimdudin.github.io/portfolio/

![포트폴리오 첫 화면 스크린샷](images/screenshot.png)
![다크 모드 스크린샷](images/screenshot-dark.png)
![모바일 화면 스크린샷](images/screenshot-mobile.png)

## 사용 기술
- HTML5: 시맨틱 태그(header, nav, main, section, article, footer)
- CSS3: CSS 변수, Flexbox, Grid, 미디어 쿼리(모바일 퍼스트)
- JavaScript ES6+: fetch, async/await, Intersection Observer, localStorage
- 배포: GitHub Pages
- 외부 서비스: GitHub API(저장소 목록), Formspree(폼 전송)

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

## 상태 → 렌더링 흐름
1. 다크 모드: 토글 클릭 → `theme` 상태 변경, localStorage 저장 → `data-theme` 속성이 바뀌며 CSS 변수 전환
2. 프로젝트: API 호출 → `status`(loading, success, error) 변경 → 스피너, 카드 목록, 에러와 재시도 버튼, 빈 상태 중 하나를 렌더링
3. 폼: 입력과 제출 → 필드별 유효성 결과 변경 → 입력칸 아래 에러 메시지 표시 또는 숨김
4. 필터: 언어 버튼 클릭 → `filter` 상태 변경 → `filter()`로 걸러낸 목록 다시 렌더링

## 보너스 과제
- 언어별 프로젝트 필터
- Hero 글자 낙하 효과와 소개 문장 타이핑 효과(한 글자씩 등장)
- `prefers-color-scheme`로 시스템 다크 모드 감지
- Formspree를 이용한 문의 폼 실제 이메일 전송

## 배포
GitHub 저장소 Settings → Pages에서 Branch `main`, 폴더 `/ (root)`로 설정해 배포했습니다.
