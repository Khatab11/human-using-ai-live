// الخريطة: لوحة بتتسحب (صغيرة، نص، كاملة) + بحث في كل القصص والسور، وشريط تحكم عايم وقت القصة
UI.ready(()=>{
  const SH=mk('div','',null,document.body);SH.id='sh';const H=mk('div','',null,SH);H.id='shh';const q=mk('div','q',null,H),lb=mk('label','',null,q);lb.innerHTML=svg('find');const I=mk('input','',null,lb);I.type='search';I.placeholder='دوّر على قصة أو سورة';I.enterKeyHint='search';icb('more','الإعدادات',q,()=>UI.menu());const B=mk('div','',null,SH);B.id='shb';
  let det=1;const ys=()=>{const h=SH.offsetHeight;return[h-104,h-Math.min(h,innerHeight*.56),0]},set=k=>{det=clamp(k,0,2);const y=ys()[det];SH.style.setProperty('--y',y+'px');SH.style.setProperty('--pad',y+'px')};
  let d=null;H.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;d={y:e.clientY,y0:ys()[det],t:performance.now()}});
  addEventListener('pointermove',e=>{if(!d)return;const m=e.clientY-d.y;if(!d.on&&Math.abs(m)>8){d.on=1;SH.classList.add('drag');I.blur()}if(d.on){d.v=(e.clientY-(d.ly??e.clientY))/(Math.max(1,e.timeStamp-(d.lt||0)));d.ly=e.clientY;d.lt=e.timeStamp;SH.style.setProperty('--y',Math.max(0,d.y0+m)+'px')}});
  const up=e=>{if(!d)return;const o=d;d=null;SH.classList.remove('drag');if(!o.on){if(!e.target.closest('label'))set(det==2?1:det+1);return}const y=o.y0+e.clientY-o.y+(o.v||0)*160,Y=ys();set(Y.reduce((a,v,i)=>Math.abs(v-y)<Math.abs(Y[a]-y)?i:a,0))};addEventListener('pointerup',up);addEventListener('pointercancel',up);addEventListener('resize',()=>set(det));
  cv.addEventListener('pointerdown',()=>{if(!$('start').hidden){I.blur();set(0)}},true);
  let SU=null;fetch('data/q/index.json').then(r=>r.json()).then(x=>SU=x).catch(()=>0);
  const nz=t=>t.replace(/[\u064b-\u065f\u0670]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
  const pic=(e,b)=>{const i=mk('img','',null,b);i.src=cover(e);i.alt='';i.loading='lazy';return i};
  function body(){B.textContent='';const w=nz(I.value.trim());
    if(w){const R=[];STORY.all.forEach((x,e)=>{if(nz(x.n).includes(w))R.push([x.n,`${epn(x,e)} · ${cnt(x)}`,()=>UI.begin(e)]);x.stops.forEach((s,i)=>{if(nz(s.n).includes(w))R.push([s.n,x.n,()=>UI.begin(e,i)])})});(SU||[]).forEach(s=>{if(nz(s[1]).includes(w))R.push(['سورة '+s[1],s[2]+' آية',()=>QUR.open(s[0])])});
      if(!R.length)mk('p','nt','مالقيناش حاجة بالاسم ده. جرّب كلمة أقصر، زي «بدر» أو «الكهف».',B);R.slice(0,60).forEach(([a,b,f])=>{const x=mk('button','hit',a,B,()=>{I.blur();f()});mk('small','',b,x)});return}
    const at=T_.at||[0,0,0],D=STORY.all[at[0]],n=mk('button','now2',null,B,()=>UI.cont());pic(at[0],n);const s=mk('span','',null,n);mk('small','',T_.at?'كمّل من مكانك':'ابدأ الرحلة',s);s.append(T_.at?D.stops[at[1]].n:D.n);n.insertAdjacentHTML('beforeend',svg('play'));
    const qc=mk('button','qc',null,B,()=>UI.quran()),qs=mk('span','','القرآن كله',qc);mk('small','','اقرا واسمع، واعرف نزلت في إيه',qs);
    mk('h3','','زور مكان',B);const P=mk('div','pls',null,B);[['makkah','مكة',11],['hira','غار حراء','hira'],['madinah','المدينة',12],['uhud','أُحد',8],['all','العالم كله',4]].forEach(([id,t,c])=>{const b=mk('button','',null,P,()=>{id=='all'?wide():goTo(id);set(0)});pic(c,b);b.append(t)});
    mk('h3','','طريق الرحلة',B);const r=mk('div','rt',null,B),r2=[];STORY.all.forEach((x,e)=>{if(x.stops[0].tale){r2.push(e);return}ep(x,e,r)});mk('h3','','حكايات قصيرة',B);const t=mk('div','rt',null,B);r2.forEach(e=>ep(STORY.all[e],e,t))}
  const ep=(x,e,r)=>{const b=mk('button','',null,r,()=>UI.begin(e));pic(e,b);const s=mk('span','',x.n,b);mk('small','',x.stops[0].tale?cnt(x):`${epn(x,e)} · ${cnt(x)}`,s)};
  I.oninput=()=>{body();B.scrollTop=0};I.onfocus=()=>set(2);
  const K=mk('div','',null,document.body);K.id='dock';icb('list','وقفات الحلقة',K,()=>UI.stops());icb('back','الجملة اللي قبلها',K,()=>STORY.move(-1));const pl=icb('pause','وقّف',K,()=>UI.toggle(),'pl');icb('fwd','الجملة اللي بعدها',K,()=>STORY.move(1));icb('more','الإعدادات',K,()=>UI.menu());
  const cr=mk('button','',null,document.body,()=>UI.home());cr.id='crumb';cr.setAttribute('aria-label','ارجع للخريطة');cr.innerHTML=svg('back');const ct=mk('span','',null,cr);
  // مكة والمدينة في كادر واحد، والخريطة مالية الشاشة
  const wide=()=>{closeCard();const h=homeOf('all'),a=homeOf('makkah'),b=homeOf('madinah'),q=(x,y,z)=>x-.13*(y-x)-.122*(z-x);flyTo({...h,e:q(h.e,b.e,a.e),n:q(h.n,b.n,a.n),m:h.m*(innerWidth<821?.52:.7)})};
  const fog=mk('div');fog.id='fog';$('labels').before(fog);
  let was=0,pp=null;UI.watch((s,ch)=>{if(s.home){if(!was){was=1;I.value='';body();B.scrollTop=0;set(1);wide()}return}was=0;if(ch)ct.textContent=STORY.d.n;const P=UI.playing;if(P!==pp){pp=P;pl.innerHTML=svg(P?'pause':'play');pl.setAttribute('aria-label',P?'وقّف':'كمّل')}
    const S=STORY.d.stops[s.i];if(S)pl.style.setProperty('--p',(s.b+UI.p)/S.b.length*100+'%')})});
