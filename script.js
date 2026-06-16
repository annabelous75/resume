document.body.classList.add('js-enabled');

const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('[data-nav-links]');
const year = document.querySelector('#year');
const cursorGlow = document.querySelector('.cursor-glow');
const counters = document.querySelectorAll('[data-count]');
const revealItems = document.querySelectorAll('.reveal');

year.textContent = new Date().getFullYear();

navToggle.addEventListener('click', () => {
  const isOpen = document.body.classList.toggle('nav-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.addEventListener('click', (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    document.body.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

window.addEventListener('pointermove', (event) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

const animateCounter = (element) => {
  if (element.dataset.done) return;
  element.dataset.done = 'true';

  const target = Number(element.dataset.count);
  const duration = 1100;
  const start = performance.now();

  const tick = (time) => {
    const progress = Math.min((time - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = `${Math.round(target * eased)}${target >= 10 ? '+' : ''}`;

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
};

const revealElement = (element) => {
  element.classList.add('is-visible');
  element.querySelectorAll?.('[data-count]').forEach(animateCounter);
};

const isInViewport = (element) => {
  const rect = element.getBoundingClientRect();
  return rect.top < window.innerHeight * 0.95 && rect.bottom > 0;
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    revealElement(entry.target);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

revealItems.forEach((item) => observer.observe(item));

const revealVisibleItems = () => {
  revealItems.forEach((item) => {
    if (item.classList.contains('is-visible')) return;
    if (isInViewport(item)) revealElement(item);
  });
};

requestAnimationFrame(revealVisibleItems);
window.addEventListener('load', revealVisibleItems);
window.addEventListener('hashchange', () => requestAnimationFrame(revealVisibleItems));
setTimeout(revealVisibleItems, 250);
