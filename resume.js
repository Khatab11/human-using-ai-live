/* Resume chooser (launch, 2026-12-22).
   The Resume button on the profile opens a small box with the 3 phone-free PDFs.
   Same brutal look as the business pop-up (biz-pop.js). Closes with X, the backdrop or Esc. */
(function(){
  var btn=document.querySelector('[data-resume]');if(!btn)return;
  var FILES=[
    {t:'Lead Product Designer',ar:'قائد تصميم منتجات',f:'resume/Ahmed-Khattab-Lead-Product-Designer.pdf?v=2'},
    {t:'Senior Product Designer',ar:'مصمم منتجات أول',f:'resume/Ahmed-Khattab-Senior-Product-Designer.pdf?v=2'},
    {t:'Product Manager',ar:'مدير منتج',f:'resume/Ahmed-Khattab-Product-Manager.pdf?v=2'}];
  var EN={h:'Resume',lead:'Pick the role you are hiring for. Each one opens as a PDF.',x:'Close'};
  var AR={h:'السيرة الذاتية',lead:'اختار الدور اللي بتوظّف له. كل نسخة بتفتح PDF بالإنجليزي.',x:'اقفل'};
  var I={dl:'<path d="M12 3V15"/><path d="M7 10L12 15L17 10"/><path d="M4 20H20"/>',
    x:'<path d="M6 6L18 18"/><path d="M18 6L6 18"/>'};
  function ic(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">'+I[n]+'</svg>'}
  var css=
  '.rp{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:20px;background:rgba(0,0,0,.62);opacity:0;transition:opacity .2s}'+
  '.rp.on{opacity:1}'+
  '.rp-box{position:relative;width:min(440px,100%);max-height:calc(100vh - 40px);overflow:auto;background:var(--paper);color:var(--ink);border:var(--thick);box-shadow:10px 10px 0 var(--ink);transform:translateY(24px);transition:transform .28s cubic-bezier(.2,.9,.3,1.2)}'+
  '.rp.on .rp-box{transform:none}'+
  '.rp-bar{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;background:var(--bar);color:var(--paper);padding:12px 12px 12px 26px}'+
  '.rp-bar h2{font:700 30px/.95 var(--disp);text-transform:uppercase;margin:0;padding-top:4px}'+
  'html[lang=ar] .rp-bar h2{font-family:var(--disp);line-height:1.2;text-transform:none}'+
  '.rp-x{flex:none;width:40px;height:40px;display:grid;place-items:center;background:var(--paper);color:var(--ink);border:2px solid var(--paper);cursor:pointer;padding:0}'+
  '.rp-x:hover{background:transparent;color:var(--paper)}'+
  '.rp svg{width:20px;height:20px;flex:none}'+
  '.rp-pad{padding:22px 26px 26px}'+
  '.rp .lead{font-size:16px;font-weight:300;color:var(--g4);margin:0 0 18px;line-height:1.5}'+
  '.rp ul{list-style:none;display:grid;gap:12px;margin:0;padding:0}'+
  '.rp-go{display:flex;justify-content:space-between;align-items:center;gap:12px;font:700 15px/1.1 var(--disp);letter-spacing:.06em;text-transform:uppercase;padding:15px 18px;border:var(--thick);background:var(--paper);color:var(--ink);box-shadow:var(--sh-sm);text-decoration:none;transition:transform .08s,box-shadow .08s}'+
  '.rp-go small{display:block;font:500 12px/1 var(--disp);letter-spacing:.06em;color:var(--g3);margin-top:6px}'+
  '.rp-go:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 var(--ink)}'+
  '.rp-go:active{transform:translate(4px,4px);box-shadow:none}'+
  '.rp :focus-visible{outline:3px solid var(--ink);outline-offset:3px}'+
  '@media (max-width:640px){.rp{place-items:end center;padding:12px}.rp-bar h2{font-size:24px}.rp-pad{padding:18px 18px 20px}}'+
  '@media (prefers-reduced-motion:reduce){.rp,.rp-box{transition:none}}';
  var styled=false;
  function open(e){
    e.preventDefault();
    var L=document.documentElement.lang==='ar'?AR:EN;
    if(!styled){var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);styled=true}
    var w=document.createElement('div');w.className='rp';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-labelledby','rpH');
    w.innerHTML='<div class="rp-box"><div class="rp-bar"><h2 id="rpH">'+L.h+'</h2><button class="rp-x" type="button" aria-label="'+L.x+'">'+ic('x')+'</button></div>'+
      '<div class="rp-pad"><p class="lead">'+L.lead+'</p><ul>'+
      FILES.map(function(r){return '<li><a class="rp-go" href="'+r.f+'" target="_blank" rel="noopener"><span>'+(L===AR?r.ar:r.t)+'<small>PDF</small></span>'+ic('dl')+'</a></li>'}).join('')+
      '</ul></div></div>';
    document.body.appendChild(w);
    requestAnimationFrame(function(){w.classList.add('on')});
    setTimeout(function(){w.querySelector('.rp-go').focus({preventScroll:true})},60);
    function close(){w.classList.remove('on');document.removeEventListener('keydown',key);
      setTimeout(function(){w.remove()},220);btn.focus({preventScroll:true})}
    function key(ev){if(ev.key==='Escape')close();
      if(ev.key==='Tab'){var f=w.querySelectorAll('a,button'),a=f[0],b=f[f.length-1];
        if(ev.shiftKey&&document.activeElement===a){ev.preventDefault();b.focus()}else if(!ev.shiftKey&&document.activeElement===b){ev.preventDefault();a.focus()}}}
    document.addEventListener('keydown',key);
    w.querySelector('.rp-x').onclick=close;
    w.addEventListener('click',function(ev){if(ev.target===w)close()});
  }
  btn.setAttribute('aria-haspopup','dialog');
  btn.addEventListener('click',open);
})();
