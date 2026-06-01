// ============================================
// 모바일 메뉴 토글
// ============================================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// 모바일 메뉴 링크 클릭 시 메뉴 닫기
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// ============================================
// 스티키 네비바 (스크롤 감지)
// ============================================
const navbar = document.querySelector('nav');
const scrollThreshold = 50;

window.addEventListener('scroll', () => {
  if (window.scrollY > scrollThreshold) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ============================================
// 부드러운 스크롤 (네비게이션)
// ============================================
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();

    const targetId = link.getAttribute('href').slice(1);
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

      // 활성 링크 업데이트
      updateActiveLink(targetId);
    }
  });
});

// ============================================
// 활성 네비게이션 링크 업데이트
// ============================================
function updateActiveLink(sectionId) {
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').slice(1) === sectionId) {
      link.classList.add('active');
    }
  });
}

// 스크롤 시 현재 섹션에 따라 네비게이션 업데이트
window.addEventListener('scroll', () => {
  let currentSection = '';

  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (window.scrollY >= sectionTop - 100) {
      currentSection = section.getAttribute('id');
    }
  });

  if (currentSection) {
    updateActiveLink(currentSection);
  }
});

// ============================================
// 스크롤 애니메이션 (Intersection Observer)
// ============================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// 섹션 관찰
const sections = document.querySelectorAll('section');
sections.forEach(section => {
  observer.observe(section);
});

// ============================================
// CTA 버튼 클릭 이벤트
// ============================================
const ctaButtons = document.querySelectorAll('[href="#projects"], [href="#contact"]');
ctaButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = btn.getAttribute('href').slice(1);
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ============================================
// 페이지 로드 애니메이션
// ============================================
window.addEventListener('load', () => {
  // 히어로 섹션의 텍스트 페이드인
  const heroH1 = document.querySelector('#home h1');
  const heroParagraph = document.querySelector('#home .gradient-text');
  const heroBio = document.querySelector('#home p:nth-of-type(2)');
  const heroButtons = document.querySelectorAll('#home .px-8');

  // 초기 상태
  heroH1.style.opacity = '0';
  heroH1.style.transform = 'translateY(20px)';
  heroParagraph.style.opacity = '0';
  heroParagraph.style.transform = 'translateY(20px)';
  heroBio.style.opacity = '0';
  heroBio.style.transform = 'translateY(20px)';
  heroButtons.forEach(btn => {
    btn.style.opacity = '0';
    btn.style.transform = 'translateY(20px)';
  });

  // 애니메이션 적용
  setTimeout(() => {
    heroH1.style.transition = 'all 0.6s ease';
    heroH1.style.opacity = '1';
    heroH1.style.transform = 'translateY(0)';

    heroParagraph.style.transition = 'all 0.6s ease 0.1s';
    heroParagraph.style.opacity = '1';
    heroParagraph.style.transform = 'translateY(0)';

    heroBio.style.transition = 'all 0.6s ease 0.2s';
    heroBio.style.opacity = '1';
    heroBio.style.transform = 'translateY(0)';

    heroButtons.forEach((btn, index) => {
      btn.style.transition = `all 0.6s ease ${0.3 + index * 0.1}s`;
      btn.style.opacity = '1';
      btn.style.transform = 'translateY(0)';
    });
  }, 100);
});

// ============================================
// 외부 링크 새 탭에서 열기
// ============================================
const externalLinks = document.querySelectorAll('a[target="_blank"]');
externalLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    if (!link.href || link.href === '#') {
      e.preventDefault();
      alert('아직 설정되지 않은 링크입니다. index.html을 수정해서 링크를 추가해주세요.');
    }
  });
});

// ============================================
// GitHub 및 데모 링크 클릭 이벤트
// ============================================
const projectLinks = document.querySelectorAll('[href="#"]');
projectLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    if (link.getAttribute('href') === '#') {
      e.preventDefault();
      alert('아직 설정되지 않은 링크입니다. index.html을 수정해서 실제 GitHub 또는 데모 URL로 교체해주세요.');
    }
  });
});

// ============================================
// 콘솔 환영 메시지
// ============================================
console.log('%c🎉 Welcome to My Portfolio!', 'color: #3b82f6; font-size: 20px; font-weight: bold;');
console.log('%cindex.html의 TODO 주석을 찾아 다음 정보를 교체하세요:', 'color: #8b5cf6; font-size: 14px;');
console.log('%c1. 이름\n2. 역할\n3. 자기소개\n4. 기술 스택\n5. 프로젝트 정보\n6. 이메일\n7. GitHub 주소', 'color: #10b981; font-size: 12px;');
