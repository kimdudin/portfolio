// ===== 설정값 (README에 명시) =====
const GITHUB_USER = 'kimdudin'; //  GitHub 아이디
const FORMSPREE_URL = 'https://formspree.io/f/mrpkqyvj'; // formspree 주소
const NAV_CHANGE_Y = 60;
const SCROLL_TOP_Y = 300;
const REVEAL_THRESHOLD = 0.2;

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => parent.querySelectorAll(selector);

// ===== 1. 다크 모드: 클릭 → theme 상태 → 화면 =====
const themeToggle = $('#themeToggle');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const getInitialTheme = () => {
  const saved = localStorage.getItem('theme');
  if (saved) return saved; // 사용자가 직접 고른 설정이 가장 우선
  return systemDark.matches ? 'dark' : 'light'; // 보너스: 시스템 설정 감지
};
let theme = getInitialTheme();

const renderTheme = () => {
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === 'dark' ? '[LIGHT]' : '[DARK]';
};
themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', theme);
  renderTheme();
});
// 사용 중 OS 테마가 바뀌면 따라가되, 직접 고른 설정(저장값)이 있으면 무시한다
systemDark.addEventListener('change', ({ matches }) => {
  if (localStorage.getItem('theme')) return;
  theme = matches ? 'dark' : 'light';
  renderTheme();
});
renderTheme();

// ===== 2. 햄버거 메뉴 =====
const hamburger = $('#hamburger');
const navMenu = $('#navMenu');
const closeMenu = () => {
  navMenu.classList.remove('active');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', '메뉴 열기');
};
const openMenu = () => {
  navMenu.classList.add('active');
  hamburger.classList.add('active');
  hamburger.setAttribute('aria-expanded', 'true');
  hamburger.setAttribute('aria-label', '메뉴 닫기');
};
hamburger.addEventListener('click', () => {
  if (navMenu.classList.contains('active')) closeMenu();
  else openMenu();
});

document.addEventListener('pointerdown', (event) => {
  if (!navMenu.classList.contains('active')) return;
  if (navMenu.contains(event.target) || hamburger.contains(event.target)) return;
  closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navMenu.classList.contains('active')) {
    closeMenu();
    hamburger.focus();
  }
});

// ===== 3. 부드러운 스크롤 =====
$$('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = $(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
    closeMenu();
  });
});

// ===== 4. 스크롤: 네비 배경 & 맨 위로 버튼 =====
const header = $('#header');
const scrollTopBtn = $('#scrollTop');
const onScroll = () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > NAV_CHANGE_Y);
  scrollTopBtn.classList.toggle('show', y > SCROLL_TOP_Y);
};
window.addEventListener('scroll', onScroll, { passive: true });
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
onScroll();

// ===== 5. 스크롤 애니메이션 =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    target.classList.add('visible');
    observer.unobserve(target);
  });
}, { threshold: REVEAL_THRESHOLD });
const observeReveal = (elements) => elements.forEach((el) => observer.observe(el));
observeReveal($$('.reveal'));

// ===== 6. 글자 낙하 효과 (보너스: 한 글자씩 등장) =====
let charIndex = 0;
$$('.hero__line').forEach((line) => {
  const chars = [...line.dataset.text];
  line.textContent = '';
  chars.forEach((ch) => {
    const span = document.createElement('span');
    span.className = 'char';
    span.textContent = ch === ' ' ? '\u00A0' : ch;
    charIndex++;
    line.append(span);
  });
});

// ===== 6-2. 타이핑 효과 (보너스: 타자기처럼 한 글자씩) =====
const heroSub = $('.hero__sub');
const subText = heroSub.textContent.trim();
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const typeText = (typedEl, untypedEl, text, index = 0) => {
  typedEl.textContent = text.slice(0, index);
  untypedEl.textContent = text.slice(index); // 아직 안 나온 글자는 숨겨서 자리만 차지
  if (index < text.length) {
    setTimeout(() => typeText(typedEl, untypedEl, text, index + 1), 55);
  } else {
    heroSub.classList.remove('typing');
  }
};

if (!reduceMotion) {
  heroSub.innerHTML = '<span class="typed"></span><span class="untyped"></span>';
  heroSub.classList.add('typing');
  const [typedEl, untypedEl] = heroSub.children;
  setTimeout(() => typeText(typedEl, untypedEl, subText), charIndex * 90 + 600); // 낙하 효과가 끝난 뒤 시작
}

// ===== 7. Projects: API 호출 → status 상태 → 렌더링 =====
const projectState = { status: 'idle', repos: [], filter: 'All', errorMessage: '' };
const projectList = $('#projectList');
const projectStatus = $('#projectStatus');
const filters = $('#filters');

const escapeHTML = (str = '') =>
  str.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

const repoCard = ({ name, description, language, topics = [], stargazers_count, html_url, updated_at }) => {
  const tags = [...new Set([language, ...topics].filter(Boolean))].slice(0, 8);
  return `
  <article class="repo reveal">
    <div class="repo__bar"><span>${escapeHTML(name)}</span><span aria-hidden="true">[+]</span></div>
    <p class="repo__desc">${escapeHTML(description || '아직 설명이 없는 저장소입니다.')}</p>
    ${tags.length ? `<ul class="repo__tags" aria-label="사용 기술 및 주제">${tags.map((tag) => `<li>${escapeHTML(tag)}</li>`).join('')}</ul>` : ''}
    <ul class="repo__meta">
      <li>[${escapeHTML(language || 'ETC')}]</li>
      <li>[★ ${stargazers_count}]</li>
      <li>[${updated_at.slice(0, 10)}]</li>
    </ul>
    <a class="repo__link" href="${escapeHTML(html_url)}" target="_blank" rel="noopener">[저장소 열기]</a>
  </article>`;
};

const renderFilters = (repos, active) => {
  const languages = ['All', ...new Set(repos.map(({ language }) => language).filter(Boolean))];
  filters.innerHTML = languages
    .map((lang) => `<button type="button" class="filter ${lang === active ? 'active' : ''}" data-lang="${escapeHTML(lang)}">[${escapeHTML(lang)}]</button>`)
    .join('');
};

const renderProjects = () => {
  const { status, repos, filter, errorMessage } = projectState;
  projectStatus.innerHTML = '';
  projectList.innerHTML = '';
  filters.hidden = true;

  if (status === 'loading') {
    projectStatus.innerHTML = '<p class="status"><span class="spinner" aria-hidden="true"></span>로딩 중...</p>';
    return;
  }
  if (status === 'error') {
    projectStatus.innerHTML = `
      <p class="status status--error">프로젝트를 불러올 수 없습니다.</p>
      ${errorMessage ? `<p class="status">${errorMessage}</p>` : ''}
      <button type="button" class="btn" id="retryBtn">[ 다시 시도 ]</button>`;
    $('#retryBtn').addEventListener('click', fetchRepos);
    return;
  }
  if (repos.length === 0) {
    projectStatus.innerHTML = '<p class="status">표시할 프로젝트가 없습니다.</p>';
    return;
  }

  filters.hidden = false;
  renderFilters(repos, filter);
  const visibleRepos = filter === 'All' ? repos : repos.filter(({ language }) => language === filter);
  projectList.innerHTML = visibleRepos.map(repoCard).join('');
  observeReveal($$('.repo', projectList));
};

const setProjectState = (next) => {
  Object.assign(projectState, next);
  renderProjects();
};

// 필터 클릭 → filter 상태 → 목록 다시 그리기
filters.addEventListener('click', ({ target }) => {
  const button = target.closest('.filter');
  if (button) setProjectState({ filter: button.dataset.lang });
});

// 403/429 응답이 어떤 제한인지 구분해 사용자용 안내 문구를 만든다.
// - 기본 제한: X-RateLimit-Remaining이 0 → X-RateLimit-Reset(초 단위 시각)까지 대기
// - 보조 제한: 응답 메시지에 secondary rate limit → Retry-After(초)만큼 대기
// - 위 둘로 확인되지 않으면 빈 문자열(일반 API 오류로 표시)
const getRateLimitMessage = async (res) => {
  if (res.status !== 403 && res.status !== 429) return '';

  const remaining = res.headers.get('X-RateLimit-Remaining');
  const limit = res.headers.get('X-RateLimit-Limit');
  const reset = Number(res.headers.get('X-RateLimit-Reset'));
  const retryAfter = Number(res.headers.get('Retry-After'));

  let apiMessage = '';
  try {
    ({ message: apiMessage = '' } = await res.json());
  } catch {
    // 본문이 JSON이 아니면 헤더만으로 판단한다
  }

  const isSecondary = /secondary rate limit/i.test(apiMessage) || (retryAfter > 0 && remaining !== '0');
  if (isSecondary) {
    return retryAfter > 0
      ? `짧은 시간에 요청이 너무 많았습니다(보조 요청 제한). ${retryAfter}초 후에 다시 시도해 주세요.`
      : '짧은 시간에 요청이 너무 많았습니다(보조 요청 제한). 잠시 후 다시 시도해 주세요.';
  }

  if (remaining === '0' && reset > 0) {
    const resetDate = new Date(reset * 1000);
    const minutes = Math.max(1, Math.ceil((resetDate - Date.now()) / 60000));
    const time = resetDate.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
    return `GitHub API 요청 한도(시간당 ${limit || 60}회)를 모두 사용했습니다. 약 ${minutes}분 뒤(${time})에 다시 시도해 주세요.`;
  }

  return '';
};

const fetchRepos = async () => {
  setProjectState({ status: 'loading' });
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=30`);
    if (!res.ok) {
      const error = new Error(`HTTP ${res.status}`);
      error.status = res.status;
      error.userMessage = await getRateLimitMessage(res);
      throw error;
    }
    const data = await res.json();
    const repos = data.filter(({ fork }) => !fork);
    setProjectState({ status: 'success', repos, filter: 'All', errorMessage: '' });
  } catch (error) {
    console.error('GitHub API 오류:', error);
    setProjectState({ status: 'error', errorMessage: error.userMessage || '' });
  }
};
fetchRepos();

// ===== 8. 폼: 입력 → 유효성 상태 → 에러 메시지 =====
const form = $('#contactForm');
const formMessage = $('#formMessage');
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validators = {
  name: (value) => (value.trim() ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value.trim()) return '이메일을 입력해 주세요.';
    return EMAIL_REGEX.test(value.trim()) ? '' : '이메일 형식이 올바르지 않습니다. 예: name@example.com';
  },
  message: (value) => (value.trim() ? '' : '메시지를 입력해 주세요.'),
};

const validateField = (field) => {
  const input = form.elements[field];
  const error = validators[field](input.value);
  $(`#${field}Error`).textContent = error;
  input.classList.toggle('invalid', Boolean(error));
  input.setAttribute('aria-invalid', String(Boolean(error)));
  return !error;
};

form.addEventListener('input', ({ target }) => {
  if (validators[target.name]) validateField(target.name);
  formMessage.textContent = '';
});

const submitButton = $('button[type="submit"]', form);
const setFormStatus = (type, text) => {
  formMessage.className = `form__message ${type}`;
  formMessage.textContent = text;
};

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const isValid = Object.keys(validators).map(validateField).every(Boolean);
  if (!isValid) {
    setFormStatus('error', '> 표시된 칸을 확인해 주세요.');
    return;
  }

  // Formspree 주소를 아직 설정하지 않았다면 데모 동작(전송 없이 성공 메시지)
  if (FORMSPREE_URL.includes('여기에')) {
    console.warn('FORMSPREE_URL이 설정되지 않아 실제 전송 없이 성공 처리합니다.');
    setFormStatus('success', '> 메시지를 보냈습니다. 확인 후 답장 드릴게요.');
    form.reset();
    return;
  }

  submitButton.disabled = true;
  setFormStatus('', '> 전송 중...');
  try {
    const res = await fetch(FORMSPREE_URL, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    setFormStatus('success', '> 메시지를 보냈습니다. 확인 후 답장 드릴게요.');
    form.reset();
  } catch (error) {
    console.error('폼 전송 오류:', error);
    setFormStatus('error', '> 전송에 실패했습니다. 잠시 후 다시 시도해 주세요.');
  } finally {
    submitButton.disabled = false;
  }
});

// ===== 기타 =====
$('#year').textContent = new Date().getFullYear();
