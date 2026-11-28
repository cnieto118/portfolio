// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  const setMenuOpen = (open) => {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => {
    setMenuOpen(!links.classList.contains('open'));
  });

  links.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && links.classList.contains('open')) {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960 && links.classList.contains('open')) {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Reveal-on-scroll: tag the major sections and animate them in
const revealTargets = document.querySelectorAll(
  '.section .container > *, .hero-inner > *'
);
revealTargets.forEach((el) => el.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0, rootMargin: '0px 0px -40px 0px' }
  );
  revealTargets.forEach((el) => io.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('is-visible'));
}

// Highlight the navigation item for the section near the top of the viewport
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const navSections = [...navLinks]
  .map((link) => ({
    link,
    section: document.querySelector(link.getAttribute('href'))
  }))
  .filter(({ section }) => section);

let activeNavUpdatePending = false;

const updateActiveNav = () => {
  activeNavUpdatePending = false;
  const nav = document.querySelector('.nav');
  const marker = nav ? nav.offsetHeight + 40 : 108;
  let active = null;

  for (const item of navSections) {
    const rect = item.section.getBoundingClientRect();
    if (rect.top <= marker) active = item;
  }

  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1) {
    active = navSections[navSections.length - 1];
  }

  navLinks.forEach((link) => link.removeAttribute('aria-current'));
  if (active) active.link.setAttribute('aria-current', 'location');
};

const queueActiveNavUpdate = () => {
  if (activeNavUpdatePending) return;
  activeNavUpdatePending = true;
  window.requestAnimationFrame(updateActiveNav);
};

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((item) => item.removeAttribute('aria-current'));
    link.setAttribute('aria-current', 'location');
  });
});

window.addEventListener('scroll', queueActiveNavUpdate, { passive: true });
window.addEventListener('resize', queueActiveNavUpdate);
updateActiveNav();
