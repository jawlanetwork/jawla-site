/* small helpers and the video player */
const SPORT = [
 {n:'1863',t:'من حانة لندنية إلى لعبة العالم',k:'كرة القدم',u:'sport-football-history.html'},
 {n:'1950',t:'سيلفرستون: اليوم الذي بدأت فيه الفورمولا 1',k:'فورمولا 1',u:'sport-f1-history.html'},
 {n:'13',t:'قاعدة وسلّة خوخ: كيف وُلدت كرة السلة',k:'كرة السلة',u:'sport-basketball-history.html'},
 {n:'40',t:'لماذا 15 و30 ثم 40؟ نقاط التنس ببساطة',k:'تنس',u:'sport-tennis-scoring.html'}
];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const PLAY = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>';

document.body.insertAdjacentHTML('beforeend', `<dialog id="pl" aria-label="مشغل الفيديو"><button type="button" id="plx">إغلاق</button><div></div></dialog>
<style>#pl{border:0;padding:0;background:none;margin:auto;max-width:none;max-height:none}#pl::backdrop{background:rgba(0,0,0,.86)}
#pl iframe{width:min(92vw,calc(84dvh*9/16));aspect-ratio:9/16;border:0;display:block;border-radius:14px;background:#000}
#plx{font:800 1rem Changa,sans-serif;display:block;margin:0 auto 10px;min-height:44px;padding:0 22px;border:0;border-radius:8px;background:#EFC235;color:#141414;cursor:pointer}#plx:hover{background:#fff}</style>`);
const play = id => { $('#pl div').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&hl=ar" title="فيديو جولة" allow="autoplay;encrypted-media;fullscreen" allowfullscreen></iframe>`; $('#pl').showModal(); };
$('#plx').onclick = () => $('#pl').close();
$('#pl').addEventListener('close', () => $('#pl div').innerHTML = '');
document.addEventListener('click', e => { const b = e.target.closest('[data-play]'); if (b && !b.dataset.moved) play(b.dataset.play); });

/* timed stories: fills the current bar, then moves on. Waits while the reader points at it, uses the keyboard on it, plays a video or leaves the tab */
function storyTimer(bars, area, ms, next) {
  let k = 0, last = 0, i = 0, hover = false, off = still;
  const paint = () => bars().forEach((b, n) => b.style.setProperty('--k', n < i ? 1 : n === i ? (still ? 1 : k) : 0));
  area.addEventListener('pointerenter', e => hover = e.pointerType === 'mouse'); area.addEventListener('pointerleave', () => hover = false);
  area.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') hover = true; }); addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') hover = false; }); addEventListener('pointercancel', () => hover = false);
  const loop = t => {
    const dt = Math.min(100, t - last); last = t;
    if (!off && !hover && !document.hidden && !$('dialog[open]') && !area.querySelector(':focus-visible')) { k += dt / ms; if (k >= 1) { k = 0; next(); } }
    paint(); requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  return { at(n) { if (n !== i) { i = n; k = 0; } paint(); }, toggle() { off = !off; return off; }, get off() { return off; } };
}
const PAUSE = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg>';
const wirePause = (b, t) => { const d = () => { b.innerHTML = t.off ? PLAY : PAUSE; b.setAttribute('aria-label', t.off ? 'تشغيل التنقل التلقائي' : 'إيقاف التنقل التلقائي'); }; b.onclick = () => { t.toggle(); d(); }; d(); };

/* numbers count up every time they come into view; the final value stays in the markup when motion is off */
function countUp(sel) {
  if (still) return;
  const io = new IntersectionObserver(es => es.forEach(({ target: el, isIntersecting }) => {
    const end = +el.dataset.n; cancelAnimationFrame(el.raf);
    if (!isIntersecting) { el.textContent = 0; return; }
    const t0 = performance.now(), ms = end > 100 ? 1700 : 1100;
    const step = t => {
      const k = Math.min(1, Math.max(0, (t - t0) / ms));
      el.textContent = Math.round(end * (1 - (1 - k) ** 3));
      if (k < 1) el.raf = requestAnimationFrame(step);
    };
    el.raf = requestAnimationFrame(step);
  }), { threshold: .35 });
  $$(sel).forEach(el => { el.dataset.n = el.textContent; el.style.minWidth = el.offsetWidth + 'px'; io.observe(el); });
}

const pick = (list, n) => list.forEach((e, i) => e.classList.toggle('on', i === n));
