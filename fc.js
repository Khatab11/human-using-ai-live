// Floating contact card on every page (his ask, 2026-12-22): the same card as the home page (look C:
// "Inbox open" sticker, big email, Copy + Book a call, "–" folds it to a pill), with the same scroll rhythm:
// hidden at the top and over the footer, shows while you read, ducks away after about a screen, comes back
// after almost another screen, on scroll up, at a pause, or at a new section.
// Each time it comes back it uses the NEXT entrance in a fixed order (stamp → slide → static → drop → unfold → knock),
// carried across pages in sessionStorage. Reduced motion: no entrances, it just appears.
// On index.html the card is already in the page: this file then only gives it the entrances (window.hfcEnter).
// Not loaded on book-call.html (that page is where the card leads).
(()=>{
  const ANIMS=['stamp','slide','static','drop','unfold','knock'];
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css=`
.fc.in-stamp{animation:fc-stamp .34s steps(4,end)}
@keyframes fc-stamp{0%{transform:translateY(24px) rotate(-3deg);box-shadow:0 0 0 var(--ink)}60%{transform:translateY(-4px) rotate(1deg);box-shadow:8px 8px 0 var(--ink)}100%{transform:none}}
.fc.in-slide{animation:fc-slide .4s steps(5,end)}
@keyframes fc-slide{0%{transform:translateX(-115%)}70%{transform:translateX(10px)}100%{transform:none}}
html[lang=ar] .fc.in-slide{animation-name:fc-slide-r}
@keyframes fc-slide-r{0%{transform:translateX(115%)}70%{transform:translateX(-10px)}100%{transform:none}}
.fc.in-static{animation:fc-static .44s steps(1,end)}
@keyframes fc-static{0%{clip-path:inset(100% 0 0 0);filter:contrast(3) brightness(1.6)}15%{clip-path:inset(62% 0 0 0)}30%{clip-path:inset(62% 0 0 0);opacity:.3}45%{clip-path:inset(30% 0 0 0);opacity:1;transform:translateX(-6px)}60%{clip-path:inset(30% 0 0 0);transform:translateX(5px)}75%{clip-path:inset(0);transform:none;opacity:.5}90%{opacity:1;filter:none}100%{clip-path:inset(0)}}
.fc.in-drop{animation:fc-drop .42s steps(5,end)}
@keyframes fc-drop{0%{transform:translateY(-70vh) rotate(5deg);box-shadow:0 0 0 var(--ink)}65%{transform:translateY(8px) rotate(-1.5deg)}82%{transform:translateY(-6px)}100%{transform:none}}
.fc.in-unfold{animation:fc-unfold .36s steps(4,end);transform-origin:50% 100%}
@keyframes fc-unfold{0%{transform:scaleY(.04) scaleX(.6)}50%{transform:scaleY(1.12) scaleX(.96)}100%{transform:none}}
.fc.in-knock{animation:fc-knock .5s steps(6,end)}
@keyframes fc-knock{0%{transform:translateY(130%)}35%{transform:none}50%{transform:translateX(-7px) rotate(-1.5deg)}65%{transform:translateX(7px) rotate(1.5deg)}80%{transform:translateX(-4px)}100%{transform:none}}
`;
  let n=+(sessionStorage.getItem('hua-fc-n')||0);
  function enter(el){if(still||!el)return;ANIMS.forEach(a=>el.classList.remove('in-'+a));el.classList.remove('pop');void el.offsetWidth;
    const a=ANIMS[n%ANIMS.length];n++;try{sessionStorage.setItem('hua-fc-n',n)}catch(e){}el.classList.add('in-'+a)}
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  window.hfcEnter=enter;
  if(document.getElementById('contact'))return;          // home page: card + scroll rules are in the page

  // ── Build the card on the other pages (same look and sizes as the home page) ──
  const I={copy:'<path d="M8 8H21V18L18 21H8V8Z"/><path d="M16 8V3H3V16H8"/>',check:'<path d="M4 12.5L9 17.5L20 6.5"/>',
    ne:'<g transform="rotate(-45 12 12)"><path d="M4 12H20"/><path d="M13 5L20 12L13 19"/></g>',minus:'<path d="M5 12H19"/>',
    cal:'<path d="M3 5H21V18L18 21H3V5Z"/><path d="M3 10H21"/><path d="M8 2V7"/><path d="M16 2V7"/>'};
  const ic=(k,c)=>`<svg class="fci${c?' '+c:''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${I[k]}</svg>`;
  const root=document.querySelector('script[src*="fc.js"]')?.getAttribute('src')?.startsWith('/')?'/':'';
  const base=`
.fc{position:fixed;left:24px;bottom:24px;z-index:60;width:344px;background:var(--paper);color:var(--ink);border:3px solid var(--ink);box-shadow:6px 6px 0 var(--ink);padding:22px 16px 16px;display:grid;grid-template-columns:1fr 1fr;gap:10px;transition:transform .25s,opacity .25s;font-family:var(--disp)}
html[lang=ar] .fc{left:auto;right:24px}
.fc.hide,.fc.away{transform:translateY(140%);opacity:0;pointer-events:none}
.fc-pill{position:fixed;left:24px;bottom:24px;z-index:60;display:inline-flex;align-items:center;gap:8px;background:var(--ink);color:var(--paper);border:2px solid var(--ink);box-shadow:4px 4px 0 var(--g3);padding:12px 16px;font:700 13px/1 var(--disp);text-transform:uppercase;letter-spacing:.05em;cursor:pointer;transition:transform .2s,opacity .2s}
.fc-pill.away{transform:translateY(160%);opacity:0;pointer-events:none}
.fc-pill[hidden]{display:none}
html[lang=ar] .fc-pill{left:auto;right:24px}
html[lang=ar] .fc-min{right:auto;left:8px}html[lang=ar] .fc-stk{left:auto;right:14px;transform:rotate(4deg)}html[lang=ar] .fc-send .fci{transform:scaleX(-1)}
.fc .fci,.fc-pill .fci{width:16px;height:16px;flex:none}
.fc-min{position:absolute;top:6px;right:8px;width:26px;height:26px;border:0;background:none;color:inherit;cursor:pointer;display:grid;place-items:center;padding:0}
.fc-stk{position:absolute;top:-15px;left:14px;transform:rotate(-4deg);background:var(--ink);color:var(--paper);padding:6px 10px;font:700 12px/1 var(--disp);letter-spacing:.08em;text-transform:uppercase;border:2px solid var(--ink)}
.fc-addr{grid-column:1/-1;font:700 19px/1.1 var(--disp);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:4px 0}
.fc-copy,.fc-send{display:flex;justify-content:center;align-items:center;gap:8px;border:2px solid var(--ink);padding:13px 10px;font:700 13px/1 var(--disp);text-transform:uppercase;letter-spacing:.04em;cursor:pointer;text-decoration:none;white-space:nowrap;transition:transform 80ms linear,box-shadow 80ms linear,background-color 80ms linear,color 80ms linear}
.fc-copy{background:var(--paper);color:var(--ink)}
.fc-copy:hover,.fc-copy.ok{background:var(--ink);color:var(--paper)}
.fc-send{background:var(--ink);color:var(--paper)}
.fc-send:hover{transform:translate(-2px,-2px);box-shadow:4px 4px 0 var(--g3)}
.fc-send:active{transform:translate(4px,4px);box-shadow:none}.fc-copy:active{transform:translate(2px,2px)}
.fc-send:focus-visible,.fc-copy:focus-visible,.fc-min:focus-visible,.fc-pill:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
@media (max-width:640px){.fc{left:10px;right:10px;bottom:10px;width:auto;padding:20px 12px 12px;box-shadow:4px 4px 0 var(--ink)}
  html[lang=ar] .fc{left:10px;right:10px}.fc-addr{font-size:18px}.fc-pill{left:10px;bottom:10px}html[lang=ar] .fc-pill{right:10px}}
`;
  const s2=document.createElement('style');s2.textContent=base;document.head.appendChild(s2);
  const MAIL='contact@humanusingai.com';
  const fc=document.createElement('div');fc.className='fc';fc.id='contact';fc.setAttribute('role','complementary');fc.setAttribute('aria-label','Contact');
  fc.innerHTML=`<button class="fc-min" type="button" aria-label="Hide">${ic('minus')}</button><span class="fc-stk" data-w="stk"></span>
<span class="fc-addr">${MAIL}</span><button class="fc-copy" type="button">${ic('copy','c')}<span data-w="copy"></span></button>
<a class="fc-send" href="${root}book-call.html"><span data-w="book"></span>${ic('ne')}</a>`;
  const pill=document.createElement('button');pill.className='fc-pill';pill.type='button';pill.hidden=true;pill.innerHTML=ic('cal')+'<span data-w="book"></span>';
  document.body.append(fc,pill);
  // words follow the page language (html lang), also when the visitor switches it
  const W={en:{stk:'Inbox open',copy:'Copy',ok:'Copied',book:'Book a call',hide:'Hide',card:'Contact'},ar:{stk:'مستني رسالتك',copy:'انسخ',ok:'اتنسخ',book:'احجز مكالمة',hide:'إخفاء',card:'تواصل'}};
  const w=k=>W[document.documentElement.lang==='ar'?'ar':'en'][k];
  const words=()=>{[fc,pill].forEach(b=>b.querySelectorAll('[data-w]').forEach(e=>e.textContent=w(e.dataset.w)));fc.setAttribute('aria-label',w('card'));fc.querySelector('.fc-min').setAttribute('aria-label',w('hide'))};
  words();new MutationObserver(words).observe(document.documentElement,{attributeFilter:['lang']});
  const cp=fc.querySelector('.fc-copy');
  cp.onclick=async()=>{try{await navigator.clipboard.writeText(MAIL)}catch(e){const t=document.createElement('textarea');t.value=MAIL;document.body.append(t);t.select();document.execCommand('copy');t.remove()}
    cp.querySelector('span').textContent=w('ok');cp.querySelector('.c').innerHTML=I.check;cp.classList.add('ok');clearTimeout(cp._t);
    cp._t=setTimeout(()=>{cp.querySelector('span').textContent=w('copy');cp.querySelector('.c').innerHTML=I.copy;cp.classList.remove('ok')},1800)};
  fc.querySelector('.fc-min').onclick=()=>{fc.classList.add('hide');pill.hidden=false;enter(pill)};
  pill.onclick=()=>{fc.classList.remove('hide');pill.hidden=true;enter(fc)};
  if(matchMedia('(max-width:640px)').matches){fc.classList.add('hide');pill.hidden=false}

  // Same rhythm as the home page. The "header" here = the first screen (the page's big display line).
  const foot=document.querySelector('.foot');
  let lastY=scrollY,idle=0,shown=null,atY=scrollY,offY=scrollY;
  function set(show){if(show)atY=scrollY;else if(shown!==false)offY=scrollY;if(show===shown)return;shown=show;
    fc.classList.toggle('away',!show);pill.classList.toggle('away',!show);if(show)enter(fc.classList.contains('hide')?pill:fc)}
  function zone(){const room=document.documentElement.scrollHeight-innerHeight,past=scrollY>Math.min(innerHeight*.5,room*.3),
    atFoot=foot?foot.getBoundingClientRect().top<innerHeight*.85:false;return past&&!atFoot}
  function onScroll(){const y=scrollY,d=y-lastY;lastY=y;clearTimeout(idle);
    if(!zone()){set(false);return}
    if(shown&&y-atY>innerHeight*1.1)set(false);
    else if(!shown&&Math.abs(y-offY)>innerHeight*.8)set(true);
    else if(d<-24)set(true);
    idle=setTimeout(()=>{if(zone())set(true)},600)}
  const secs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&zone())set(true)}),{rootMargin:'0px 0px -55% 0px'});
  document.querySelectorAll('main section, section.box').forEach(x=>secs.observe(x));
  fc.classList.add('away');pill.classList.add('away');shown=false;
  addEventListener('scroll',onScroll,{passive:true});
  addEventListener('load',()=>setTimeout(()=>{if(zone())set(true)},60));
})();
