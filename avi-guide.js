// Avicenna, the website guide (11 Dec 2026). A small helper in the bottom corner of alqanun.pk. No AI: fixed answers
// written by Qanun, so nothing a visitor types is sent anywhere. He points people to the free MCQs, the exams covered,
// prices, the download page and Contact us. Animated on Chrome, Edge and Firefox; a still picture on Safari, iPhone and
// iPad (they cannot show transparent WebM) and for visitors who ask for reduced motion.
(function () {
  if (window.__aviGuide) return; window.__aviGuide = true;
  var IMG = '/img/avicenna/';
  var WA = 'https://wa.me/923341910206?text=' + encodeURIComponent('Assalam Waalaikum, I have a question about Qanun.');
  var onHome = /^\/(index\.html)?$/.test(location.pathname);
  var contactUrl = onHome ? '#contact' : '/#contact';
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ua = navigator.userAgent;
  var noAlpha = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) || (/Safari\//.test(ua) && !/Chrome|Chromium|CriOS|Edg|Firefox|FxiOS|OPR|Android/.test(ua));

  // Each topic: the question shown as a button, his answer, and where to go next.
  var TOPICS = [
    { q: 'Try some free MCQs', a: 'Free MCQs, subject by subject, for MBBS, BDS, FCPS Part 1 and PGMI. Each one shows the answer and why every other option is wrong. No sign-up needed.', go: [['Open the free MCQs', '/mcqs/']] },
    { q: 'Which exams does Qanun cover?', a: 'MBBS (every year), BDS, FCPS Part 1 (Paper I for every specialty, and Paper II for the main ones, now with Radiology and Anaesthesia) and PGMI. More than 21,000 questions written for Pakistani exams: 9,900+ to practise and more than 11,000 kept only for the mock exams, with an explanation for every option.', go: [['See every subject', '/subjects.html']] },
    { q: 'Is there a free version?', a: 'Yes. The free version gives you 10 bank questions a day, with my ready-made answers on them, and the free medical books. The Student and Clinician plans open the whole bank and the AI.', go: [['Compare the plans', '/pricing.html']] },
    { q: 'What do the plans cost?', a: 'There is a Student plan and a Clinician plan, monthly, for 6 months or for a year. The pricing page shows the price for your country.', go: [['See prices', '/pricing.html']] },
    { q: 'How do I get the app?', a: 'Windows: download it. The Android app is coming soon to Google Play. On a phone, tablet or Mac, use Qanun online in Safari or Chrome, and add it to your Home Screen or Dock.', go: [['Download Qanun', '/download.html'], ['Use Qanun online', 'https://app.alqanun.pk']] },
    { q: 'How do I pay?', a: 'On Android, through Google Play. Otherwise message Dr. Owais on WhatsApp or by email: you can pay by Easypaisa, JazzCash, NayaPay, SadaPay or bank transfer, and you get a licence key.', go: [['Message on WhatsApp', WA], ['Contact us', contactUrl]] },
    { q: 'I want to talk to someone', a: 'Write to us and we usually reply within a day: WhatsApp, email support@alqanun.pk, or the form at the bottom of the home page.', go: [['Go to Contact us', contactUrl], ['WhatsApp', WA]] }
  ];

  var css = document.createElement('style');
  css.textContent = [
    '.avig{position:fixed;right:18px;bottom:18px;z-index:60;font:15px/1.5 Inter,system-ui,sans-serif}',
    '.avig-btn{display:flex;align-items:center;gap:10px;border:0;background:none;padding:0;cursor:pointer}',
    '.avig-btn{align-items:flex-end}',
    '.avig-face{width:78px;height:171px;position:relative;flex:none;background:center bottom/contain no-repeat;filter:drop-shadow(0 8px 12px rgba(8,30,40,.35));transition:transform .2s}',
    '.avig-btn:hover .avig-face,.avig-btn:focus-visible .avig-face{transform:translateY(-3px)}',
    '.avig-face video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .3s}',
    '.avig-tip{margin-bottom:96px}',
    '.avig-tip{background:#fff;color:#0F3440;border-radius:14px 14px 4px 14px;padding:9px 13px;box-shadow:0 6px 18px rgba(8,30,40,.18);font-weight:600;max-width:200px;animation:avigIn .4s ease}',
    '.avig-tip small{display:block;font-weight:400;color:#557079}',
    '.avig-panel{position:absolute;right:0;bottom:0;width:min(380px,calc(100vw - 24px));max-height:min(620px,calc(100vh - 36px));background:#fff;color:#16323B;border-radius:18px;box-shadow:0 18px 50px rgba(8,30,40,.35);display:flex;flex-direction:column;overflow:hidden;animation:avigIn .25s ease}',
    '.avig-top{display:flex;align-items:flex-end;gap:12px;padding:14px 14px 0;background:linear-gradient(180deg,#E8F2F3,#fff)}',
    '.avig-fig{width:92px;height:201px;flex:none;position:relative;background:center bottom/contain no-repeat}',
    '.avig-fig video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .3s}',
    '.avig-say{flex:1;background:#fff;border:1px solid #D5E5E7;border-radius:14px 14px 14px 4px;padding:10px 12px;margin-bottom:22px;font-size:14.5px}',
    '.avig-say b{display:block;color:#0B6B65;font-family:"Libre Baskerville",Georgia,serif;font-size:15px;margin-bottom:2px}',
    '.avig-x{position:absolute;top:8px;right:8px;width:34px;height:34px;border:0;border-radius:50%;background:rgba(255,255,255,.85);color:#16323B;font-size:20px;line-height:1;cursor:pointer}',
    '.avig-body{padding:12px 14px 14px;overflow:auto;display:flex;flex-direction:column;gap:8px}',
    '.avig-q{text-align:left;border:1px solid #CFE2E4;background:#F5FAFA;color:#0B5A55;border-radius:12px;padding:10px 12px;font:inherit;font-weight:600;cursor:pointer}',
    '.avig-q:hover,.avig-q:focus-visible{background:#E3F1F1;border-color:#0B827A;outline:none}',
    '.avig-go{display:flex;flex-wrap:wrap;gap:8px}',
    '.avig-go a{display:inline-block;background:#0B827A;color:#fff;text-decoration:none;border-radius:999px;padding:9px 16px;font-weight:600}',
    '.avig-go a + a{background:#fff;color:#0B6B65;box-shadow:inset 0 0 0 1.5px #0B827A}',
    '.avig-back{align-self:flex-start;border:0;background:none;color:#0B6B65;font:inherit;font-weight:600;cursor:pointer;padding:4px 0}',
    '.avig-note{font-size:12.5px;color:#6A848B;margin:4px 0 0}',
    '@keyframes avigIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
    '@media (max-width:640px){.avig{right:8px;bottom:8px}.avig-face{width:58px;height:58px;border-radius:50%;background:#E8F2F3 url(/img/avicenna/face.webp) center/cover no-repeat!important;box-shadow:0 0 0 2px #fff}.avig-face video{display:none}.avig-tip{display:none}.avig-fig{width:74px;height:162px}}',
    '@media (prefers-color-scheme:dark){.avig-panel{background:#0F2E3C;color:#EEF4F3}.avig-top{background:linear-gradient(180deg,#123A4A,#0F2E3C)}.avig-say{background:#0A2430;border-color:#1F4A5C}.avig-say b{color:#7FD3CB}.avig-q{background:#0A2430;border-color:#1F4A5C;color:#9FE0D8}.avig-q:hover,.avig-q:focus-visible{background:#123A4A;border-color:#3EC0B4}.avig-back{color:#7FD3CB}.avig-go a + a{background:transparent;color:#7FD3CB;box-shadow:inset 0 0 0 1.5px #3EC0B4}.avig-x{background:rgba(15,46,60,.85);color:#EEF4F3}.avig-note{color:#9DB5BB}}',
    '@media print{.avig{display:none}}'
  ].join('');
  document.head.appendChild(css);

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  var root = el('div', 'avig');
  var btn = el('button', 'avig-btn'); btn.type = 'button'; btn.setAttribute('aria-label', 'Ask Avicenna, the Qanun guide'); btn.setAttribute('aria-expanded', 'false');
  var face = el('span', 'avig-face'); face.style.backgroundImage = 'url(' + IMG + 'still.webp)';
  // The whole figure stands in the corner, as in the app; he moves where the browser can show it.
  function living(box) {
    if (calm || noAlpha) return null;
    var v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true; v.setAttribute('aria-hidden', 'true');
    v.src = IMG + 'idle.webm';
    v.addEventListener('playing', function () { v.style.opacity = '1'; box.style.backgroundImage = 'none'; }, { once: true });
    v.onerror = function () { v.remove(); box.style.backgroundImage = 'url(' + IMG + 'still.webp)'; };
    box.appendChild(v); v.play().catch(function () {}); return v;
  }
  var miniVid = living(face);
  var tip = null;
  btn.appendChild(face); root.appendChild(btn);

  var panel = null, say = null, body = null, fig = null;
  function build() {
    panel = el('div', 'avig-panel'); panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Avicenna, the Qanun guide');
    var top = el('div', 'avig-top');
    fig = el('div', 'avig-fig'); fig.style.backgroundImage = 'url(' + IMG + 'still.webp)';
    living(fig);
    say = el('div', 'avig-say');
    var x = el('button', 'avig-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.onclick = close;
    top.appendChild(fig); top.appendChild(say); panel.appendChild(top); panel.appendChild(x);
    body = el('div', 'avig-body'); panel.appendChild(body);
    root.appendChild(panel);
  }
  function speak(title, text) { say.textContent = ''; say.appendChild(el('b', null, title)); say.appendChild(document.createTextNode(text)); }
  function menu() {
    speak('Assalam o Alaikum!', 'I am Avicenna, your guide to Qanun. What would you like to know?');
    body.textContent = '';
    TOPICS.forEach(function (t) { var b = el('button', 'avig-q', t.q); b.type = 'button'; b.onclick = function () { answer(t); }; body.appendChild(b); });
    body.appendChild(el('p', 'avig-note', 'These are ready-made answers. For anything else, use Contact us.'));
    var f = body.querySelector('button'); if (f) f.focus();
  }
  function answer(t) {
    speak(t.q, t.a);
    body.textContent = '';
    var go = el('div', 'avig-go');
    t.go.forEach(function (g) {
      var a = el('a', null, g[0]); a.href = g[1];
      if (/^https?:/.test(g[1])) { a.target = '_blank'; a.rel = 'noopener'; }
      if (g[1].charAt(0) === '#') a.onclick = function () { close(); };
      go.appendChild(a);
    });
    body.appendChild(go);
    var back = el('button', 'avig-back', '← Other questions'); back.type = 'button'; back.onclick = menu; body.appendChild(back);
    var first = go.querySelector('a'); if (first) first.focus();
  }
  function open() {
    store.set('qanun_avig_seen', '1');
    if (tip) { tip.remove(); tip = null; }
    if (!panel) build();
    panel.style.display = ''; btn.style.visibility = 'hidden'; if (miniVid) miniVid.pause(); btn.setAttribute('aria-expanded', 'true');
    var v = fig.querySelector('video'); if (v) v.play().catch(function () {});
    menu();
  }
  function close() {
    if (!panel) return;
    panel.style.display = 'none'; btn.style.visibility = ''; if (miniVid) miniVid.play().catch(function () {}); btn.setAttribute('aria-expanded', 'false');
    var v = fig.querySelector('video'); if (v) v.pause();
    btn.focus();
  }
  btn.onclick = open;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel && panel.style.display !== 'none') close(); });

  function start() {
    document.body.appendChild(root);
    // A short greeting beside his face the first time only (computers; phones show just the face).
    if (!store.get('qanun_avig_seen')) setTimeout(function () {
      if (panel && panel.style.display !== 'none') return;
      tip = el('span', 'avig-tip', 'Need help?'); tip.appendChild(el('small', null, 'Ask Avicenna'));
      btn.insertBefore(tip, face);
    }, 5000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
