/* Colour carries the story: grey is the AI's draft, blue is the human decision (same tokens as hua.css).
   Shared toolkit for the Home motions: easing, the product screens, the human cursor, the stage runner. */
const M = (() => {
  const INK = '#141417', PAPER = '#fff', MID = '#9b9ba1', SOFT = '#c8c8cc', FILL = '#e2e2e5', DRAFT = '#f8f8f9', BLUE = '#0057ff', TINT = '#cfdfff';
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const out = (x) => 1 - Math.pow(1 - x, 4);
  const inn = (x) => x * x * x;
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const font = (px, w = 700) => `${w} ${px}px "Chakra Petch", system-ui, sans-serif`;

  /* Each product is the same ten blocks on a 300 x 420 screen. Block n comes from file n. */
  const FILES = ['PRODUCT', 'PERSONAS', 'USER-RESEARCH', 'MARKET-RESEARCH', 'COMPETITORS', 'BUSINESS-MODEL', 'PITCH-DECK', 'ROADMAP', 'METRICS', 'GO-TO-MARKET'];
  const SCREENS = {
    coach: { name: 'AI career coach', blocks: [
      { k: 'head', x: 0, y: 0, w: 300, h: 46, t: 'CAREER COACH' },
      { k: 'face', x: 18, y: 62, w: 46, h: 46 },
      { k: 'bub', x: 74, y: 62, w: 208, h: 50, t: 'TELL ME ABOUT|YOUR LAST JOB.' },
      { k: 'me', x: 108, y: 122, w: 174, h: 34, t: 'I RAN A SMALL CAFE.' },
      { k: 'bub', x: 18, y: 166, w: 208, h: 50, t: 'WHAT CHANGED|BECAUSE OF YOU?' },
      { k: 'card', x: 18, y: 230, w: 128, h: 104, t: 'YOUR CV' },
      { k: 'row', x: 156, y: 230, w: 126, h: 30, t: 'SKILLS' },
      { k: 'row', x: 156, y: 267, w: 126, h: 30, t: 'STORIES' },
      { k: 'prog', x: 156, y: 304, w: 126, h: 30, t: 'READY' },
      { k: 'btn', x: 18, y: 352, w: 264, h: 48, t: 'BUILD MY CV' }] },
    event: { name: 'Event platform', blocks: [
      { k: 'head', x: 0, y: 0, w: 300, h: 46, t: 'EVENT DESK' },
      { k: 'row', x: 18, y: 62, w: 82, h: 34, t: 'VIP' },
      { k: 'row', x: 109, y: 62, w: 82, h: 34, t: 'MEDIA' },
      { k: 'row', x: 200, y: 62, w: 82, h: 34, t: 'CREW' },
      { k: 'chart', x: 18, y: 108, w: 264, h: 104, t: 'ARRIVALS' },
      { k: 'row', x: 18, y: 224, w: 168, h: 32, t: 'REGISTRATION' },
      { k: 'row', x: 18, y: 263, w: 168, h: 32, t: 'TRANSPORT' },
      { k: 'row', x: 18, y: 302, w: 168, h: 32, t: 'BADGES' },
      { k: 'img', x: 196, y: 224, w: 86, h: 110 },
      { k: 'btn', x: 18, y: 352, w: 264, h: 48, t: 'PUBLISH UPDATE' }] },
    therapy: { name: 'Online therapy app', blocks: [
      { k: 'head', x: 0, y: 0, w: 300, h: 46, t: 'FIND SUPPORT' },
      { k: 'face', x: 18, y: 62, w: 98, h: 112 },
      { k: 'card', x: 126, y: 62, w: 156, h: 70, t: 'YOUR THERAPIST' },
      { k: 'prog', x: 126, y: 142, w: 156, h: 32, t: 'FIT' },
      { k: 'me', x: 18, y: 188, w: 264, h: 34, t: 'PICK A TIME' },
      { k: 'row', x: 18, y: 234, w: 127, h: 44, t: 'MORNING' },
      { k: 'row', x: 155, y: 234, w: 127, h: 44, t: 'NOON' },
      { k: 'row', x: 18, y: 288, w: 127, h: 44, t: 'EVENING' },
      { k: 'row', x: 155, y: 288, w: 127, h: 44, t: 'VIDEO CALL' },
      { k: 'btn', x: 18, y: 352, w: 264, h: 48, t: 'BOOK A SESSION' }] },
    guests: { name: 'Event guest journeys', blocks: [
      { k: 'head', x: 0, y: 0, w: 300, h: 46, t: 'GUEST FORM' },
      { k: 'face', x: 18, y: 62, w: 60, h: 60 },
      { k: 'card', x: 88, y: 62, w: 194, h: 60, t: 'GUEST' },
      { k: 'row', x: 18, y: 134, w: 264, h: 34, t: 'PASSPORT' },
      { k: 'row', x: 18, y: 176, w: 264, h: 34, t: 'FLIGHT TIME' },
      { k: 'row', x: 18, y: 218, w: 264, h: 34, t: 'HOTEL' },
      { k: 'prog', x: 18, y: 260, w: 264, h: 30, t: 'CHECKED IN' },
      { k: 'row', x: 18, y: 300, w: 127, h: 40, t: 'RIDE' },
      { k: 'row', x: 155, y: 300, w: 127, h: 40, t: 'CHAT' },
      { k: 'btn', x: 18, y: 352, w: 264, h: 48, t: 'SEND UPDATE' }] },
    stories: { name: 'Stories for live events', blocks: [
      { k: 'head', x: 0, y: 0, w: 300, h: 46, t: 'HIGHLIGHTS' },
      { k: 'img', x: 18, y: 62, w: 82, h: 82 },
      { k: 'img', x: 109, y: 62, w: 82, h: 82 },
      { k: 'img', x: 200, y: 62, w: 82, h: 82 },
      { k: 'card', x: 18, y: 156, w: 150, h: 126, t: 'TODAY' },
      { k: 'img', x: 178, y: 156, w: 104, h: 180 },
      { k: 'bub', x: 18, y: 292, w: 150, h: 44, t: 'ASK THE CROWD' },
      { k: 'row', x: 188, y: 166, w: 84, h: 30, t: 'LIVE' },
      { k: 'prog', x: 188, y: 296, w: 84, h: 30, t: '1 DAY' },
      { k: 'btn', x: 18, y: 352, w: 264, h: 48, t: 'PUBLISH STORY' }] },
    nodes: { name: 'AI data-to-text platform', blocks: [
      { k: 'head', x: 0, y: 0, w: 300, h: 46, t: 'DATA TO TEXT' },
      { k: 'row', x: 18, y: 62, w: 82, h: 34, t: 'DATA' },
      { k: 'row', x: 109, y: 62, w: 82, h: 34, t: 'LOGIC' },
      { k: 'row', x: 200, y: 62, w: 82, h: 34, t: 'TEXT' },
      { k: 'card', x: 18, y: 108, w: 110, h: 84, t: 'SHEET' },
      { k: 'bub', x: 158, y: 108, w: 124, h: 38, t: 'IF PRICE UP' },
      { k: 'bub', x: 158, y: 154, w: 124, h: 38, t: 'SAY MORE' },
      { k: 'card', x: 18, y: 206, w: 264, h: 90, t: 'YOUR STORY' },
      { k: 'prog', x: 18, y: 306, w: 264, h: 32, t: 'WRITING' },
      { k: 'btn', x: 18, y: 352, w: 264, h: 48, t: 'GENERATE TEXT' }] },
    freight: { name: 'Shipping customer portal', blocks: [
      { k: 'head', x: 0, y: 0, w: 300, h: 46, t: 'SHIPMENTS' },
      { k: 'card', x: 18, y: 62, w: 127, h: 76, t: 'ON THE WAY' },
      { k: 'card', x: 155, y: 62, w: 127, h: 76, t: 'IN STORE' },
      { k: 'me', x: 18, y: 150, w: 264, h: 34, t: 'TRACK 105 220' },
      { k: 'row', x: 18, y: 196, w: 264, h: 32, t: 'WAREHOUSE' },
      { k: 'row', x: 18, y: 236, w: 264, h: 32, t: 'AT SEA' },
      { k: 'row', x: 18, y: 276, w: 264, h: 32, t: 'DELIVERED' },
      { k: 'prog', x: 18, y: 314, w: 170, h: 28, t: 'CUSTOMS' },
      { k: 'row', x: 198, y: 314, w: 84, h: 28, t: 'PAID' },
      { k: 'btn', x: 18, y: 352, w: 264, h: 48, t: 'CREATE ORDER' }] },
    seller: { name: 'Online seller dashboard', blocks: [
      { k: 'head', x: 0, y: 0, w: 300, h: 46, t: 'TODAY' },
      { k: 'card', x: 18, y: 62, w: 82, h: 64, t: 'SALES' },
      { k: 'card', x: 109, y: 62, w: 82, h: 64, t: 'ADS' },
      { k: 'card', x: 200, y: 62, w: 82, h: 64, t: 'PROFIT' },
      { k: 'chart', x: 18, y: 138, w: 264, h: 104, t: 'REVENUE' },
      { k: 'row', x: 18, y: 254, w: 127, h: 36, t: 'INVENTORY' },
      { k: 'row', x: 155, y: 254, w: 127, h: 36, t: 'ORDERS' },
      { k: 'row', x: 18, y: 300, w: 127, h: 36, t: 'REFUNDS' },
      { k: 'prog', x: 155, y: 300, w: 127, h: 36, t: 'GOAL' },
      { k: 'btn', x: 18, y: 352, w: 264, h: 48, t: 'ADD A CARD' }] },
    tutor: { name: 'Tutoring platform', blocks: [
      { k: 'head', x: 0, y: 0, w: 300, h: 46, t: 'FIND A TUTOR' },
      { k: 'img', x: 18, y: 62, w: 264, h: 96 },
      { k: 'face', x: 18, y: 170, w: 60, h: 66 },
      { k: 'card', x: 88, y: 170, w: 194, h: 66, t: 'CALCULUS' },
      { k: 'row', x: 18, y: 248, w: 127, h: 36, t: 'LIVE CLASS' },
      { k: 'row', x: 155, y: 248, w: 127, h: 36, t: 'RECORDED' },
      { k: 'prog', x: 18, y: 294, w: 170, h: 42, t: 'LESSON' },
      { k: 'row', x: 198, y: 294, w: 84, h: 42, t: 'Q AND A' },
      { k: 'row', x: 28, y: 72, w: 90, h: 30, t: 'NEXT' },
      { k: 'btn', x: 18, y: 352, w: 264, h: 48, t: 'BOOK A LESSON' }] },
    links: { name: 'Bookmarks app', blocks: [
      { k: 'head', x: 0, y: 0, w: 300, h: 46, t: 'ALL LINKS' },
      { k: 'me', x: 18, y: 62, w: 264, h: 34, t: 'SEARCH' },
      { k: 'card', x: 18, y: 108, w: 127, h: 70, t: 'DESIGN' },
      { k: 'card', x: 155, y: 108, w: 127, h: 70, t: 'TRAVEL' },
      { k: 'card', x: 18, y: 188, w: 127, h: 70, t: 'RECIPES' },
      { k: 'card', x: 155, y: 188, w: 127, h: 70, t: 'MUSIC' },
      { k: 'img', x: 18, y: 270, w: 66, h: 66 },
      { k: 'row', x: 94, y: 270, w: 188, h: 30, t: 'SAVED NOW' },
      { k: 'prog', x: 94, y: 306, w: 188, h: 30, t: 'SORTED' },
      { k: 'btn', x: 18, y: 352, w: 264, h: 48, t: 'SAVE A LINK' }] },
    agency: { name: 'Marketing agency website', blocks: [
      { k: 'head', x: 0, y: 0, w: 300, h: 46, t: 'AGENCY' },
      { k: 'card', x: 18, y: 62, w: 264, h: 74, t: 'WE BUILD BRANDS' },
      { k: 'img', x: 18, y: 148, w: 264, h: 86 },
      { k: 'row', x: 18, y: 246, w: 127, h: 30, t: 'CONTENT' },
      { k: 'row', x: 155, y: 246, w: 127, h: 30, t: 'BRANDING' },
      { k: 'row', x: 18, y: 284, w: 127, h: 30, t: 'ADS' },
      { k: 'row', x: 155, y: 284, w: 127, h: 30, t: 'CRM' },
      { k: 'face', x: 232, y: 158, w: 40, h: 40 },
      { k: 'prog', x: 18, y: 322, w: 264, h: 22, t: 'RESULTS' },
      { k: 'btn', x: 18, y: 352, w: 264, h: 48, t: 'SEND A BRIEF' }] },
    homes: { name: 'Real estate brand and website', blocks: [
      { k: 'head', x: 0, y: 0, w: 300, h: 46, t: 'FIND A HOME' },
      { k: 'me', x: 18, y: 62, w: 264, h: 34, t: 'WHERE AND HOW MUCH' },
      { k: 'img', x: 18, y: 108, w: 127, h: 86 },
      { k: 'img', x: 155, y: 108, w: 127, h: 86 },
      { k: 'row', x: 18, y: 200, w: 127, h: 32, t: 'VILLA' },
      { k: 'row', x: 155, y: 200, w: 127, h: 32, t: 'TOWER' },
      { k: 'card', x: 18, y: 244, w: 160, h: 92, t: 'PAYMENT PLAN' },
      { k: 'face', x: 188, y: 244, w: 94, h: 56 },
      { k: 'prog', x: 188, y: 306, w: 94, h: 30, t: '30%' },
      { k: 'btn', x: 18, y: 352, w: 264, h: 48, t: 'ASK AN AGENT' }] },
    brand: { name: 'Delivery software brand', blocks: [
      { k: 'head', x: 0, y: 0, w: 300, h: 46, t: 'BRAND KIT' },
      { k: 'img', x: 18, y: 62, w: 127, h: 127 },
      { k: 'card', x: 155, y: 62, w: 127, h: 60, t: 'THE MARK' },
      { k: 'prog', x: 155, y: 130, w: 60, h: 59, t: 'A' },
      { k: 'me', x: 222, y: 130, w: 60, h: 59, t: 'B' },
      { k: 'row', x: 18, y: 200, w: 264, h: 32, t: 'ONE TYPE FAMILY' },
      { k: 'img', x: 18, y: 242, w: 82, h: 94 },
      { k: 'card', x: 109, y: 242, w: 82, h: 94, t: 'CARD' },
      { k: 'img', x: 200, y: 242, w: 82, h: 94 },
      { k: 'btn', x: 18, y: 352, w: 264, h: 48, t: 'USE THE LOGO' }] }
  };

  function text(c, s, x, y, px, color, w = 700, align = 'left') {
    c.font = font(px, w); c.fillStyle = color; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
  }
  function box(c, x, y, w, h, fill, lw = 2, stroke = INK) {
    if (fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
    if (lw) { c.strokeStyle = stroke; c.lineWidth = lw; c.strokeRect(x + lw / 2, y + lw / 2, Math.max(0, w - lw), Math.max(0, h - lw)); }
  }
  function bars(c, x, y, w, n, color, gap = 10) {
    c.fillStyle = color;
    for (let i = 0; i < n; i++) c.fillRect(x, y + i * gap, w * [1, 0.72, 0.88, 0.5][i % 4], 4);
  }
  /* One block. real = 0 is a bare wireframe, real = 1 is the finished piece with its words. */
  function block(c, b, real = 1) {
    const { k, x, y, w, h } = b, on = real > 0.5;
    c.save();
    if (k === 'head') {
      box(c, x, y, w, h, on ? INK : SOFT);
      if (on) text(c, b.t, x + 18, y + h / 2 + 1, 15, PAPER); else { c.fillStyle = INK; c.fillRect(x + 18, y + h / 2 - 3, w * 0.4, 6); }
      c.fillStyle = on ? PAPER : INK; c.fillRect(x + w - 32, y + h / 2 - 6, 14, 2); c.fillRect(x + w - 32, y + h / 2, 14, 2); c.fillRect(x + w - 32, y + h / 2 + 6, 14, 2);
    } else if (k === 'face') {
      box(c, x, y, w, h, on ? TINT : PAPER);
      const s = Math.min(w, h), cx = x + w / 2, cy = y + h * 0.4, r = s * 0.17;
      c.fillStyle = on ? INK : MID; c.beginPath();
      for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); }
      c.fill(); c.beginPath(); c.moveTo(cx - s * 0.16, y + h * 0.66); c.lineTo(cx + s * 0.16, y + h * 0.66); c.lineTo(cx + s * 0.32, y + h - 2); c.lineTo(cx - s * 0.32, y + h - 2); c.fill();
    } else if (k === 'bub' || k === 'me') {
      const dark = k === 'me'; box(c, x, y, w, h, dark ? (on ? INK : SOFT) : PAPER);
      const L = b.t.split('|');
      if (on) L.forEach((s, i) => text(c, s, x + 12, y + h / 2 + 1 + (i - (L.length - 1) / 2) * 17, 13, dark ? PAPER : INK, 600));
      else bars(c, x + 12, y + h / 2 - (L.length - 1) * 5 - 2, w - 24, L.length, MID);
    } else if (k === 'card') {
      box(c, x, y, w, h, PAPER);
      if (on) text(c, b.t, x + 12, y + 18, 13, INK); else { c.fillStyle = INK; c.fillRect(x + 12, y + 14, w * 0.4, 6); }
      bars(c, x + 12, y + 34, w - 24, Math.max(1, Math.floor((h - 40) / 10)), on ? MID : SOFT);
    } else if (k === 'row') {
      box(c, x, y, w, h, PAPER); c.fillStyle = on ? INK : MID; c.fillRect(x + 10, y + h / 2 - 5, 10, 10);
      if (on) text(c, b.t, x + 28, y + h / 2 + 1, 12, INK, 600); else { c.fillStyle = SOFT; c.fillRect(x + 28, y + h / 2 - 2, w - 42, 4); }
    } else if (k === 'prog') {
      box(c, x, y, w, h, PAPER); c.fillStyle = on ? BLUE : SOFT; c.fillRect(x, y, w * 0.72, h); box(c, x, y, w, h, null);
      if (on) text(c, b.t, x + 10, y + h / 2 + 1, 12, PAPER, 600);
    } else if (k === 'chart') {
      box(c, x, y, w, h, PAPER); if (on) text(c, b.t, x + 12, y + 18, 12, INK, 600);
      const v = [0.3, 0.45, 0.4, 0.62, 0.55, 0.8, 1, 0.7], bw = (w - 24) / v.length;
      v.forEach((n, i) => { c.fillStyle = on && i === 6 ? BLUE : SOFT; c.fillRect(x + 12 + i * bw, y + h - 10 - n * (h - 44), bw - 6, n * (h - 44)); });
    } else if (k === 'img') {
      box(c, x, y, w, h, FILL); c.beginPath(); c.rect(x + 2, y + 2, w - 4, h - 4); c.clip(); c.strokeStyle = on ? INK : MID; c.lineWidth = on ? 2 : 1;
      for (let i = -h; i < w; i += 14) { c.beginPath(); c.moveTo(x + i, y + h); c.lineTo(x + i + h, y); c.stroke(); }
    } else if (k === 'btn') {
      if (on) { c.fillStyle = INK; c.fillRect(x + 5, y + 5, w, h); }
      box(c, x, y, w, h, on ? BLUE : SOFT);
      if (on) text(c, b.t, x + w / 2, y + h / 2 + 1, 15, PAPER, 700, 'center'); else { c.fillStyle = INK; c.fillRect(x + w / 2 - 34, y + h / 2 - 3, 68, 6); }
    }
    c.restore();
  }

  /* The one character of the whole system: a pointer with a name on it. */
  function cursor(c, x, y, name, { s = 1, dark = true, press = 0, max = 1e9 } = {}) {
    c.save(); c.translate(x, y); c.scale(s * (1 - press * 0.12), s * (1 - press * 0.12));
    c.beginPath(); c.moveTo(0, 0); c.lineTo(10, 34); c.lineTo(16, 19); c.lineTo(31, 13); c.closePath();
    c.lineJoin = 'miter'; c.strokeStyle = dark ? PAPER : INK; c.lineWidth = dark ? 6 : 4; c.stroke();
    c.fillStyle = dark ? BLUE : PAPER; c.fill();
    if (name) {
      c.font = font(14); const w = c.measureText(name).width + 20;
      const tx = Math.min(22, (max - x) / s - w - 6);
      box(c, tx, 34, w, 27, dark ? BLUE : PAPER, 2, dark ? PAPER : INK);
      text(c, name, tx + 10, 48.5, 14, dark ? PAPER : INK);
    }
    c.restore();
  }
  function stamp(c, word, x, y, rot, s) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.font = font(66);
    const w = c.measureText(word).width + 48, h = 92;
    c.fillStyle = INK; c.fillRect(-w / 2 + 8, -h / 2 + 8, w, h);
    box(c, -w / 2, -h / 2, w, h, BLUE, 0); box(c, -w / 2 + 6, -h / 2 + 6, w - 12, h - 12, null, 2, PAPER);
    text(c, word, 0, 4, 66, PAPER, 700, 'center'); c.restore();
  }

  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Runs draw(ctx, w, h, dt) only while the canvas is on screen; `paused` freezes it. */
  function stage(canvas, draw) {
    const c = canvas.getContext('2d'); let w = 0, h = 0, raf = 0, last = 0, seen = false, dead = false;
    const api = { paused: false, redraw: () => paint(0), kill: () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io2.disconnect(); } };
    const paint = (dt) => { if (!w || dead) return; const d = canvas.width / w; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); draw(c, w, h, dt); };
    const size = () => { const r = canvas.getBoundingClientRect(); if (!r.width) return; w = r.width; h = r.height; const d = Math.min(2, devicePixelRatio || 1); canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); paint(0); };
    const loop = (now) => { raf = 0; if (dead || !seen) return; const dt = clamp((now - last) / 1000, 0, 0.05); last = now; if (!api.paused) paint(dt); raf = requestAnimationFrame(loop); };
    const ro = new ResizeObserver(size); ro.observe(canvas);
    const io2 = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }); io2.observe(canvas);
    document.fonts.ready.then(() => paint(0));
    return api;
  }
  return { INK, PAPER, MID, SOFT, FILL, DRAFT, BLUE, clamp, lerp, seg, out, inn, io, rng, font, FILES, SCREENS, text, box, block, cursor, stamp, stage, still };
})();

/* A. THE STAMP. AI throws fourteen drafts; one person keeps one, fixes it, signs it off. Loop, 9 s, three products. */
const MotionA = (() => {
  const { INK, PAPER, FILL, DRAFT, BLUE, clamp, lerp, seg, out, inn, io, rng, SCREENS, text, block, cursor, stamp, stage, still } = M;
  const ORDER = ['coach', 'event', 'therapy'], N = 14, T = 9, KEEP = 9, FIX = { x: 30, y: -34 };
  function drafts(type, seed) {
    const r = rng(seed * 97 + 5), base = SCREENS[type].blocks;
    return Array.from({ length: N }, (_, i) => {
      const keep = i === KEEP;
      const bl = base.map((b, j) => (keep || !j ? { ...b } : { ...b, x: clamp(b.x + (r() - 0.5) * 60, 6, 294 - b.w), y: b.y + (r() - 0.5) * 34 })).filter((b, j) => keep || !j || r() > 0.2);
      return { bl, x: (r() - 0.5) * 300, y: (r() - 0.5) * 190, rot: (r() - 0.5) * 0.9, at: 2.1 * Math.pow(i / (N - 1), 0.75), side: r() < 0.5 ? -1 : 1, v: r() };
    });
  }
  function card(c, d, x, y, rot, s, lift, real, fix) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    const sh = 5 + lift * 9; c.fillStyle = INK; c.fillRect(-150 + sh, -210 + sh, 300, 420);
    c.fillStyle = real ? PAPER : DRAFT; c.fillRect(-150, -210, 300, 420); c.translate(-150, -210);
    d.bl.forEach((b) => block(c, b.k === 'btn' && fix ? { ...b, x: b.x + fix.x, y: b.y + fix.y } : b, real));
    c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(0, 0, 300, 420); c.restore();
  }
  function draw(c, w, h, time) {
    const cyc = Math.floor(time / T), t = time % T, type = ORDER[cyc % 3], ds = drafts(type, cyc % 3 + 1);
    const k = Math.min(w / 560, h / 640), W = w / k, H = h / k, cx = W / 2, cy = H / 2 + 6, base = 0.62, big = Math.min(1.22, (H - 110) / 440);
    const hit = seg(t, 6.1, 6.22), shake = t > 6.22 && t < 6.5 ? (1 - seg(t, 6.22, 6.5)) * 7 : 0;
    c.save(); c.scale(k, k);
    c.fillStyle = FILL; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(20,20,23,.2)'; for (let x = 20; x < W; x += 24) for (let y = 20; y < H; y += 24) c.fillRect(x, y, 2, 2);
    c.translate(Math.sin(t * 140) * shake, Math.cos(t * 170) * shake);
    const pull = io(seg(t, 3.3, 4.1)), clear = seg(t, 3.5, 4.2), gone = inn(seg(t, 8.55, 8.95));
    ds.forEach((d, i) => {
      if (i === KEEP || t < d.at) return;
      const f = out(seg(t, d.at, d.at + 0.3)), dy = inn(clear) * (H + 300) * (0.8 + d.v * 0.5);
      if (clear >= 1) return;
      card(c, d, cx + d.x * f + d.side * clear * 60, lerp(-260, cy + d.y, f) + dy, d.rot * f + d.side * clear * 0.6, base, 0, 0);
    });
    const K = ds[KEEP];
    const dragP = io(seg(t, 4.75, 5.35)), fix = { x: FIX.x * (1 - dragP), y: FIX.y * (1 - dragP) }, real = t > 5.4 ? 1 : 0;
    if (t >= K.at) {
      const f = out(seg(t, K.at, K.at + 0.3)), s = lerp(base, big, pull);
      const kx = lerp(cx + K.x * f, cx, pull) - gone * (W + 300), ky = lerp(lerp(-260, cy + K.y, f), cy, pull);
      /* while the pile still exists the kept card sits under later drafts until it is pulled */
      card(c, K, kx, ky, K.rot * f * (1 - pull), s * (1 - hit * 0.02 * (1 - seg(t, 6.22, 6.4))), pull, real, fix);
      if (pull < 0.02) ds.forEach((d, i) => { if (i > KEEP && t >= d.at) { const g = out(seg(t, d.at, d.at + 0.3)); card(c, d, cx + d.x * g, lerp(-260, cy + d.y, g), d.rot * g, base, 0, 0); } });
      const guide = seg(t, 4.7, 4.8) * (1 - seg(t, 5.45, 5.6));
      if (guide > 0) {
        c.save(); c.globalAlpha = guide; c.strokeStyle = BLUE; c.lineWidth = 2; c.setLineDash([7, 6]);
        const gx = cx + (18 - 150) * big, gy = cy + (352 - 210) * big; c.beginPath(); c.moveTo(gx, cy - 240 * big); c.lineTo(gx, cy + 240 * big); c.moveTo(cx - 190 * big, gy); c.lineTo(cx + 190 * big, gy); c.stroke(); c.restore();
      }
      if (hit > 0) stamp(c, 'RIGHT.', cx + 44 - gone * (W + 300), cy - 70 * big, -0.15, lerp(2.6, 1, inn(hit)) * 0.92);
    }
    /* the human: late, slow, deliberate */
    const inP = io(seg(t, 2.55, 3.3));
    if (inP > 0 && t < 8.9) {
      const grab = [cx + K.x, cy + K.y], btn = (p) => [cx + (150 + FIX.x * (1 - p) - 150 + 60) * big, cy + (376 + FIX.y * (1 - p) - 210) * big];
      let p = [lerp(W + 60, grab[0], inP), lerp(H * 0.8, grab[1], inP)];
      const a = io(seg(t, 3.3, 4.1)); p = [lerp(p[0], cx + 70, a), lerp(p[1], cy + 40, a)];
      const b = io(seg(t, 4.25, 4.7)), q = btn(dragP); p = [lerp(p[0], q[0], b), lerp(p[1], q[1], b)];
      const o = io(seg(t, 5.5, 6.0)); p = [lerp(p[0], Math.min(W - 120, cx + 130 * big), o), lerp(p[1], cy + 6, o)];
      const x = io(seg(t, 8.0, 8.7)); p = [lerp(p[0], W + 80, x), p[1]];
      cursor(c, p[0], p[1], 'KHATAB', { s: 1.15, press: (t > 3.25 && t < 4.1) || (t > 4.7 && t < 5.4) || (t > 6.08 && t < 6.35) ? 1 : 0 });
    }
    c.restore();
    /* status bar, outside the shake */
    c.save(); c.scale(k, k); c.fillStyle = INK; c.fillRect(0, H - 44, W, 44);
    const made = ds.filter((d) => t >= d.at + 0.1).length;
    text(c, t > 6.2 ? SCREENS[type].name.toUpperCase() : t < 2.5 ? 'AI IS DRAFTING' : 'A HUMAN IS CHOOSING', 18, H - 21, 15, PAPER, 600);
    text(c, `${String(made).padStart(2, '0')} DRAFTS / ${t > 6.2 ? 1 : 0} KEPT`, W - 18, H - 21, 15, PAPER, 600, 'right'); c.restore();
  }
  return {
    mount(el, ui) {
      let time = still() ? 7.4 : 0;
      const s = stage(el.firstElementChild, (c, w, h, dt) => { time += still() ? 0 : dt; draw(c, w, h, time); }); ui.pause(el, s);
      return { seek: (t) => { s.paused = true; time = t; s.redraw(); } };
    }
  };
})();

/* B. TEN BLOCKS. The ten context files turn, block by block, into a finished product screen. Driven by scroll. */
const MotionB = (() => {
  const { INK, PAPER, SOFT, FILL, DRAFT, BLUE, clamp, lerp, seg, out, inn, io, rng, FILES, SCREENS, text, box, block, cursor, stage, still } = M;
  const S = SCREENS.coach.blocks, GUESS = [1, 4, 6, 9], MISS = { 5: [0, 26], 9: [46, -22] };
  const CALL = [[2, 'USER-RESEARCH', 'the first question'], [3, 'PERSONAS', 'who is talking'], [8, 'METRICS', 'ready, or not yet'], [9, 'ROADMAP', 'one job for v1']];
  const VAR = [1, 2, 3].map((v) => { /* three quick alternatives: same blocks, other order */
    const r = rng(v * 41), rows = [[1, 2], [3], [4], [5, 6, 7, 8], [9]], o = rows.map((x) => [x, r()]).sort((a, b) => a[1] - b[1]).map((x) => x[0]); const res = { 0: { ...S[0] } }; let y = 62;
    o.forEach((g) => { const top = Math.min(...g.map((i) => S[i].y)), bot = Math.max(...g.map((i) => S[i].y + S[i].h)); g.forEach((i) => { const flip = v % 2; res[i] = { ...S[i], x: flip ? 300 - S[i].x - S[i].w : S[i].x, y: S[i].y - top + y }; }); y += bot - top + 12; });
    return res;
  });
  function paper(c, i, x, y, w, h, a) { /* block n while it is still a file */
    c.save(); c.globalAlpha = a; const g = GUESS.includes(i);
    c.fillStyle = INK; c.fillRect(x + 5, y + 5, w, h); c.fillStyle = g ? DRAFT : PAPER; c.fillRect(x, y, w, h);
    c.strokeStyle = INK; c.lineWidth = 2; if (g) c.setLineDash([8, 6]); c.strokeRect(x + 1, y + 1, w - 2, h - 2); c.setLineDash([]);
    if (w > 180) { const wide = w > 250;
      text(c, FILES[i], x + 16, y + 25, 17, INK); c.fillStyle = g ? SOFT : INK;
      [0.82, 0.6, 0.72].forEach((n, j) => { if (y + 46 + j * 14 < y + h - 8) c.fillRect(x + 16, y + 46 + j * 14, (w - 32) * n, 5); });
      const tw = g ? 62 : 52; if (wide) box(c, x + w - tw - 12, y + 12, tw, 24, g ? PAPER : INK); if (wide) text(c, g ? 'GUESS' : 'FACT', x + w - tw / 2 - 12, y + 25, 12, g ? INK : PAPER, 700, 'center');
    }
    c.restore();
  }
  const at = (s, ox, oy, b) => ({ x: ox + b.x * s, y: oy + b.y * s, w: b.w * s, h: b.h * s });
  function draw(c, w, h, q, time) {
    const k = Math.min(w / 640, h / 650), W = w / k, H = h / k;
    c.save(); c.scale(k, k); c.fillStyle = FILL; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(20,20,23,.2)'; for (let x = 20; x < W; x += 24) for (let y = 20; y < H; y += 24) c.fillRect(x, y, 2, 2);
    const p1 = seg(q, 0.17, 0.36), p2 = seg(q, 0.52, 0.64), fixP = io(seg(q, 0.67, 0.75)), p3 = io(seg(q, 0.78, 0.88)), real = q > 0.79;
    const s1 = 0.66, s2 = 1.32, gx = 132, gy = 150;
    const v0 = [W / 2 - gx - 150 * s1, H / 2 - gy - 210 * s1], g2 = io(p2);
    const scr = { s: lerp(s1, s2, g2), x: lerp(lerp(v0[0], W / 2 - 150 * s2, g2), Math.max(14, W / 2 - 306), p3), y: lerp(v0[1], H / 2 - 210 * s2, g2) };
    const cols = 2, fw = 274, fh = 100, fg = 18, fx = W / 2 - fw - fg / 2, fy = H / 2 - (5 * fh + 4 * fg) / 2;

    /* the alternatives AI makes, then loses */
    const plate = (x, y, s, a, done) => { const hh = 420 * s * out(a); if (hh < 4) return; c.fillStyle = INK; c.fillRect(x + 6, y + 6, 300 * s, hh); c.fillStyle = done ? PAPER : DRAFT; c.fillRect(x, y, 300 * s, hh); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(x, y, 300 * s, hh); };
    VAR.forEach((vr, n) => {
      const ap = seg(q, 0.27 + n * 0.035, 0.36 + n * 0.035), drop = inn(seg(q, 0.5 + n * 0.015, 0.6 + n * 0.015)); if (ap <= 0 || drop >= 1) return;
      const tx = W / 2 + (n === 1 ? -gx : gx) - 150 * s1, ty = H / 2 + (n === 0 ? -gy : gy) - 210 * s1;
      c.save(); c.translate(tx + 150 * s1, ty + 210 * s1 + drop * H * 1.1); c.rotate(drop * (n === 1 ? -0.5 : 0.5)); c.translate(-150 * s1, -210 * s1);
      plate(0, 0, s1, seg(ap, 0, 0.35)); c.scale(s1, s1);
      S.forEach((b, i) => { const f = out(seg(ap, i * 0.06, 0.4 + i * 0.06)); if (f <= 0) return; const z = vr[i], dx = (v0[0] - tx) / s1, dy = (v0[1] - ty) / s1; c.save(); c.globalAlpha = seg(f, 0, 0.1); block(c, { ...z, x: lerp(b.x + dx, z.x, f), y: lerp(b.y + dy, z.y, f) }, 0); c.restore(); });
      c.restore();
    });
    const body = seg(p1, 0.3, 0.75); if (body > 0) plate(scr.x, scr.y, scr.s, body, real);
    /* the ten blocks themselves */
    S.forEach((b, i) => {
      const f = io(clamp(p1 * 1.9 - i * 0.1)), miss = MISS[i] || [0, 0], to = at(scr.s, scr.x, scr.y, { ...b, x: b.x + miss[0] * (1 - fixP), y: b.y + miss[1] * (1 - fixP) });
      const r0 = { x: fx + (i % cols) * (fw + fg), y: fy + Math.floor(i / cols) * (fh + fg), w: fw, h: fh }, bob = (1 - f) * Math.sin(time * 1.6 + i * 1.3) * 2;
      const r = { x: lerp(r0.x, to.x, f), y: lerp(r0.y, to.y, f) + bob, w: lerp(r0.w, to.w, f), h: lerp(r0.h, to.h, f) };
      if (f < 0.6) paper(c, i, r.x, r.y, r.w, r.h, 1);
      if (f > 0.5) { const s = r.w / b.w; c.save(); c.globalAlpha = seg(f, 0.5, 0.65); c.translate(r.x, r.y); c.scale(s, s); block(c, { ...b, x: 0, y: 0, h: r.h / s }, real && q > 0.79 + i * 0.006 ? 1 : 0); c.restore(); }
    });
    if (body >= 1) { c.save(); c.strokeStyle = INK; c.lineWidth = 2 + g2; c.strokeRect(scr.x, scr.y, 300 * scr.s, 420 * scr.s); c.restore(); }
    /* AI: many small, fast pointers */
    const swarm = seg(q, 0.2, 0.26) * (1 - seg(q, 0.48, 0.53));
    if (swarm > 0) for (let n = 0; n < 6; n++) { const sp = 2.6 + n * 0.35, u = time * sp + n * 7, a = rng(Math.floor(u) * 13 + n), b = rng((Math.floor(u) + 1) * 13 + n), e = out(u % 1); c.save(); c.globalAlpha = swarm; cursor(c, lerp(a() * (W - 120), b() * (W - 120), e) + 40, lerp(a() * (H - 120), b() * (H - 120), e) + 40, 'AI', { s: 0.8, dark: false }); c.restore(); }
    /* the human: one, and it is the one that lines things up */
    const hi = io(seg(q, 0.56, 0.665)), ho = io(seg(q, 0.755, 0.82));
    if (hi > 0) { const b = S[9], bx = scr.x + (b.x + 120 + MISS[9][0] * (1 - fixP)) * scr.s, by = scr.y + (b.y + 26 + MISS[9][1] * (1 - fixP)) * scr.s; cursor(c, lerp(lerp(W + 40, bx, hi), scr.x + 300 * scr.s + 62, ho), lerp(lerp(H * 0.2, by, hi), scr.y + 208 * scr.s, ho), 'KHATAB', { s: 1.15, press: q > 0.665 && q < 0.755 ? 1 : 0 }); }
    /* every decision keeps its receipt */
    CALL.forEach(([i, f, why], n) => {
      const a = out(seg(q, 0.86 + n * 0.022, 0.91 + n * 0.022)); if (a <= 0) return; const b = S[i], y = scr.y + (b.y + b.h / 2) * scr.s, x0 = scr.x + (b.x + b.w) * scr.s, x1 = scr.x + 300 * scr.s + 22, yy = y - 16;
      c.strokeStyle = INK; c.lineWidth = 2; c.fillStyle = BLUE; c.fillRect(x0 - 5, y - 5, 10, 10); c.beginPath(); c.moveTo(x0, y); c.lineTo(lerp(x0, x1, a), y); c.stroke();
      if (a > 0.6) { box(c, x1, yy, 158, 32, INK, 0); text(c, f, x1 + 10, yy + 17, 14, PAPER); text(c, why, x1 + 2, yy + 46, 13.5, INK, 600); }
    });
    c.restore();
  }
  return {
    /* data-auto: the story plays by itself (12 s, then a pause) instead of following the scroll */
    mount(el, ui) {
      const auto = el.dataset.auto !== undefined; let clock = 0;
      const copy = [...el.parentElement.querySelectorAll('.mo-step')]; let time = 0, cur = null, force = null;
      const want = () => { const line = innerHeight * 0.5, f = copy.map((x) => { const r = x.getBoundingClientRect(); return clamp((line - r.top) / r.height); }); return f[0] * 0.2 + f[1] * 0.34 + clamp(f[2] / 0.66) * 0.46; };
      const s = stage(el.firstElementChild, (c, w, h, dt) => {
        if (!still()) time += dt; if (auto && !still()) clock = (clock + dt) % 17; const t = force ?? (auto ? (still() ? 1 : clamp(clock / 12)) : want()); if (auto && cur !== null && cur - t > 0.5) cur = 0; cur = cur === null || still() || force !== null ? t : lerp(cur, t, 1 - Math.pow(0.0008, dt)); if (still()) cur = cur < 0.2 ? 0 : cur < 0.54 ? 0.45 : 1;
        draw(c, w, h, cur, time); const on = cur < 0.2 ? 0 : cur < 0.54 ? 1 : 2; copy.forEach((x, i) => x.classList.toggle('on', i === on));
      });
      if (auto) ui.pause(el, s);
      return { seek: (q, t = 1.2) => { force = q; time = t; s.redraw(); } };
    },
    /* one frame of the story as a figure: the ten files */
    figure(cv) { let t = 0; stage(cv, (c, w, h, dt) => { if (!still()) t += dt; draw(c, w, h, 0, t); }); },
    /* each project row builds its own little screen from the same blocks */
    thumb(cv, n) {
      const set = SCREENS[cv.dataset.screen].blocks, row = cv.closest('a') || cv; let p = 0; const again = () => { if (p >= 1 && !still()) p = 0; };
      row.addEventListener('pointerenter', again); row.addEventListener('focus', again);
      const r = rng(n + 3), from = set.map(() => [(r() - 0.5) * 500, (r() - 0.5) * 460]);
      stage(cv, (c, w, h, dt) => { p = still() ? 1 : clamp(p + dt / 0.75); const k = h / 452; c.save(); c.translate(w / 2 - 150 * k, 14 * k); c.scale(k, k); c.fillStyle = PAPER; c.fillRect(0, 0, 300, 420); c.save(); c.beginPath(); c.rect(0, 0, 300, 420); c.clip();
        set.forEach((b, j) => { const f = out(seg(p, j * 0.045, 0.5 + j * 0.045)); block(c, { ...b, x: b.x + from[j][0] * (1 - f), y: b.y + from[j][1] * (1 - f) }, f > 0.96 ? 1 : 0); }); c.restore(); c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(0, 0, 300, 420); c.restore(); });
    }
  };
})();

/* C. MAKE IT RIGHT. AI fills a space with grey guesses; wherever a human passes, the real thing appears in its place. */
const MotionC = (() => {
  const { INK, MID, FILL, BLUE, clamp, lerp, seg, out, io, rng, font, cursor, stage, still } = M;
  const GLYPH = ['?', '/', '+', '=', 'X', '[', ']', '?', '%', '#', '<', '?'];
  const sheet = () => { const s = document.createElement('canvas'); s.width = GLYPH.length * 40; s.height = 40; const a = s.getContext('2d'); a.font = font(30, 600); a.textAlign = 'center'; a.textBaseline = 'middle'; a.fillStyle = '#55555c'; GLYPH.forEach((g, i) => a.fillText(g, i * 40 + 20, 22)); return s; };
  /* A field of cells. shape(ctx, cols, rows) paints the truth that hides under the guesses. */
  function field(shape, cellOf) {
    let cols = 0, rows = 0, cell = 0, mask, lock, glyph, tick = 0, atlas, rand = rng(7), n = 0, key = '', done = 0;
    const build = (w, h) => {
      cell = cellOf(w); cols = Math.ceil(w / cell); rows = Math.ceil(h / cell); n = cols * rows; done = 0; const o = document.createElement('canvas'); o.width = cols; o.height = rows; const x = o.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#000'; shape(x, cols, rows); const d = x.getImageData(0, 0, cols, rows).data;
      mask = new Uint8Array(n); for (let i = 0; i < n; i++) mask[i] = d[i * 4 + 3] > 110 ? 1 : 0; lock = new Float32Array(n).fill(-1); glyph = new Uint8Array(n).map(() => rand() * GLYPH.length); atlas = sheet();
    };
    return {
      get n() { return n; }, get cell() { return cell; }, solved: () => done,
      fit(w, h, k) { const id = w + 'x' + h + k; if (id !== key) { key = id; build(w, h); } },
      fix(px, py, r, t) { const x0 = Math.max(0, Math.floor((px - r) / cell)), x1 = Math.min(cols - 1, Math.ceil((px + r) / cell)), y0 = Math.max(0, Math.floor((py - r) / cell)), y1 = Math.min(rows - 1, Math.ceil((py + r) / cell)); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * cols + x; if (lock[i] < 0 && Math.max(Math.abs((x + 0.5) * cell - px), Math.abs((y + 0.5) * cell - py)) + ((i * 7919) % 5) * cell * 0.35 < r) { lock[i] = t; done++; } } },
      mess(x1) { for (let x = 0; x < Math.min(cols, Math.ceil(x1 / cell)); x++) for (let y = 0; y < rows; y++) { const i = y * cols + x; if (lock[i] >= 0) { lock[i] = -1; done--; } } },
      paint(c, t, dt) {
        tick += dt; if (tick > 0.07) { tick = 0; for (let i = 0; i < n / 12; i++) glyph[(rand() * n) | 0] = rand() * GLYPH.length; }
        const s = cell * 1.25, o = (cell - s) / 2;
        for (let i = 0; i < n; i++) { const x = (i % cols) * cell, y = Math.floor(i / cols) * cell; if (lock[i] < 0) { c.globalAlpha = 0.7; c.drawImage(atlas, glyph[i] * 40, 0, 40, 40, x + o, y + o, s, s); c.globalAlpha = 1; } else { const a = out(seg(t, lock[i], lock[i] + 0.22)); let z; if (mask[i]) { z = (cell + 0.6) * a; c.fillStyle = BLUE; } else { z = lerp(cell * 0.5, 1.6, a); c.fillStyle = a < 1 ? MID : '#c8c8cc'; } c.fillRect(x + (cell - z) / 2, y + (cell - z) / 2, z, z); } }
      }
    };
  }
  const word = (w) => (x, cols, rows) => { let px = rows; x.font = font(px); const m = x.measureText(w); px = Math.min(rows * 1.12, px * (cols * 0.9) / m.width); x.font = font(px); x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillText(w, cols / 2, rows / 2 + px * 0.35); };
  return {
    /* a wall of guesses that a hand turns into words */
    mount(band, ui) {
      const WORDS = band.dataset.words.split('|'), cv = band.querySelector('canvas'), ga = band.querySelector('[data-a]'), gb = band.querySelector('[data-b]'), size = (w) => clamp(w / 108, 6, 14);
      const say = (left, pct) => { if (ga) { ga.textContent = 'Guesses ' + left.toLocaleString('en-US'); gb.textContent = 'Made right ' + pct + '%'; } };
      let n = 0, t = 0, phase = 'fill', at = 0, F = field(word(WORDS[0]), size), ptr = null, idle = 9, pos = null, auto = 0;
      const go = (p) => { phase = p; at = t; };
      const s = stage(cv, (c, w, h, dt) => {
        F.fit(w, h, n); if (still()) { if (F.solved() < F.n) F.fix(w / 2, h / 2, w * 2, 1); F.paint(c, 5, 0); say(0, 100); return; }
        t += dt; idle += dt; const R = Math.max(h * 0.17, F.cell * 5), total = F.n, user = ptr && idle < 2.5;
        if (phase === 'fill' && t - at > 0.5) { auto = 0; pos = null; go('play'); }
        if (phase === 'play') {
          if (user) { const p0 = pos || ptr, d = Math.hypot(ptr[0] - p0[0], ptr[1] - p0[1]), m = Math.max(1, Math.ceil(d / (R * 0.5))); for (let i = 1; i <= m; i++) F.fix(lerp(p0[0], ptr[0], i / m), lerp(p0[1], ptr[1], i / m), R, t); pos = [...ptr]; }
          else { auto = Math.min(1, auto + dt / 5.2); const lanes = 3, u = io(0.12 + auto * 0.88) * lanes, l = Math.min(lanes - 1, Math.floor(u)), f = io(clamp((u - l) * 1.12)), tx = lerp(w * 0.02, w * 0.97, l % 2 ? 1 - f : f), ty = h * (0.2 + 0.3 * l) + Math.sin(auto * 40) * h * 0.02, q = pos || [0, h * 0.2], e = 1 - Math.pow(0.0001, dt), np = [lerp(q[0], tx, e), lerp(q[1], ty, e)]; for (let i = 1; i <= 4; i++) F.fix(lerp(q[0], np[0], i / 4), lerp(q[1], np[1], i / 4), R, t); pos = np; }
          if (F.solved() / total > 0.86 || (auto >= 1 && !user)) go('ripple');
        }
        if (phase === 'ripple') { F.fix(pos[0], pos[1], R + (t - at) * w * 1.6, t); if (F.solved() >= total) go('hold'); }
        if (phase === 'hold' && t - at > 2.4) go('sweep');
        let front = null;
        if (phase === 'sweep') { const f = seg(t, at, at + 0.6); front = f * w; F.mess(front); if (f >= 1) { n = (n + 1) % WORDS.length; F = field(word(WORDS[n]), size); F.fit(w, h, n); go('fill'); } }
        F.paint(c, t, dt);
        if (front !== null) for (let i = 0; i < 5; i++) cursor(c, front - 10 + ((i * 37) % 50), h * (0.08 + i * 0.19), 'AI', { s: 0.85, dark: false });
        const tip = user ? ptr : pos; if (tip && phase !== 'fill' && phase !== 'sweep') cursor(c, tip[0], tip[1], user ? 'YOU' : 'KHATAB', { s: w < 600 ? 1 : 1.5, max: w });
        say(F.n - F.solved(), Math.floor(F.solved() / F.n * 100));
      }); ui.pause(band.querySelector('.mo-cbar') || band, s);
      const mv = (e) => { const r = cv.getBoundingClientRect(); if (idle > 2.5) pos = null; ptr = [e.clientX - r.left, e.clientY - r.top]; idle = 0; };
      cv.addEventListener('pointermove', mv); cv.addEventListener('pointerdown', mv); cv.addEventListener('pointerleave', () => { idle = 9; auto = 0; });
      return {};
    },
    /* the same cells over the real photo: it starts as guesses, opens from the raised hand, and heals wherever you touch it */
    reveal(cv) {
      if (still()) return; let cols = 0, rows = 0, cell = 0, n = 0, open, mess, glyph, atlas = null, key = '', t = 0, on = false, tick = 0, busy = 0; const rand = rng(11);
      stage(cv, (c, w, h, dt) => {
        const id = w + 'x' + h; if (id !== key) { const was = on && t > 2.6; key = id; cell = clamp(w / 32, 9, 18); cols = Math.ceil(w / cell); rows = Math.ceil(h / cell); n = cols * rows; open = new Float32Array(n).fill(was ? 0 : -1); mess = new Float32Array(n); glyph = new Uint8Array(n).map(() => rand() * GLYPH.length); }
        atlas = atlas || sheet();
        if (!on) { const r = cv.getBoundingClientRect(); on = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) > Math.min(r.height, innerHeight) * 0.35; } else t += dt;
        if (t > 2.6 && t > busy) return;
        tick += dt; if (tick > 0.07) { tick = 0; for (let i = 0; i < n / 10; i++) glyph[(rand() * n) | 0] = rand() * GLYPH.length; }
        const hx = w * 0.25, hy = h * 0.42, R = Math.pow(clamp((t - 0.75) / 1.5), 1.6) * Math.max(w, h) * 1.15, s = cell * 1.25, o = (cell - s) / 2;
        for (let i = 0; i < n; i++) {
          const x = (i % cols) * cell, y = Math.floor(i / cols) * cell;
          if (open[i] < 0 && R > 0 && Math.max(Math.abs(x + cell / 2 - hx), Math.abs(y + cell / 2 - hy)) + ((i * 7919) % 7) * cell * 0.5 < R) open[i] = t;
          if (open[i] < 0 || mess[i] > t) { c.fillStyle = FILL; c.fillRect(x, y, cell + 0.6, cell + 0.6); c.globalAlpha = 0.75; c.drawImage(atlas, glyph[i] * 40, 0, 40, 40, x + o, y + o, s, s); c.globalAlpha = 1; }
          else { const a = seg(t, Math.max(open[i], mess[i]), Math.max(open[i], mess[i]) + 0.28); if (a < 1 && t > 0.3) { const z = (cell + 0.6) * (1 - out(a)); c.fillStyle = BLUE; c.fillRect(x + (cell - z) / 2, y + (cell - z) / 2, z, z); } }
        }
        const inn = out(seg(t, 0.1, 0.7)), off = io(seg(t, 1.5, 2.3)); if (t > 0.1 && off < 1) cursor(c, lerp(lerp(-40, hx, inn), w + 60, off), lerp(lerp(h * 0.9, hy, inn), h * 0.7, off), 'KHATAB', { s: w < 420 ? 0.9 : 1.2, press: t > 0.7 && t < 0.95 ? 1 : 0 });
      });
      cv.addEventListener('pointermove', (e) => { if (t < 2.6) return; const r = cv.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, k = cell * 2.4; for (let y = Math.max(0, Math.floor((py - k) / cell)); y < Math.min(rows, Math.ceil((py + k) / cell)); y++) for (let x = Math.max(0, Math.floor((px - k) / cell)); x < Math.min(cols, Math.ceil((px + k) / cell)); x++) { const i = y * cols + x; if (Math.hypot((x + 0.5) * cell - px, (y + 0.5) * cell - py) < k) mess[i] = Math.max(mess[i], t + 0.15 + ((i * 7919) % 5) * 0.09); } busy = t + 1; });
    }
  };
})();

/* Starts the motions that a page's markup asks for with data-motion. */
{
  const icon = (p) => p ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3L20 12L6 21Z"/></svg>' : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 4H10V20H5ZM14 4H19V20H14Z"/></svg>';
  const ui = { pause(host, s) { if (M.still()) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-sm mo-pause'; const set = () => { b.innerHTML = icon(s.paused); b.setAttribute('aria-label', s.paused ? 'Play motion' : 'Pause motion'); }; set(); b.onclick = () => { s.paused = !s.paused; host.classList.toggle('paused', s.paused); set(); }; host.append(b); } };
  const all = (k, f) => document.querySelectorAll(`[data-motion=${k}]`).forEach(f), live = window.__motion = {};
  all('stamp', (x) => { live.a = MotionA.mount(x, ui); });
  all('blocks', (x) => { live.b = MotionB.mount(x, ui); });
  all('build', MotionB.thumb);
  all('files', MotionB.figure);
  all('right', (x) => MotionC.mount(x, ui));
  all('reveal', MotionC.reveal);
  document.querySelectorAll('.mo-cta').forEach((x) => new IntersectionObserver(([e]) => { if (e.intersectionRatio >= 0.5) x.classList.add('hit'); else if (!e.isIntersecting) x.classList.remove('hit'); }, { threshold: [0, 0.5] }).observe(x));
}
