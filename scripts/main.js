// Grin Table home v8 (from v7): quick banquet widget hands over to the banquet dialog; opening veil skip on input; reserve after careers, smoke reveals, enquiry popups, calendar.
document.documentElement.classList.add('js');
requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('is-loaded')));

// v7 opening veil: CSS runs it (about 2.4s). Any key, tap, click or wheel before the lift starts
// clears it at once so it never holds up keyboard or pointer use. It is aria-hidden and pointer-events:none.
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('has-veil')) return;
  const t0 = performance.now();
  const evs = ['keydown', 'pointerdown', 'wheel', 'touchstart', 'focusin'];
  const skip = () => {
    if (performance.now() - t0 < 2400) root.classList.add('veil-skip');
    evs.forEach(ev => removeEventListener(ev, skip, true));
  };
  evs.forEach(ev => addEventListener(ev, skip, { capture: true, passive: true }));
  setTimeout(() => evs.forEach(ev => removeEventListener(ev, skip, true)), 2500);
})();

const header = document.querySelector('[data-header]');
const heroPhoto = document.querySelector('.hero-photo');
const setHeader = () => {
  const menuOpen = document.querySelector('[data-menu-toggle]')?.getAttribute('aria-expanded') === 'true';
  const pastHero = heroPhoto
    ? heroPhoto.getBoundingClientRect().top <= -80
    : window.scrollY > 80;
  header.classList.toggle('is-scrolled', menuOpen || pastHero);
};
setHeader(); addEventListener('scroll', setHeader, { passive: true }); addEventListener('resize', setHeader, { passive: true });

const toggle = document.querySelector('[data-menu-toggle]');
const menu = document.querySelector('[data-mobile-menu]');
const setMenu = open => {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('.visually-hidden').textContent = open ? 'Close menu' : 'Open menu';
  menu.hidden = !open;
  document.body.style.overflow = open ? 'hidden' : '';
  setHeader();
  if (open) {
    const first = menu.querySelector('a, button');
    if (first) first.focus();
  }
};
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => {
  if (menu.hidden) return;
  if (e.key === 'Escape') { setMenu(false); toggle.focus(); return; }
  if (e.key !== 'Tab') return;
  const els = [...menu.querySelectorAll('a, button, [href], input, select, textarea')].filter(el => !el.disabled && el.offsetParent !== null);
  if (!els.length) return;
  const first = els[0], last = els[els.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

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
  const first = dlg.querySelector('input, select, textarea, button:not([data-close-dialog])');
  (first || dlg).focus({ preventScroll: true });
}
function closeDialog(dlg) {
  if (!dlg) return;
  const opener = dlg._opener;
  if (typeof dlg.close === 'function' && dlg.open) dlg.close();
  else dlg.removeAttribute('open');
  dlg.classList.remove('is-revealing');
  document.body.style.overflow = '';
  if (opener) setTimeout(() => opener.focus(), 0);
}
document.querySelectorAll('[data-open-dialog]').forEach(btn => {
  btn.addEventListener('click', () => openDialog(btn.getAttribute('data-open-dialog'), btn));
});
dialogs.forEach(dlg => {
  dlg.querySelectorAll('[data-close-dialog]').forEach(btn => btn.addEventListener('click', () => closeDialog(dlg)));
  dlg.addEventListener('click', e => { if (e.target === dlg) closeDialog(dlg); });
  dlg.addEventListener('cancel', e => { e.preventDefault(); closeDialog(dlg); });
  dlg.addEventListener('close', () => { const o = dlg._opener; if (o) setTimeout(() => o.focus(), 50); });
  dlg.addEventListener('keydown', e => {
    if (e.key !== 'Tab' || !dlg.open) return;
    const els = [...dlg.querySelectorAll('a, button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(el => !el.disabled && el.offsetParent !== null);
    if (!els.length) return;
    const first = els[0], last = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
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

// v8 quick banquet widget: front-end only. Validates, then carries the three answers into the full event form.
(() => {
  const f = document.querySelector('[data-bq]');
  if (!f) return;
  const status = f.querySelector('[data-bq-status]');
  f.addEventListener('submit', e => {
    e.preventDefault();
    const bad = [...f.querySelectorAll('[required]')].find(x => !x.value.trim() || !x.checkValidity());
    if (bad) {
      const lab = f.querySelector(`label[for="${bad.id}"]`)?.textContent.toLowerCase() || 'this field';
      status.textContent = bad.validationMessage && bad.value ? bad.validationMessage : `Please add the ${lab} so we can plan your event.`;
      bad.focus(); return;
    }
    status.textContent = 'Almost there. Add your name in the next step. Nothing is sent from this preview.';
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
    set('b-date', f.date.value); set('b-guests', f.guests.value); set('b-occasion', f.occasion.value);
    openDialog('banquet-dialog', f.querySelector('button[type=submit]'));
  });
})();


// ---- 8 Dec 2026 restructure: image slots, reviews carousel, placeholder links ----
// Image slots: a figure[data-slot][data-src] fills itself when that file exists in img/. No HTML edit needed.
(() => {
  document.querySelectorAll('figure[data-slot][data-src]').forEach(fig => {
    const probe = new Image();
    probe.onload = () => {
      const img = document.createElement('img');
      img.src = fig.dataset.src;
      img.alt = fig.dataset.alt || '';
      img.width = probe.naturalWidth; img.height = probe.naturalHeight;
      img.loading = 'lazy'; img.decoding = 'async';
      fig.replaceChildren(img);
      fig.classList.remove('ph');
      fig.classList.add('crisp', 'is-filled');
    };
    probe.src = fig.dataset.src;
  });
})();

// Links whose target page does not exist yet do not jump to the top.
document.querySelectorAll('[data-placeholder-link]').forEach(a => a.addEventListener('click', e => e.preventDefault()));

// Reviews carousel: scroll-snap track, prev/next, arrow keys, no autoplay.
(() => {
  const root = document.querySelector('[data-carousel]');
  if (!root) return;
  const track = root.querySelector('[data-rv-track]');
  const cards = [...track.children];
  const prev = root.querySelector('[data-rv-prev]');
  const next = root.querySelector('[data-rv-next]');
  const count = root.querySelector('[data-rv-count]');
  const bar = root.querySelector('[data-rv-progress]');
  const behavior = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
  const step = () => (cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth);
  const current = () => Math.min(cards.length - 1, Math.round(track.scrollLeft / step()));
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    const i = track.scrollLeft >= max - 2 ? cards.length - 1 : current();
    count.textContent = `Review ${i + 1} of ${cards.length}`;
    prev.setAttribute('aria-disabled', String(track.scrollLeft <= 2));
    next.setAttribute('aria-disabled', String(track.scrollLeft >= max - 2));
    if (bar) bar.style.transform = `scaleX(${max > 0 ? (0.12 + 0.88 * track.scrollLeft / max).toFixed(3) : 1})`;
  };
  const go = dir => track.scrollBy({ left: dir * step(), behavior: behavior() });
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    else if (e.key === 'Home') { e.preventDefault(); track.scrollTo({ left: 0, behavior: behavior() }); }
    else if (e.key === 'End') { e.preventDefault(); track.scrollTo({ left: track.scrollWidth, behavior: behavior() }); }
  });
  let t; track.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(update, 40); }, { passive: true });
  addEventListener('resize', update, { passive: true });
  update();
})();
