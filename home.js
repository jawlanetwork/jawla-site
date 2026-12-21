/* home page. Needs site.js */
const HERO = [
  ['fOxyozoyk6Q', 'مئة ألف ليرة', 'من ألفي دولار إلى سبعة', 'وضعها بائع في ظرف عام 2011. لم يلمسها أحد، وصارت تساوي بضعة دولارات.'],
  ['tCs1uLFovRY', 'من جندي', 'إلى رئيس حكومة', 'القصة الكاملة لغادي آيزنكوت، الرجل الذي أسقط نتنياهو.'],
  ['3_VVOx43Z5I', 'اختفى في البحر', 'لغز رئيس وزراء أستراليا', 'هارولد هولت اختفى في البحر، ولم يجدوه أبدًا.'],
  ['7KSPGv5qskc', 'اتفاق مع إسرائيل؟', 'الشرع يلمّح: ربما قريبًا', 'هل تنسحب إسرائيل من الأراضي السورية؟'],
  ['3PIYqPD0ZNg', 'مات من البرد', 'شتاء الخيام في غزة', 'رضيع فقد حياته في خيمة. من المسؤول؟'],
  ['KkFvGgN1GWg', 'ناكر للجميل؟', 'روبيو يهاجم زيلينسكي', 'هل تتخلى أمريكا عن أوكرانيا؟']
];
/* id, heading, kind, videos, page behind the heading */
const ROWS = [
  ['new', 'آخر ما نشرنا', 'po', 'fOxyozoyk6Q IbkouJQuVMg t3GiiLcrd3I raY9P3ZlT3k FBvxUkaFVH4 egPLQf35xUc GVMW-Gfn1yU 9QHDkyAQfUU KjBkO2xdcuo F-t252ZWfII MvER_Ds1-iM'],
  ...SECT.map(s => [s.id, s.h, 'po', (s.id === 'politics' ? ['xg-C-WZL0wM', '2YklnSb2HYc', 'waGrQPHuPpM', '-XAPJFeG9B8', '8Wso9dPgYXk', '7KSPGv5qskc', 'KkFvGgN1GWg', '8CItKgRjOqE', 'hoQcuk1CwEU', '1DwoGsXXBUA'] : s.v).join(' '), s.id + '.html']),
  ['news', 'رياضة', 'nw', '', 'sport.html'],
  ['who', 'من هو؟ قصص صنّاع القرار', 'po', 'tCs1uLFovRY 2YklnSb2HYc 3_VVOx43Z5I u830wA6NDNU vUj_NwBW0nU kRyJdojeXNs Yot7VSkV66M yTZPeSMKc90 xsMKIdsMmeQ'],
  ['long', 'الحلقات الطويلة', 'ep', V.filter(v => v[3]).map(v => v[0]).join(' '), 'episodes.html'],
  ['gaza', 'غزة: ما وراء الخبر', 'po', '3PIYqPD0ZNg IbkouJQuVMg nSQS6Eher_c GVMW-Gfn1yU vRac0QuXyMk amZNlbIv5o4 qajClf43QTI k_66YO8hhx8', 'politics.html#gaza'],
  ['sport', 'حكايات من الرياضة', 'sp', '', 'sport.html'],
  ['channels', 'قنواتنا', 'ch', '', 'channels.html'],
];
const sp = () => SPORT.map(s => `<a class="sp" href="${s.u}"><i>${s.n}</i><span>${s.t}</span></a>`).join('');
const chev = d => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="${d}"/></svg>`;
$('#rows').innerHTML = ROWS.map(([id, h, k, l, u]) => `<section class="row ${k === 'po' ? '' : 'wide'} ${k === 'ep' || k === 'nw' ? 'eps' : ''}" id="${id}"><h2>${u ? `<a href="${u}">${h}<small>عرض الكل</small></a>` : h}</h2><div class="rail">${k === 'ch' ? CH.map(ch).join('') : k === 'nw' ? NEWS.map(s => nw(s)).join('') : k === 'sp' ? sp() : l.split(' ').map(k === 'ep' ? ep : po).join('')}</div><button type="button" class="ar p" disabled aria-label="السابق في ${h}">${chev('m9 5 7 7-7 7')}</button><button type="button" class="ar n" aria-label="المزيد من ${h}">${chev('m15 5-7 7 7 7')}</button></section>`).join('');
$$('.row').forEach(s => {
  const r = $('.rail', s), n = $('.ar.n', s), p = $('.ar.p', s);
  const set = () => { const x = Math.abs(r.scrollLeft); p.disabled = x < 8; n.disabled = x > r.scrollWidth - r.clientWidth - 8; };
  const go = d => r.scrollBy({ left: d * r.clientWidth * .8, behavior: still ? 'auto' : 'smooth' });
  n.onclick = () => go(-1); p.onclick = () => go(1);
  r.addEventListener('scroll', set, { passive: true }); new ResizeObserver(set).observe(r);
});

/* hero: one picture dissolves into the next, the active dot fills with its time */
$('#hp').innerHTML = HERO.map(h => `<div class="s"><img class="amb" src="hero/${h[0]}.jpg" alt=""><div class="pic"><img src="hero/${h[0]}.jpg" alt="${PIC[h[0]][0]}" ${pos(h[0])}></div><small class="by">${PIC[h[0]][0]}<br>${credit(h[0])}</small></div>`).join('');
$('#hs').innerHTML = HERO.map((h, i) => `<div class="say"><h${i ? 2 : 1}>${h[1]}<br><span class="strip" style="${torn(8)}">${h[2]}</span></h${i ? 2 : 1}><p>${h[3]}</p><button type="button" class="b" data-play="${h[0]}">شاهد الآن</button></div>`).join('');
$('#dt').innerHTML = HERO.map((h, i) => `<button type="button" aria-label="القصة ${i + 1}: ${h[1]}"><i></i></button>`).join('') + '<button type="button" id="ps"></button>';
const dots = $$('#dt button:not(#ps)'); let at = 0, T;
const show = n => { at = (n + HERO.length) % HERO.length; pick($$('#hp .s'), at); pick($$('#hs .say'), at); dots.forEach((d, i) => i === at ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')); T?.at(at); };
show(0); T = storyTimer(() => dots, $('#hs'), 8000, () => show(at + 1)); T.at(0); wirePause($('#ps'), T);
dots.forEach((d, i) => d.onclick = () => show(i)); $('#nx').onclick = () => show(at + 1); $('#pv').onclick = () => show(at - 1);
let x0 = 0; $('#hero').addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
$('#hero').addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) show(at + (d > 0 ? 1 : -1)); });
new IntersectionObserver(([e]) => $('#hd').classList.toggle('on', !e.isIntersecting), { rootMargin: '20px 0px 0px' }).observe($('.ticker'));
document.fonts.ready.then(() => countUp('#sport i'));
