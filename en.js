/* cards lean slightly toward the pointer */
if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) document.addEventListener('pointermove', e => {
  const c = e.target.closest('.po,.ep,.nw'); if (!c) return;
  const r = c.getBoundingClientRect(), x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
  c.style.setProperty('--ry', `${(x - .5) * 5}deg`); c.style.setProperty('--rx', `${(.5 - y) * 4}deg`);
}, { passive: true });
const pl = document.querySelector('#pl'), box = pl.querySelector('div');
document.addEventListener('click', e => { const b = e.target.closest('[data-play]'); if (!b) return; pl.classList.toggle('wd', !!b.dataset.wide); box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.play}?autoplay=1&rel=0&hl=en" title="Jawla video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`; pl.showModal(); });
document.querySelector('#plx').onclick = () => pl.close();
pl.addEventListener('close', () => { box.innerHTML = ''; });
pl.addEventListener('click', e => { if (e.target === pl) pl.close(); });
