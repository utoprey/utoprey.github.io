// The small script in the head sets the initial palette before first paint.
const switcher = document.querySelector('.theme-switch');
const themeButtons = switcher.querySelectorAll('button');

function showTheme(mode) {
    applyTheme(mode);
    for (const button of themeButtons) {
        button.setAttribute('aria-pressed', String(button.dataset.mode === document.documentElement.dataset.mode));
    }
}

for (const button of themeButtons) {
    button.addEventListener('click', () => {
        const mode = button.dataset.mode;
        showTheme(mode);
        try {
            if (mode === 'system') localStorage.removeItem(themeKey);
            else localStorage.setItem(themeKey, mode);
        } catch {
            // The chosen theme still works on this page if storage is disabled.
        }
    });
}

showTheme(document.documentElement.dataset.mode);
switcher.hidden = false;
systemDark.addEventListener('change', () => {
    if (document.documentElement.dataset.mode === 'system') applyTheme('system');
});
window.addEventListener('storage', event => {
    if (event.key === themeKey || event.key === null) showTheme(event.newValue);
});

// Navigation enhances ordinary anchor links; all content is available without JS.
const header = document.querySelector('.header');
const sections = [...document.querySelectorAll('main > .page')];
const links = [...document.querySelectorAll('.nav-link')];
const progress = document.getElementById('scrollProgress');
const languages = document.querySelectorAll('.language-switch a, .site-footer a[lang], .site-footer a[href="/"]');
let scheduled = false;

function updateNavigation() {
    const offset = header.getBoundingClientRect().height + 24;
    let current = sections[0];
    for (const section of sections) {
        if (section.getBoundingClientRect().top <= offset) current = section;
    }
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    // The short contact section cannot reach the top on tall screens.
    if (distance > 0 && window.scrollY >= distance - 1) current = sections.at(-1);
    for (const link of links) {
        const active = link.hash === `#${current.id}`;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    }
    progress.style.transform = `scaleX(${distance > 0 ? window.scrollY / distance : 0})`;
    const target = document.getElementById(location.hash.slice(1));
    const visibleTarget = target && target.getBoundingClientRect().bottom > offset &&
        target.getBoundingClientRect().top < window.innerHeight;
    const destination = visibleTarget ? target : current;
    for (const link of languages) {
        const hash = destination.id === 'home' ? '' : '#' + destination.id;
        if (link.hash !== hash) link.hash = hash;
    }
    scheduled = false;
}

function scheduleUpdate() {
    if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(updateNavigation);
    }
}

window.addEventListener('scroll', scheduleUpdate, { passive: true });
window.addEventListener('resize', scheduleUpdate);
window.addEventListener('load', scheduleUpdate);
updateNavigation();
