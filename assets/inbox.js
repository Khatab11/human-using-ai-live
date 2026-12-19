/* Messages from the contact form. The key is checked by the backend; nothing here is readable without it. */
(() => {
  const API = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'https://healthy-crane-849.eu-west-1.convex.site' : 'https://clever-salamander-641.eu-west-1.convex.site';
  const $ = (s) => document.querySelector(s), door = $('#door'), say = $('#say'), list = $('#list'), out = $('#out');
  if (top !== self) { document.body.textContent = ''; return; }   // never inside another site's frame
  const K = 'hua-inbox', store = { get: () => { try { return sessionStorage.getItem(K); } catch { return null; } }, set: (v) => { try { v ? sessionStorage.setItem(K, v) : sessionStorage.removeItem(K); } catch { /* ask again next time */ } } };
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  let key = null;
  async function call(path, body) {
    const r = await fetch(API + path, { method: 'POST', headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) });
    const j = await r.json(); if (!r.ok) throw new Error(j.error); return j;
  }
  const WHY = { key: 'That key is not right.', slow: 'Too many tries. Wait 15 minutes.' };
  const show = (open) => { door.hidden = open; out.hidden = !open; };
  function card(m) {
    const a = el('article', m.read ? '' : 'new'), row = el('div', 'row'), b = el('button', '', m.read ? 'Mark as new' : 'Mark as read'), mail = el('a', '', 'Reply by email');
    mail.href = 'mailto:' + encodeURIComponent(m.email).replace('%40', '@') + '?subject=' + encodeURIComponent('Re: ' + m.topic);
    a.append(el('h2', '', m.name), el('p', 'meta', `${m.email} · ${m.topic} · ${new Date(m.at).toLocaleString()}`), el('p', 'text', m.message), row); row.append(mail, b);
    b.type = 'button'; b.onclick = async () => { b.disabled = true; try { await call('/read', { id: m.id, read: !m.read }); m.read = !m.read; a.replaceWith(card(m)); } catch { b.disabled = false; say.textContent = 'That did not save. Try again.'; } };
    return a;
  }
  async function open() {
    say.textContent = 'Opening';
    try {
      const all = await call('/inbox'); store.set(key); show(true);
      list.replaceChildren(...all.map(card)); say.textContent = all.length ? `${all.length} messages, ${all.filter((m) => !m.read).length} new` : 'No messages yet.';
    } catch (e) { store.set(null); show(false); list.replaceChildren(); say.textContent = WHY[e.message] || 'The inbox did not load. Check your connection and try again.'; }
  }
  door.onsubmit = (e) => { e.preventDefault(); key = $('#key').value.trim(); $('#key').value = ''; open(); };
  out.onclick = () => { key = null; store.set(null); list.replaceChildren(); say.textContent = ''; show(false); };
  key = store.get(); if (key) open();
})();
