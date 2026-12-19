/* Case studies: opens the locked page, loads its media when it comes near, and runs the "every screen" browser.
   Locked files are AES-256-GCM (see tools/lock.mjs). Private previews call HUACase.openPlain instead.
   Open cases (cases.py: open=...) are plain pages: their words are in the HTML and HUA_OPEN lists their pictures and films. */
window.HUACase = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const ICON = { play: 'M6 3L20 12L6 21Z', pause: 'M5 4H10V20H5ZM14 4H19V20H14Z', x: 'M4 6L6 4L12 10L18 4L20 6L14 12L20 18L18 20L12 14L6 20L4 18L10 12Z', prev: 'M15 3L17 5L10 12L17 19L15 21L6 12Z', next: 'M9 3L7 5L14 12L7 19L9 21L18 12Z' };
  const svg = (k) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
  const iconBtn = (k, label, cls = '') => { const b = el('button', `btn btn-sm cs-ib ${cls}`); b.type = 'button'; b.innerHTML = svg(k); b.setAttribute('aria-label', label); return b; };
  const MIME = { film: 'video/mp4' }, KEY = 'hua-cases';

  /* ---- lock */
  let key = null;
  const hex = (s) => Uint8Array.from(s.match(/../g), (x) => parseInt(x, 16)), toHex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
  const keep = { get: () => { try { return sessionStorage.getItem(KEY); } catch { return null; } }, set: (v) => { try { sessionStorage.setItem(KEY, v); } catch { /* private mode: ask again next time */ } }, drop: () => { try { sessionStorage.removeItem(KEY); } catch { /* nothing kept */ } } };
  const useRaw = async (raw) => { key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']); };
  async function derive(pass) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveBits']);
    return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: hex(window.HUA_SALT), iterations: 600000 }, base, 256));
  }
  async function bytes(url) {
    const r = await fetch(url); if (!r.ok) throw new Error('net'); const b = await r.arrayBuffer();
    return key ? crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12)) : b;
  }

  /* ---- media */
  // files[name] is a URL, or [url] when a private preview joins many files in one JSON: { name: base64 }
  let files = {}; const made = {}, whole = {};
  const load = (name) => { const f = files[name]; return Array.isArray(f) ? (whole[f[0]] ||= fetch(f[0]).then((x) => { if (!x.ok) throw new Error('net'); return x.json(); })).then((j) => Uint8Array.from(atob(j[name]), (c) => c.charCodeAt(0)).buffer) : bytes(f); };
  const src = (name) => made[name] ||= key || Array.isArray(files[name]) ? load(name).then((b) => URL.createObjectURL(new Blob([b], { type: MIME[name.split('/')[0]] || 'image/webp' }))) : Promise.resolve(files[name]);
  const packs = {};
  const pack = (name) => packs[name] ||= load(name).then((b) => {
    const n = new DataView(b).getUint32(0, true), sizes = JSON.parse(new TextDecoder().decode(b.slice(4, 4 + n))); let at = 4 + n;
    return sizes.map((s) => { const u = URL.createObjectURL(new Blob([b.slice(at, at + s)], { type: 'image/webp' })); at += s; return u; });
  });
  let seen = [];
  const near = (nodes, f, margin = '900px') => { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); f(e.target); } }), { root: document, rootMargin: margin, scrollMargin: margin }); nodes.forEach((n) => io.observe(n)); seen.push(io); };

  function media(root) {
    near($$('img[data-m]', root), async (i) => { try { i.src = await src(i.dataset.m); } catch { i.closest('figure')?.classList.add('cs-lost'); } });
    near($$('video[data-m]', root), async (v) => { v.muted = true;
      try { v.poster = await src(v.dataset.poster); } catch { /* the film still loads */ }
      const b = iconBtn(still() ? 'play' : 'pause', still() ? 'Play film' : 'Pause film', 'cs-vb'); v.after(b); let held = still(), inView = false, ready = null;
      const set = () => { b.innerHTML = svg(held ? 'play' : 'pause'); b.setAttribute('aria-label', held ? 'Play film' : 'Pause film'); };
      const run = async () => { if (held || !inView) return v.pause(); ready ||= src(v.dataset.m).then((u) => { v.src = u; }); try { await ready; } catch { ready = null; v.closest('figure').classList.add('cs-lost'); return; } if (inView && !held) v.play().catch(() => { held = true; set(); }); };
      b.onclick = () => { held = !held; set(); run(); };
      const io = new IntersectionObserver(([e]) => { inView = e.intersectionRatio > 0.25; run(); }, { threshold: [0, 0.3] }); io.observe(v); seen.push(io);
    });
  }

  /* ---- one screen, full size */
  let box = null;
  function viewer(title, list, at, from) {
    box?.remove(); const d = box = el('dialog', 'cs-view'); d.setAttribute('aria-label', title); let n = at, timer = 0, raf = 0, playing = false;
    const top = el('div', 'cs-vt'), h = el('p', 'cs-vh'), b = el('b', '', title), c = el('span'), play = iconBtn('play', 'Play this flow'), shut = iconBtn('x', 'Close'); h.append(b, c); top.append(h); if (list.length > 1) top.append(play); top.append(shut);
    const stage = el('div', 'cs-st'), pic = el('div', 'cs-sp'), img = el('img'); pic.tabIndex = 0; pic.append(img); stage.append(pic);
    const prev = iconBtn('prev', 'Previous screen', 'cs-go cs-prev'), next = iconBtn('next', 'Next screen', 'cs-go cs-next1'); if (list.length > 1) stage.append(prev, next);
    d.append(top, stage); document.body.append(d);
    const halt = () => { clearTimeout(timer); cancelAnimationFrame(raf); };
    const show = async (i) => {
      halt(); n = (i + list.length) % list.length; const s = list[n]; c.textContent = `${s.c}${list.length > 1 ? `, ${n + 1} of ${list.length}` : ''}`; const want = n, u = await s.u(); if (want !== n) return;
      img.src = u; img.alt = s.c; img.width = s.w; img.height = s.h; pic.classList.toggle('is-m', !!s.m); pic.scrollTop = 0; if (!still()) pic.animate([{ opacity: 0, translate: '24px 0' }, { opacity: 1, translate: '0 0' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
      if (playing) { await img.decode().catch(() => {}); walk(); }
    };
    const walk = () => { halt(); const more = pic.scrollHeight - pic.clientHeight; if (more < 40 || still()) { timer = setTimeout(() => show(n + 1), 1800); return; } let t0 = 0; const dur = Math.min(5200, 900 + more * 1.6); const step = (t) => { t0 ||= t; const k = Math.max(0, Math.min(1, (t - t0 - 600) / dur)); pic.scrollTop = more * (k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2); if (t - t0 < dur + 1300) raf = requestAnimationFrame(step); else show(n + 1); }; raf = requestAnimationFrame(step); };
    const flip = () => { playing = !playing; play.innerHTML = svg(playing ? 'pause' : 'play'); play.setAttribute('aria-label', playing ? 'Pause' : 'Play this flow'); if (playing) walk(); else halt(); };
    play.onclick = flip; prev.onclick = () => show(n - 1); next.onclick = () => show(n + 1); shut.onclick = () => d.close();
    d.addEventListener('click', (e) => { if (e.target === d || e.target === stage) d.close(); });
    d.addEventListener('keydown', (e) => { if (list.length > 1 && e.key === 'ArrowRight') show(n + 1); else if (list.length > 1 && e.key === 'ArrowLeft') show(n - 1); else return; e.preventDefault(); });
    d.addEventListener('close', () => { halt(); d.remove(); box = null; document.documentElement.style.overflow = ''; from?.focus({ preventScroll: true }); });
    document.documentElement.style.overflow = 'hidden'; d.showModal(); show(at);
  }

  /* ---- every screen, flow by flow */
  function browse(host, flows) {
    const kinds = [...new Set(flows.map((f) => f.k))], S = { kind: kinds[0], q: '', dev: 'All', grid: false };
    const bar = el('div', 'cs-bar'), side = el('nav', 'cs-side'), list = el('div', 'cs-flows'); side.setAttribute('aria-label', 'Flows');
    const seg = (label, opts, get, set) => { const g = el('div', 'cs-seg'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', label); opts.forEach((o) => { const b = el('button', '', o); b.type = 'button'; b.setAttribute('aria-pressed', get() === o); b.onclick = () => { set(o); $$('button', g).forEach((x) => x.setAttribute('aria-pressed', x === b)); draw(); }; g.append(b); }); return g; };
    const find = el('input'); find.type = 'search'; find.placeholder = 'Find a screen'; find.id = 'find-screen'; find.setAttribute('aria-label', 'Find a screen'); let wait; find.oninput = () => { clearTimeout(wait); wait = setTimeout(() => { S.q = find.value.trim().toLowerCase(); draw(); }, 140); };
    if (kinds.length > 1) bar.append(seg('Kind', kinds, () => S.kind, (v) => { S.kind = v; }));
    const all = flows.flatMap((f) => f.s); if (all.some((s) => s[3]) && all.some((s) => !s[3])) bar.append(seg('Device', ['All', 'Mobile', 'Desktop'], () => S.dev, (v) => { S.dev = v; }));
    bar.append(seg('View', ['Rows', 'Grid'], () => (S.grid ? 'Grid' : 'Rows'), (v) => { S.grid = v === 'Grid'; })); bar.append(find); host.append(bar); const main = el('div', 'cs-bw'); main.append(side, list); host.append(main);
    let spy = null;
    function draw() {
      const hit = flows.map((f) => ({ f, s: f.s.map((s, i) => ({ c: s[0], w: s[1], h: s[2], m: s[3], u: () => pack(f.p).then((p) => p[i]) })).filter((s) => (S.dev === 'All' || (S.dev === 'Mobile') === !!s.m) && (!S.q || s.c.toLowerCase().includes(S.q) || f.t.toLowerCase().includes(S.q))) })).filter((x) => x.s.length && (S.q || x.f.k === S.kind));
      side.replaceChildren(); list.replaceChildren(); list.classList.toggle('is-grid', S.grid); spy?.disconnect();
      if (!hit.length) { list.append(el('p', 'h5', 'No screens match. Try another word.')); return; }
      const secs = hit.map(({ f, s }) => {
        const sec = el('section', 'cs-flow'), head = el('div', 'cs-fh'), h = el('h3', 'h5', f.t), row = el('div', 'cs-row'); h.append(el('span', 'muted', ` ${s.length}`)); head.append(h); row.tabIndex = 0; row.setAttribute('role', 'group'); row.setAttribute('aria-label', `${f.t}, ${s.length} screens`);
        const p = el('button', 'btn btn-sm', 'Play flow'); p.type = 'button'; p.onclick = () => { viewer(f.t, s, 0, p); $('.cs-vt .cs-ib', box)?.click(); }; if (s.length > 1) head.append(p);
        s.forEach((x, i) => { const b = el('button', `cs-card${x.m ? ' is-m' : ''}${!x.m && x.h / x.w > 0.8 ? ' is-tall' : ''}${!x.m && (x.h / x.w < 0.42 || x.w < 560) ? ' is-fit' : ''}`), t = el('span', 'cs-th'), g = el('img'); b.type = 'button'; g.alt = ''; g.decoding = 'async'; t.append(g); b.append(t, el('span', 'cs-cap', x.c)); b.onclick = () => viewer(f.t, s, i, b); b._u = x.u; row.append(b); });
        sec.append(head, row); list.append(sec);
        const go = el('button', '', f.t); go.type = 'button'; go.append(el('span', '', s.length)); go.onclick = () => sec.scrollIntoView({ behavior: still() ? 'auto' : 'smooth', block: 'start' }); side.append(go); sec._go = go; return sec;
      });
      near(secs, (sec) => $$('.cs-card', sec).forEach(async (b) => { try { $('img', b).src = await b._u(); } catch { b.classList.add('cs-lost'); } }), '500px');
      const inBand = new Set(); let now;
      spy = new IntersectionObserver((es) => { es.forEach((e) => inBand[e.isIntersecting ? 'add' : 'delete'](e.target)); const cur = secs.find((x) => inBand.has(x)); if (!cur || cur === now) return; now = cur; $$('button', side).forEach((x) => x.classList.toggle('on', x === cur._go)); if (side.scrollWidth > side.clientWidth) side.scrollTo({ left: cur._go.offsetLeft - 20 }); }, { root: document, rootMargin: '-25% 0px -65% 0px' }); secs.forEach((x) => spy.observe(x)); seen.push(spy);
    }
    draw();
  }

  /* ---- put the case on the page */
  function wire(main, data) {
    seen.forEach((o) => o.disconnect()); seen = []; files = data.files; const nav = $('header.nav'); if (nav) { const fit = () => main.style.setProperty('--nav', `${nav.offsetHeight + Math.min(0, parseFloat(getComputedStyle(nav).top) || 0)}px`); fit(); const ro = new ResizeObserver(fit); ro.observe(nav); seen.push(ro); } media(main);
    $$('[data-jump]', main).forEach((b) => { b.onclick = () => $('#' + b.dataset.jump)?.scrollIntoView({ behavior: still() ? 'auto' : 'smooth' }); });
    $$('button.cs-pic', main).forEach((b) => { const i = $('img', b); b.onclick = () => viewer(data.title, [{ c: i.alt, w: i.width, h: i.height, m: b.closest('.is-m'), u: () => src(i.dataset.m) }], 0, b); });
  }
  function mount(main, data) {
    for (const k in made) delete made[k];
    main.innerHTML = data.html; main.classList.add('cs-in'); wire(main, data);
    $$('[data-browse]', main).forEach((h) => browse(h, data.flows));
    const h1 = $('h1', main); h1.tabIndex = -1; h1.focus({ preventScroll: true }); if (window.HUA_OPEN) $('#screens', main)?.scrollIntoView({ behavior: 'instant' }); else scrollTo({ top: 0, behavior: 'instant' });
  }
  async function unlock(main, raw) { await useRaw(raw); const b = await bytes(`vault/${main.dataset.case}.bin`); mount(main, JSON.parse(new TextDecoder().decode(b))); keep.set(toHex(raw)); }
  async function gate() {
    const main = $('main[data-case]'); if (!main) return; const form = $('[data-unlock]', main), say = $('.cg-say', form), btn = $('button', form), word = $('span', btn), inp = $('input', form);
    if (!window.crypto?.subtle) { say.textContent = 'This browser cannot open private pages here. Try the https address.'; return; }
    const tryPass = async (pass) => {
      btn.disabled = true; word.textContent = 'Opening'; say.textContent = '';
      try { await unlock(main, await derive(pass)); } catch (e) { key = null; btn.disabled = false; word.textContent = 'Open'; say.textContent = e.message === 'net' || e instanceof TypeError ? 'The page did not load. Check your connection and try again.' : 'That password is not right. Check it and try again.'; inp.focus(); inp.select(); }
    };
    form.addEventListener('submit', (e) => { e.preventDefault(); tryPass(inp.value.trim()); });
    const link = /^#key=(.+)$/.exec(location.hash);   // a link he can send: page.html#key=the-password
    if (link) { history.replaceState(null, '', location.pathname); return tryPass(decodeURIComponent(link[1])); }
    const kept = keep.get(); if (kept) try { await unlock(main, hex(kept)); } catch { key = null; keep.drop(); }
  }
  /* ---- ask for the password without leaving the page: the same backend as the contact form */
  const API = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'https://healthy-crane-849.eu-west-1.convex.site' : 'https://clever-salamander-641.eu-west-1.convex.site';
  function ask(form) {
    const say = $('.cg-say', form), btn = $('button', form), word = $('span', btn), val = (k) => form.elements[k].value.trim();
    form.addEventListener('submit', async (e) => {
      e.preventDefault(); if (btn.disabled) return; btn.disabled = true; word.textContent = 'Sending'; say.textContent = '';
      const body = { name: val('name'), email: val('email'), topic: 'Case study password', message: `Please send me the password. I was looking at: ${form.dataset.title}.`, website: val('website') };
      try {
        const j = await (await fetch(`${API}/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })).json(); if (!j.ok) throw new Error(j.error);
        word.textContent = 'Sent'; say.textContent = `Got it, ${body.name.split(' ')[0]}. The password will come to ${body.email}.`;
      } catch (err) { btn.disabled = false; word.textContent = 'Ask'; say.textContent = err.message === 'slow' ? 'Too many tries from here. Wait an hour, or write to me on LinkedIn.' : err.message === 'invalid' ? 'Check your name and email, then try again.' : 'That did not send. Try again, or write to me on LinkedIn.'; }
    });
  }
  async function openPlain(slug, main) { key = null; const r = await fetch(`case/${slug}.json`); if (!r.ok) throw new Error('net'); mount(main, await r.json()); }
  $$('[data-ask]').forEach(ask);
  if (window.HUA_OPEN) wire($('main[data-case]'), window.HUA_OPEN);
  if (window.HUA_SALT) gate();
  return { openPlain, wire };
})();
