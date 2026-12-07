{
  // ---- Content: edit here ----
  const courses = [
    {id:'adca', fee:'₹5,600', name:'ADCA', tone:'#2f6fe0', bg:'#e8f0fe', desc:'Advanced Diploma in Computer Applications. Computer fundamentals, MS Office, internet, accounting basics and programming, finished with hands-on projects.',
     icon:'<path d="M6 16l18-8 18 8-18 8z" fill="currentColor" opacity=".25"/><path d="M6 16l18-8 18 8-18 8z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M13 20v9c0 3 5 6 11 6s11-3 11-6v-9" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M42 16v12" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="42" cy="31" r="2.5" fill="currentColor"/>'},
    {id:'dca', fee:'₹3,500', name:'DCA', tone:'#14a06b', bg:'#e6f7ef', desc:'Diploma in Computer Applications. Learn MS Office, internet, email and the core computer skills every job asks for. No experience needed.',
     icon:'<rect x="7" y="9" width="34" height="23" rx="3" fill="currentColor" opacity=".2"/><rect x="7" y="9" width="34" height="23" rx="3" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M16 18h16M16 24h10" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M18 39h12M24 32v7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>'},
    {id:'typing', fee:'₹400', name:'Typing', tone:'#e08a00', bg:'#fff3df', desc:'Touch typing in Hindi and English. Type faster and more accurately without looking at the keys. Great for clerk, data entry and government typing tests.',
     icon:'<rect x="5" y="13" width="38" height="22" rx="4" fill="currentColor" opacity=".2"/><rect x="5" y="13" width="38" height="22" rx="4" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M11 20h2M17 20h2M23 20h2M29 20h2M35 20h2M11 25h2M17 25h2M23 25h2M29 25h2M35 25h2M15 30h18" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>'},
    {id:'tally', fee:'₹2,200', name:'TallyPrime', tone:'#e0473f', bg:'#fdeaea', desc:'Accounting with TallyPrime and GST. Vouchers, inventory, GST returns and payroll, taught with real business examples so you are ready for an accounts job.',
     icon:'<rect x="10" y="6" width="28" height="36" rx="4" fill="currentColor" opacity=".2"/><rect x="10" y="6" width="28" height="36" rx="4" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="15" y="11" width="18" height="7" rx="1.5" fill="currentColor"/><g fill="currentColor"><circle cx="17" cy="25" r="2"/><circle cx="24" cy="25" r="2"/><circle cx="31" cy="25" r="2"/><circle cx="17" cy="32" r="2"/><circle cx="24" cy="32" r="2"/><circle cx="31" cy="32" r="2"/></g>'},
    {id:'web', fee:'', name:'Web Development', tone:'#6a4fd8', bg:'#eeeafc', desc:'Build real websites from scratch. HTML, CSS and JavaScript for the front end, plus back-end basics, with projects you can show to employers.',
     icon:'<rect x="5" y="10" width="38" height="26" rx="3" fill="currentColor" opacity=".2"/><rect x="5" y="10" width="38" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M19 18l-5 5 5 5M29 18l5 5-5 5M26 16l-4 14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 40h20" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>'},
    {id:'dsa', fee:'', name:'DSA', tone:'#0a8f8f', bg:'#e2f6f5', desc:'Data Structures and Algorithms. Arrays, linked lists, stacks, trees, graphs, sorting and searching, solved as coding problems to prepare for placements and coding interviews.',
     icon:'<rect x="20" y="5" width="9" height="9" rx="2" fill="currentColor" opacity=".25" stroke="currentColor" stroke-width="2.5"/><rect x="7" y="33" width="9" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="20" y="33" width="9" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="33" y="33" width="9" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M24.5 14v8M11.5 33v-6h26v6M24.5 22v11" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
    {id:'sysdesign', fee:'', name:'System Design', tone:'#c2367a', bg:'#fce8f1', desc:'Learn how large apps are built. Servers, databases, caching, load balancing and APIs, explained through real designs like a chat app and a URL shortener.',
     icon:'<rect x="6" y="6" width="14" height="10" rx="2" fill="currentColor" opacity=".25" stroke="currentColor" stroke-width="2.5"/><rect x="28" y="6" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="17" y="32" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M13 16v7h22v-7M24 23v9" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'}
  ];
  const faqs = [
    ['I have never used a computer. Can I join?','Yes. DCA starts from the basics, from switching on the computer and using the mouse, so complete beginners are welcome.'],
    ['Do you give a certificate?','Yes, every course ends with a test and a project, and you receive a course completion certificate from the centre.'],
    ['Can I pay the fee in instalments?','Yes. Longer courses like DCA and ADCA can be paid in parts. Ask at the front desk for the plan that suits you.'],
    ['What if I miss a class?','Tell your trainer in advance and you can attend the same topic in another batch that week, subject to seats.'],
    ['Is there a free demo class?','Yes. Book through the enquiry form or WhatsApp and attend one class free before taking admission.'],
    ['Which course is best for getting a job?','For office and accounts jobs, DCA or ADCA plus TallyPrime is a strong combination. For government typing tests, add Typing. For an IT career, start with Web Development. We can help you choose.']
  ];
  const extra = {
    adca: {full:'Advanced Diploma in Computer Applications', topics:['Computer fundamentals','MS Word, Excel & PowerPoint','Tally with GST','Internet, email & online forms','Hindi & English typing','DTP basics']},
    dca: {full:'Diploma in Computer Applications', topics:['Computer basics from zero','MS Word & Excel','PowerPoint presentations','Internet & email','Printing and scanning','Practical lab work']},
    typing: {full:'Hindi & English Touch Typing', topics:['Home-row technique','Speed drills','Accuracy practice','Hindi (Krutidev / Mangal)','Govt. exam typing tests','Weekly speed checks']},
    tally: {full:'Accounting with TallyPrime & GST', topics:['Company creation','Vouchers & ledgers','Inventory','GST invoices & returns','Balance sheet & P&L','Payroll basics']},
    dsa: {full:'Data Structures & Algorithms', topics:['Arrays & strings','Linked lists, stacks & queues','Trees & graphs','Sorting & searching','Recursion & dynamic programming','Interview problem practice']},
    sysdesign: {full:'System Design for Developers', topics:['How the web works','Databases & caching','Load balancing & scaling','APIs & microservices','Design a chat app','Interview-style case studies']},
    web: {full:'Website Design & Development', topics:['HTML structure','CSS design & layout','JavaScript basics','Responsive websites','Forms & animations','Publish your own site']}
  };
  const how = [
    ['Hands-on','Lab Practice','Every student gets hands-on practice on a computer in every class.','#0595ce','#e3f3fb','<rect x="6" y="9" width="36" height="24" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M16 40h16M24 33v7" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M14 25l6-6 5 4 8-8" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'],
    ['Weekly','Tests','Short tests every week so you know exactly where you stand.','#e0473f','#fdeaea','<rect x="10" y="6" width="28" height="36" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M16 16h16M16 23h16M16 30h9" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M28 34l3 3 6-7" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/>'],
    ['Doubt','Clearing','Ask anything, any time in class. No question is too small.','#14a06b','#e6f7ef','<path d="M8 10h32v22H22l-8 7v-7H8z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M20 18a4 4 0 1 1 5 4v2" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="25" cy="28" r="1.8" fill="currentColor"/>'],
    ['Personal','Attention','Small batches so the trainer can help each student.','#6a4fd8','#eeeafc','<circle cx="24" cy="15" r="7" fill="none" stroke="currentColor" stroke-width="3"/><path d="M10 41c1-8 7-13 14-13s13 5 14 13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'],
    ['Course','Certificate','Pass the final test and project to receive your certificate.','#e08a00','#fff3df','<rect x="6" y="8" width="36" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M13 17h16M13 24h10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="30" r="6" fill="none" stroke="currentColor" stroke-width="3"/><path d="M31 35l-1 7 4-2 4 2-1-7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>']
  ];

  const $ = s => document.querySelector(s);
  const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ico = c => `<svg viewBox="0 0 48 48" aria-hidden="true">${c.icon}</svg>`;
  const WA = '918210731101';
  // Google Apps Script web app that saves enquiries to the Google Sheet and emails the centre (empty = WhatsApp only)
  const SHEET_URL = 'https://script.google.com/macros/s/AKfycbyMw3hAnJpgeUCXWbH5ih1ygUbdsQq1fsXkXtycSBPX3d8vDV7fD037NRMLQs-w3zwaUQ/exec';
  const saveEnquiry = data => {
    if (!SHEET_URL) return;
    const body = new URLSearchParams(data);
    try { if (navigator.sendBeacon && navigator.sendBeacon(SHEET_URL, body)) return; } catch (_) {}
    fetch(SHEET_URL, {method: 'POST', body, mode: 'no-cors', keepalive: true}).catch(() => {});
  };

  // ---- Header shadow ----
  const top = $('#top');
  addEventListener('scroll', () => top.classList.toggle('scrolled', scrollY > 10), {passive: true});

  // ---- Mobile menu ----
  const btn = $('#menuBtn'), menu = $('#menu');
  const setMenu = open => { menu.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
  btn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  // ---- Hero slider ----
  const slides = [...document.querySelectorAll('.hslide')], dots = [...document.querySelectorAll('#dots button')];
  let si = 0, st = null, sHover = false;
  const show = i => {
    si = (i + slides.length) % slides.length;
    slides.forEach((s, j) => { s.classList.toggle('on', j === si); s.setAttribute('aria-hidden', j !== si); });
    dots.forEach((d, j) => d.setAttribute('aria-current', j === si));
  };
  const autoSlide = () => { clearInterval(st); if (!reduce) st = setInterval(() => { if (!sHover && !document.hidden) show(si + 1); }, 5000); };
  dots.forEach((d, j) => d.addEventListener('click', () => { show(j); autoSlide(); }));
  const slider = $('#slider');
  slider.addEventListener('mouseenter', () => sHover = true);
  slider.addEventListener('mouseleave', () => sHover = false);
  let hx = null;
  slider.addEventListener('touchstart', e => hx = e.touches[0].clientX, {passive: true});
  slider.addEventListener('touchend', e => { if (hx === null) return; const dx = e.changedTouches[0].clientX - hx; hx = null; if (Math.abs(dx) > 40) { show(si + (dx < 0 ? 1 : -1)); autoSlide(); } });
  show(0); autoSlide();

  // ---- Popular tiles + course explorer ----
  $('#tiles').innerHTML = courses.map(c => `<button class="tile" type="button" data-id="${esc(c.id)}" style="--tone:${c.tone};--tint:${c.bg}">${ico(c)}<span>${esc(c.name)}</span></button>`).join('');
  const tabs = $('#exTabs'), panel = $('#exPanel');
  tabs.innerHTML = courses.map((c, i) => `<button type="button" role="tab" id="tab-${esc(c.id)}" data-id="${esc(c.id)}" aria-selected="${i === 0}">${esc(c.name)}</button>`).join('');
  const pick = id => {
    const c = courses.find(x => x.id === id) || courses[0], x = extra[c.id];
    tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.id === c.id));
    panel.setAttribute('aria-labelledby', 'tab-' + c.id);
    panel.innerHTML = `<div class="ex-card" style="--tone:${c.tone};--tint:${c.bg}">
      <div><h3>${esc(c.name)}</h3><p class="full">${esc(x.full)}</p><p>${esc(c.desc)}</p>
        <ul>${x.topics.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <div class="ex-foot">${c.fee ? `<span class="fee">${esc(c.fee)}<small>Course fee</small></span>` : `<span class="fee ask">Call for more details<small>+91 82107 31101</small></span>`}<button class="btn-cyan" type="button" data-open-modal data-course="${esc(c.id)}">Enrol Now</button></div></div>
      <div class="ex-art" aria-hidden="true">${ico(c)}</div></div>`;
  };
  tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(b.dataset.id); });
  tabs.addEventListener('keydown', e => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const bs = [...tabs.children], i = bs.findIndex(b => b.getAttribute('aria-selected') === 'true');
    const n = bs[(i + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length]; n.focus(); pick(n.dataset.id);
  });
  $('#tiles').addEventListener('click', e => { const t = e.target.closest('.tile'); if (!t) return; pick(t.dataset.id); $('#explore').scrollIntoView({behavior: reduce ? 'auto' : 'smooth'}); });
  pick(courses[0].id);

  // ---- How we teach, FAQ, footer ----
  $('#howRow').innerHTML = how.map(([a, b, d, tone, tint, svg], i) => `<div class="how-item rv" style="--rd:${i * .08}s;--tone:${tone};--tint:${tint}"><span class="how-ic"><svg viewBox="0 0 48 48" aria-hidden="true">${svg}</svg></span><h3>${esc(a)}<b>${esc(b)}</b></h3><p>${esc(d)}</p></div>`).join('');
  $('#faqList').innerHTML = faqs.map(([q, a], i) => `<details class="rv" style="--rd:${i * .05}s"${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
  $('#footCourses').innerHTML = courses.map(c => `<a href="#explore" data-id="${esc(c.id)}">${esc(c.name)}</a>`).join('');
  $('#footCourses').addEventListener('click', e => { const a = e.target.closest('a'); if (a) pick(a.dataset.id); });

  // ---- Forms: validate, then open WhatsApp with the details ----
  const opts = '<option value="">Choose a course</option>' + courses.map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');
  document.querySelectorAll('select[name=course]').forEach(s => s.innerHTML = opts);
  const checks = {
    name: v => v.trim().length >= 2 || 'Please enter your name.',
    phone: v => /^[6-9]\d{9}$/.test(v.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')) || 'Please enter a valid 10-digit mobile number.',
    course: v => !!v || 'Please choose a course.'
  };
  const wire = form => {
    const validate = n => {
      const el = form.elements[n], r = checks[n](el.value), msg = r === true ? '' : r;
      el.closest('label').querySelector('.err').textContent = msg;
      el.setAttribute('aria-invalid', !!msg);
      return !msg;
    };
    Object.keys(checks).forEach(n => form.elements[n].addEventListener('blur', () => form.elements[n].value && validate(n)));
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (Object.keys(checks).map(validate).includes(false)) { form.querySelector('[aria-invalid=true]').focus(); return; }
      const f = form.elements, c = f.course.options[f.course.selectedIndex].text;
      const time = f.time ? `\nPreferred time: ${f.time.value}` : '';
      const text = `Hello Charles Computer Centre, I would like to book a free demo class.\nName: ${f.name.value.trim()}\nMobile: ${f.phone.value.trim()}\nCourse: ${c}${time}`;
      saveEnquiry({name: f.name.value.trim(), phone: f.phone.value.trim(), course: c, time: f.time ? f.time.value : '', source: form.id === 'mForm' ? 'Pop-up' : 'Free demo section'});
      window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      form.reset();
      closeModal();
    });
  };

  // ---- Pop-up enquiry ----
  const modal = $('#modal'), mForm = $('#mForm');
  let lastFocus = null;
  const openModal = course => {
    lastFocus = document.activeElement;
    if (course) mForm.elements.course.value = course;
    modal.hidden = false; document.body.classList.add('lock');
    setTimeout(() => mForm.elements.name.focus(), 50);
    try { sessionStorage.setItem('ccc-popup', '1'); } catch (_) {}
  };
  function closeModal() { if (modal.hidden) return; modal.hidden = true; document.body.classList.remove('lock'); lastFocus && lastFocus.focus && lastFocus.focus(); }
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open-modal]'); if (o) { setMenu(false); openModal(o.dataset.course); return; }
    if (e.target.closest('[data-close-modal]') || e.target === modal) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); setMenu(false); }
    if (e.key === 'Tab' && !modal.hidden) {
      const f = [...modal.querySelectorAll('button,input,select')], first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  wire($('#enqForm')); wire(mForm);
  let seen = false; try { seen = !!sessionStorage.getItem('ccc-popup'); } catch (_) {}
  if (!seen && !/[?&]nopopup/.test(location.search)) setTimeout(() => { if (modal.hidden && !document.querySelector('input:focus')) openModal(); }, 8000);


  // ---- Hero keyboard: keys light up as words type themselves ----
  const kbd = $('#kbd');
  if (kbd) {
    const rows = [
      [['Esc'],'1','2','3','4','5','6','7','8','9','0','-','=',['⌫','w18']],
      [['Tab','w15'],'Q','W','E','R','T','Y','U','I','O','P','[',']'],
      [['Caps','w18'],'A','S','D','F','G','H','J','K','L',';',['Enter','w22']],
      [['Shift','w22'],'Z','X','C','V','B','N','M',',','.','/',['Shift','w22']],
      [['Ctrl','w15'],['Alt','w15'],['','sp'],['Alt','w15'],['Ctrl','w15']]
    ];
    kbd.innerHTML = rows.map(r => `<div class="row">${r.map(k => { const [t, c] = Array.isArray(k) ? k : [k, '']; return `<span class="${c}" data-k="${t === '' ? ' ' : t.toLowerCase()}">${esc(t)}</span>`; }).join('')}</div>`).join('');
    const keys = [...kbd.querySelectorAll('span')];
    const typed = $('#typed');
    const words = ['charles computer centre', 'learn typing', 'tally with gst', 'ms excel', 'web development', 'since 1995'];
    let w = 0, ch = 0, pause = 0;
    const slide1 = kbd.closest('.hslide');
    const tick = () => {
      if (document.hidden || !slide1.classList.contains('on')) return;
      keys.forEach(k => k.classList.remove('hit'));
      if (Math.random() < .35) { const a = keys[Math.random() * keys.length | 0]; a.classList.add('amb'); setTimeout(() => a.classList.remove('amb'), 900); }
      if (pause > 0) { pause--; return; }
      const word = words[w];
      if (ch < word.length) {
        const key = kbd.querySelector(`span[data-k="${word[ch]}"]`);
        if (key) key.classList.add('hit');
        ch++;
        typed.textContent = word.slice(0, ch);
      } else {
        const bk = kbd.querySelector('span[data-k="⌫"]'); if (bk) bk.classList.add('hit');
        w = (w + 1) % words.length; ch = 0; pause = 7;
      }
    };
    if (reduce) typed.textContent = words[0];
    else setInterval(tick, 150);
  }

  // ---- Scroll reveal ----
  const revealIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('vis'); revealIO.unobserve(e.target); }
  }), {rootMargin: '0px 0px -8% 0px'}) : null;
  document.querySelectorAll('.rv').forEach(el => revealIO ? revealIO.observe(el) : el.classList.add('vis'));

  // ---- Digit roll on impact numbers ----
  document.querySelectorAll('.stats li b').forEach(b => {
    b.setAttribute('aria-label', b.textContent);
    b.innerHTML = [...b.textContent].map((ch, i) => /\d/.test(ch)
      ? `<span class="dg" aria-hidden="true"><span class="dg-in" data-d="${ch}" style="--dd:${i * 0.12}s">${'0123456789'.split('').map(n => `<span>${n}</span>`).join('')}</span></span>`
      : `<span aria-hidden="true">${esc(ch)}</span>`).join('');
  });
  const roll = () => document.querySelectorAll('.dg-in').forEach(c => c.style.transform = `translateY(-${c.dataset.d * 1.1}em)`);
  const statsEl = $('.stats');
  if (revealIO) { const sio = new IntersectionObserver(es => { if (es[0].isIntersecting) { roll(); sio.disconnect(); } }, {threshold: .4}); sio.observe(statsEl); } else roll();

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
        a.style.opacity = d > 2 ? 0 : d > 1 ? .25 : '';
        a.style.visibility = d > 2 ? 'hidden' : '';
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
      const texts = ['the quick brown fox jumps over the lazy dog', 'भारत मेरा देश है और मुझे इस पर गर्व है'];
      const lang = card.querySelector('.tp-lang'), box = card.querySelector('.tp-text');
      let li = 0, text = texts[0];
      const setLang = () => { text = texts[li]; lang.textContent = li ? 'हिंदी' : 'English'; box.classList.toggle('hi', li === 1); };
      setLang();
      let i = 0;
      const show = () => { done.textContent = text.slice(0, i); rest.textContent = text.slice(i); };
      if (reduce) { i = 25; show(); return; }
      typer = setInterval(() => {
        const ch = text[i];
        card.querySelectorAll('.kb span.hit').forEach(k => k.classList.remove('hit'));
        const key = card.querySelector(`.kb span[data-k="${ch === ' ' ? ' ' : ch}"]`);
        if (key) key.classList.add('hit');
        i++;
        if (i > text.length + 6) { i = 0; li = 1 - li; setLang(); }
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
      rwIn.style.transform = `translateY(-${cur * 1.3}em)`;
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


  // ---- Live Google map (hosted site only) ----
  const map = $('#map');
  if (map && window.top === window && location.protocol.startsWith('http')) {
    const f = document.createElement('iframe');
    f.title = 'Map: Charles Computer Centre, Dhira Chak, Anisabad, Patna';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.src = 'https://www.google.com/maps?q=' + encodeURIComponent('Shiv Laxmi Market, Dhira Chak Main Rd, near Durga Mandir, Anisabad, Patna, Bihar 800014') + '&output=embed';
    map.prepend(f);
  }

  $('#yr').textContent = new Date().getFullYear();
}
