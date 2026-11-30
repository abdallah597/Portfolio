/* ══════════════════
   NAVBAR
══════════════════ */
const navbar   = document.getElementById('navbar');
const menuBtn  = document.getElementById('menuBtn');
const menuIcon = document.getElementById('menuIcon');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('stuck', window.scrollY > 40);
  highlightNav();
});

menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuIcon.className = open ? 'fas fa-times' : 'fas fa-bars';
  document.body.style.overflow = open ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuIcon.className = 'fas fa-bars';
    document.body.style.overflow = '';
  });
});

function highlightNav() {
  const sections = document.querySelectorAll('section[id]');
  const y = window.scrollY + 120;
  sections.forEach(s => {
    const link = navLinks.querySelector(`a[href="#${s.id}"]`);
    if (!link) return;
    link.classList.toggle('active', y >= s.offsetTop && y < s.offsetTop + s.offsetHeight);
  });
}

/* ══════════════════
   PARTICLES
══════════════════ */
(function spawnParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = window.innerWidth < 600 ? 14 : 28;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 3 + 1.5;
    const left = Math.random() * 100;
    const delay = Math.random() * 20;
    const dur   = Math.random() * 20 + 15;
    const colors = ['rgba(124,95,247,', 'rgba(56,189,248,', 'rgba(168,85,247,'];
    const col = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${left}%;
      background:${col}0.6)};
      animation-delay:${delay}s;
      animation-duration:${dur}s;
    `;
    container.appendChild(p);
  }
})();

/* ══════════════════
   TYPED TEXT
══════════════════ */
const roles = ['AI Student', 'Coding Instructor', 'ML Enthusiast', 'NLP Developer', 'Data Analyst'];
let ri = 0, ci = 0, deleting = false;
const typeEl = document.getElementById('typeText');

function type() {
  if (!typeEl) return;
  const word = roles[ri];
  typeEl.textContent = deleting ? word.slice(0, --ci) : word.slice(0, ++ci);

  if (!deleting && ci === word.length) { setTimeout(() => { deleting = true; }, 2000); }
  else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }

  setTimeout(type, deleting ? 55 : 95);
}
setTimeout(type, 800);

/* ══════════════════
   SCROLL REVEAL
══════════════════ */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* Timeline items use same system but different class */
document.querySelectorAll('.tl-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = `opacity .6s ease ${el.style.getPropertyValue('--d') || '0s'}, transform .6s ease ${el.style.getPropertyValue('--d') || '0s'}`;
  revealObs.observe(el);
});

const tlObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.tl-item').forEach(el => tlObs.observe(el));

/* ══════════════════
   COUNTER ANIMATION
══════════════════ */
const counters = document.querySelectorAll('.count');
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el     = e.target;
    const target = parseFloat(el.dataset.to);
    const suffix = el.dataset.suffix || '';
    const isFloat= !!el.dataset.float;
    const dur    = 1400;
    const start  = performance.now();

    function tick(now) {
      const pct  = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - pct, 3);
      const val  = target * ease;
      el.textContent = (isFloat ? val.toFixed(1) : Math.floor(val)) + suffix;
      if (pct < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    countObs.unobserve(el);
  });
}, { threshold: 0.5 });

counters.forEach(c => countObs.observe(c));

/* ══════════════════
   CONTACT FORM
══════════════════ */
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name').trim();
    const email = data.get('email').trim();
    const subject = data.get('subject').trim();
    const message = data.get('message').trim();

    const emailSubject = subject || `Portfolio message from ${name}`;
    const emailBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:abdallah.sayed8888889@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<span>Opening Email App...</span> <i class="fas fa-envelope-open"></i>';
    btn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
    btn.style.boxShadow  = '0 8px 30px rgba(16,185,129,.35)';
    btn.disabled = true;
    window.location.href = mailto;
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.style.background = '';
      btn.style.boxShadow = '';
      btn.disabled = false;
      form.reset();
    }, 3500);
  });
}

/* ══════════════════
   SMOOTH CURSOR GLOW
══════════════════ */
if (window.innerWidth > 768) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position:fixed; pointer-events:none; z-index:0;
    width:500px; height:500px; border-radius:50%;
    background:radial-gradient(circle, rgba(124,95,247,0.055) 0%, transparent 70%);
    transform:translate(-50%,-50%);
    transition:none; will-change:left,top;
  `;
  document.body.appendChild(glow);

  let mx = 0, my = 0, gx = 0, gy = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  (function animGlow() {
    gx += (mx - gx) * 0.07;
    gy += (my - gy) * 0.07;
    glow.style.left = gx + 'px';
    glow.style.top  = gy + 'px';
    requestAnimationFrame(animGlow);
  })();
}
