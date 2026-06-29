// ==========================================================
// Portfolio interactions
// ==========================================================

document.getElementById('year').textContent = new Date().getFullYear();

// ----- Nav scroll state -----
const nav = document.querySelector('.nav');
const onScroll = () => {
  if (window.scrollY > 24) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ----- Mobile nav toggle -----
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ----- Experience tabs -----
const tabs = document.querySelectorAll('.exp-tab');
const panels = document.querySelectorAll('.exp-panel');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const idx = tab.dataset.tab;
    tabs.forEach(t => t.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.querySelector(`.exp-panel[data-panel="${idx}"]`).classList.add('active');
  });
});

// ----- Reveal-on-scroll -----
const revealTargets = document.querySelectorAll(
  '.section-title, .about-text, .about-photo, .skill-card, .experience-wrapper, .project-card, .contact-intro, .contact-title, .contact-text, .contact-info'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Stagger project + skill cards
      const delay = entry.target.classList.contains('project-card') || entry.target.classList.contains('skill-card')
        ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 80
        : 0;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

revealTargets.forEach(el => io.observe(el));

// ----- Smooth focus for anchor links (offset for fixed nav) -----
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ----- Subtle parallax tilt on code window -----
const codeWindow = document.querySelector('.code-window');
if (codeWindow && window.matchMedia('(hover: hover)').matches) {
  const wrap = codeWindow.parentElement;
  wrap.addEventListener('mousemove', (e) => {
    const r = wrap.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    codeWindow.style.transform = `translateY(-6px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  });
  wrap.addEventListener('mouseleave', () => {
    codeWindow.style.transform = '';
  });
}
