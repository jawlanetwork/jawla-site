/* the sections behind the home page. Each one fills <main> from the data in site.js */
const main = $('main');
const title = (h, p) => `<div class="top"><h1>${h}</h1>${p ? `<p>${p}</p>` : ''}</div>`;
const grid = (list, f, cls = '') => `<div class="grid ${cls}">${list.map(f).join('')}</div>`;
const none = (t, u, b) => `<div class="none"><p>${t}</p><a class="b" href="${u}">${b}</a></div>`;

const PAGES = {
  /* politics, economy, misc: one picture, then every group of the section on the same page */
  section() {
    const s = SECT.find(x => x.id === PAGE), v = M.get(s.pic);
    main.innerHTML = `<section class="ban"><div class="pic"><img src="hero/${s.pic}.jpg" alt="${PIC[s.pic][0]}" ${pos(s.pic)}></div><small class="by">${PIC[s.pic][0]}<br>${credit(s.pic)}</small><div><h1><span class="strip" style="${torn(8)}">${s.h}</span></h1><p>${s.p}</p></div></section>
      <nav class="chips" aria-label="موضوعات ${s.h}">${s.g.map(g => `<a href="#${g.id}">${g.h}</a>`).join('')}</nav>
      ${s.g.map(g => `<section class="sec" id="${g.id}"><h2>${g.h}</h2>${grid(g.v, po)}</section>`).join('')}`;
    if (location.hash) document.fonts.ready.then(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  },

  episodes() {
    const all = V.filter(v => v[3]).map(v => v[0]); let topic = '', old = false;
    const topics = SECT.filter(i => i.v.some(x => M.get(x).long));
    main.innerHTML = title('الحلقات', 'قصص كاملة من البداية إلى النهاية.') + `<div class="chips" role="group" aria-label="الموضوع"><button type="button" data-t="" aria-pressed="true">الكل</button>${topics.map(i => `<button type="button" data-t="${i.id}" aria-pressed="false">${i.h}</button>`).join('')}</div>
      <div class="sort" role="group" aria-label="الترتيب"><button type="button" data-o="" aria-pressed="true">الأحدث</button><button type="button" data-o="1" aria-pressed="false">الأقدم</button><p role="status" id="cnt"></p></div><section class="sec" id="eps"></section>`;
    const draw = () => {
      const l = all.filter(i => !topic || SECT.find(x => x.id === topic).v.includes(i)); if (old) l.reverse();
      $('#eps').innerHTML = grid(l, ep, 'w'); $('#cnt').textContent = `عدد الحلقات: ${l.length}`;
      $$('[data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === topic)); $$('[data-o]').forEach(b => b.setAttribute('aria-pressed', !!b.dataset.o === old));
    };
    main.addEventListener('click', e => { const b = e.target.closest('[data-t],[data-o]'); if (!b) return; if ('t' in b.dataset) topic = b.dataset.t; else old = !!b.dataset.o; draw(); });
    draw();
  },

  sport() {
    const A = [
      ['تاريخ', [['football-history', '1863', 'من حانة لندنية إلى لعبة العالم', 'كيف تحوّلت لعبة بلا قانون موحّد إلى أكثر الرياضات متابعة.'], ['f1-history', '1950', 'اليوم الذي بدأت فيه الفورمولا 1', 'أول سباق في بطولة العالم، والرجل الذي حمل لقبها الأول.'], ['basketball-history', '13', 'قاعدة وسلّة خوخ: ولادة كرة السلة', 'مدرّس بحث عن لعبة شتوية لطلابه، فاخترع رياضة.'], ['tennis-history', '1877', 'أول بطولة في ويمبلدون', 'لعبة أرستقراطية فتحت أبوابها للمحترفين فتغيّر كل شيء.']]],
      ['ملاعب', [['lusail-stadium', '2022', 'لوسيل: ليلة تتويج ميسي', 'ملعب استلهم تصميمه من الفنار، واحتضن نهائيًا لا يُنسى.'], ['maracana-stadium', '1950', 'ماراكانا: الفرح وأكبر صدماته', 'في ريو دي جانيرو ملعب لا تُذكر كرة القدم دونه.'], ['wembley-stadium', '1923', 'ويمبلي: الملعب ذو القوس', 'من البرجين الشهيرين إلى قوس يُرى من أطراف لندن.']]],
      ['القوانين ببساطة', [['offside-rule', 'تسلل', 'متى يُحتسب ومتى لا؟', 'أكثر قوانين كرة القدم إثارة للجدل، دون تعقيد.'], ['tennis-scoring', '40', 'لماذا 15 و30 ثم 40؟', 'دليل قصير لمن يشاهد التنس أول مرة.']]]
    ];
    const [a, b, c, ...d] = NEWS;
    main.innerHTML = `<h1 class="hid">الرياضة</h1><a class="lead" href="article.html#${a.id}"><img src="photos/${a.img}.jpg" alt="" ${pos(a.img)}><div><em>${a.tag}</em><h2><span class="strip" style="${torn(8)}">${a.t}</span></h2><p>${a.p}</p><small>${a.day}</small></div></a>
      <section class="sec"><h2>آخر الأخبار</h2><div class="grid w c2 pair">${nw(b, 1) + nw(c, 1)}</div><div class="grid w c3">${d.map(s => nw(s)).join('')}</div></section>`
      + A.map(([h, l]) => `<section class="sec"><h2>${h}</h2><div class="grid w c${l.length}">${l.map(([f, n, t, p]) => `<a class="sp art" href="sport-${f}.html"><i class="${+n ? 'num' : ''}">${n}</i><h3>${t}</h3><span>${p}</span></a>`).join('')}</div></section>`).join('');
    document.fonts.ready.then(() => countUp('.sp i.num'));
  },

  article() {
    const draw = () => {
      const s = STORIES.find(x => x.id === document.body.dataset.id);
      if (!s) { main.innerHTML = title('المادة غير موجودة') + `<section class="sec">${none('ربما تغيّر الرابط.', 'sport.html', 'أخبار الرياضة')}</section>`; return; }
      const all = NEWS, at = all.indexOf(s), next = [...all.slice(at + 1), ...all.slice(0, at)].slice(0, 3);
      const fig = (n, cap) => `<figure><img src="photos/${n}.jpg" alt="" loading="lazy"><figcaption>${cap || PIC[n][0]} <small>${credit(n)}</small></figcaption></figure>`;
      document.title = `${s.t} | جولة`;
      main.innerHTML = `<article class="story"><div class="lead"><img src="photos/${s.img}.jpg" alt="${PIC[s.img][0]}" ${pos(s.img)}><div><a href="sport.html"><em>${s.tag}</em></a><h1 tabindex="-1"><span class="strip" style="${torn(8)}">${s.t}</span></h1><p>${s.p}</p><small>فريق جولة، ${s.day}</small></div></div>
        <p class="src">${PIC[s.img][0]} <small>${credit(s.img)}</small></p>
        ${s.facts ? `<dl class="facts">${s.facts.map(([n, t]) => `<div><dt>${t}</dt><dd>${n}</dd></div>`).join('')}</dl>` : ''}
        <div class="txt">${s.body.map(b => typeof b === 'string' ? `<p>${b}</p>` : b.h ? `<h2>${b.h}</h2>` : fig(b.img, b.cap)).join('')}</div></article>
        <section class="sec"><h2>اقرأ أيضًا</h2><div class="grid w c${next.length}">${next.map(x => nw(x)).join('')}</div></section>`;
    };
    addEventListener('hashchange', () => { draw(); scrollTo(0, 0); $('h1[tabindex]')?.focus({ preventScroll: true }); });
    draw();
  },

  credits() {
    main.innerHTML = title('مصادر الصور', 'من صوّر كل صورة كبيرة على الموقع، وبأي رخصة نستخدمها. قصصنا بعض الصور لتناسب الشاشة.') + `<section class="sec"><ul class="cred">${Object.entries(PIC).filter(([, p]) => p[2]).map(([k, p]) => `<li><b>${p[0]}</b><span>${credit(k)}</span></li>`).join('')}</ul><p>الصور والرسوم المكتوب تحتها «مولّدة بالذكاء الاصطناعي» صنعناها ببرنامج ChatGPT. مشاهد أغلفة الفيديوهات رمزية وصُنعت بالطريقة نفسها. لا نستخدم الصور المولّدة بديلًا عن صورة شخص حقيقي أو حدث حقيقي.</p></section>`;
  },

  play() {
    main.innerHTML = title('العب واختبر', 'خمسة أسئلة كل يوم، وأربع ألعاب سريعة.') + `<section class="round"><div><h2>جولة اليوم</h2><div id="ring"></div><p id="streak"></p></div><div id="qb"></div></section>
      <section class="sec"><h2>الألعاب</h2><div class="games"><div class="game" id="g-politics"></div><div class="game" id="g-penalty"></div><div class="game" id="g-sports"></div><div class="game" id="g-reaction"></div></div></section>`;
    /* same questions, same storage and same streak as the current site */
    const key = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const now = new Date(), y = new Date(now); y.setDate(y.getDate() - 1);
    const TODAY = key(now), YDAY = key(y), DAY = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
    const Q5 = BANK.map((g, n) => ({ q: g[(DAY + n) % g.length], order: [0, 1, 2].map(i => (i + DAY + n) % 3) }));
    let st = {}; try { st = JSON.parse(localStorage.getItem('jawla-round')) || {}; } catch { /* private mode */ }
    if (st.day !== TODAY) st = { day: TODAY, answers: [], streak: st.streak || 0, last: st.last || null };
    let step = st.answers.length, done = false;
    const draw = () => {
      const streak = st.last === TODAY || st.last === YDAY ? st.streak : 0, score = st.answers.filter(a => a === 0).length;
      $('#streak').textContent = streak ? `أيام متتالية: ${streak}` : 'ابدأ سلسلتك اليوم.';
      $('#ring').innerHTML = `<div class="pips">${Q5.map((_, i) => `<i class="${i < st.answers.length ? (st.answers[i] === 0 ? 'good' : 'bad') : i === step ? 'now' : ''}"></i>`).join('')}</div><b dir="ltr">${step >= 5 ? score : step + 1} / 5</b>`;
      if (step >= 5) { $('#qb').innerHTML = `<h3 tabindex="-1">${score === 5 ? 'جولة كاملة بلا خطأ.' : score >= 3 ? 'جولة قوية.' : 'حاول مرة أخرى غدًا.'}</h3><p>غدًا أسئلة مختلفة.</p>`; return; }
      const { q, order } = Q5[step], said = done ? st.answers[step] : null;
      $('#qb').innerHTML = `<h3>${q[1]}</h3>${order.map(i => `<button type="button" class="opt ${done && i === 0 ? 'good' : done && i === said ? 'bad' : ''}" data-a="${i}" ${done ? 'disabled' : ''}>${q[3][i]}${done && i === 0 ? '<small>الصحيح</small>' : done && i === said ? '<small>اختيارك</small>' : ''}</button>`).join('')}${done ? `<button type="button" class="b" data-next>${step === 4 ? 'اعرض النتيجة' : 'السؤال التالي'}</button>` : ''}`;
    };
    $('#qb').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.a) {
        st.answers[step] = +b.dataset.a; done = true;
        if (st.answers.length === 5 && st.last !== TODAY) { st.streak = st.last === YDAY ? st.streak + 1 : 1; st.last = TODAY; }
        keep('jawla-round', st); draw(); $('[data-next]').focus({ preventScroll: true });
      } else { step++; done = false; draw(); ($('#qb button') || $('#qb h3')).focus({ preventScroll: true }); }
    };
    draw();
  },

  channels() {
    const card = c => `<article class="chan">${ch(c)}<div><h3 dir="auto">${c[1]}</h3><p>${c[3]}</p><a class="b" href="https://www.youtube.com/@${c[0]}?sub_confirmation=1" target="_blank" rel="noopener" aria-label="اشترك في ${c[1]}">اشترك</a></div></article>`;
    main.innerHTML = title('قنواتنا', 'شبكة واحدة بالعربية والإنجليزية.') + `<section class="sec"><h2>بالعربية</h2><div class="grid c3">${CH.slice(0, 3).map(card).join('')}</div></section><section class="sec"><h2>بالإنجليزية</h2><div class="grid c3">${CH.slice(3).map(card).join('')}</div></section>`;
  },

  list() {
    const draw = () => {
      main.innerHTML = title('قائمتي', 'محفوظة على هذا الجهاز وحده، ولا تصل إلينا.') + `<section class="sec" id="saved"><h2>ما حفظته</h2>${mine.length ? grid(mine, any) : none('قائمتك فارغة. اضغط النجمة على أي فيديو لتحفظه هنا.', 'index.html', 'تصفح الفيديوهات')}</section>
        <section class="sec" id="history"><h2>سجل المشاهدة</h2>${seen.length ? `<button type="button" class="b ghost" id="clr">امسح السجل</button>${grid(seen, any)}` : none('لم تشاهد شيئًا بعد.', 'episodes.html', 'شاهد الحلقات')}</section>`;
    };
    main.addEventListener('click', e => { if (e.target.closest('#clr')) { seen = []; keep('jawla-seen', seen); draw(); } });
    addEventListener('jawla-change', draw); draw();
    if (location.hash === '#history') $('#history').scrollIntoView();
  }
};
PAGES[SECT.some(s => s.id === PAGE) ? 'section' : PAGE]();
