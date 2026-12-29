// Mobile menu
const nav = document.getElementById('nav');
document.getElementById('navToggle').addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Animated counters
const counters = document.querySelectorAll('.num');
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.count;
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const t = setInterval(() => {
      cur = Math.min(target, cur + step);
      el.textContent = cur.toLocaleString();
      if (cur === target) clearInterval(t);
    }, 25);
    countObs.unobserve(el);
  });
}, { threshold: .5 });
counters.forEach(c => countObs.observe(c));

// Scroll reveal
const revealEls = document.querySelectorAll('.card, .feature, .step, .testimonial, .mv, .gallery img, .section-head, .docs-box');
revealEls.forEach(el => el.classList.add('reveal'));
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); revObs.unobserve(e.target); } });
}, { threshold: .12 });
revealEls.forEach(el => revObs.observe(el));

// Active nav link on scroll
const links = [...nav.querySelectorAll('a[href^="#"]')];
const sections = links.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
window.addEventListener('scroll', () => {
  const y = window.scrollY + 120;
  let current = sections[0];
  sections.forEach(s => { if (s.offsetTop <= y) current = s; });
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current.id));
});

// Gallery lightbox
document.querySelectorAll('.gallery img').forEach(img => {
  img.addEventListener('click', () => {
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
    box.addEventListener('click', () => box.remove());
    document.body.appendChild(box);
  });
});
