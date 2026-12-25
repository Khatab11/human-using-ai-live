// شاشة القرآن كله: نص تنزيل، والتفسير الميسر، والتلاوة من MP3Quran مباشرة بتوقيت كل آية، وسبب النزول لو ثبت بس
const B14='https://shamela.ws/book/14582/';
const QUR={ix:null,d:null,s:0,a:0,ord:0,cell:[],G:null,A:null,tm:null,err:0,
P:{husary:'mahmoud-husary/r1',minshawi:'muhammad-minshawi/r2',basit:'abdulbasit-abdulsamad/r3'},
ar:n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),
el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},
async open(s,a){this.last=document.activeElement;if(STORY.on&&T_.mode=='play'&&!T_.hold)pause();else if(T_.mode=='invite'){cut();T_.mode='pause';panel('paused')}
  if(AU.c)AU.level(0,.4);$('qur').hidden=false;this.fz=frozen;frozen=true;
  if(!this.ix){$('qN').textContent='بنفتح القرآن';this.ix=await fetch('data/q/index.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('q');return r.json()});this.prep()}
  s?this.sura(s,a):this.home()},
close(){if($('qur').hidden)return;this.stop();$('qur').hidden=true;frozen=this.fz;if(AU.c)AU.level(STORY.on?.5:0,.6);this.last&&this.last.focus&&this.last.focus({preventScroll:true})},
prep(){const st=new Set,ev=new Set;this.ix.forEach(x=>{x[6].forEach(a=>st.add(x[0]+':'+a));x[7].forEach(a=>ev.add(x[0]+':'+a));for(let a=1;a<=x[2];a++)this.cell.push([x[0],a])});this.st=st;this.ev=ev;
  const r=$('qR');for(const k in this.P){const o=this.el('option','',T_.rec[k].n);o.value=k;r.append(o)}r.value=T_.cfg.q},
home(){this.stop();this.s=0;$('qRead').hidden=$('qBar').hidden=$('qA').hidden=$('qBack').hidden=true;$('qHome').hidden=false;$('qH').textContent='القرآن';$('qN').textContent=`6236 آية في 114 سورة. في القصة لحد دلوقتي ${this.ev.size} آية، و${this.st.size} آية لها رواية نزول مقبولة.`;this.list();this.draw();$('qur').scrollTop=this.top||0},
draw(){const c=$('qC'),w=c.parentNode.clientWidth,px=innerWidth<821?6:9,n=Math.floor(w/px),x=c.getContext('2d');this.G=[px,n];c.width=n*px;c.height=Math.ceil(6236/n)*px;this.cell.forEach(([s,a],i)=>{const k=s+':'+a;x.fillStyle=this.ev.has(k)?'#a7332a':this.st.has(k)?'#5f4029':s%2?'#dcc598':'#cdb083';x.fillRect((n-1-i%n)*px,Math.floor(i/n)*px,px-1,px-1)})},
nm:t=>t.replace(/[\u064b-\u0670]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/^ال/,'').trim(),
list(){const L=$('qL'),q=this.nm($('qS').value||''),R=this.ix.filter(x=>(!this.one||x[8]==1||x[8]==2)&&(!q||this.nm(x[1]).includes(q)||String(x[0])==q));if(this.ord)R.sort((a,b)=>a[4]-b[4]);L.textContent='';for(const x of R){const b=this.el('button');b.append(this.el('b','',`${this.ord?x[4]:x[0]}. ${x[1]}`),this.el('span','',`${x[3]?'مكية':'مدنية'}${x[5]?' على خلاف':''} · ${x[2]} آية${['',' · نزلت مرة واحدة',' · غالبًا مرة واحدة',' · على دفعات'][x[8]]}`));b.onclick=()=>{this.top=$('qur').scrollTop;this.sura(x[0])};L.append(b)}if(!R.length)L.append(this.el('p','nt','مفيش سورة بالاسم ده. جرّب جزء من الاسم.'))},
async sura(s,a){this.stop();const me=this.rq=(this.rq||0)+1;$('qHome').hidden=true;$('qRead').hidden=$('qBar').hidden=$('qBack').hidden=false;$('qA').hidden=true;const x=this.ix[s-1];$('qH').textContent='سورة '+x[1];$('qI').textContent='بنفتح السورة';$('qT').textContent='';$('qB').hidden=true;$('qur').scrollTop=0;
  let d;try{d=await fetch(`data/q/${s}.json`,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()});if(!this.bs)this.bs=(s==1?d:await fetch('data/q/1.json').then(r=>r.json())).a[0]}catch(e){if(me==this.rq)$('qI').textContent='السورة ماتحمّلتش. اتأكد من النت وجرّب تاني.';return}
  if(me!=this.rq)return;this.d=d;this.s=s;this.a=0;$('qI').textContent=`${d.mk?'مكية':'مدنية'}${d.dis?' (فيها خلاف)':''} · ${d.a.length} آية · ترتيبها في النزول تقريبًا ${d.o} من 114. دوس على أي آية تعرف معناها.`;
  this.card(d);$('qB').hidden=s==1||s==9;$('qB').textContent=this.bs;const T=$('qT'),f=document.createDocumentFragment();d.a.forEach((t,i)=>{const e=this.el('span','',t+'\u00a0\u06dd'+this.ar(i+1));e.dataset.a=i+1;e.tabIndex=0;e.setAttribute('role','button');f.append(e,' ')});T.append(f);
  $('qPv').disabled=s==1;$('qNx').disabled=s==114;this.bar();if(a){this.ayah(a);T.children[a-1].scrollIntoView({block:'center'})}},
src(e,t,u){const l=this.el('a','',t);l.href=u;l.target='_blank';l.rel='noopener';e.append(l);return e},
// بطاقة نزول السورة: اللي الحديث قاله بس، وبعده أحداث النزول اللي جواها
card(d){const C=$('qNz'),T={1:'نزلت مرة واحدة',z:'نزلت مرة واحدة (ظاهر الحديث)',p:'نزلت على دفعات',i:'نزولها'};C.textContent='';C.append(this.el('h3','','نزول السورة'));for(const c of d.cd){const e=this.el('p');e.append(this.el('b','',T[c[0]]+': '),c[1]+' ');C.append(this.src(e,`${c[2]}، ${c[4]}`,c[3]))}
  const E=[...d.sb.filter(x=>x[2]!='open').map(x=>[x[0],x[1],x[3]]),...d.nz.map(x=>[x[0],x[1],x[3]])].sort((a,b)=>a[0]-b[0]);
  if(!d.cd.length)C.append(this.el('p','nt',E.length?'مالقيناش حديث مقبول بيقول هل نزلت كلها مرة واحدة. لكن فيها آيات معروف نزولها:':'مالقيناش حديث مقبول بيقول نزلت إمتى بالظبط، ولا هل نزلت مرة واحدة.'));
  if(E.length){const D=this.el('details'),L=this.el('div','nz');D.append(this.el('summary','',E.length==1?'رواية نزول واحدة':E.length==2?'روايتين عن نزولها':`${E.length} ${E.length<11?'روايات':'رواية'} نزول`),L);for(const x of E){const b=this.el('button');b.append(this.el('b','',x[0]==x[1]?`الآية ${x[0]}`:`الآيات ${x[0]} لـ${x[1]}`),this.el('span','',x[2]));b.onclick=()=>{this.ayah(x[0]);$('qT').children[x[0]-1].scrollIntoView({block:'center'})};L.append(b)}C.append(D)}},
ayah(a){const d=this.d,T=$('qT').children;if(this.a)T[this.a-1].classList.remove('on');this.a=a;T[a-1].classList.add('on');const B=$('qAb'),p=(h,t)=>{const e=this.el('p');e.append(this.el('b','',h+': '),t);B.append(e);return e};B.textContent='';$('qAn').textContent=`سورة ${d.n}، الآية ${a}`;
  const sb=d.sb.filter(x=>a>=x[0]&&a<=x[1]),good=sb.filter(x=>x[2]!='open');
  const seen=new Set;for(const x of good){if(seen.has(x[3]))continue;seen.add(x[3]);const e=p(x[2]=='sahih'?'سبب نزولها':'رُوي في سبب نزولها',x[3]+(x[2]=='sahih'?'. ':'، والسند فيه كلام. ')),l=this.el('a','','المصدر');l.href=x[4];l.target='_blank';l.rel='noopener';e.append(l)}
  const nz=d.nz.filter(x=>a>=x[0]&&a<=x[1]),H={c:'رواية في نزولها',m:'اللي ورد فيها',w:'إمتى وفين'};for(const x of nz)this.src(p(H[x[2]],x[3]+(x[7]?' (فيه باحث شايفها مش سبب نزول مباشر.) ':' ')),`${x[5]}، ${x[4]}`,x[6]);
  if(!good.length&&!nz.length)p('سبب النزول',sb.length?'فيها حديث، والباحث متردد هل هو سبب نزولها.':'مالقيناش لها رواية نزول مقبولة في المصادر اللي راجعناها.');
  const wk=d.wk.filter(x=>a>=x[0]&&a<=x[1]),wn=wk.reduce((n,x)=>n+x[2],0);if(wn){const e=this.src(this.el('p','nt',(wn==1?'فيه رواية ضعيفة':wn==2?'فيه روايتين ضعاف':`فيه ${wn} ${wn<11?'روايات ضعيفة':'رواية ضعيفة'}`)+'، مش بنعتمد عليها. '),'شوفها في المصدر',B14+wk[0][3]);B.append(e)}
  const n=this.el('div','nav'),h=this.el('button','','اسمع من هنا');h.onclick=()=>this.play(a);n.append(h);const v=d.ev.find(x=>x[0]==a);if(v){const tl=v[1]>=15,g=this.el('button','go',tl?'احكيلي حكايتها':'شوفها في القصة');g.onclick=()=>{T_.one=tl?[d.s,a]:null;this.close();AU.init();$('start').hidden=true;STORY.open(v[1]-1,v[2]-1,0).catch(fail)};n.append(g)}
  p('المعنى',d.m[a-1]);B.prepend(n);$('qA').hidden=false;$('qA').scrollTop=0},
// التلاوة
play(a){if(a)this.from=a;const k=T_.cfg.q,t=this.d.t[k];if(!this.A){this.A=new Audio;this.A.preload='auto';this.A.onended=()=>this.stop();this.A.onerror=()=>{if(this.A.getAttribute('src')){this.on=0;this.bar('التلاوة ماتحمّلتش. اتأكد من النت.')}};this.A.onplaying=()=>{this.wait=0;this.bar()};this.A.onwaiting=()=>{this.wait=1;this.bar()};this.A.onpause=()=>{if(this.on&&this.A.paused&&!this.A.ended&&!this.wait){this.on=0;this.bar()}}}
  if(navigator.audioSession)try{navigator.audioSession.type='playback'}catch(e){}
  const u=`https://cdn.mp3quran.net/audio/${this.P[k]}/${String(this.s).padStart(3,'0')}.mp3`,A=this.A,at=a?t[a-1]:0;if(A.src!=u){A.src=u}
  if(a||A.dataset.s!=u){const go=()=>{try{A.currentTime=Math.max(0,at-.05)}catch(e){}};A.readyState?go():at&&A.addEventListener('loadedmetadata',go,{once:true});A.dataset.s=u}
  this.on=1;this.wait=1;this.bar();const tk=this.tk=(this.tk||0)+1;A.play().catch(()=>{if(tk!=this.tk||!this.on)return;this.on=0;this.bar('دوس «كمّل» عشان الصوت يشتغل')});clearInterval(this.tm);this.tm=setInterval(()=>this.lit(),120);
  if('mediaSession'in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:'سورة '+this.d.n,artist:T_.rec[k].n})},
lit(){if(!this.on||!this.A||this.wait)return;const t=this.d.t[T_.cfg.q],c=this.A.currentTime;let n=-1;for(let i=0;i<t.length-1;i++)if(c>=t[i]-.1)n=i;if(n!=this.nw){const T=$('qT').children;if(this.nw>=0&&T[this.nw])T[this.nw].classList.remove('now');this.nw=n;if(T[n]){T[n].classList.add('now');const r=T[n].getBoundingClientRect(),H=innerHeight-($('qA').hidden?90:innerHeight*.45);if(r.bottom>H||r.top<90)T[n].scrollIntoView({block:r.height>H*.6?'start':'center',behavior:still?'auto':'smooth'})}this.bar()}},
stop(){clearInterval(this.tm);this.on=0;this.from=0;if(this.A){this.A.pause();this.A.removeAttribute('src');this.A.dataset.s=''}if(this.nw>=0&&$('qT').children[this.nw])$('qT').children[this.nw].classList.remove('now');this.nw=-1;this.d&&this.bar()},
bar(m){const st=this.A&&this.A.dataset.s;$('qPl').textContent=this.on?'وقّف':st?'كمّل':'اسمع السورة';$('qSt').textContent=m||(this.on&&this.wait?'بنحمّل التلاوة':this.nw>=0?`الآية ${this.nw+1} من ${this.d.a.length}`:'')},
key(e){if(e.key=='Escape'){e.stopImmediatePropagation();if(!$('qA').hidden)$('qAx').click();else if(this.s)this.home();else this.close()}}};
addEventListener('load',()=>{const O=()=>QUR.open().catch(()=>{$('qN').textContent='القرآن ماتحمّلش. اتأكد من النت واقفل وافتح تاني.'});$('qBtn').onclick=$('sQur').onclick=O;$('qX').onclick=()=>QUR.close();$('qBack').onclick=()=>QUR.home();$('qS').oninput=()=>QUR.list();
  $('qO').onclick=()=>{QUR.ord^=1;$('qO').setAttribute('aria-pressed',!!QUR.ord);$('qOn').hidden=!QUR.ord;QUR.list()};
  $('qF').onclick=()=>{QUR.one^=1;$('qF').setAttribute('aria-pressed',!!QUR.one);QUR.list()};
  $('qC').addEventListener('click',e=>{const r=$('qC').getBoundingClientRect(),[px,n]=QUR.G,x=n-1-Math.floor((e.clientX-r.left)*$('qC').width/r.width/px),y=Math.floor((e.clientY-r.top)*$('qC').height/r.height/px),c=x>=0&&x<n&&QUR.cell[y*n+x];if(c){QUR.top=$('qur').scrollTop;QUR.sura(...c)}});
  const pick=e=>{const s=e.target.closest('[data-a]');if(s)QUR.ayah(+s.dataset.a)};$('qT').onclick=pick;$('qT').onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();pick(e)}};
  $('qAx').onclick=()=>{$('qA').hidden=true;if(QUR.a)$('qT').children[QUR.a-1].classList.remove('on');QUR.a=0};
  $('qTl').onclick=()=>{T_.one=null;QUR.close();AU.init();$('start').hidden=true;STORY.open(14,0,0).catch(fail)};$('qPl').onclick=()=>{if(QUR.on){QUR.on=0;QUR.A.pause();QUR.bar()}else QUR.play(QUR.A&&QUR.A.dataset.s?0:QUR.from)};$('qPv').onclick=()=>QUR.sura(QUR.s-1);$('qNx').onclick=()=>QUR.sura(QUR.s+1);
  $('qR').onchange=e=>{const a=QUR.nw>=0?QUR.nw+1:QUR.from||0,on=QUR.on;QUR.stop();QUR.from=a;T_.cfg.q=e.target.value;keep();pick_();if(on)QUR.play(a)};
  addEventListener('keydown',e=>{if(!$('qur').hidden){if(e.key=='Escape')QUR.key(e);else if(e.key.startsWith('Arrow')||e.code=='Space')e.stopImmediatePropagation()}},true);
  addEventListener('resize',()=>{if(!$('qur').hidden&&!QUR.s&&QUR.ix)QUR.draw()})});
