/* Jawla games: one per section. Questions come only from our own videos and articles. */
(() => {
  const $ = s => document.querySelector(s);
  const L = () => document.body.dataset.lang === 'en' ? 'en' : 'ar';
  const T = (a, e) => L() === 'ar' ? a : e;
  const store = {
    get: k => { try { return +localStorage.getItem(k) || 0; } catch { return 0; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } }
  };
  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

  /* [true?, arabic, english] */
  const SETS = {
    politics: [
      [true, 'صوّت مجلس النواب الأمريكي بأغلبية 415 مقابل 5 لكسر فيتو ترامب على قانون ملفات إبستين.', 'The US House voted 415 to 5 to override Trump\'s veto of the Epstein files law.'],
      [false, 'وصية وارن بافيت تترك لأولاده معظم ثروته.', 'Warren Buffett\'s will leaves most of his fortune to his children.'],
      [true, 'توقف المولد الرئيسي في مجمع فلسطين الصحي بعد نفاد الزيت والوقود، بحسب وزارة الصحة في غزة.', 'The main generator at the Palestine Medical Complex stopped for lack of oil and fuel, Gaza\'s health ministry says.'],
      [false, 'المفتشون الدوليون زاروا جبل الفأس في إيران أكثر من مرة.', 'International inspectors have visited Pickaxe Mountain in Iran several times.'],
      [true, 'المغرب عيّن لأول مرة سفيرة له في إسرائيل.', 'Morocco has appointed an ambassador to Israel for the first time.'],
      [false, 'الحدود بين الجزائر والمغرب مفتوحة أمام المسافرين منذ 2021.', 'The border between Algeria and Morocco has been open to travellers since 2021.'],
      [true, 'الشرطة في كاليفورنيا عثرت على رقائق إلكترونية مسروقة تقدَّر بأكثر من 200 مليون دولار.', 'Police in California found stolen chips estimated at more than 200 million dollars.']
    ],
    sports: [
      [true, 'كرة السلة بدأت بسلال خوخ وثلاث عشرة قاعدة.', 'Basketball began with peach baskets and thirteen rules.'],
      [true, 'أول سباق في بطولة العالم للفورمولا 1 أقيم في سيلفرستون عام 1950.', 'The first Formula 1 world championship race was held at Silverstone in 1950.'],
      [true, 'ملعب لوسيل شهد نهائي كأس العالم 2022.', 'Lusail Stadium hosted the 2022 World Cup final.'],
      [false, 'يُحتسب التسلل على اللاعب وهو في نصف ملعبه.', 'A player can be offside in their own half.'],
      [false, 'بدأت بطولة ويمبلدون بعد الحرب العالمية الثانية.', 'Wimbledon started after the Second World War.'],
      [true, 'ملعب ماراكانا في مدينة ريو دي جانيرو.', 'The Maracana stadium is in Rio de Janeiro.'],
      [false, 'كُتبت أولى قوانين كرة القدم الحديثة في مدريد.', 'The first laws of modern football were written in Madrid.']
    ]
  };

  /* true or false */
  function quiz(el, key) {
    const state = { list: shuffle(SETS[key]).slice(0, 5), i: 0, score: 0, said: null };
    const draw = () => {
      const q = state.list[state.i];
      el.innerHTML = `<h3>${key === 'sports' ? T('اختبار الرياضة', 'Sports check') : T('صح أم خطأ', 'True or false')}</h3>` + (q ? `
        <p class="count">${T('سؤال', 'Question')} ${state.i + 1} / 5</p>
        <p class="q">${q[L() === 'ar' ? 1 : 2]}</p>
        <div class="row">
          <button type="button" data-tf="1" ${state.said !== null ? 'disabled' : ''}>${T('صح', 'True')}</button>
          <button type="button" data-tf="0" ${state.said !== null ? 'disabled' : ''}>${T('خطأ', 'False')}</button>
        </div>
        <p class="say" role="status">${state.said === null ? '' : state.said === q[0] ? T('أحسنت، إجابة صحيحة.', 'Correct.') : T('ليست هذه. الجواب: ', 'Not quite. The answer is: ') + (q[0] ? T('صح', 'True') : T('خطأ', 'False'))}</p>
        ${state.said === null ? '' : `<button type="button" class="go" data-more>${T('التالي', 'Next')}</button>`}`
        : `<p class="big-n">${state.score} / 5</p><button type="button" class="go" data-again>${T('العب مرة أخرى', 'Play again')}</button>`);
    };
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.tf !== undefined) { state.said = b.dataset.tf === '1'; if (state.said === state.list[state.i][0]) state.score++; }
      else if (b.hasAttribute('data-more')) { state.i++; state.said = null; }
      else { state.list = shuffle(SETS[key]).slice(0, 5); state.i = 0; state.score = 0; state.said = null; }
      draw();
      el.querySelector('button:not(:disabled)')?.focus({ preventScroll: true });
    };
    draw();
  }

  /* penalty shootout */
  function penalty(el) {
    const names = () => [T('أعلى اليمين', 'top right'), T('أعلى الوسط', 'top middle'), T('أعلى اليسار', 'top left'), T('أسفل اليمين', 'bottom right'), T('أسفل الوسط', 'bottom middle'), T('أسفل اليسار', 'bottom left')];
    let shots = 0, goals = 0, busy = false;
    const draw = () => {
      el.innerHTML = `<h3>${T('ركلات الترجيح', 'Penalty shootout')}</h3>
        <p class="count">${T('اختر زاوية وسدّد. خمس ركلات.', 'Pick a corner and shoot. Five kicks.')}</p>
        <div class="goal">${names().map((n, i) => `<button type="button" data-z="${i}" aria-label="${T('سدّد ', 'Shoot ')}${n}"></button>`).join('')}<i class="keeper" aria-hidden="true"></i><i class="ball" aria-hidden="true"></i></div>
        <p class="say" role="status">${T('الأهداف', 'Goals')}: ${goals} / ${shots}</p>`;
    };
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-again')) { shots = goals = 0; draw(); return; }
      if (busy || shots >= 5) return;
      busy = true;
      const zone = +b.dataset.z, dive = Math.floor(Math.random() * 3), low = Math.random() < .5;
      const saved = zone % 3 === dive && ((zone > 2) === low || Math.random() < .35);
      const goal = b.parentElement, ball = goal.querySelector('.ball'), keeper = goal.querySelector('.keeper');
      const x = [16.6, 50, 83.4];
      /* the grid is mirrored in Arabic, so read the real position of the button */
      ball.style.left = ((b.offsetLeft + b.offsetWidth / 2) / goal.clientWidth * 100) + '%';
      ball.style.top = ((b.offsetTop + b.offsetHeight / 2) / goal.clientHeight * 100) + '%';
      keeper.style.left = x[L() === 'ar' ? 2 - dive : dive] + '%';
      keeper.style.top = low ? '72%' : '34%';
      shots++; if (!saved) goals++;
      el.querySelector('.say').textContent = (saved ? T('تصدّى الحارس!', 'Saved!') : T('هدف!', 'Goal!')) + ' ' + goals + ' / ' + shots;
      setTimeout(() => {
        busy = false;
        if (shots >= 5) el.querySelector('.say').insertAdjacentHTML('afterend', `<button type="button" class="go" data-again>${T('العب مرة أخرى', 'Play again')}</button>`);
        else { ball.removeAttribute('style'); keeper.removeAttribute('style'); }
      }, 900);
    };
    draw();
  }

  /* reaction lights */
  function reaction(el) {
    let phase = 'idle', t0 = 0, timers = [], msg = '';
    const best = () => store.get('jawla-reaction');
    const lamps = n => el.querySelectorAll('.lamps i').forEach((l, i) => l.classList.toggle('on', i < n));
    const draw = () => {
      el.innerHTML = `<h3>${T('تحدي سرعة الاستجابة', 'Reaction challenge')}</h3>
        <p class="count">${T('تضيء الأضواء الخمسة، وحين تنطفئ كلها اضغط فوراً.', 'Five lights come on. When they all go out, tap at once.')}</p>
        <div class="lamps" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        <button type="button" class="pad">${phase === 'idle' ? T('ابدأ', 'Start') : T('اضغط عند الانطفاء', 'Tap when they go out')}</button>
        <p class="say" role="status">${msg}${best() ? ' ' + T('أفضل رقم لك: ', 'Your best: ') + best() + T(' مللي ثانية', ' ms') : ''}</p>`;
    };
    const stop = () => { timers.forEach(clearTimeout); timers = []; };
    el.onclick = e => {
      if (!e.target.closest('.pad')) return;
      if (phase === 'idle') {
        phase = 'wait'; msg = ''; draw(); el.querySelector('.pad').focus({ preventScroll: true });
        for (let n = 1; n <= 5; n++) timers.push(setTimeout(lamps, n * 600, n));
        timers.push(setTimeout(() => { phase = 'go'; lamps(0); t0 = performance.now(); }, 3600 + Math.random() * 2400));
        return;
      }
      if (phase === 'wait') msg = T('استعجلت! انتظر انطفاء الأضواء.', 'Too early. Wait for the lights to go out.');
      else {
        const ms = Math.round(performance.now() - t0);
        if (!best() || ms < best()) store.set('jawla-reaction', ms);
        msg = T('زمنك: ', 'Your time: ') + ms + T(' مللي ثانية.', ' ms.');
      }
      stop(); phase = 'idle'; draw(); el.querySelector('.pad').focus({ preventScroll: true });
    };
    stop(); draw();
  }

  const games = () => {
    quiz($('#g-politics'), 'politics');
    penalty($('#g-penalty'));
    quiz($('#g-sports'), 'sports');
    reaction($('#g-reaction'));
  };
  games();
  let shown = L();
  new MutationObserver(() => { if (L() !== shown) { shown = L(); games(); } }).observe(document.body, { attributes: true, attributeFilter: ['data-lang'] });
})();
