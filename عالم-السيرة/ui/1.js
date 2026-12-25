// سينما: شمال = كمّل، يمين = ارجع، النص = وقّف. تثبيت الصباع بيوقف لحد ما تسيبه
UI.ready(()=>{
  const top=mk('div','',null,document.body);top.id='ftop';mk('b','','عالم السيرة',top);mk('button','','القرآن',top,()=>UI.quran());icb('more','الإعدادات',top,()=>UI.menu());
  const F=mk('div','',null,document.body);F.id='feed';const D=mk('div','',null,document.body);D.id='fdot';D.setAttribute('aria-hidden','true');
  STORY.all.forEach((d,e)=>{const s=mk('section','',null,F),im=mk('img','',null,s);im.src=cover(e);im.alt='';if(e>1)im.loading='lazy';mk('small','',`${epn(d,e)} · ${cnt(d)}`,s);mk('h2','',d.n,s);mk('p','',d.stops.slice(0,3).map(x=>x.n.replace(/[؟?.]$/,'')).join('، ')+'…',s);mk('button','go','',s,()=>T_.at&&T_.at[0]==e?UI.cont():UI.begin(e));mk('i','',null,D)});
  const names=()=>[...F.querySelectorAll('.go')].forEach((b,e)=>b.textContent=T_.at&&T_.at[0]==e?'كمّل: '+STORY.all[e].stops[T_.at[1]].n:'ابدأ');
  const dot=()=>{const k=Math.round(F.scrollTop/innerHeight);[...D.children].forEach((x,i)=>x.classList.toggle('on',i==k))};F.onscroll=dot;
  const C=mk('div','',null,document.body);C.id='c1';const G=mk('div','',null,C);G.id='seg';const t=mk('div','t',null,C),n=mk('button','n',null,t,()=>UI.stops()),nb=mk('b','',null,n),ns=mk('span','',null,n);icb('more','الإعدادات',t,()=>UI.menu());icb('x','ارجع للحلقات',t,()=>UI.home());
  let se=-1,was=0,tut=0;try{tut=localStorage.getItem('ui1-tut')}catch(e){}
  UI.watch((s,ch)=>{if(s.home){if(!was){was=1;names();F.scrollTop=(T_.at?T_.at[0]:STORY.on?STORY.e:0)*innerHeight;dot()}return}was=0;
    if(se!=s.e){se=s.e;G.textContent='';STORY.d.stops.forEach(()=>mk('i','',null,G))}
    const L=STORY.d.stops[s.i];if(!L)return;if(ch){nb.textContent=L.n;ns.textContent=L.t||'';[...G.children].forEach((x,i)=>x.style.setProperty('--p',i<s.i?'100%':'0%'))}
    G.children[s.i]&&G.children[s.i].style.setProperty('--p',(s.b+UI.p)/L.b.length*100+'%');
    if(!tut&&s.mode=='play'){tut=1;try{localStorage.setItem('ui1-tut',1)}catch(e){}const T=mk('div','',null,document.body,()=>T.remove());T.id='tut';[['fwd','دوس هنا تكمّل'],['pause','دوس هنا توقف'],['back','دوس هنا ترجع']].forEach(([k,x])=>{const q=mk('span','',null,T);q.innerHTML=svg(k);q.append(x)});setTimeout(()=>T.remove(),4500)}});
  let d=null,tm=0;const on=e=>$('start').hidden&&(T_.mode=='play')&&(e.target==cv||e.target.closest('#ayah'))&&!e.target.closest('a,button');
  addEventListener('pointerdown',e=>{if(d){clearTimeout(tm);d=null;return}if(!on(e))return;if(e.pointerType=='mouse')e.stopPropagation();d={x:e.clientX,y:e.clientY};tm=setTimeout(()=>{if(d&&UI.playing){d.h=1;document.body.classList.add('hold');pause()}},380)},true);
  addEventListener('pointermove',e=>{if(d&&!d.h&&Math.hypot(e.clientX-d.x,e.clientY-d.y)>12){clearTimeout(tm);d=null}},true);
  const up=e=>{clearTimeout(tm);const q=d;d=null;if(!q)return;if(q.h){document.body.classList.remove('hold');T_.hold?pause():T_.mode=='pause'&&resume();return}if(e.type!='pointerup')return;const f=q.x/innerWidth;f<.36?STORY.move(1):f>.64?STORY.move(-1):UI.toggle()};
  addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true)});
