/* ==========================================================================
   BroRocks Studio — Interactive Behaviors
   Tactile feedback, debate preview cycling, navigation interactions.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // === NAVBAR SCROLL STATE ===
    const navbar = document.getElementById('navbar');
    const updateNavbar = () => {
        if (!navbar) return;
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();

    // === MOBILE NAVIGATION DRAWER ===
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            const isOpen = navLinks.classList.contains('open');
            hamburger.setAttribute('aria-expanded', isOpen);
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // === ACTIVE NAV LINK HIGHLIGHT ===
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links a');

    const updateActiveNav = () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', updateActiveNav, { passive: true });

    // === LIVE DEBATE PREVIEW ROTATION ===
    const titleA = document.getElementById('preview-title-a');
    const pctA = document.getElementById('preview-pct-a');
    const titleB = document.getElementById('preview-title-b');
    const pctB = document.getElementById('preview-pct-b');
    const optA = document.getElementById('preview-opt-a');
    const optB = document.getElementById('preview-opt-b');

    if (titleA && titleB && pctA && pctB && optA && optB) {
        const debateSets = [
            { a: 'Coffee', aPct: '63%', b: 'Tea', bPct: '37%', active: 'a' },
            { a: 'Dark Mode', aPct: '88%', b: 'Light Mode', bPct: '12%', active: 'a' },
            { a: 'Console', aPct: '46%', b: 'PC Master Race', bPct: '54%', active: 'b' },
            { a: 'Headphones', aPct: '79%', b: 'Speakers', bPct: '21%', active: 'a' },
            { a: 'Native Apps', aPct: '82%', b: 'Web Wrappers', bPct: '18%', active: 'a' },
        ];

        let currentIndex = 0;

        setInterval(() => {
            currentIndex = (currentIndex + 1) % debateSets.length;
            const item = debateSets[currentIndex];

            // Smooth cross-fade transition
            [titleA, pctA, titleB, pctB].forEach(el => el.style.opacity = '0.3');

            setTimeout(() => {
                titleA.textContent = item.a;
                pctA.textContent = item.aPct;
                titleB.textContent = item.b;
                pctB.textContent = item.bPct;

                if (item.active === 'a') {
                    optA.classList.add('option-active');
                    optB.classList.remove('option-active');
                } else {
                    optA.classList.remove('option-active');
                    optB.classList.add('option-active');
                }

                [titleA, pctA, titleB, pctB].forEach(el => el.style.opacity = '1');
            }, 180);
        }, 3600);
    }
});
