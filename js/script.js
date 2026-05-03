/* ===== CUSTOM CURSOR ===== */
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursor-ring');

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
  ring.style.left   = e.clientX + 'px';
  ring.style.top    = e.clientY + 'px';
});

document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width  = '16px';
    cursor.style.height = '16px';
    ring.style.width    = '52px';
    ring.style.height   = '52px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width  = '10px';
    cursor.style.height = '10px';
    ring.style.width    = '36px';
    ring.style.height   = '36px';
  });
});

/* ===== TYPING EFFECT ===== */
const roles = [
  'Software Engineer Intern',
  'Full Stack Developer',
  'REST API Designer',
  'DSA Enthusiast',
];
let ri = 0, ci = 0, deleting = false;
const typedEl = document.getElementById('typed-role');

function type() {
  const word = roles[ri];
  if (!deleting) {
    typedEl.textContent = word.slice(0, ++ci);
    if (ci === word.length) { deleting = true; setTimeout(type, 1600); return; }
  } else {
    typedEl.textContent = word.slice(0, --ci);
    if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
  }
  setTimeout(type, deleting ? 50 : 90);
}
type();

/* ===== SCROLL REVEAL ===== */
const revealEls = document.querySelectorAll('.reveal');
const observer  = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

/* ===== CONTACT FORM VALIDATION ===== */
const form = document.getElementById('contactForm');

function validate(id, errId, condition) {
  const el  = document.getElementById(id);
  const err = document.getElementById(errId);
  if (!condition(el.value)) {
    el.classList.add('error');
    err.classList.add('show');
    return false;
  }
  el.classList.remove('error');
  err.classList.remove('show');
  return true;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const v1 = validate('name',    'nameErr',    v => v.trim().length > 1);
  const v2 = validate('email',   'emailErr',   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
  const v3 = validate('subject', 'subjectErr', v => v.trim().length > 2);
  const v4 = validate('message', 'messageErr', v => v.trim().length >= 20);
  if (v1 && v2 && v3 && v4) {
    document.getElementById('formSuccess').classList.add('show');
    form.reset();
    setTimeout(() => document.getElementById('formSuccess').classList.remove('show'), 5000);
  }
});

/* Real-time validation feedback */
['name', 'email', 'subject', 'message'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => {
    document.getElementById(id).classList.remove('error');
  });
});
