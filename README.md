# KIM.DEV 포트폴리오

흰 화면(라이트)과 검은 화면(다크)을 오가는 픽셀 스타일의 반응형 포트폴리오입니다. 바닐라 HTML/CSS/JavaScript로 만들었고, GitHub API로 저장소를 불러옵니다.

- 배포 URL: https://본인아이디.github.io/저장소이름/
- 스크린샷: `images/screenshot.png` (배포 후 캡처해서 추가)

![스크린샷](images/screenshot.png)

## 사용 기술
HTML5(시맨틱 태그), CSS3(CSS 변수, Flexbox, Grid, 미디어 쿼리), JavaScript ES6+(fetch, async/await, Intersection Observer, localStorage), GitHub Pages

## 폴더 구조
```
index.html
css/style.css
js/main.js
images/profile.svg
```

## 시작하기
1. `js/main.js` 맨 위 `GITHUB_USER`를 본인 GitHub 아이디로 바꿉니다.
2. VS Code에서 `index.html`을 열고 Live Server로 실행합니다.

## 기준값
| 항목 | 값 |
|---|---|
| 네비게이션 배경 변경 | 스크롤 60px 초과 |
| 맨 위로 버튼 표시 | 스크롤 300px 초과 |
| 스크롤 애니메이션 threshold | 0.2 |
| 브레이크포인트 | 768px(태블릿), 1024px(데스크톱), 모바일 퍼스트 |

## 상태 → 렌더링 흐름
1. 다크 모드: 토글 클릭 → `theme` 변경 + localStorage 저장 → `data-theme` 속성 변경으로 CSS 변수 전환
2. 프로젝트: API 호출 → `status`(loading/success/error) 변경 → 스피너/카드/에러+재시도/빈 상태 렌더링
3. 폼: 입력/제출 → 필드별 유효성 결과 → 에러 메시지 표시·숨김
4. 필터: 언어 버튼 클릭 → `filter` 변경 → `filter()`로 목록 다시 렌더링

## 보너스
언어별 필터, Hero 글자 낙하 효과(한 글자씩 위에서 떨어지며 등장), `prefers-color-scheme` 시스템 다크 모드 감지

## 배포
GitHub 저장소에 push → Settings → Pages → Branch `main` / `root` 선택 → 저장
