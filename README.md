# KSJ.DEV 포트폴리오

흰 화면(라이트)과 검은 화면(다크)을 오가는 픽셀 스타일의 반응형 포트폴리오입니다.
바닐라 HTML/CSS/JavaScript로 만들었고, GitHub API로 제 저장소 목록을 불러와 보여줍니다.

- 배포 URL: https://kimdudin.github.io/portfolio/

![포트폴리오 첫 화면 스크린샷](images/screenshot.png)
![다크 모드 스크린샷](images/screenshot-dark.png)
![모바일 화면 스크린샷](images/screenshot-mobile.png)
![모바일 화면 스크린샷](images/screenshot-mobile-ham.png)

## 사용 기술
- HTML5: 시맨틱 태그(header, nav, main, section, article, footer)
- CSS3: CSS 변수, Flexbox, Grid, 미디어 쿼리(모바일 퍼스트)
- JavaScript ES6+: fetch, async/await, Intersection Observer, localStorage
- 배포: GitHub Pages
- 외부 서비스: GitHub API(저장소 목록), Formspree(폼 전송)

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
