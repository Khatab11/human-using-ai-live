/* Designer Kit terminals (approved by Khattab 2026-12-22: «أيوة كده… هذا هو المطلوب»).
   A real-looking terminal open FLAT on the site's TV static, drawn live in the page (no video):
   sharp text on every screen, a few KB instead of ~3 MB per film.
   Source of the look and timing: brand/humanusingai/shots/kit/hua-flat.js + shots/dk2-0X/shot.html.
   Each <figure class="dkt" data-term="start|question|files|audit|bridge|learn"> gets one 6 s loop. It runs only while on screen;
   with reduced motion it shows the finished frame and stays still. */
(() => {
  const W = 1920, H = 1080, DUR = 6, B = { win: .24, cut: 5.68 };
  const CUR = '<span class="cur"></span>';
  const pad = (s, n) => s + ' '.repeat(Math.max(1, n - s.length));
  const typed = (t, t0, step, total) => t < t0 ? 0 : Math.min(total, 1 + Math.floor((t - t0) / step));
  const blink = t => Math.floor(t / .6) % 2 === 0;
  const noise = (buf, k) => { for (let i = 0; i < buf.length; i++) { const v = (Math.random() * Math.random() * 510) | 0, c = ((v > 255 ? 255 : v) * k) | 0; buf[i] = 0xff000000 | c << 16 | c << 8 | c; } };

  // ── the three scripts (same lines as the approved films) ──
  const CMD = '/product-brain';
  const FILES = [
    ['vision.md', 'The problem, the promise, why now'], ['goals.md', 'North star and three 90-day goals'],
    ['users.md', 'Who they are, their job, their words'], ['PRD.md', 'The living spec, one part per feature'],
    ['flows.md', 'The main flows, and where they break'], ['DESIGN.md', 'Principles, tokens, type, components'],
    ['competitors.md', 'How the competitors compare'], ['decisions.md', 'Every decision: when, why, who'],
    ['open-questions.md', "What we still don't know"], ['sources.md', 'Where every fact came from'],
  ];
  const prompt = (t, out, cs = .05) => { const c = typed(t, .5, cs, CMD.length); return `<span class="p">~/bakery-app ❯ </span><span class="b">${CMD.slice(0, c)}</span>${t < out && (c < CMD.length || blink(t)) ? CUR : ''}\n`; };
  const SHOTS = {
    start: { title: '~/bakery-app — terminal', frame(t, mark) {
      const OUT = ['H', '<span class="d">No product/ folder here yet, so we start from the top.</span>', 'Before I write anything, one question:', '', '<span class="b">Do you already have a product?</span>', ''];
      const OPTS = [['A', 'Existing product', 'site, app, Figma, docs → Audit'], ['B', 'From zero', 'just an idea → Interview'], ['C', 'Both', 'audit first, then only the gaps']];
      const T = { out: 1.45, ls: .2, ans: 3.9, sel: 4.3 };
      let h = prompt(t, T.out); if (t < T.out) return h;
      const n = 1 + Math.floor((t - T.out) / T.ls); h += '\n';
      OUT.slice(0, n).forEach(l => h += (l === 'H' ? `${mark}<span class="b">product-brain</span>` : l) + '\n');
      OPTS.slice(0, Math.max(0, n - OUT.length)).forEach(([k, a, b]) => { const row = `  [${k}] <span class="b">${pad(a, 18)}</span><span class="d">${b}</span>  `; h += (k === 'B' && t >= T.sel ? `<span class="sel">${row}</span>` : row) + '\n'; });
      if (n >= OUT.length + OPTS.length) h += `\n<span class="p">❯ </span><span class="b">${t >= T.ans ? 'B' : ''}</span>${t < T.sel || blink(t) ? CUR : ''}`;
      return h;
    } },
    question: { title: 'product-brain — interview', frame(t, mark) {
      const ANS = 'Mona, 34. She runs a home bakery and takes orders on WhatsApp late at night. When the chats pile up, she loses orders.'.split(' ');
      const T = { head: .5, ans: 1.3, ws: .11, next: 4.6 };
      if (t < T.head) return '';
      let h = `${mark}<span class="b">product-brain</span><span class="d">  interview · question 3 of 9  </span>■■■<span class="d">□□□□□□</span>\n\n`;
      h += `<span class="big">Who is your primary user?</span>\n<span class="d">A real person you could name. Their context,\nand the moment they need you.</span>\n\n`;
      h += `<span class="d">  [1] A real person   [2] A group I know   [3] I don't know yet</span>\n\n`;
      const w = typed(t, T.ans, T.ws, ANS.length), lines = []; let l = '';
      for (const x of ANS.slice(0, w)) { if ((l + ' ' + x).trim().length > 58) { lines.push(l); l = x; } else l = (l + ' ' + x).trim(); } if (l) lines.push(l);
      h += `<span class="p">❯ </span>` + lines.map(x => `<span class="b">${x}</span>`).join('\n  ') + (t < T.next && (w < ANS.length || blink(t)) ? CUR : '') + '\n';
      if (t >= T.next) h += `\n<span class="d">Got it. Next: the promise, in one sentence (4 of 9)</span>${blink(t) ? CUR : ''}`;
      return h;
    } },
    files: { title: '~/bakery-app — product-brain', frame(t, mark) {
      const T = { out: 1.35, fs: .3 };
      let h = prompt(t, T.out, .045); if (t < T.out) return h;
      const written = Math.min(FILES.length, Math.floor((t - T.out) / T.fs));
      h += `\n${mark}<span class="b">product-brain</span><span class="d">  writing your product's brain</span>\n\n<span class="b">product/</span>\n`;
      FILES.forEach(([n, d], i) => { const br = i === FILES.length - 1 ? '└── ' : '├── ';
        if (i < written) h += `<span class="d">${br}</span><span class="b">${pad(n, 20)}</span><span class="d">${pad(d, 40)}</span>✓\n`;
        else if (i === written) h += `<span class="d">${br}</span><span class="b">${pad(n, 20)}</span><span class="d">writing</span>${CUR}\n`; });
      if (written >= FILES.length) h += `<span class="ready">10 files · ready</span>`;
      return h;
    } },
    // Audit mode: reads what exists, scores 8 areas 1–5 (product-brain SKILL §2.3), ends with the top fixes
    audit: { title: 'product-brain — audit', frame(t, mark) {
      const SRC = ['site', 'app', 'Figma', '3 competitors'];
      const SC = [['Problem and goal', 4], ['Users', 2], ['Docs', 2], ['UX', 3], ['Design consistency', 2], ['Accessibility', 3], ['Positioning', 4], ['Execution', 1]];
      const FIX = 'Fix #1  Orders get lost in chat → one order inbox', MORE = ['#2  No goal in numbers → set the 90-day target', '#3  Backlog without owners → one owner per card'];
      const T = { head: .5, src: .8, ss: .22, sc: 1.9, ls: .2, fix: 3.75, cs: .02, more: 4.55, ms: .2, chip: 5.0 };
      if (t < T.head) return '';
      let h = `${mark}<span class="b">product-brain</span><span class="d">  audit · bakery-app</span>\n\n<span class="d">reading </span>`;
      const ns = typed(t, T.src, T.ss, SRC.length);
      h += SRC.slice(0, ns).map(s => `<span class="b">${s}</span> ✓`).join('<span class="d">  ·  </span>') + (ns < SRC.length ? CUR : '') + '\n\n';
      const n = t < T.sc ? 0 : Math.min(SC.length, 1 + Math.floor((t - T.sc) / T.ls));
      SC.slice(0, n).forEach(([a, s]) => { const row = `  ${pad(a, 22)}${'■'.repeat(s)}<span class="d">${'□'.repeat(5 - s)}</span>  <span class="b">${s}</span>  `; h += (s === 1 && t >= T.fix ? `<span class="sel">${row}</span>` : row) + '\n'; });
      if (t >= T.fix) { const c = typed(t, T.fix, T.cs, FIX.length); h += `\n<span class="b">${FIX.slice(0, c)}</span>${t < T.more ? CUR : ''}\n`;
        MORE.slice(0, t < T.more ? 0 : 1 + Math.floor((t - T.more) / T.ms)).forEach(l => h += `<span class="d">    ${l}</span>\n`); }
      if (t >= T.chip) h += `<span class="ready">AUDIT.md · top 5 fixes</span>`;
      return h;
    } },
    // board-bridge: Trello "Ready for Dev" → Linear issues, Linear status → back to the card. Always a dry run first.
    bridge: { title: 'board-bridge — sync', lg: true, frame(t, mark) {
      const C = '/board-bridge sync', ROWS = [
        ['+', 'Order inbox', 'new issue BAK-41'], ['+', 'Night reminders', 'new issue BAK-42'],
        ['↺', 'BAK-37 done', 'card → Shipped'], ['?', 'BAK-39', 'design question → card'],
      ];
      const T = { out: 1.4, ls: .22, yes: 4.05, chip: 4.55 };
      const c = typed(t, .45, .05, C.length);
      let h = `<span class="p">❯ </span><span class="b">${C.slice(0, c)}</span>${t < T.out ? CUR : ''}\n`; if (t < T.out) return h;
      const n = 1 + Math.floor((t - T.out) / T.ls);
      const L = [`${mark}<span class="b">board-bridge</span><span class="d">  dry run</span>`, '', `<span class="d">Trello</span> Ready for Dev <span class="d">⇄</span> <span class="d">Linear</span>`, ''];
      L.slice(0, n).forEach(l => h += l + '\n');
      ROWS.slice(0, Math.max(0, n - L.length)).forEach(([k, a, b]) => h += `<span class="b">${k}</span> ${pad(a, 17)}<span class="d">${b}</span>\n`);
      if (n >= L.length + ROWS.length) h += `\n<span class="b">Apply 4 changes?</span> <span class="d">[y/n]</span> <span class="b">${t >= T.yes ? 'y' : ''}</span>${t < T.chip ? CUR : ''}\n`;
      if (t >= T.chip) h += `<span class="ready">4 synced · 0 drift</span>`;
      return h;
    } },
    // kit-learn: a correction becomes one rule in product/lessons.md, only after a yes
    learn: { title: 'kit-learn', lg: true, frame(t, mark) {
      const SAY = 'no gradients on buttons. ever.', RULE = 'No gradients on buttons or cards';
      const T = { out: 1.75, rule: 2.05, cs: .028, ask: 3.15, yes: 3.75, chip: 4.4 };
      const c = typed(t, .45, .042, SAY.length);
      let h = `<span class="p">❯ </span><span class="b">${SAY.slice(0, c)}</span>${t < T.out ? CUR : ''}\n`; if (t < T.out) return h;
      h += `\n${mark}<span class="b">kit-learn</span><span class="d">  the rule behind it</span>\n\n`;
      if (t >= T.rule) h += `<span class="sel"> ${RULE.slice(0, typed(t, T.rule, T.cs, RULE.length))} </span>\n<span class="d">  DESIGN.md: flat brand</span>\n\n`;
      if (t >= T.ask) h += `<span class="b">Save this as a rule?</span> <span class="d">[y/n]</span> <span class="b">${t >= T.yes ? 'y' : ''}</span>${t < T.chip ? CUR : ''}\n`;
      if (t >= T.chip) h += `<span class="d">product/lessons.md  + #7 · 2026-12-22</span>\n<span class="ready">rule saved · won't happen twice</span>`;
      return h;
    } },
  };

  // the terminal itself stays English, like a real one; only its label follows the page language
  const EX = () => document.documentElement.lang === 'ar' ? 'مثال مكتوب' : 'Written example';
  new MutationObserver(() => document.querySelectorAll('.dkt-bar em').forEach(e => e.textContent = EX())).observe(document.documentElement, { attributeFilter: ['lang'] });
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const all = [];
  document.querySelectorAll('figure.dkt[data-term]').forEach(fig => {
    const S = SHOTS[fig.dataset.term]; if (!S) return;
    fig.innerHTML = `<div class="dkt-stage" aria-hidden="true"><canvas width="960" height="540"></canvas><div class="dkt-win"><div class="dkt-bar"><i></i><i></i><i></i><b>${S.title}</b><em>${EX()}</em></div><div class="dkt-body${S.lg ? ' lg' : ''}"></div></div></div>`;
    const stage = fig.firstChild, cv = stage.querySelector('canvas'), x = cv.getContext('2d'), img = x.createImageData(960, 540), buf = new Uint32Array(img.data.buffer);
    const win = stage.querySelector('.dkt-win'), body = stage.querySelector('.dkt-body');
    const mc = document.createElement('canvas'); mc.width = mc.height = 12; const mx = mc.getContext('2d'), mi = mx.createImageData(12, 12), mb = new Uint32Array(mi.data.buffer);
    const fit = () => { stage.style.transform = `scale(${fig.clientWidth / W})`; };
    new ResizeObserver(fit).observe(fig); fit();
    let last = '', lastTick = -1, markURL = '';
    const draw = t => {
      const tick = Math.floor(t / .04);
      if (tick !== lastTick) { lastTick = tick; noise(buf, .42); x.putImageData(img, 0, 0); if (tick % 2 === 0 || !markURL) { noise(mb, 1); mx.putImageData(mi, 0, 0); markURL = mc.toDataURL(); } }
      const on = t >= B.win && t < B.cut; win.style.display = on ? 'block' : 'none'; if (!on) return;
      const d = t - B.win, k = d < .04 ? 24 : 10;
      win.style.transform = d < .04 ? 'translate(-14px,-14px)' : d < .08 ? 'translate(4px,4px)' : 'none';
      win.style.boxShadow = `${k}px ${k}px 0 #f4f4f1`;
      const h = S.frame(t, `<img class="mk" alt="" src="${markURL}">`);
      if (h !== last) { last = h; body.innerHTML = h; }   // only touches the DOM when something changed
    };
    const item = { fig, draw, on: false, t0: 0 };
    all.push(item);
    if (fig.dataset.t) { draw(+fig.dataset.t); item.frozen = true; } else if (still) draw(5);   // data-t = a fixed frame (share image, tests)
  });
  if (still || !all.length) return;
  const io = new IntersectionObserver(es => es.forEach(e => { const it = all.find(a => a.fig === e.target); if (!it) return; if (e.isIntersecting && !it.on) { it.on = true; it.t0 = performance.now(); } else if (!e.isIntersecting) it.on = false; }), { threshold: .25 });
  all.forEach(a => { if (!a.frozen) io.observe(a.fig); });
  const loop = now => { all.forEach(a => { if (a.on) a.draw(((now - a.t0) / 1000) % DUR); }); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})();
