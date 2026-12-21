/* shared by every section: header, ticker, search, cards, list, history. Needs videos-ar.js (V) and shared.js */
const M = new Map(V.map(v => [v[0], { id: v[0], t: v[1], s: v[2], long: v[3] }]));
const mm = s => `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`;
const PAGE = document.body.dataset.page;
/* where the face or the subject sits in the large pictures */
const POS = { '3PIYqPD0ZNg': '50% 92%', f7VZ_jvoYoM: '50% 10%', '7KSPGv5qskc': '20% 8%', '1DwoGsXXBUA': '70% 10%', '3_VVOx43Z5I': '50% 12%', celtics: '50% 0', lamaa1: '50% 0', antonelli: '50% 8%', salma1: '50% 70%', seed1: '50% 25%', joshua: '50% 30%', barcelona: '50% 45%', hilal: '50% 60%' };
const pos = id => `style="object-position:${POS[id] || '50% 12%'}"`;
const credit = id => { const [, c, u] = PIC[id]; return u ? `تصوير: <a href="${u}" target="_blank" rel="noopener">${c}</a>` : c; };

/* the sections of the site. Every video belongs to exactly one group; the builder checks it */
const SECT = [
  { id: 'politics', h: 'سياسة', p: 'ما وراء القرار: من اتخذه، ولماذا، ومن يدفع ثمنه.', pic: 'tCs1uLFovRY', g: [
    ['gaza', 'غزة', 'IbkouJQuVMg GVMW-Gfn1yU k_66YO8hhx8 nSQS6Eher_c amZNlbIv5o4 XND-NsrWGK0 uAsRKuV0uaI vRac0QuXyMk 3PIYqPD0ZNg qajClf43QTI'],
    ['gulf', 'إيران والخليج', 't3GiiLcrd3I raY9P3ZlT3k xg-C-WZL0wM -XAPJFeG9B8 8CItKgRjOqE Bi0NGGcuKQg'],
    ['levant', 'سوريا ولبنان والعراق', 'FBvxUkaFVH4 MvER_Ds1-iM 6Leizw5mIF4 7KSPGv5qskc hoQcuk1CwEU W_MaHWS5R9A'],
    ['world', 'أمريكا والعالم', 'egPLQf35xUc waGrQPHuPpM 8Wso9dPgYXk KkFvGgN1GWg X_p2vmgn1PI _FqVU0U53eU ZKt6BP6C8mc'],
    ['eisenkot', 'آيزنكوت ونتنياهو', 'tCs1uLFovRY yTZPeSMKc90 Yot7VSkV66M vUj_NwBW0nU kRyJdojeXNs jED_l6HRayQ oQWCROdvl-c t1rrKhahdu4 EyiqEha-Xzk'],
    ['maghreb', 'الجزائر والمغرب', '2YklnSb2HYc UbAvDdeB4BE zosieHpV7TI 1DwoGsXXBUA']] },
  { id: 'economy', h: 'اقتصاد', p: 'المال والنفط والأسعار، وأثرها في بيتك.', pic: 'fOxyozoyk6Q', g: [
    ['money', 'المال والأعمال', 'F-t252ZWfII u830wA6NDNU'],
    ['prices', 'الأسعار والعملات', 'fOxyozoyk6Q f7VZ_jvoYoM Z52mz0f71kQ 8_TLukFtqVc He4DhbrbJG4'],
    ['energy', 'النفط والطاقة', 'sK3Gry2QYHk Jvv0kWZM4qE']] },
  { id: 'misc', h: 'منوعات', p: 'قصص غريبة وعلوم وتقنية وصحة.', pic: '3_VVOx43Z5I', g: [
    ['stories', 'قصص غريبة', '3_VVOx43Z5I xsMKIdsMmeQ 9QHDkyAQfUU IGcOW2vuINk'],
    ['science', 'علوم وصحة وتقنية', 'KjBkO2xdcuo cX5yygnUYlw LBuT_8w4wZs']] }
].map(s => { const g = s.g.map(([id, h, v]) => ({ id, h, v: v.split(' ') })); return { ...s, g, v: g.flatMap(x => x.v) }; });
const CH = [
  ['jawlanetwork', 'جولة الأخبار', '#EFC235', 'قصص الأخبار وخلفياتها', 1], ['jawlasports', 'جولة الرياضة', '#FF5A1F', 'التاريخ والملاعب والمباريات'], ['jawlagaming', 'جولة الألعاب', '#00D17A', 'تختيم وتجارب ألعاب'],
  ['jawlanetwork_en', 'Jawla News', '#EFC235', 'الأخبار بالإنجليزية'], ['jawlasports_en', 'Jawla Sports', '#FF5A1F', 'الرياضة بالإنجليزية'], ['jawlagaming_en', 'Jawla Gaming', '#00D17A', 'الألعاب بالإنجليزية']];
const NAV = [['index', 'الرئيسية'], ['politics', 'سياسة'], ['economy', 'اقتصاد'], ['misc', 'منوعات'], ['sport', 'رياضة'], ['channels', 'قنواتنا']];
const MORE = [['episodes.html', 'الحلقات الطويلة'], ['play.html', 'العب واختبر'], ['list.html', 'قائمتي'], ['list.html#history', 'سجل المشاهدة'], ['about.html', 'من نحن'], ['en.html', 'English'], ['credits.html', 'مصادر الصور'], ['privacy.html', 'الخصوصية'], ['terms.html', 'الشروط']];

/* ---------- frame of the page ---------- */
const here = p => p === PAGE ? 'aria-current="page"' : '';
const svg = (d, w = 24, s = 2.4) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="${s}" aria-hidden="true">${d}</svg>`;
$('main').insertAdjacentHTML('beforebegin', `<div class="ticker" role="region" aria-label="شريط الأخبار"><div id="tk"></div></div>
<header id="hd" class="${PAGE === 'index' ? '' : 'on'}">
<button type="button" class="ic" id="mb" aria-label="القائمة">${svg('<path d="M3 6h18M3 12h18M3 18h18"/>', 26)}</button>
<a class="logo" href="index.html"><img src="brand/logo-yellow.svg" alt="جولة، الصفحة الرئيسية"></a>
<nav aria-label="الأقسام">${NAV.map(([p, t]) => `<a href="${p}.html" ${here(p)}>${t}</a>`).join('')}
<details class="more"><summary ${['list', 'episodes', 'play'].includes(PAGE) ? 'aria-current="page"' : ''}>مزيد ${svg('<path d="m6 9 6 6 6-6"/>', 16, 3)}</summary><div>${MORE.map(([u, t]) => `<a href="${u}">${t}</a>`).join('')}</div></details></nav>
<button type="button" class="ic" id="sb" aria-label="البحث">${svg('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 6 6"/>')}</button>
<a class="b" href="https://www.youtube.com/@jawlanetwork?sub_confirmation=1" target="_blank" rel="noopener">اشترك<span> مجانًا</span></a></header>`);
$('main').insertAdjacentHTML('afterend', `<footer><img src="brand/logo-yellow.svg" alt="جولة"><span>© 2026</span><nav aria-label="روابط">${NAV.slice(1).map(([p, t]) => `<a href="${p}.html">${t}</a>`).join('')}<a href="about.html">من نحن</a><a href="en.html" lang="en">English</a><a href="privacy.html">الخصوصية</a><a href="terms.html">الشروط</a></nav></footer>
<dialog class="full" id="sd" aria-label="البحث"><div class="in"><form method="dialog"><input id="si" type="search" placeholder="ابحث عن شخص أو بلد أو قصة" aria-label="ابحث في فيديوهات جولة" autocomplete="off"><button class="b">إغلاق</button></form><p id="sm" role="status"></p><div class="res" id="sr"></div></div></dialog>
<dialog class="full" id="md" aria-label="القائمة"><div class="in"><form method="dialog"><button class="b">إغلاق</button></form><div class="mnu">${NAV.map(([p, t]) => `<a href="${p}.html" ${here(p)}>${t}</a>`).join('')}<a href="episodes.html" ${here('episodes')}>الحلقات الطويلة</a><a href="play.html" ${here('play')}>العب واختبر</a><a href="list.html">قائمتي</a><a href="list.html#history">سجل المشاهدة</a><a href="about.html">من نحن</a><a href="en.html" lang="en">English</a></div></div></dialog>`);
$('#mb').onclick = () => $('#md').showModal();
$$('.mnu a').forEach(a => a.addEventListener('click', () => $('#md').close()));
const more = $('.more');
document.addEventListener('click', e => { if (more.open && !e.target.closest('.more summary')) more.open = false; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && more.open) { more.open = false; $('summary', more).focus(); } });

/* ---------- cards ---------- */
/* torn paper, seeded so the page looks the same on every visit */
let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const torn = a => { const n = 18, p = []; for (let i = 0; i <= n; i++) p.push(`${i / n * 100}% ${rnd() * a}%`); for (let i = n; i >= 0; i--) p.push(`${i / n * 100}% ${100 - rnd() * a}%`); return `clip-path:polygon(${p})`; };
const saved = k => { try { return (JSON.parse(localStorage.getItem(k)) || []).filter(i => M.has(i)); } catch { return []; } };
const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };
let mine = saved('jawla-list'), seen = saved('jawla-seen');
const star = id => `<button type="button" class="fav" data-fav="${id}" aria-pressed="${mine.includes(id)}" aria-label="احفظ في قائمتي: ${M.get(id).t}">${'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="m12 2.8 2.9 5.9 6.5.9-4.7 4.6 1.1 6.4-5.8-3-5.8 3 1.1-6.4L2.6 9.6l6.5-.9z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>'}</button>`;
const po = id => `<div class="po"><button type="button" class="go" data-play="${id}" aria-label="شاهد: ${M.get(id).t}"><img class="im" src="poster/${id}.jpg" alt="" loading="lazy"></button>${star(id)}</div>`;
const ep = id => { const v = M.get(id); return `<div class="ep"><button type="button" class="go" data-play="${id}"><span class="th"><img src="wide/${id}.jpg" alt="" loading="lazy"></span><h3>${v.t}</h3><small>${mm(v.s)}</small></button>${star(id)}</div>`; };
const any = po;
const nw = (s, big) => `<a class="nw ${s.sec}" href="${s.id}.html"><span class="th"><img src="photos/${big ? '' : 's/'}${s.img}.jpg" alt="" loading="lazy"></span><em>${s.tag}</em><h3>${s.t}</h3>${big ? `<p>${s.p}</p>` : ''}<small>${s.day}</small></a>`;
const ch = ([h, n, c]) => `<a class="ch" aria-label="${n} على يوتيوب" style="--c:${c}" href="https://www.youtube.com/@${h}" target="_blank" rel="noopener"><img src="mark.svg?v=2" alt=""><span>${n}</span></a>`;

/* ---------- ticker: one section at a time, each behind a wide labelled break ---------- */
const TICK = [
  ['سياسة', 'IbkouJQuVMg t3GiiLcrd3I raY9P3ZlT3k FBvxUkaFVH4 egPLQf35xUc GVMW-Gfn1yU MvER_Ds1-iM 2YklnSb2HYc xg-C-WZL0wM 8Wso9dPgYXk'],
  ['رياضة', NEWS],
  ['اقتصاد', 'F-t252ZWfII u830wA6NDNU sK3Gry2QYHk Z52mz0f71kQ 8_TLukFtqVc'],
  ['منوعات', 'KjBkO2xdcuo IGcOW2vuINk 3_VVOx43Z5I cX5yygnUYlw 9QHDkyAQfUU']
];
const news = dup => {
  const off = dup ? 'tabindex="-1" aria-hidden="true"' : '';
  return TICK.map(([h, l]) => `<b ${dup ? 'aria-hidden="true"' : ''}><span>${h}</span></b>` + (typeof l === 'string' ? l.split(' ').map(i => `<button type="button" data-play="${i}" ${off}>${M.get(i).t}</button>`) : l.map(s => `<button type="button" data-go="${s.id}.html" ${off}>${s.t}</button>`)).join('')).join('');
};
{
  const tk = $('#tk'); tk.innerHTML = news(0) + news(1);
  /* begin with the first label at the right edge of the screen */
  document.fonts.ready.then(() => { const w = tk.offsetWidth / 2, s = w / 62; tk.style.animationDuration = s + 's'; tk.style.animationDelay = -s * Math.min(1, innerWidth / w) + 's'; });
}

/* ---------- search ---------- */
const norm = s => s.replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
const find = () => {
  const q = norm($('#si').value.trim()), all = V.map(v => v[0]), l = q ? all.filter(i => norm(M.get(i).t).includes(q)) : all.slice(0, 12);
  const st = q ? STORIES.filter(s => norm(s.t + s.p + s.tag).includes(q)) : [];
  $('#sr').innerHTML = st.map(s => nw(s)).join('') + l.map(any).join(''); $('#sm').textContent = !q ? 'الأحدث' : l.length + st.length ? `النتائج: ${l.length + st.length}` : 'لا نتيجة. جرّب اسم بلد أو شخص.';
};
$('#si').oninput = find;
$('#si').onkeydown = e => { if (e.key === 'Enter') e.preventDefault(); };
$('#sb').onclick = () => { $('#si').value = ''; find(); $('#sd').showModal(); $('#si').focus(); };

/* ---------- play, save, history ---------- */
addEventListener('click', e => {
  const p = e.target.closest('[data-play]'); if (!p) return;
  const id = p.dataset.play; $('#pl').classList.toggle('wd', !!M.get(id).long);
  seen = [id, ...seen.filter(i => i !== id)].slice(0, 40); keep('jawla-seen', seen); dispatchEvent(new Event('jawla-change'));
}, true);
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'), f = e.target.closest('[data-fav]');
  if (g) location.href = g.dataset.go;
  if (f) {
    const id = f.dataset.fav; mine = mine.includes(id) ? mine.filter(i => i !== id) : [id, ...mine];
    keep('jawla-list', mine); $$('[data-fav]').forEach(b => b.setAttribute('aria-pressed', mine.includes(b.dataset.fav))); dispatchEvent(new Event('jawla-change'));
  }
});

/* cards lean slightly toward the pointer */
if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) document.addEventListener('pointermove', e => {
  const c = e.target.closest('.po,.ep,.nw'); if (!c) return;
  const r = c.getBoundingClientRect(), x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
  c.style.setProperty('--ry', `${(x - .5) * 5}deg`); c.style.setProperty('--rx', `${(.5 - y) * 4}deg`);
}, { passive: true });
