// HarunDesign_web — site interactions

document.getElementById('year').textContent = new Date().getFullYear();

/* ---- Mobile nav ---- */
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* ---- Active nav link on scroll ---- */
const sections = document.querySelectorAll('section[id], header[id]');
const links = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.id;
  });
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
});

/* ---- Scroll reveal ---- */
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

/* ---- Terminal boot-scan sequence (hero signature element) ---- */
const termLines = [
  { text: '$ initiating security scan...', cls: 'dim' },
  { text: '$ target: client-infrastructure.local', cls: 'dim' },
  { text: '[1/5] enumerating open ports.......... done', cls: '' },
  { text: '[2/5] fingerprinting services......... done', cls: '' },
  { text: '[3/5] checking known CVEs............. done', cls: '' },
  { text: '[4/5] testing auth boundaries.......... done', cls: '' },
  { text: '[5/5] compiling findings............... done', cls: '' },
  { text: '', cls: '' },
  { text: '> 3 critical, 7 medium, 12 low findings logged', cls: 'warn' },
  { text: '> full report compiled: HDW-REPORT-2026.pdf', cls: '' },
  { text: '', cls: '' },
  { text: 'STATUS: ACCESS GRANTED — operator verified.', cls: 'ok' },
  { text: 'Welcome. Let\'s secure your perimeter.', cls: 'ok' },
];

const termBody = document.getElementById('termBody');
let lineIndex = 0;

function typeLine() {
  if (lineIndex >= termLines.length) {
    // restart subtly after a pause, replacing cursor
    const oldCursor = termBody.querySelector('.cursor');
    if (oldCursor) oldCursor.remove();
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    termBody.appendChild(cursor);
    return;
  }
  const line = termLines[lineIndex];
  const lineEl = document.createElement('div');
  if (line.cls) lineEl.className = line.cls;
  termBody.appendChild(lineEl);

  let charIndex = 0;
  const speed = line.text.length === 0 ? 0 : 14;

  function typeChar() {
    if (charIndex < line.text.length) {
      lineEl.textContent += line.text[charIndex];
      charIndex++;
      setTimeout(typeChar, speed);
    } else {
      lineIndex++;
      setTimeout(typeLine, line.text.length === 0 ? 80 : 180);
    }
  }
  typeChar();
}
typeLine();

/* ---- Case file filter ---- */
const filterBtns = document.querySelectorAll('.case-filter button');
const caseCards = document.querySelectorAll('.case-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    caseCards.forEach(card => {
      const show = filter === 'all' || card.dataset.cat === filter;
      card.style.display = show ? '' : 'none';
    });
  });
});

/* ---- Contact form: client-side status messaging ---- */
const form = document.getElementById('contactForm');
if (form) {
  const status = document.createElement('p');
  status.className = 'form-status';
  form.appendChild(status);
  form.addEventListener('submit', () => {
    status.textContent = 'Sending...';
    status.classList.remove('ok');
  });
}
