const menuButton = document.querySelector('.menu-toggle');
const header = document.querySelector('.site-header');
const nav = document.createElement('nav');
nav.className = 'mobile-nav';
nav.setAttribute('aria-label', 'Main navigation');
nav.innerHTML = '<a href="#work">Selected work <span>01</span></a><a href="#about">About <span>02</span></a><a href="#process">Process <span>03</span></a><a href="#contact">Start a project <span>↗</span></a>';
header.append(nav);

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('is-open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  nav.classList.remove('is-open');
  document.body.classList.remove('menu-open');
}));

const revealTargets = document.querySelectorAll('.intro-content, .services, .work-heading, .project, .work-note, .manifesto-copy, .process-layout, .contact-main');
revealTargets.forEach((item, index) => {
  item.classList.add('reveal');
  if (item.classList.contains('project')) item.style.transitionDelay = `${(index % 4) * 90}ms`;
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(item => observer.observe(item));
} else {
  revealTargets.forEach(item => item.classList.add('visible'));
}

const hero = document.querySelector('.hero');
if (window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  hero.addEventListener('pointermove', event => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    hero.style.setProperty('--pointer-x', `${x * 8}px`);
    hero.style.setProperty('--pointer-y', `${y * 8}px`);
  });
}
