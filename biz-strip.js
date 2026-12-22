/* Business consultation pop-up · media strip, FLAT "meeting" version (his notes 2026-12-22):
   no 3D mock-up; draw it on the screen in our style; it must show HIM and the CLIENT in a meeting with an AI bot.
   The strip IS the call screen, real HTML in the site's look (hard borders, hard shadows, Chakra Petch, site colours).
   Tiles: KHATTAB (his real clip from the site, grey), YOU (the client, camera off), AI (the brand's TV-static square, taking notes).
   System rule kept: only the one who speaks is sharp (thick border, hard shadow); the others are soft.
   Beats: static → tune-in (4 bars, 40 ms each) → the client says the problem → Khattab answers → the AI writes the finding
   (the one green) → hold. Hard steps only, no fades, no bounce.
   BizStrip.mount(afterEl, { manual, media }) → { seek(t), end, video }   ·   live: plays once; reduced motion: last frame. */
(function(){
  var W = 434, H = 217, END = 5.4;
  var AR = document.documentElement.lang === 'ar';
  var T = AR ? {
    head: 'استشارة · 30 دقيقة', me: 'خطّاب', you: 'إنت', ai: 'AI · ملاحظات',
    lines: [
      { who: 1, t0: 1.0, text: 'عايزين نحط AI في الأبلكيشن. نبدأ منين؟' },
      { who: 0, t0: 2.35, text: 'الأول: إيه اللي بيعطّل عملاءك؟' },
      { who: 2, t0: 3.6, text: 'الخطة: نبدأ بفيتشر AI واحدة.', find: 'بروتوتايب في 5 أيام' }
    ]
  } : {
    head: 'Consultation · 30 min', me: 'Khattab', you: 'You', ai: 'AI · notes',
    lines: [
      { who: 1, t0: 1.0, text: 'We want AI in our app. Where do we start?' },
      { who: 0, t0: 2.35, text: 'First, what slows your customers down?' },
      { who: 2, t0: 3.6, text: 'Plan: start with one AI feature.', find: 'Prototype in 5 days' }
    ]
  };

  var css =
  '.bs{position:relative;aspect-ratio:2/1;overflow:hidden;background:var(--paper);border-bottom:3px solid var(--ink)}' +
  '.bs-st{position:absolute;left:0;top:0;width:' + W + 'px;height:' + H + 'px;transform-origin:0 0;color:var(--ink);font-family:var(--disp)}' +
  '.bs-tv{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;z-index:5}' +
  '.bs-bar{position:absolute;left:0;right:0;background:#000;z-index:6}' +
  '.bs-top{position:absolute;left:14px;right:14px;top:10px;display:flex;justify-content:space-between;align-items:center;font:700 10px/1 var(--disp);letter-spacing:.1em;text-transform:uppercase}' +
  '.bs-top i{display:inline-block;width:7px;height:7px;background:var(--ink);margin-inline-end:7px;vertical-align:0}' +
  '.bs-clock{font-variant-numeric:tabular-nums;border:1.5px solid var(--ink);padding:3px 6px 2px}' +
  '.bs-tile{position:absolute;top:30px;width:128px;height:96px;border:2px solid var(--g2);background:var(--g1);overflow:hidden;box-sizing:border-box}' +
  '.bs-tile video{width:100%;height:100%;object-fit:cover;object-position:50% 40%;filter:grayscale(1) contrast(1.05);display:block}' +
  '.bs-tile canvas{width:100%;height:100%;image-rendering:pixelated;display:block}' +
  '.bs-tile.on{border:3px solid var(--ink);box-shadow:5px 5px 0 var(--ink);z-index:2}' +
  '.bs-tile.soft{filter:blur(1.2px);opacity:.45}' +
  '.bs-name{position:absolute;left:5px;bottom:5px;background:var(--paper);color:var(--ink);border:1.5px solid var(--ink);font:700 9px/1 var(--disp);letter-spacing:.08em;text-transform:uppercase;padding:3px 5px 2px}' +
  'html[dir=rtl] .bs-name{left:auto;right:5px}' +
  '.bs-you{position:absolute;inset:0;display:grid;place-items:center}' +
  '.bs-you b{width:38px;height:38px;border:2px solid var(--ink);display:grid;place-items:center;font:700 16px/1 var(--disp)}' +
  '.bs-vu{position:absolute;right:7px;bottom:7px;display:flex;gap:2px;align-items:flex-end;height:14px}' +
  'html[dir=rtl] .bs-vu{right:auto;left:7px}' +
  '.bs-vu u{width:3px;background:var(--ink);display:block}' +
  '.bs-cap{position:absolute;left:14px;right:14px;top:140px;bottom:12px;border:2px solid var(--ink);padding:9px 11px;box-sizing:border-box;display:flex;flex-direction:column;gap:6px}' +
  '.bs-who{font:700 9px/1 var(--disp);letter-spacing:.1em;text-transform:uppercase;color:var(--g3)}' +
  '.bs-say{font:600 14px/1.25 var(--disp)}' +
  '.bs-say:after{content:"";display:inline-block;width:6px;height:13px;background:var(--ink);vertical-align:-2px;margin-inline-start:3px}' +
  '.bs-say.done:after{display:none}' +
  '.bs-find{display:none;position:absolute;top:7px;right:9px;align-items:center}' +
  'html[dir=rtl] .bs-find{right:auto;left:9px}' +
  '.bs-green{background:#35d46b;color:#0a0a0a;font:700 11px/1 var(--disp);letter-spacing:.06em;padding:5px 7px 4px}' +
  '.bs .slap{transform:translate(-3px,-3px)!important;box-shadow:8px 8px 0 var(--ink)!important}' +
  'html[dir=rtl] .bs-st{direction:rtl}';

  function el(tag, cls, html, parent){ var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
  function noise(ctx, img, f){ var r = (f * 7919 + 1) % 233280, d = img.data; for (var i = 0; i < d.length; i += 4) { r = (r * 9301 + 49297) % 233280; var a = r / 233280; r = (r * 9301 + 49297) % 233280; var v = Math.min(255, a * (r / 233280) * 510) | 0; d[i] = d[i+1] = d[i+2] = v; d[i+3] = 255; } ctx.putImageData(img, 0, 0); }

  function mount(after, opt){
    opt = opt || {};
    if (!document.getElementById('bs-css')) { var st = el('style'); st.id = 'bs-css'; st.textContent = css; document.head.appendChild(st); }
    var box = el('div', 'bs'); box.setAttribute('aria-hidden', 'true'); after.after(box);
    var S = el('div', 'bs-st', null, box);
    var tv = el('canvas', 'bs-tv', null, box); tv.width = 145; tv.height = 72; var tx = tv.getContext('2d'), timg = tx.createImageData(145, 72);
    var bars = [0, 1, 2, 3].map(function(i){ var b = el('div', 'bs-bar', null, box); b.style.top = (i * 25) + '%'; b.style.height = '25%'; return b; });
    var fit = function(){ S.style.transform = 'scale(' + (box.clientWidth / W) + ')'; }; fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(box);

    el('div', 'bs-top', '<span><i></i>' + T.head + '</span><span class="bs-clock">00:00</span>', S);
    var clock = S.querySelector('.bs-clock');
    var rtl = document.documentElement.dir === 'rtl', X = [14, 153, 292];
    var tiles = [0, 1, 2].map(function(i){ var t = el('div', 'bs-tile', null, S); t.style[rtl ? 'right' : 'left'] = X[i] + 'px'; return t; });
    var vid = el('video', null, null, tiles[0]); vid.muted = true; vid.playsInline = true; vid.loop = true; vid.preload = 'auto';
    vid.src = (opt.media || 'media/') + 'me.mp4?v=3'; vid.poster = (opt.media || 'media/') + 'me-poster.webp?v=3';
    el('span', 'bs-name', T.me, tiles[0]);
    var you = el('div', 'bs-you', '<b>' + (AR ? 'إ' : 'Y') + '</b>', tiles[1]); el('span', 'bs-name', T.you, tiles[1]);
    var vu = el('span', 'bs-vu', '<u></u><u></u><u></u><u></u>', tiles[1]), vus = vu.querySelectorAll('u');
    var ac = el('canvas', null, null, tiles[2]); ac.width = 64; ac.height = 48; var ax = ac.getContext('2d'), aimg = ax.createImageData(64, 48);
    el('span', 'bs-name', T.ai, tiles[2]);
    var cap = el('div', 'bs-cap', '<span class="bs-who"></span><span class="bs-say"></span><span class="bs-find"></span>', S);
    var who = cap.querySelector('.bs-who'), say = cap.querySelector('.bs-say'), find = cap.querySelector('.bs-find');
    var names = [T.me, T.you, 'AI'];

    function seek(t){
      var f = Math.floor(t * 25);
      tv.style.display = t < .56 ? 'block' : 'none'; if (t < .56) noise(tx, timg, f);
      var k = t < .4 ? 0 : Math.min(4, 1 + Math.floor((t - .4) / .04));
      bars.forEach(function(b, i){ b.style.display = (t >= .4 && t < .56 && i >= k) ? 'block' : 'none'; });
      var s = Math.max(0, Math.floor(t * 3)); clock.textContent = '00:' + (s < 10 ? '0' : '') + s;   // call clock, fast
      var L = null; T.lines.forEach(function(l){ if (t >= l.t0) L = l; });
      var spk = L ? L.who : -1;
      tiles.forEach(function(e, i){ e.classList.toggle('on', i === spk); e.classList.toggle('soft', spk >= 0 && i !== spk); });
      tiles.forEach(function(e, i){ e.classList.toggle('slap', L && i === spk && t - L.t0 < .08); });
      noise(ax, aimg, spk === 2 ? f : 3);                                                         // the AI square only crackles while it writes
      vus.forEach(function(u, j){ u.style.height = (spk === 1 ? [4, 10, 14, 7, 12, 5][(f + j * 2) % 6] : 3) + 'px'; });
      who.textContent = L ? names[L.who] : '';
      var words = L ? L.text.split(' ') : [], n = L ? Math.min(words.length, 1 + Math.floor((t - L.t0) / .12)) : 0;
      say.textContent = words.slice(0, n).join(' '); say.classList.toggle('done', !L || (n >= words.length && L.who === 2));
      var fd = L && L.find && t >= L.t0 + words.length * .12 + .3;
      find.style.display = fd ? 'flex' : 'none';
      if (fd) { find.innerHTML = '<span class="bs-green">' + L.find + '</span>'; var g = find.firstChild; g.classList.toggle('slap', t - (L.t0 + words.length * .12 + .3) < .08); }
      return vid;
    }
    var api = { seek: seek, end: END, video: vid };
    if (opt.manual) { vid.pause(); seek(0); return api; }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { seek(END); return api; }
    vid.play().catch(function(){});
    var t0 = performance.now(); (function loop(){ var t = (performance.now() - t0) / 1000; seek(Math.min(t, END)); if (t < END) requestAnimationFrame(loop); })();
    return api;
  }

  window.BizStrip = { mount: mount };
})();
