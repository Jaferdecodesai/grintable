// Grin Table home v6: reserve after careers, smoke reveals, enquiry popups, calendar.
document.documentElement.classList.add('js');
requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('is-loaded')));

const header = document.querySelector('[data-header]');
const setHeader = () => header.classList.toggle('is-compact', window.scrollY > 160);
setHeader(); addEventListener('scroll', setHeader, { passive: true });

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

const bar = document.querySelector('.action-bar');
const heroBtn = document.querySelector('[data-hero-reserve]');
const reserveSec = document.getElementById('reserve');
if (bar && heroBtn && 'IntersectionObserver' in window) {
  let heroGone = false, inReserve = false;
  const upd = () => bar.classList.toggle('is-visible', heroGone && !inReserve);
  new IntersectionObserver(([e]) => { heroGone = !e.isIntersecting && e.boundingClientRect.top < 0; upd(); }).observe(heroBtn);
  new IntersectionObserver(([e]) => { inReserve = e.isIntersecting; upd(); }, { threshold: 0.15 }).observe(reserveSec);
}

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

function replay(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
  clearTimeout(el._smokeTimer);
  el._smokeTimer = setTimeout(() => el.classList.remove(cls), 1500);
}

function revealReserve() {
  if (!reserveSec) return;
  reserveSec.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'center' });
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    replay(reserveSec, 'is-revealing');
    const focusTarget = reserveSec.querySelector('input, select, button');
    if (focusTarget) focusTarget.focus({ preventScroll: true });
  };
  if (reduceMotion.matches) { start(); return; }
  addEventListener('scrollend', start, { once: true });
  setTimeout(start, 800);
}

document.querySelectorAll('a[href="#reserve"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    if (!menu.hidden) setMenu(false);
    revealReserve();
    history.replaceState(null, '', '#reserve');
  });
});

const dialogs = [...document.querySelectorAll('dialog.smoke-dialog')];
function openDialog(id, opener) {
  const dlg = document.getElementById(id);
  if (!dlg) return;
  dlg._opener = opener || null;
  if (typeof dlg.showModal === 'function') dlg.showModal();
  else dlg.setAttribute('open', '');
  replay(dlg, 'is-revealing');
  document.body.style.overflow = 'hidden';
  dlg.setAttribute('tabindex', '-1');
  dlg.focus({ preventScroll: true });
}
function closeDialog(dlg) {
  if (!dlg) return;
  if (typeof dlg.close === 'function' && dlg.open) dlg.close();
  else dlg.removeAttribute('open');
  dlg.classList.remove('is-revealing');
  document.body.style.overflow = '';
  if (dlg._opener) dlg._opener.focus();
}
document.querySelectorAll('[data-open-dialog]').forEach(btn => {
  btn.addEventListener('click', () => openDialog(btn.getAttribute('data-open-dialog'), btn));
});
dialogs.forEach(dlg => {
  dlg.querySelectorAll('[data-close-dialog]').forEach(btn => btn.addEventListener('click', () => closeDialog(dlg)));
  dlg.addEventListener('click', e => { if (e.target === dlg) closeDialog(dlg); });
  dlg.addEventListener('cancel', e => { e.preventDefault(); closeDialog(dlg); });
});

// Calendar: a visible month grid for every date field.
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DOW = ['Mo','Tu','We','Th','Fr','Sa','Su'];
const fmt = d => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const startOfDay = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const today = startOfDay(new Date());

function closeAllCalendars(except) {
  document.querySelectorAll('.cal').forEach(c => { if (c !== except) c.hidden = true; });
  document.querySelectorAll('[data-date-open]').forEach(b => {
    const wrap = b.closest('.date-wrap');
    const cal = wrap && wrap.querySelector('.cal');
    b.setAttribute('aria-expanded', cal && !cal.hidden ? 'true' : 'false');
  });
}

document.querySelectorAll('.date-wrap').forEach(w => {
  const text = w.querySelector('[data-date-text]');
  const btn = w.querySelector('[data-date-open]');
  const cal = document.createElement('div');
  cal.className = 'cal';
  cal.hidden = true;
  cal.setAttribute('role', 'dialog');
  cal.setAttribute('aria-label', 'Choose a date');
  w.appendChild(cal);
  btn.setAttribute('aria-haspopup', 'dialog');
  btn.setAttribute('aria-expanded', 'false');

  let view = new Date(today.getFullYear(), today.getMonth(), 1);
  let selected = null;

  const parseText = () => {
    const t = text.value.trim();
    if (!t) return null;
    const d = new Date(t.replace(/(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/, '$3-$2-$1'));
    return isNaN(d) ? null : startOfDay(d);
  };

  function render() {
    const y = view.getFullYear();
    const m = view.getMonth();
    const first = new Date(y, m, 1);
    const offset = (first.getDay() + 6) % 7; // Monday first
    const days = new Date(y, m + 1, 0).getDate();
    const prevDisabled = y === today.getFullYear() && m === today.getMonth();
    let cells = DOW.map(d => `<span class="cal-dow">${d}</span>`).join('');
    for (let i = 0; i < offset; i++) cells += '<span class="cal-day is-empty"></span>';
    for (let day = 1; day <= days; day++) {
      const date = new Date(y, m, day);
      const disabled = date < today;
      const isSel = selected && date.getTime() === selected.getTime();
      cells += `<button type="button" class="cal-day" data-day="${day}" ${disabled ? 'disabled' : ''} aria-selected="${isSel ? 'true' : 'false'}" aria-label="${fmt(date)}">${day}</button>`;
    }
    cal.innerHTML = `
      <div class="cal-head">
        <button type="button" class="cal-nav" data-cal-prev aria-label="Previous month" ${prevDisabled ? 'disabled' : ''}>‹</button>
        <p class="cal-month">${MONTHS[m]} ${y}</p>
        <button type="button" class="cal-nav" data-cal-next aria-label="Next month">›</button>
      </div>
      <div class="cal-grid">${cells}</div>`;
  }

  function openCal() {
    selected = parseText();
    const base = selected && selected >= today ? selected : today;
    view = new Date(base.getFullYear(), base.getMonth(), 1);
    render();
    closeAllCalendars(cal);
    cal.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    placeCal();
  }

  function placeCal() {
    cal.classList.remove('is-aside');
    cal.style.left = '';
    cal.style.top = '';
    const dlg = w.closest('dialog.smoke-dialog');
    if (!dlg || window.innerWidth < 1080) return;
    const panel = dlg.querySelector('.smoke-dialog-panel');
    const pr = panel.getBoundingClientRect();
    const field = w.getBoundingClientRect();
    cal.classList.add('is-aside');
    const calW = cal.offsetWidth || 300;
    let left = pr.right + 16;
    if (left + calW > window.innerWidth - 12) left = Math.max(12, pr.left - calW - 16);
    let top = field.top;
    const calH = cal.offsetHeight || 320;
    if (top + calH > window.innerHeight - 12) top = Math.max(12, window.innerHeight - calH - 12);
    cal.style.left = left + 'px';
    cal.style.top = top + 'px';
  }

  btn.addEventListener('click', e => {
    e.preventDefault();
    if (cal.hidden) openCal();
    else { cal.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
  });
  text.addEventListener('click', () => { if (cal.hidden) openCal(); });
  text.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'Enter') { e.preventDefault(); openCal(); }
  });

  cal.addEventListener('click', e => {
    const prev = e.target.closest('[data-cal-prev]');
    const next = e.target.closest('[data-cal-next]');
    const dayBtn = e.target.closest('[data-day]');
    if (prev && !prev.disabled) {
      view = new Date(view.getFullYear(), view.getMonth() - 1, 1);
      render();
    } else if (next) {
      view = new Date(view.getFullYear(), view.getMonth() + 1, 1);
      render();
    } else if (dayBtn && !dayBtn.disabled) {
      selected = new Date(view.getFullYear(), view.getMonth(), Number(dayBtn.dataset.day));
      text.value = fmt(selected);
      text.setCustomValidity('');
      cal.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      text.focus();
    }
  });

  text.addEventListener('blur', () => {
    const t = text.value.trim(); if (!t) return;
    const d = parseText();
    if (!d) text.setCustomValidity('Use a date like 3 Apr 2027');
    else { text.setCustomValidity(''); text.value = fmt(d); }
  });
});

document.addEventListener('click', e => {
  if (!e.target.closest('.date-wrap')) closeAllCalendars();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeAllCalendars();
});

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
wire(document.querySelector('[data-catering]'), '[data-catering-status]', 'This form doesn’t send a request yet. Please call 095264 48899 to enquire about catering.', (l, f) => f.validationMessage && f.value ? f.validationMessage : `Please add the ${l} so we can plan your catering.`);
