/* Business consultation pop-up (his call, 2026-12-22).
   A copy of the "Business consultation" box on book-call.html. It opens once the visitor
   has spent 1 minute on the site (time adds up across pages, this visit only).
   Closing it (X, "Not now", the dark backdrop or Esc) keeps it away for 7 days.
   Test it at once with ?biz=now in the address.
   2026-12-22 (his OK): the top shows the meeting strip (biz-strip.js: Khattab, the client and the AI on a call),
   the box is wider (720px) and it opens with a hard cut, no bounce. Paths come from this script's own address,
   so it also works on pages in sub-folders (tools/). */
(function(){
  var BASE=(document.currentScript&&document.currentScript.src||location.href).replace(/[^/]*$/,'');
  if(/book-call\.html/.test(location.pathname))return;            // that page already has the box
  var WAIT=60, OFF='hua-biz-off', T='hua-biz-t', DAYS=7;
  var now=/[?&]biz=now/.test(location.search);
  try{var off=+localStorage.getItem(OFF)||0;if(!now&&Date.now()-off<DAYS*864e5)return}catch(e){}

  var EN={h:'Business consultation',kick:"I'll find where AI really saves time.",
    lead:'Bringing AI into your company or product? We design the product around it and ship a first working version.',
    t:['Workflow review: where AI makes a difference','Product and UX strategy','A prototype in days, not months','Training your team on Claude'],
    go:'Book a consultation',no:'Not now',x:'Close'};
  var AR={h:'استشارة للبيزنس',kick:'هلاقي معاك فين الـAI بيوفّر وقت بجد.',
    lead:'بتدخّل الـAI في شركتك أو منتجك؟ نصمم المنتج حواليه ونطلع أول نسخة شغّالة.',
    t:['مراجعة شغل الفريق: فين الـAI يفرق','استراتيجية المنتج والـUX','بروتوتايب في أيام مش شهور','تدريب فريقك على Claude'],
    go:'احجز استشارة',no:'مش دلوقتي',x:'اقفل'};

  var I={check:'<path d="M4 12.5L9 17.5L20 6.5"/>',
    cal:'<path d="M3 5H21V18L18 21H3V5Z"/><path d="M3 10H21"/><path d="M8 2V7"/><path d="M16 2V7"/>',
    x:'<path d="M6 6L18 18"/><path d="M18 6L6 18"/>'};
  function ic(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">'+I[n]+'</svg>'}

  var css=
  '.bp{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:20px;background:rgba(0,0,0,.62);opacity:0}'+
  '.bp.on{opacity:1}'+
  '.bp-box{position:relative;width:min(720px,100%);max-height:calc(100vh - 40px);overflow:auto;background:var(--paper);color:var(--ink);border:var(--thick);box-shadow:10px 10px 0 var(--ink)}'+
  '.bp-bar{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;background:var(--bar);color:var(--paper);padding:12px 12px 12px 26px}'+
  'html[dir=rtl] .bp-bar{padding:12px 26px 12px 12px}'+
  '.bp-bar h2{font:700 30px/.95 var(--disp);text-transform:uppercase;margin:0;padding-top:4px}'+
  'html[lang=ar] .bp-bar h2{font-family:Changa,var(--disp);line-height:1.2;text-transform:none}'+
  '.bp-x{flex:none;width:40px;height:40px;display:grid;place-items:center;background:var(--paper);color:var(--ink);border:2px solid var(--paper);cursor:pointer;padding:0}'+
  '.bp-x:hover{background:transparent;color:var(--paper)}'+
  '.bp-x svg,.bp li svg,.bp-go svg{width:20px;height:20px;flex:none}'+
  '.bp-pad{padding:22px 26px 26px}'+
  '.bp .kick{font-weight:700;font-size:19px;line-height:1.2;margin:0 0 10px}'+
  '.bp .lead{font-size:16px;font-weight:300;color:var(--g4);margin:0;line-height:1.5}'+
  '.bp ul{list-style:none;display:grid;gap:10px;margin:18px 0 22px;padding:0}'+
  '.bp li{display:flex;gap:10px;align-items:flex-start;font-size:15px;font-weight:500}'+
  '.bp li svg{margin-top:1px}'+
  '.bp-go{display:flex;width:100%;justify-content:center;align-items:center;gap:10px;font:700 15px/1 var(--disp);letter-spacing:.08em;text-transform:uppercase;padding:15px 22px;border:var(--thick);background:var(--ink);color:var(--paper);box-shadow:var(--sh);text-decoration:none;transition:transform .08s,box-shadow .08s}'+
  '.bp-go:hover{transform:translate(-2px,-2px);box-shadow:8px 8px 0 var(--ink)}'+
  '.bp-go:active{transform:translate(6px,6px);box-shadow:none}'+
  '.bp-no{display:block;margin:16px auto 0;background:none;border:0;color:var(--g3);font:600 13px/1 var(--disp);letter-spacing:.08em;text-transform:uppercase;cursor:pointer;text-decoration:underline;text-underline-offset:4px}'+
  '.bp-no:hover{color:var(--ink)}'+
  '.bp :focus-visible{outline:3px solid var(--ink);outline-offset:3px}'+
  /* short laptop screens (768 px tall): keep the whole box, button included, on screen */
  '@media (min-width:641px) and (max-height:880px){.bp-box{width:min(720px,100%,calc((100vh - 440px)*2))}.bp-bar{padding-top:8px;padding-bottom:8px}.bp-bar h2{font-size:26px}.bp-pad{padding:16px 26px 18px}.bp ul{gap:7px;margin:12px 0 16px}.bp-no{margin-top:10px}}'+
  '@media (max-width:640px){.bp{place-items:end center;padding:12px}.bp-bar h2{font-size:24px}.bp-pad{padding:18px 18px 20px}}'+
  '';

  var shown=false;
  function show(){
    if(shown)return;shown=true;clearInterval(tick);
    var L=document.documentElement.lang==='ar'?AR:EN;
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    var w=document.createElement('div');w.className='bp';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-labelledby','bpH');
    w.innerHTML='<div class="bp-box"><div class="bp-bar"><h2 id="bpH">'+L.h+'</h2><button class="bp-x" type="button" aria-label="'+L.x+'">'+ic('x')+'</button></div>'+
      '<div class="bp-pad"><p class="kick">'+L.kick+'</p><p class="lead">'+L.lead+'</p><ul>'+
      L.t.map(function(t){return '<li>'+ic('check')+'<span>'+t+'</span></li>'}).join('')+'</ul>'+
      '<a class="bp-go" href="'+BASE+'book-call.html?type=consult">'+ic('cal')+'<span>'+L.go+'</span></a>'+
      '<button class="bp-no" type="button">'+L.no+'</button></div></div>';
    document.body.appendChild(w);
    var sc=document.createElement('script');sc.src=BASE+'biz-strip.js?v=1';
    sc.onload=function(){try{BizStrip.mount(w.querySelector('.bp-bar'),{media:BASE+'media/'})}catch(e){}};
    document.head.appendChild(sc);
    var last=document.activeElement;
    requestAnimationFrame(function(){w.classList.add('on')});
    setTimeout(function(){w.querySelector('.bp-go').focus({preventScroll:true})},60);
    function close(){
      try{localStorage.setItem(OFF,String(Date.now()))}catch(e){}
      w.classList.remove('on');document.removeEventListener('keydown',key);
      w.remove();if(last&&last.focus)last.focus({preventScroll:true});
    }
    function key(e){if(e.key==='Escape')close();
      if(e.key==='Tab'){var f=w.querySelectorAll('a,button'),a=f[0],b=f[f.length-1];
        if(e.shiftKey&&document.activeElement===a){e.preventDefault();b.focus()}else if(!e.shiftKey&&document.activeElement===b){e.preventDefault();a.focus()}}}
    document.addEventListener('keydown',key);
    w.querySelector('.bp-x').onclick=close;w.querySelector('.bp-no').onclick=close;
    w.addEventListener('click',function(e){if(e.target===w)close()});
    w.querySelector('.bp-go').addEventListener('click',function(){try{localStorage.setItem(OFF,String(Date.now()))}catch(e){}});
  }

  // Count only the seconds the tab is actually in front of the visitor.
  var sec=0;try{sec=+sessionStorage.getItem(T)||0}catch(e){}
  var tick=setInterval(function(){
    if(document.hidden)return;sec++;
    try{sessionStorage.setItem(T,String(sec))}catch(e){}
    if(sec>=WAIT)show();
  },1000);
  if(now||sec>=WAIT)setTimeout(show,now?400:1500);
})();
