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
