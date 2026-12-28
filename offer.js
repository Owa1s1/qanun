// New Year launch offer (28 Dec 2026, owner): 25% off yearly plans until the end of 1 January 2027, Pakistan time.
// One file for the whole website: a strip on every page (loaded by acct.js), a panel with a flip clock above the plans,
// and the offer prices for pricing.html and index.html. At the end time everything here disappears by itself and the
// usual prices come back, so nothing has to be taken down by hand. To run another offer, change END, WHEN and YEAR.
(function () {
  if (window.qanunOffer) return;
  var END = Date.parse('2027-01-01T23:59:59+05:00'), WHEN = '1 January 2027', NAME = 'New Year launch offer';
  var YEAR = { PK: { student: 2400, clinician: 3900 }, LOW: { student: 21, clinician: 44 }, INTL: { student: 51, clinician: 96 } };
  var live = function () { return Date.now() < END; };
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var subs = [];
  window.qanunOffer = {
    when: WHEN, live: live, onEnd: function (f) { subs.push(f); },
    year: function (region, plan) { return live() && YEAR[region] ? YEAR[region][plan] : 0; },
    // el shows "old price crossed out, new price": the line is drawn, then the number runs down to the new price
    price: function (el, oldText, from, to, fmt, tail) {
      el.innerHTML = '<span class="qo-old"><span class="qo-sr">Usual price </span><s>' + oldText + '</s></span> <span class="qo-new"><span class="qo-sr">Offer price ' + fmt(to) + '</span><span class="qo-n" aria-hidden="true"></span></span>' + (tail ? ' <small>' + tail + '</small>' : '');
      var n = el.querySelector('.qo-n'); n.textContent = fmt(to);
      if (calm || !('IntersectionObserver' in window)) { el.classList.add('qo-go'); return; }
      n.textContent = fmt(from);
      var io = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) return; io.disconnect(); el.classList.add('qo-go');
        var t0 = performance.now() + 650; (function step(t) { var p = Math.min(1, Math.max(0, (t - t0) / 1000)), e = 1 - Math.pow(1 - p, 3); n.textContent = fmt(Math.round(from + (to - from) * e)); if (p < 1 && n.isConnected) requestAnimationFrame(step); else if (n.isConnected) { n.textContent = fmt(to); el.classList.add('qo-done'); } })(performance.now());
        setTimeout(function () { if (n.isConnected) { n.textContent = fmt(to); el.classList.add('qo-done'); } }, 2600);
      }, { threshold: .6 }); io.observe(el);
    }
  };
  if (!live()) return;

  var css = document.createElement('style');
  css.textContent = [
    '.qo-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}',
    // the strip
    '.qo-strip{position:relative;overflow:hidden;background:linear-gradient(100deg,#0A2630,#12505A 45%,#0A2630);color:#F6EFDD;border-bottom:1px solid rgba(201,162,78,.55);font:500 15px/1.35 Inter,system-ui,sans-serif}',
    '.qo-strip::after,.qo-panel::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 42%,rgba(255,232,176,.20) 50%,transparent 58%);transform:translateX(-100%);animation:qoSheen 5.5s ease-in-out infinite;pointer-events:none}',
    '.qo-strip .in{max-width:1120px;margin:0 auto;padding:9px 48px 9px 16px;display:flex;align-items:center;justify-content:center;gap:10px 18px;flex-wrap:wrap}',
    '.qo-strip b{color:#F1D48C;font-weight:600}.qo-strip a{position:relative;z-index:1;color:#1B1405;background:linear-gradient(#EBCB83,#C9A24E);font-weight:600;text-decoration:none;border-radius:999px;padding:7px 16px}',
    '.qo-strip a:hover{filter:brightness(1.07)}.qo-x{position:absolute;z-index:2;right:6px;top:50%;transform:translateY(-50%);width:36px;height:36px;border:0;background:none;color:#F6EFDD;opacity:.75;font-size:22px;line-height:1;cursor:pointer}.qo-x:hover{opacity:1}',
    // the panel
    '.qo-panel{position:relative;overflow:hidden;isolation:isolate;text-align:center;color:#fff;background:radial-gradient(90% 130% at 50% 0,#17606A 0,#0F3440 52%,#081E27 100%);border:1px solid rgba(201,162,78,.65);border-radius:22px;padding:30px 18px 26px;margin:0 0 26px;box-shadow:0 22px 50px -26px rgba(8,30,39,.85)}',
    '.qo-tag{display:inline-block;color:#1B1405;background:linear-gradient(#EBCB83,#C9A24E);font:600 13px/1 Inter,system-ui,sans-serif;letter-spacing:.04em;padding:8px 14px;border-radius:999px}',
    '.qo-panel h3{font:400 clamp(26px,4.4vw,42px)/1.2 "Libre Baskerville",Georgia,serif;margin:14px 0 20px;color:#fff}.qo-panel h3 em{font-style:normal;color:#F1D48C}',
    '.qo-panel p{margin:18px 0 0;color:#CFE3E4;font-size:16px}.qo-panel p b{color:#F1D48C;font-weight:600}',
    '.qo-spark{position:absolute;z-index:-1;width:5px;height:5px;border-radius:50%;background:#F1D48C;box-shadow:0 0 10px 2px rgba(241,212,140,.55);opacity:0;bottom:-8px;animation:qoRise 7s linear infinite}',
    // the flip clock
    '.qo-clock{display:inline-flex;align-items:flex-start;gap:clamp(5px,1.4vw,14px);--h:clamp(46px,9.5vw,78px)}.qo-strip .qo-clock{--h:27px;gap:4px}',
    '.qo-u{display:flex;flex-direction:column;align-items:center;gap:8px}.qo-u>span{display:flex;gap:calc(var(--h)*.07)}.qo-u small{font:500 13px/1 Inter,system-ui,sans-serif;color:#A9CBCD}.qo-strip .qo-u{flex-direction:row;gap:3px}.qo-strip .qo-u small{font-size:12px;margin-right:4px}',
    '.qo-c{height:var(--h);display:flex;align-items:center;color:#F1D48C;font:600 calc(var(--h)*.6)/1 Inter,system-ui,sans-serif;animation:qoBlink 1s steps(2,jump-none) infinite}.qo-strip .qo-c{display:none}',
    '.qo-d{position:relative;display:block;width:calc(var(--h)*.68);height:var(--h);perspective:calc(var(--h)*4);font:700 calc(var(--h)*.74)/var(--h) Inter,system-ui,sans-serif;font-variant-numeric:tabular-nums;color:#FFF6DF}',
    '.qo-d i{position:absolute;left:0;right:0;height:50%;overflow:hidden;font-style:normal;text-align:center;background:linear-gradient(#2A6B7B,#1B4E5C);backface-visibility:hidden}',
    '.qo-d i::before{content:attr(data-n);display:block;height:var(--h);line-height:var(--h)}',
    '.qo-d .t{top:0;border-radius:calc(var(--h)*.13) calc(var(--h)*.13) 0 0;box-shadow:inset 0 1px 0 rgba(255,255,255,.18);transform-origin:50% 100%}',
    '.qo-d .b{bottom:0;border-radius:0 0 calc(var(--h)*.13) calc(var(--h)*.13);background:linear-gradient(#143F4C,#1D5463);border-top:1px solid rgba(0,0,0,.6);box-shadow:0 calc(var(--h)*.08) calc(var(--h)*.16) rgba(0,0,0,.35);transform-origin:50% 0}.qo-d .b::before{margin-top:calc(var(--h)*-.5 - 1px)}',
    '.qo-d .f{z-index:2}.qo-d .t.f,.qo-d .b.f{visibility:hidden}.qo-d.go .t.f{visibility:visible;animation:qoTop .28s ease-in forwards}.qo-d.go .b.f{visibility:visible;transform:rotateX(90deg);animation:qoBot .28s ease-out .28s forwards}',
    // prices
    '.qo-old{position:relative;display:inline-block;color:var(--sub);font-size:.66em;margin-right:4px}.qo-old s{text-decoration:none}.qo-old::after{content:"";position:absolute;left:-4%;right:-4%;top:52%;height:2px;border-radius:2px;background:#C0402B;transform:rotate(-7deg) scaleX(0);transform-origin:0 50%}',
    '.qo-go .qo-old::after{transform:rotate(-7deg) scaleX(1);transition:transform .5s .15s cubic-bezier(.6,0,.2,1)}.qo-new{display:inline-block;color:var(--accent);font-variant-numeric:tabular-nums}.qo-done .qo-new{animation:qoPop .5s cubic-bezier(.3,1.6,.5,1)}',
    '.qo-till{display:inline-block;margin-top:4px;font:600 13px/1.3 Inter,system-ui,sans-serif;color:#8A6A1E;background:rgba(201,162,78,.18);border-radius:999px;padding:5px 11px}@media(prefers-color-scheme:dark){.qo-till{color:#F1D48C}.qo-old::after{background:#FF8A73}}',
    '@keyframes qoSheen{0%,55%{transform:translateX(-100%)}100%{transform:translateX(100%)}}@keyframes qoRise{0%{opacity:0;transform:translateY(0) scale(.6)}15%{opacity:.9}100%{opacity:0;transform:translateY(-300px) scale(1.1)}}@keyframes qoBlink{0%{opacity:1}100%{opacity:.3}}',
    '@keyframes qoTop{to{transform:rotateX(-90deg)}}@keyframes qoBot{to{transform:rotateX(0)}}@keyframes qoPop{0%{transform:scale(1)}45%{transform:scale(1.13)}100%{transform:scale(1)}}',
    '@media(max-width:640px){.qo-strip .in{padding:9px 40px 10px 12px;gap:8px 12px}.qo-strip{font-size:14px}.qo-strip .in{column-gap:10px;row-gap:7px}.qo-strip .in>span{flex:1 0 100%;text-align:center}.qo-strip .qo-clock{--h:23px;gap:2px}.qo-strip a{padding:5px 12px;font-size:13.5px}.qo-panel{padding:24px 10px 22px;border-radius:18px}.qo-clock{--h:clamp(40px,12.4vw,58px)}.qo-panel .qo-c{font-size:calc(var(--h)*.45)}.qo-u small{font-size:12px}}',
    '@media(prefers-reduced-motion:reduce){.qo-strip::after,.qo-panel::after,.qo-spark{display:none}.qo-c,.qo-done .qo-new{animation:none}.qo-go .qo-old::after{transition:none}}'
  ].join('\n');
  document.head.appendChild(css);

  var clocks = [];
  function digit() { return '<span class="qo-d"><i class="t"></i><i class="b"></i><i class="t f"></i><i class="b f"></i></span>'; }
  function clock() {
    var box = document.createElement('div'); box.className = 'qo-clock'; box.setAttribute('role', 'timer'); box.setAttribute('aria-label', 'The offer ends on ' + WHEN + ' at 11:59 pm, Pakistan time');
    box.innerHTML = ['days', 'hours', 'minutes', 'seconds'].map(function (u) { return '<div class="qo-u" aria-hidden="true"><span>' + digit() + digit() + '</span><small></small></div>'; }).join('<span class="qo-c" aria-hidden="true">:</span>');
    var c = { box: box, d: [].slice.call(box.querySelectorAll('.qo-d')), was: [], names: [].slice.call(box.querySelectorAll('.qo-u small')) }; clocks.push(c); return box;
  }
  function set(el, n, first) {
    var p = el.children, old = p[1].getAttribute('data-n');
    if (first || calm) { p[0].setAttribute('data-n', n); p[1].setAttribute('data-n', n); return; }
    p[0].setAttribute('data-n', n); p[2].setAttribute('data-n', old); p[3].setAttribute('data-n', n);
    el.classList.remove('go'); void el.offsetWidth; el.classList.add('go');
    setTimeout(function () { p[1].setAttribute('data-n', n); el.classList.remove('go'); }, 580);
  }
  function tick() {
    var left = Math.ceil((END - Date.now()) / 1000);
    if (left <= 0) { document.querySelectorAll('.qo-strip,.qo-panel').forEach(function (x) { x.remove(); }); clearInterval(timer); subs.forEach(function (f) { try { f(); } catch (e) {} }); return; }
    var v = [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60];
    var s = v.map(function (x) { return (x < 10 ? '0' : '') + x; }).join('');
    if (clocks.length > 3) clocks = clocks.slice(-3); // the app makes a new clock each time Plans opens
    clocks.forEach(function (c) { var small = c.box.closest('.qo-strip');
      c.names.forEach(function (n, i) { n.textContent = small ? 'dhms'[i] : [['day', 'days'], ['hour', 'hours'], ['minute', 'minutes'], ['second', 'seconds']][i][v[i] === 1 ? 0 : 1]; });
      c.d.forEach(function (d, i) { if (c.was[i] !== s[i]) { set(d, s[i], c.was[i] === undefined); c.was[i] = s[i]; } }); });
  }

  // The app's Plans page (public/js/plans.js) uses this same file: it asks for the panel itself, and gets no strip.
  function panel() {
    var pn = document.createElement('div'); pn.className = 'qo-panel'; pn.id = 'offer';
    pn.innerHTML = '<span class="qo-tag">' + NAME + '</span><h3><em>25% off</em> every yearly plan</h3><p>Discount valid until <b>' + WHEN + ', 11:59 pm</b> Pakistan time</p>';
    pn.insertBefore(clock(), pn.querySelector('p'));
    if (!calm) for (var i = 0; i < 12; i++) { var k = document.createElement('span'); k.className = 'qo-spark'; k.style.cssText = 'left:' + (4 + i * 8.2) + '%;animation-delay:' + ((i * 2.7) % 7) + 's;animation-duration:' + (6 + (i * 1.7) % 4) + 's'; pn.appendChild(k); }
    return pn;
  }
  var SITE = !!document.querySelector('header .brand');
  // the strip, on every page except the ones for signing in, reading terms, or already showing the big panel
  var page = location.pathname.replace(/\/+$/, '').split('/').pop().replace(/\.html$/, '');
  var hidden = false; try { hidden = sessionStorage.getItem('qo-hide') === '1'; } catch (e) {}
  if (SITE && !hidden && ['pricing', 'account', 'connect', 'privacy', 'terms', 'reports'].indexOf(page) < 0) {
    var st = document.createElement('div'); st.className = 'qo-strip'; st.setAttribute('role', 'region'); st.setAttribute('aria-label', NAME);
    st.innerHTML = '<div class="in"><span><b>' + NAME + ':</b> 25% off yearly plans</span><a href="/pricing.html">See offer</a></div><button type="button" class="qo-x" aria-label="Hide this offer">&times;</button>';
    st.querySelector('.in').insertBefore(clock(), st.querySelector('a'));
    st.querySelector('.qo-x').onclick = function () { st.remove(); try { sessionStorage.setItem('qo-hide', '1'); } catch (e) {} };
    document.body.insertBefore(st, document.body.firstChild);
  }
  // the big panel above the plans
  var plans = SITE && document.querySelector('.plans');
  if (plans) plans.parentNode.insertBefore(panel(), plans);
  window.qanunOffer.panel = function () { var x = panel(); tick(); return x; };
  tick(); var timer = setInterval(tick, 1000);
})();
