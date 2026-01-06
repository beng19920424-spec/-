// 부드러운 스크롤 네비게이션
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 스크롤 시 헤더 스타일 변경
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
    } else {
        header.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// 카드 호버 효과 강화
const cards = document.querySelectorAll('.news-card, .info-card, .community-card, .event-card');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// 스크롤 애니메이션 관찰자
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 모든 섹션에 애니메이션 적용
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.6s ease-out';
    observer.observe(section);
});

// 버튼 클릭 효과
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        // 클릭 효과 생성
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// 동적 배경 효과 (히어로 섹션)
const hero = document.querySelector('.hero');
if (hero) {
    hero.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        hero.style.background = `
            linear-gradient(135deg,
                rgba(${26 + x * 20}, ${31 + y * 20}, ${46 + x * 30}, 1) 0%,
                rgba(10, 14, 26, 1) 100%)
        `;
    });
}

// 뉴스 카드 클릭 이벤트
const newsCards = document.querySelectorAll('.news-card');
newsCards.forEach(card => {
    card.addEventListener('click', function() {
        console.log('뉴스 카드 클릭:', this.querySelector('.news-title').textContent);
        // 실제 구현시 상세 페이지로 이동
    });
});

// 로그인/회원가입 버튼
const loginBtn = document.querySelector('.btn-login');
const signupBtn = document.querySelector('.btn-signup');

if (loginBtn) {
    loginBtn.addEventListener('click', () => {
        alert('로그인 페이지로 이동합니다.');
        // 실제 구현시 로그인 페이지로 이동
    });
}

if (signupBtn) {
    signupBtn.addEventListener('click', () => {
        alert('회원가입 페이지로 이동합니다.');
        // 실제 구현시 회원가입 페이지로 이동
    });
}

// 페이지 로드 애니메이션
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// 반응형 네비게이션 (모바일)
const createMobileMenu = () => {
    const nav = document.querySelector('.nav');
    const navList = document.querySelector('.nav-list');

    if (window.innerWidth <= 768) {
        if (!document.querySelector('.mobile-menu-toggle')) {
            const toggle = document.createElement('button');
            toggle.classList.add('mobile-menu-toggle');
            toggle.innerHTML = '☰';
            toggle.style.cssText = `
                display: block;
                background: transparent;
                border: 2px solid var(--accent-gold);
                color: var(--accent-gold);
                font-size: 1.5rem;
                padding: 0.5rem 1rem;
                cursor: pointer;
                border-radius: 4px;
            `;

            toggle.addEventListener('click', () => {
                navList.classList.toggle('active');
                if (navList.classList.contains('active')) {
                    navList.style.display = 'flex';
                } else {
                    navList.style.display = 'none';
                }
            });

            nav.insertBefore(toggle, navList);
        }
    }
};

window.addEventListener('resize', createMobileMenu);
createMobileMenu();

console.log('Game Portal 웹사이트가 로드되었습니다.');
