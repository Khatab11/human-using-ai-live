// الكتاب الحي: النص كله متاح، والسطر الشغال منوّر. لو نزلت بإيدك، القصة بتروح للسطر اللي وقفت عنده
UI.ready(()=>{
  const T=mk('div','',null,document.body);T.id='toc';
  function toc(){T.textContent='';const h=mk('div','hero',null,T),im=mk('img','',null,h);im.src=cover(T_.at?T_.at[0]:11);im.alt='';icb('more','الإعدادات',h,()=>UI.menu());const n=mk('div','in',null,T);mk('h2','','عالم السيرة',n);mk('p','','اقرا وانت نازل، والعالم يتحرك معاك.',n);const w=mk('div','two',null,n);mk('button','go',T_.at?'كمّل: '+STORY.all[T_.at[0]].stops[T_.at[1]].n:'ابدأ من الأول',w,()=>UI.cont());mk('button','','القرآن',w,()=>UI.quran());
    STORY.all.forEach((d,e)=>{const D=mk('details','',null,n),s=mk('summary','',null,D);mk('i','',e+1,s);mk('span','',d.n,s);mk('small','',cnt(d),s);const o=mk('ol','',null,D);d.stops.forEach((x,i)=>mk('button','',x.n,mk('li','',null,o),()=>UI.begin(e,i)))})}
  const R=mk('div','',null,document.body);R.id='rd';let L=[];
  function book(){R.textContent='';L=[];STORY.d.stops.forEach((s,i)=>{const S=mk('section','',null,R);mk('h2','',s.n,S);mk('p','w',s.t||'',S);s.b.forEach((b,k)=>{const p=mk('p','l'+(b.v?' v':b.q?' q':''),null,S,()=>jump(i,k));if(b.v){mk('b','',`${b.h} · سورة ${b.vn}`,p);b.a.forEach((x,j)=>{mk('span','',x+'\u00a0\u06dd'+String(b.v[1]+j).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),p);p.append(' ')})}else{if(b.q)mk('b','',b.pr&&T_.cfg.p=='say'?'الراوي ينقل قول النبي ﷺ':b.w||'',p);p.append(b.n||b.q)}const z=mk('p','s',null,S);STORY.src(z,b);L.push({p,i,k,b})})});
    const nx=STORY.all[STORY.e+1];if(nx)mk('button','nx','بعدها: '+nx.n,R,()=>UI.begin(STORY.e+1))}
  let auto=0,user=0,tm=0;const line=()=>R.getBoundingClientRect().top+R.clientHeight*.3;
  const at=()=>L.reduce((a,o)=>{const r=o.p.getBoundingClientRect(),d=Math.abs(r.top+Math.min(r.height,60)/2-line());return!a||d<a.d?{o,d}:a},null)?.o;
  const jump=(i,k)=>{AU.init();user=0;if(i==STORY.i&&T_.mode=='play')STORY.show(k);else STORY.go(i,k)};
  const bring=o=>{auto=performance.now()+900;R.scrollTo({top:R.scrollTop+o.p.getBoundingClientRect().top-line()+20,behavior:still?'auto':'smooth'})};
  const hand=()=>{user=1;auto=0};R.addEventListener('touchmove',hand,{passive:true});R.addEventListener('wheel',hand,{passive:true});
  R.addEventListener('scroll',()=>{if(!user||performance.now()<auto)return;clearTimeout(tm);tm=setTimeout(()=>{if(!user)return;user=0;if(T_.mode!='play')return;const o=at();if(o&&(o.i!=STORY.i||o.k!=STORY.b))jump(o.i,o.k)},520)},{passive:true});
  const a=mk('div','f3 a',null,document.body);icb('back','ارجع للفهرس',a,()=>{wide(0);UI.home()});const c=mk('div','f3 b',null,document.body);icb('full','كبّر العالم',c,()=>wide(1));icb('more','الإعدادات',c,()=>UI.menu());
  const pl=icb('pause','وقّف',document.body,()=>{if(!UI.playing&&T_.mode=='pause'){const o=at();if(o&&(o.i!=STORY.i||o.k!=STORY.b))return jump(o.i,o.k)}UI.toggle()});pl.id='play3';
  const bk=mk('button','go','ارجع للقراية',document.body,()=>{wide(0);T_.mode=='pause'&&resume()});bk.id='back3';
  function wide(x){document.body.classList.toggle('wide',!!x);if(x&&T_.mode=='play'){T_.hold&&pause();const b=STORY.d.stops[STORY.i].b[STORY.b];if(b.v){hold();cut();frozen=false;T_.mode='pause';panel('')}else pause()}dirty=true}
  cv.addEventListener('pointerdown',()=>{if($('start').hidden&&!document.body.classList.contains('wide')&&T_.mode=='play')wide(1)},true);
  let was=0,be=-1,pp=null;UI.watch((s,ch)=>{if(s.home){if(!was){was=1;toc()}return}was=0;if(be!=s.e){be=s.e;book();R.scrollTop=0}
    const P=UI.playing;if(P!==pp){pp=P;pl.innerHTML=svg(P?'pause':'play');pl.setAttribute('aria-label',P?'وقّف':'كمّل')}
    const o=L.find(x=>x.i==s.i&&x.k==s.b);if(!o)return;if(ch){L.forEach(x=>x.p.classList.toggle('on',x==o));if(!user&&s.mode=='play')bring(o)}
    if(o.b.v){const n=UI.lit(o.b);[...o.p.querySelectorAll('span')].forEach((e,j)=>e.classList.toggle('lit',j==n))}
    pl.style.setProperty('--p',(s.b+UI.p)/STORY.d.stops[s.i].b.length*100+'%')})});
