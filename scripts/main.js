// Grin Table home v10 (8 Dec 2026): no table reservations; one Catering & Banquets enquiry; lazy muted video loops with pause; reviews carousel; calendar.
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

// Quick action bar: shows once the hero CTA has scrolled away, hides over the enquiry form.
const bar = document.querySelector('.action-bar');
const heroBtn = document.querySelector('[data-hero-cta]');
const enqForm = document.getElementById('enquiry');
if (bar && heroBtn && 'IntersectionObserver' in window) {
  let heroGone = false, inForm = false;
  const upd = () => bar.classList.toggle('is-visible', heroGone && !inForm);
  new IntersectionObserver(([e]) => { heroGone = !e.isIntersecting && e.boundingClientRect.top < 0; upd(); }).observe(heroBtn);
  if (enqForm) new IntersectionObserver(([e]) => { inForm = e.isIntersecting; upd(); }, { threshold: 0.1 }).observe(enqForm);
}
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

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

// Catering & Banquets enquiry: one form, a segmented choice reveals the matching fields. Front end only.
(() => {
  const f = document.querySelector('[data-enquiry]');
  if (!f) return;
  const status = f.querySelector('[data-enq-status]');
  const live = f.querySelector('[data-enq-live]');
  const submit = f.querySelector('[data-enq-submit]');
  const panels = [...f.querySelectorAll('[data-panel]')];
  const LABEL = { catering: 'Enquire for Catering', banquet: 'Enquire for Banquet Booking' };
  const setType = (t, announce) => {
    panels.forEach(p => {
      const on = p.dataset.panel === t;
      p.hidden = !on;
      p.querySelectorAll('input, select').forEach(el => { el.disabled = !on; });
    });
    submit.textContent = LABEL[t];
    status.textContent = '';
    if (announce) live.textContent = t === 'banquet' ? 'Showing banquet booking fields' : 'Showing catering fields';
  };
  f.querySelectorAll('input[name="type"]').forEach(r => r.addEventListener('change', () => r.checked && setType(r.value, true)));
  setType(f.querySelector('input[name="type"]:checked').value, false);
  const clearErr = el => { const p = document.getElementById(el.id + '-err'); if (p) { p.hidden = true; p.textContent = ''; } el.removeAttribute('aria-invalid'); };
  f.querySelectorAll('input, select').forEach(el => el.addEventListener('input', () => clearErr(el)));
  f.addEventListener('submit', e => {
    e.preventDefault();
    const req = [...f.querySelectorAll('[required]')].filter(el => !el.disabled);
    req.forEach(clearErr);
    const bad = req.filter(el => !el.value.trim() || !el.checkValidity());
    if (bad.length) {
      bad.forEach(el => {
        const lab = (f.querySelector(`label[for="${el.id}"]`)?.firstChild?.textContent || 'this field').trim().toLowerCase();
        const p = document.getElementById(el.id + '-err');
        el.setAttribute('aria-invalid', 'true');
        if (p) { p.textContent = el.value.trim() && el.validationMessage ? el.validationMessage : `Please add the ${lab}.`; p.hidden = false; }
      });
      status.textContent = `Please check ${bad.length === 1 ? 'one field' : bad.length + ' fields'}.`;
      bad[0].focus();
      return;
    }
    const t = f.querySelector('input[name="type"]:checked').value;
    status.innerHTML = `Thank you. This form doesn’t send yet, so please call <a href="tel:+919526448899">095264 48899</a> to ${t === 'banquet' ? 'book the banquet hall' : 'plan your catering'}.`;
  });
})();

// Video loops: load and play only in view, muted, with a visible pause button (WCAG 2.2.2).
// Reduced motion: poster only until the visitor presses play.
(() => {
  const figs = [...document.querySelectorAll('[data-video]')];
  if (!figs.length) return;
  figs.forEach(fig => {
    const v = fig.querySelector('video');
    const b = fig.querySelector('[data-video-toggle]');
    const label = b.querySelector('.visually-hidden');
    const name = v.getAttribute('aria-label');
    fig._userPaused = reduceMotion.matches;
    const load = () => { if (!v.src) { v.src = v.dataset.src; } };
    const sync = () => {
      const playing = !v.paused;
      b.setAttribute('aria-pressed', String(!playing));
      fig.classList.toggle('is-paused', !playing);
      label.textContent = (playing ? 'Pause video: ' : 'Play video: ') + name;
    };
    v.addEventListener('play', sync); v.addEventListener('pause', sync);
    b.addEventListener('click', () => {
      load();
      if (v.paused) { fig._userPaused = false; v.play().catch(() => {}); }
      else { fig._userPaused = true; v.pause(); }
    });
    fig._play = () => { if (fig._userPaused) return; load(); v.play().catch(() => {}); };
    fig._stop = () => { if (!v.paused) v.pause(); };
    sync();
  });
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => (e.isIntersecting ? e.target._play() : e.target._stop())), { rootMargin: '120px 0px', threshold: 0.2 });
  figs.forEach(f => io.observe(f));
})();

// Shared carousel (dishes, restaurant, catering photos, team, reviews): scroll-snap track, prev/next, arrow keys, no autoplay.
document.querySelectorAll('[data-carousel]').forEach(root => {
  const track = root.querySelector('[data-rv-track]');
  const slides = [...track.children];
  const prev = root.querySelector('[data-rv-prev]');
  const next = root.querySelector('[data-rv-next]');
  const count = root.querySelector('[data-rv-count]');
  const bar = root.querySelector('[data-rv-progress]');
  const noun = root.dataset.noun || 'Slide';
  const behavior = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
  const maxScroll = () => track.scrollWidth - track.clientWidth;
  const current = () => {
    let best = 0, d = Infinity;
    slides.forEach((c, i) => { const x = Math.abs(c.offsetLeft - track.scrollLeft); if (x < d) { d = x; best = i; } });
    return best;
  };
  const update = () => {
    const max = maxScroll();
    const i = track.scrollLeft >= max - 2 ? slides.length - 1 : current();
    count.textContent = `${noun} ${i + 1} of ${slides.length}`;
    prev.setAttribute('aria-disabled', String(track.scrollLeft <= 2));
    next.setAttribute('aria-disabled', String(track.scrollLeft >= max - 2));
    if (bar) bar.style.transform = `scaleX(${max > 0 ? (0.12 + 0.88 * track.scrollLeft / max).toFixed(3) : 1})`;
  };
  const goTo = i => track.scrollTo({ left: Math.min(slides[Math.max(0, Math.min(slides.length - 1, i))].offsetLeft, maxScroll()), behavior: behavior() });
  const go = dir => {
    const c = current();
    const atSlide = Math.abs(slides[c].offsetLeft - track.scrollLeft) < 4;
    goTo(dir > 0 ? c + 1 : (atSlide ? c - 1 : c));
  };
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
});

// Event videos carry sound: only one plays at a time.
(() => {
  const vs = [...document.querySelectorAll('video[data-evv]')];
  vs.forEach(v => v.addEventListener('play', () => vs.forEach(o => { if (o !== v && !o.paused) o.pause(); })));
})();

// Pause an event video as soon as it leaves view (slide scrolled away, or page scrolled past).
(() => {
  const vs = [...document.querySelectorAll('video[data-evv]')];
  if (!vs.length || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting && !e.target.paused) e.target.pause(); }), { threshold: 0.4 });
  vs.forEach(v => io.observe(v));
})();
