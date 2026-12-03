// Grin Table home v3: compact header, mobile menu, date pickers, forms (mock), mobile action bar.
document.documentElement.classList.add('js');
requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('is-loaded')));

// Header: centred and tall at the top, one calm row after a short scroll (desktop)
const header = document.querySelector('[data-header]');
const setHeader = () => header.classList.toggle('is-compact', window.scrollY > 160);
setHeader(); addEventListener('scroll', setHeader, { passive: true });

// Mobile menu
const toggle = document.querySelector('[data-menu-toggle]');
const menu = document.querySelector('[data-mobile-menu]');
const setMenu = open => {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('.visually-hidden').textContent = open ? 'Close menu' : 'Open menu';
  menu.hidden = !open;
  document.body.style.overflow = open ? 'hidden' : '';
};
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); } });

// GT-006: mobile bar shows only after the hero Reserve button has scrolled off, and hides again over the Reserve section
const bar = document.querySelector('.action-bar');
const heroBtn = document.querySelector('[data-hero-reserve]');
const reserveSec = document.getElementById('reserve');
if (bar && heroBtn && 'IntersectionObserver' in window) {
  let heroGone = false, inReserve = false;
  const upd = () => bar.classList.toggle('is-visible', heroGone && !inReserve);
  new IntersectionObserver(([e]) => { heroGone = !e.isIntersecting && e.boundingClientRect.top < 0; upd(); }).observe(heroBtn);
  new IntersectionObserver(([e]) => { inReserve = e.isIntersecting; upd(); }, { threshold: 0.15 }).observe(reserveSec);
}

// GT-007: dates read day-first ("3 Apr 2027"); native calendar is opened from a button
const fmt = d => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
document.querySelectorAll('.date-wrap').forEach(w => {
  const text = w.querySelector('[data-date-text]'), nat = w.querySelector('[data-date-native]'), btn = w.querySelector('[data-date-open]');
  nat.min = new Date().toISOString().slice(0, 10);
  btn.addEventListener('click', () => { try { nat.showPicker(); } catch { text.focus(); } });
  nat.addEventListener('change', () => { if (nat.value) { text.value = fmt(new Date(nat.value + 'T00:00')); text.setCustomValidity(''); } });
  text.addEventListener('blur', () => {
    const t = text.value.trim(); if (!t) return;
    const d = new Date(t.replace(/(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/, '$3-$2-$1'));
    if (isNaN(d)) text.setCustomValidity('Use a date like 3 Apr 2027'); else { text.setCustomValidity(''); text.value = fmt(d); }
  });
});

// Forms: front-end mock, nothing is sent
function wire(form, statusSel, okMsg, askMsg) {
  if (!form) return;
  const status = form.querySelector(statusSel);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = [...form.querySelectorAll('[required]')].find(f => !f.value.trim() || !f.checkValidity());
    if (bad) {
      const lab = form.querySelector(`label[for="${bad.id}"]`)?.textContent.toLowerCase() || 'this field';
      status.textContent = askMsg(lab, bad); bad.focus(); return;
    }
    status.textContent = okMsg;
  });
}
wire(document.querySelector('[data-reserve]'), '[data-reserve-status]', 'This form doesn’t send a booking yet. Please call 095264 48899 to reserve a table.', (l, f) => f.validationMessage && f.value ? f.validationMessage : `Please add your ${l} so we can hold the table.`);
wire(document.querySelector('[data-booking]'), '[data-booking-status]', 'This form doesn’t send a request yet. Please call 095264 48899 to plan your event.', (l, f) => f.validationMessage && f.value ? f.validationMessage : `Please add the ${l} so we can plan your event.`);
