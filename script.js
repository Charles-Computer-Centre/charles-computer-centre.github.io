{
  // ---- Sample content: replace with the institute's real details ----
  const courses = [
    {id:'adca', fee:'₹3,600', name:'ADCA', tone:'#2f6fe0', bg:'#e8f0fe', desc:'Advanced Diploma in Computer Applications. Computer fundamentals, MS Office, internet, accounting basics and programming, finished with hands-on projects.',
     icon:'<path d="M6 16l18-8 18 8-18 8z" fill="currentColor" opacity=".25"/><path d="M6 16l18-8 18 8-18 8z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M13 20v9c0 3 5 6 11 6s11-3 11-6v-9" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M42 16v12" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="42" cy="31" r="2.5" fill="currentColor"/>'},
    {id:'dca', fee:'₹2,500', name:'DCA', tone:'#14a06b', bg:'#e6f7ef', desc:'Diploma in Computer Applications. Learn MS Office, internet, email and the core computer skills every job asks for. No experience needed.',
     icon:'<rect x="7" y="9" width="34" height="23" rx="3" fill="currentColor" opacity=".2"/><rect x="7" y="9" width="34" height="23" rx="3" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M16 18h16M16 24h10" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M18 39h12M24 32v7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>'},
    {id:'typing', fee:'₹400', name:'Typing', tone:'#e08a00', bg:'#fff3df', desc:'Touch typing in Hindi and English. Type faster and more accurately without looking at the keys. Great for clerk, data entry and government typing tests.',
     icon:'<rect x="5" y="13" width="38" height="22" rx="4" fill="currentColor" opacity=".2"/><rect x="5" y="13" width="38" height="22" rx="4" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M11 20h2M17 20h2M23 20h2M29 20h2M35 20h2M11 25h2M17 25h2M23 25h2M29 25h2M35 25h2M15 30h18" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>'},
    {id:'tally', fee:'₹1,500', name:'TallyPrime', tone:'#e0473f', bg:'#fdeaea', desc:'Accounting with TallyPrime and GST. Vouchers, inventory, GST returns and payroll, practised with real business examples so you are ready for an accounts job.',
     icon:'<rect x="10" y="6" width="28" height="36" rx="4" fill="currentColor" opacity=".2"/><rect x="10" y="6" width="28" height="36" rx="4" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="15" y="11" width="18" height="7" rx="1.5" fill="currentColor"/><g fill="currentColor"><circle cx="17" cy="25" r="2"/><circle cx="24" cy="25" r="2"/><circle cx="31" cy="25" r="2"/><circle cx="17" cy="32" r="2"/><circle cx="24" cy="32" r="2"/><circle cx="31" cy="32" r="2"/></g>'},
    {id:'web', fee:'₹10,000', name:'Web Development', tone:'#d98a00', bg:'#fff4e0', desc:'Build real websites from scratch. HTML, CSS and JavaScript for the front end, plus back-end basics, with projects you can show to employers.',
     icon:'<rect x="5" y="10" width="38" height="26" rx="3" fill="currentColor" opacity=".2"/><rect x="5" y="10" width="38" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M19 18l-5 5 5 5M29 18l5 5-5 5M26 16l-4 14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 40h20" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>'}
  ];
  const batches = [
    ['Early morning','7:00 – 9:00 AM','Mon – Sat','College students, job seekers'],
    ['Morning','9:00 – 11:00 AM','Mon – Sat','Homemakers, beginners'],
    ['Afternoon','2:00 – 4:00 PM','Mon – Sat','School students after class'],
    ['Evening','5:00 – 7:00 PM','Mon – Sat','Working professionals'],
    ['Weekend','10:00 AM – 1:00 PM','Sat & Sun','Anyone with a weekday job']
  ];
  const why = [
    ['One student, one computer','Every student gets their own system for the whole class, so you practise instead of watching.','<rect x="6" y="8" width="32" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M16 38h12M22 30v8" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="22" cy="19" r="4" class="ac"/>'],
    ['Small batches','Limited seats per batch so the trainer can help each student personally.','<circle cx="14" cy="16" r="5" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="30" cy="16" r="5" class="ac"/><path d="M5 36c1-7 5-10 9-10s8 3 9 10M21 36c1-7 5-10 9-10s8 3 9 10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'],
    ['Learn by doing','Each lesson ends with a real task: a bill in Tally, a budget in Excel, a page on the web.','<path d="M8 32l10-10 6 6 12-14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="36" cy="14" r="4" class="ac"/>'],
    ['Flexible timings','Morning, afternoon, evening and weekend batches to fit school, college or work.','<circle cx="22" cy="22" r="15" fill="none" stroke="currentColor" stroke-width="3"/><path d="M22 13v9l6 4" class="acs" stroke-width="3" stroke-linecap="round" fill="none"/>'],
    ['Certificate on completion','Receive a course certificate after passing the final test and project.','<rect x="7" y="7" width="30" height="22" rx="2" fill="none" stroke="currentColor" stroke-width="3"/><path d="M13 15h18M13 21h10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="31" r="6" class="ac"/><path d="M27 36l-2 6 5-2 5 2-2-6" class="ac"/>'],
    ['Easy fee instalments','Pay course fees in monthly instalments with no extra charge.','<rect x="5" y="11" width="34" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M5 18h34" stroke="currentColor" stroke-width="3"/><rect x="10" y="24" width="10" height="4" rx="1" class="ac"/>']
  ];
  const faqs = [
    ['I have never used a computer. Can I join?','Yes. DCA starts from the basics, from switching on the computer and using the mouse, so complete beginners are welcome.'],
    ['Do you give a certificate?','Yes, every course ends with a test and a project, and you receive a course completion certificate from the centre.'],
    ['Can I pay the fee in instalments?','Yes. Longer courses like DCA and ADCA can be paid in parts. Ask at the front desk for the plan that suits you.'],
    ['What if I miss a class?','Tell your trainer in advance and you can attend the same topic in another batch that week, subject to seats.'],
    ['Is there a free demo class?','Yes. Book through the enquiry form or WhatsApp and attend one class free before taking admission.'],
    ['Which course is best for getting a job?','For office and accounts jobs, DCA or ADCA plus TallyPrime is a strong combination. For government typing tests, add Typing. For an IT career, start with Web Development. We can help you choose.']
  ];

  const $ = s => document.querySelector(s);
  const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  // Courses
  const grid = $('#courseGrid');
  grid.innerHTML = courses.map((c, i) => `
    <article class="course rv" style="--rd:${(i % 3) * 0.08}s;--tone:${c.tone};--tint:${c.bg}">
      <span class="c-ico"><span><svg viewBox="0 0 48 48" aria-hidden="true">${c.icon}</svg></span></span>
      <h3>${esc(c.name)}</h3>
      <p>${esc(c.desc)}</p>
      <div class="c-foot"><span class="c-fee"><b>${esc(c.fee)}</b><small>Course fee</small></span><a class="c-go" href="#enquire" data-course="${esc(c.id)}" aria-label="Enquire about ${esc(c.name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 7l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a></div>
    </article>`).join('');

  // Pre-select course in the form when "Enquire" is pressed on a card
  const sel = $('#f-course');
  sel.insertAdjacentHTML('beforeend', courses.map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join(''));
  grid.addEventListener('click', e => {
    const a = e.target.closest('[data-course]');
    if (!a) { const card = e.target.closest('.course'); if (card) card.querySelector('.c-go').click(); return; }
    sel.value = a.dataset.course;
    setTimeout(() => $('#f-name').focus({preventScroll:true}), 400);
  });

  // Why us, batches, FAQ
  $('#whyGrid').innerHTML = why.map(([t, d, icon]) => `<div class="why-item rv"><svg viewBox="0 0 44 44" aria-hidden="true">${icon}</svg><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('');
  $('#batchBody').innerHTML = batches.map(r => `<tr>${r.map((v, i) => `<td data-l="${['Batch','Time','Days','Best for'][i]}">${esc(v)}</td>`).join('')}</tr>`).join('');
  $('#faqList').innerHTML = faqs.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');

  // Mobile menu
  const btn = $('#menuBtn'), menu = $('#menu');
  const setMenu = open => { menu.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Close' : 'Menu'; };
  btn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Enquiry form (front end only: validation + confirmation; no backend yet)
  const form = $('#enqForm'), ok = $('#formOk');
  const checks = {
    name: v => v.trim().length >= 2 || 'Please enter your name.',
    phone: v => { const d = v.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, ''); return /^[6-9]\d{9}$/.test(d) || 'Please enter a valid 10-digit mobile number.'; },
    course: v => !!v || 'Please choose a course.'
  };
  const validate = name => {
    const el = form.elements[name], res = checks[name](el.value);
    const msg = res === true ? '' : res;
    $('#e-' + name).textContent = msg;
    el.setAttribute('aria-invalid', !!msg);
    return !msg;
  };
  Object.keys(checks).forEach(n => form.elements[n].addEventListener('blur', () => validate(n)));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const results = Object.keys(checks).map(validate);
    if (results.includes(false)) { form.querySelector('[aria-invalid=true]').focus(); return; }
    const courseName = sel.options[sel.selectedIndex].text;
    ok.textContent = `Thanks, ${form.elements.name.value.trim()}! Your enquiry for ${courseName} is noted. (Preview only: the form is not connected to email or WhatsApp yet.)`;
    ok.hidden = false;
    form.reset();
    form.querySelectorAll('[aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
  });

  // ---- Scroll reveal ----
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('vis'); revealIO.unobserve(e.target); }
  }), {rootMargin: '0px 0px -8% 0px'}) : null;
  function observeReveals() {
    document.querySelectorAll('.rv:not(.vis)').forEach(el => revealIO ? revealIO.observe(el) : el.classList.add('vis'));
  }
  observeReveals();

  // ---- Digit roll on the stats card ----
  const statNums = [...document.querySelectorAll('.stats li b')];
  statNums.forEach(b => {
    b.setAttribute('aria-label', b.textContent);
    b.innerHTML = [...b.textContent].map((ch, i) => /\d/.test(ch)
      ? `<span class="dg" aria-hidden="true"><span class="dg-in" data-d="${ch}" style="--dd:${i * 0.12}s">${'0123456789'.split('').map(n => `<span>${n}</span>`).join('')}</span></span>`
      : `<span aria-hidden="true">${esc(ch)}</span>`).join('');
  });
  const rollStats = () => document.querySelectorAll('.dg-in').forEach(c => c.style.transform = `translateY(-${c.dataset.d * 1.1}em)`);
  const statsEl = document.querySelector('.stats');
  if (statsEl && revealIO) {
    const sio = new IntersectionObserver(es => { if (es[0].isIntersecting) { rollStats(); sio.disconnect(); } }, {threshold: .4});
    sio.observe(statsEl);
  } else rollStats();

  // ---- Skills ring ----
  const ring = $('#ring'), stage = $('#stage');
  if (ring) {
    const apps = [...ring.querySelectorAll('.app')];
    const tabs = [...document.querySelectorAll('#skillTabs button')];
    const rw = $('#rollWord'), rwIn = rw.querySelector('.rw-in'), words = [...rwIn.children];
    const N = apps.length;
    let cur = 0, timer = null, typer = null, hovering = false, inView = false;

    // keyboard keys
    ring.querySelectorAll('.kb div').forEach(row => {
      row.innerHTML = [...row.textContent].map(k => `<span data-k="${k === ' ' ? ' ' : k.toLowerCase()}">${k === ' ' ? '' : k}</span>`).join('');
    });

    const place = () => {
      const X = parseFloat(getComputedStyle(stage).getPropertyValue('--X')) || 300;
      apps.forEach((a, i) => {
        let rel = (((i - cur) % N) + N) % N;
        if (rel > N / 2) rel -= N;
        const d = Math.abs(rel);
        a.style.transform = `translateX(${rel * X * (d > 1 ? .8 : 1)}px) translateZ(${-d * 170}px) rotateY(${-Math.sign(rel) * Math.min(d, 1) * 32}deg)`;
        a.style.zIndex = 10 - d;
        a.style.opacity = d > 1 ? .25 : '';
      });
    };

    const countUp = el => {
      const to = +el.dataset.to, fmt = to > 1000;
      if (reduce) return;
      const t0 = performance.now(), dur = 1400;
      const tick = t => {
        const k = Math.min(1, (t - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
        el.textContent = fmt ? v.toLocaleString('en-IN') + '.00' : v;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const runTyping = card => {
      clearInterval(typer);
      const done = card.querySelector('.tp-done'), rest = card.querySelector('.tp-rest');
      const text = 'the quick brown fox jumps over the lazy dog';
      let i = 0;
      const show = () => { done.textContent = text.slice(0, i); rest.textContent = text.slice(i); };
      if (reduce) { i = 25; show(); return; }
      typer = setInterval(() => {
        const ch = text[i];
        card.querySelectorAll('.kb span.hit').forEach(k => k.classList.remove('hit'));
        const key = card.querySelector(`.kb span[data-k="${ch === ' ' ? ' ' : ch}"]`);
        if (key) key.classList.add('hit');
        i = (i + 1) % (text.length + 6);
        show();
      }, 170);
    };

    const activate = i => {
      cur = ((i % N) + N) % N;
      apps.forEach((a, j) => {
        a.classList.toggle('active', j === cur);
        a.setAttribute('aria-hidden', j !== cur);
        a.classList.remove('play');
      });
      const card = apps[cur];
      void card.offsetWidth;           // restart CSS animations
      card.classList.add('play');
      card.querySelectorAll('.count').forEach(countUp);
      if (card.dataset.app === 'typing') runTyping(card); else clearInterval(typer);
      tabs.forEach((t, j) => t.setAttribute('aria-pressed', j === cur));
      rwIn.style.transform = `translateY(-${cur * 1.08}em)`;
      rw.style.width = words[cur].scrollWidth + 'px';
    };

    const goTo = i => {
      ring.classList.add('moving');
      setTimeout(() => ring.classList.remove('moving'), 700);
      activate(i);
      place();
    };

    const auto = () => {
      clearInterval(timer);
      if (reduce) return;
      timer = setInterval(() => { if (!hovering && inView && !document.hidden) goTo(cur + 1); }, 5200);
    };

    apps.forEach((a, i) => a.addEventListener('click', () => { if (i !== cur) { goTo(i); auto(); } }));
    tabs.forEach(t => t.addEventListener('click', () => { goTo(+t.dataset.i); auto(); }));
    stage.addEventListener('mouseenter', () => hovering = true);
    stage.addEventListener('mouseleave', () => hovering = false);
    // swipe on touch screens
    let sx = null;
    stage.addEventListener('touchstart', e => sx = e.touches[0].clientX, {passive: true});
    stage.addEventListener('touchend', e => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) { goTo(cur + (dx < 0 ? 1 : -1)); auto(); }
    });
    if ('IntersectionObserver' in window) {
      const rio = new IntersectionObserver(es => {
        const was = inView; inView = es[0].isIntersecting;
        if (inView && !was) activate(cur);
      }, {threshold: .35});
      rio.observe(stage);
    } else inView = true;

    const ro = new ResizeObserver(() => { place(); rw.style.width = words[cur].scrollWidth + 'px'; });
    ro.observe(stage);
    document.fonts && document.fonts.ready.then(() => rw.style.width = words[cur].scrollWidth + 'px');
    place();
    activate(0);
    auto();
  }

  // ---- Live Google map (only on the hosted site; previews block embedded maps) ----
  const map = $('#map');
  if (map && window.top === window && location.protocol.startsWith('http')) {
    const f = document.createElement('iframe');
    f.title = 'Map: Charles Computer Centre, Dhira Chak, Anisabad, Patna';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.src = 'https://www.google.com/maps?q=' + encodeURIComponent('Shiv Laxmi Market, Dhira Chak Main Rd, near Durga Mandir, Anisabad, Patna, Bihar 800014') + '&output=embed';
    map.prepend(f);
    map.querySelector('svg').style.visibility = 'hidden';
    const pin = map.querySelector('.map-pin'); if (pin) pin.remove();
  }

  $('#yr').textContent = new Date().getFullYear();
}
