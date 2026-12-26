// التجربة: القصة بتمشي لوحدها بالصوت، والمستخدم يوقف ويستكشف. بيركب فوق story.js و world.js من غير ما يعدّلهم
const VO={rawi:['راوي 1: هادي وواضح',1.1],ahmed:['راوي 2: وثائقي',1.05],mohammed:['راوي 3: عميق',.95]},QG={husary:1.2,minshawi:.42,basit:.85};
// كلام النبي ﷺ: الراوي ينقله بعد «قال رسول الله ﷺ»، أو نص في سكوت. القرار الأخير لسه
const PR={say:'الراوي ينقله',text:'مكتوب في سكوت'};
// الإنجليزي: EN = الواجهة والقصة (lang.js)، وT_.cfg.ql = لغة سماع الآيات في أي واجهة. الصوت تسجيل بشري آية آية من everyayah.com، والنص من data/en/q
const EN=!!window.LG_EN,RAYAN=1.55,WALK=.62,QE={},qe=s=>QE[s]||(QE[s]=fetch(`data/en/q/${s}.json`).then(r=>{if(!r.ok)throw Error('qe');return r.json()}).catch(e=>{delete QE[s];throw e})),p3=n=>String(n).padStart(3,'0'),walkUrl=(s,a)=>`https://everyayah.com/data/English/Sahih_Intnl_Ibrahim_Walk_192kbps/${p3(s)}${p3(a)}.mp3`;
const ORD=['الأولى','التانية','التالتة','الرابعة','الخامسة','السادسة','السابعة','التامنة','التاسعة','العاشرة','الـ11','الـ12','الـ13','الـ14'];
const T_={tk:0,mode:'idle',hold:false,end:0,to:null,found:new Set(),cfg:{v:'rawi',q:'husary',p:'say',m:0,ql:'ar'},rec:null,finds:{}};
try{const s=JSON.parse(localStorage.getItem('seerah-lab')||'{}');if(VO[s.v])T_.cfg.v=s.v;if(QG[s.q])T_.cfg.q=s.q;if(PR[s.p])T_.cfg.p=s.p;if(s.ql=='en'&&$('aL'))T_.cfg.ql='en';(s.f||[]).forEach(f=>T_.found.add(f));T_.at=s.at}catch(e){}
const keep=()=>{try{localStorage.setItem('seerah-lab',JSON.stringify({v:T_.cfg.v,q:T_.cfg.q,p:T_.cfg.p,ql:T_.cfg.ql,f:[...T_.found],at:T_.at}))}catch(e){}};
// ---------- الصوت: راوي أو قارئ واحد في المرة، وتحته صوت المكان
const AU={c:null,buf:{},cur:null,amb:null,
init(){// الآيفون: يشتغل حتى لو زرار الصامت مقفول
if(navigator.audioSession)try{navigator.audioSession.type='playback'}catch(e){}
if(!this.c){this.c=new (window.AudioContext||webkitAudioContext)();this.out=this.c.createGain();this.out.gain.value=T_.cfg.m?0:1;this.out.connect(this.c.destination)}this.wake()},
// المتصفح ممكن يرفض الصوت من غير لمسة، فالرفض مايوقعش الصفحة
wake(){const p=this.c&&this.c.resume();p&&p.catch(()=>{})},
// لو الموبايل قفل الصوت (مكالمة، سيري، تبديل تطبيق): سياق جديد من اللمسة ونعيد الجملة
fix(){const o=this.c;this.c=null;this.buf={};this.cur=this.amb=null;if(o)o.close().catch(()=>{});this.init()},
get(u){return this.buf[u]||(this.buf[u]=fetch(u).then(r=>{if(!r.ok)throw Error(u);return r.arrayBuffer()}).then(b=>this.c.decodeAudioData(b)).then(b=>{const k=Object.keys(this.buf);k.slice(0,Math.max(0,k.length-6)).forEach(x=>x!=u&&delete this.buf[x]);return b}).catch(e=>{delete this.buf[u];throw e}))},
play(b,g){this.stop();const s=this.c.createBufferSource(),v=this.c.createGain();s.buffer=b;v.gain.value=g;s.connect(v).connect(this.out);const o=this.cur={s,v,t0:this.c.currentTime,d:b.duration};s.start();return o},
stop(){const o=this.cur;if(!o)return;this.cur=null;const t=this.c.currentTime;o.v.gain.setTargetAtTime(0,t,.03);try{o.s.stop(t+.15)}catch(e){}},
at(o){return this.c.currentTime-o.t0},
async bed(k){if(this.amb&&this.amb.k==k)return;const b=await this.get(`audio/${k}.mp3`).catch(()=>0);if(!b||this.amb&&this.amb.k==k)return;const old=this.amb;if(old){old.v.gain.setTargetAtTime(0,this.c.currentTime,.4);old.s.stop(this.c.currentTime+3)}const s=this.c.createBufferSource(),v=this.c.createGain();s.buffer=b;s.loop=true;v.gain.value=0;s.connect(v).connect(this.out);s.start();this.amb={k,s,v};this.level(this.tg??.5,1.5)},
level(x,sec=1){this.tg=x;if(this.amb){const g=this.amb.v.gain,t=this.c.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(x,t+sec)}},
mute(m){T_.cfg.m=m;if(this.c)this.out.gain.setTargetAtTime(m?0:1,this.c.currentTime,.05)}};
// انتظار بيقف مع الإيقاف، ويتلغي لو القصة اتنقلت
const nap=(sec,me,tick)=>new Promise(r=>{let left=sec*1000,l=performance.now();const f=()=>{const n=performance.now();if(me!=T_.tk)return r(false);if(!T_.hold)left-=n-l;l=n;tick&&tick(clamp(1-left/sec/1000,0,1));left<=0?r(true):setTimeout(f,60)};f()});
const until=(o,me,tick)=>new Promise(r=>{let lt=-1,at=performance.now();const f=()=>{if(me!=T_.tk){stuck(0);return r(false)}const t=AU.at(o),n=performance.now();if(t!=lt||T_.hold||document.hidden){lt=t;at=n;stuck(0)}else if(n-at>900)stuck(1);tick&&tick(t);t>=o.d?r(true):setTimeout(f,60)};f()});
// الصوت واقف رغم إن القصة شغالة: زرار كبير يرجّعه
const stuck=x=>{if($('snd').hidden==!!x)$('snd').hidden=!x};
const PAN=['story','paused','invite','found','fin','ayah'],panel=id=>{PAN.forEach(p=>$(p).hidden=p!=id);if(id=='paused'&&$('pT')){$('pT').textContent=!STORY.on?'لف في المكان براحتك.':T_.fin?'الحلقة خلصت. لف في المكان براحتك.':'القصة واقفة. لف في المكان براحتك.';$('pGo').textContent=!STORY.on?'ارجع للبداية':T_.fin?'ارجع للنهاية':'كمّل القصة';$('sC').textContent=STORY.on?count():''}dirty=true};
// زرار بأيقونة (lab38) أو بكلمة (التجارب القديمة)، وعنوان مشكّل بخط القرآن عشان Changa بيكسر التشكيل
const lbl=(e,t,on)=>{if(e.querySelector('svg')){e.classList.toggle('hold',!!on);e.setAttribute('aria-label',t)}else e.textContent=t},ttl=(e,t)=>{e.textContent=t;e.classList.toggle('tq',/[\u064b-\u0650]\u0651|\u0651[\u064b-\u0650]/.test(t))};
const words=t=>t.trim().split(/\s+/).length;
// ---------- الطيران: بنعرف منه الكاميرا رايحة فين وهتوصل إمتى
const HOOK=()=>{const f=flyTo;flyTo=(b,o)=>{const ms=f(b,o);T_.to=b;T_.end=performance.now()+(ms||0);return ms};
  const r=relayer;relayer=()=>{if(T_.mode=='play'||T_.mode=='idle')return r();const s=STORY.on;STORY.on=false;try{r()}finally{STORY.on=s}};
  const s=select;select=h=>{const L=h.L||W,l=h.lm&&L.lms[h.lm],k=l&&FIND(L.pid,l.id);if(k){discover(k);return}s(h)};
  const en=ensure;ensure=id=>en(id).then(L=>{mark(L);return L})};
const FIND=(p,id)=>Object.keys(T_.finds).find(k=>T_.finds[k].p==p&&T_.finds[k].lm==id);
function mark(L){for(const b of L.lb)if(b){const k=FIND(L.pid,b.l.id);if(b.p0==null)b.p0=b.l.pr;if(!k){if(b.e.classList.contains('find')){b.l.pr=b.p0;b.e.classList.remove('find','seen');b.e.onclick=null;b.w=0}continue}b.l.pr=11;b.e.classList.add('find');b.e.classList.toggle('seen',T_.found.has(k));b.w=0;b.e.onclick=()=>discover(k)}dirty=true}
const count=()=>{const k=Object.keys(T_.finds);return!k.length?'':`اكتشفت ${k.filter(f=>T_.found.has(f)).length} من ${k.length}`};
// ---------- القصة
STORY.load=async function(){if(!this.all){HOOK();const js=n=>fetch(`data/${n}.json`,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error(n);return r.json()}),[E,r]=await Promise.all(['tours','reciters'].map(js));const all=await Promise.all(E.map((x,i)=>js('tour-'+(i+1))));if(EN)await LG_STORY(all);this.all=all;T_.rec=r;[...T_.found].forEach(f=>all.some(t=>t.finds[f])||T_.found.delete(f));eps();const p=T_.at,ps=p&&this.all[p[0]]&&this.all[p[0]].stops[p[1]];if(ps&&ps.b[p[2]]&&(p[0]||p[1]||p[2])){this.saved=1;[this.e,this.i]=p}else T_.at=null;this.d=this.all[this.e];T_.finds=this.d.finds;this.seenOne=1;Object.values(LY).forEach(mark);chooser();ensure('makkah_r').catch(()=>0);ensure('hira').catch(()=>0)}return this.all};
const go0=STORY.go;STORY.go=function(i,b){cut();T_.mv=T_.pm=T_.sk=null;T_.mode='play';const s=this.d.stops[i],me=T_.tk;panel('story');return(s.paths?ensure(s.p).then(L=>{Object.assign(L.paths||(L.paths={}),s.paths)}):Promise.resolve()).then(()=>me==T_.tk?go0.call(this,i,b):null).then(()=>{if(me!=T_.tk&&T_.mode!='play')return;const q=this.d.stops[i];W.calm=q.calm;if(q.dots&&W.pid==q.p)W.trail=dots(q.dots,q.cam[3]);T_.fw=!!(W.mv&&W.mv.follow);return AU.c&&AU.bed(this.d.stops[i].bed)})};
// خط منقّط على الخريطة لرحلة طويلة
const dots=(P,q)=>{const o=[],g=q<.5?74:q<1?36:10/Math.min(2,q||1);for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,d]=P[i],n=Math.max(1,Math.round(Math.hypot(c-a,d-b)/g));for(let k=0;k<n;k++){const x=a+(c-a)*k/n,y=b+(d-b)*k/n;const z=hAt(x,y);o.push({x,y,z,s:q<.5?BDOT:q<1?MDOT:DOT,hb:q<1?60:0,p:z<.62||q>=.5&&q<1?W.dot:W.red,mute:1})}}return o};
STORY.exit=()=>{};STORY.i=0;
// كل حلقة ليها أماكنها، فالعلامات بتتغير مع الحلقة
const open0=STORY.open;STORY.open=async function(e,i,b){await this.load();const d=this.all[clamp(e,0,this.all.length-1)];T_.fin=false;T_.cam=null;if(d.finds!==T_.finds){T_.finds=d.finds;Object.values(LY).forEach(mark)}return open0.call(this,e,i,b)};
const move0=STORY.move;STORY.move=function(d){if(!this.on||T_.mode=='end')return;if(T_.mode!='play'){if(d>0&&T_.next)return resume();T_.mode='play'}const s=this.d.stops[this.i];if(d>0&&this.b+1>=s.b.length&&T_.one)return toAyah();if(d>0&&this.b+1>=s.b.length&&this.i+1>=this.d.stops.length)return finish();return move0.call(this,d)};
STORY.show=function(k){const s=this.d.stops[this.i],b=s.b[k];this.b=k;cut();T_.mode='play';T_.next=null;W.spot=b.f?'who:'+b.f:null;if(M.later&&k>=1){setMood(M.later.k,M.later.dur);M.later=null}if(!s.tale){T_.at=[this.e,this.i,k];keep()}frozen=!!b.v;closeCard();
  if(b.v){const t=$('aT');ttl($('aH'),b.h);if($('aP')){ttl($('aP'),s.n);ttl($('aW'),s.t);$('aSt').append($('stops'))}$('aN').textContent=b.v[1]==b.v[2]?`سورة ${b.vn}، الآية ${b.v[1]}`:`سورة ${b.vn}، الآيات ${b.v[1]} إلى ${b.v[2]}`;t.textContent='';b.a.forEach((x,j)=>{const e=document.createElement('span');e.textContent=x+'\u00a0\u06dd'+String(b.v[1]+j).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);t.append(e,' ')});$('aM').hidden=true;this.src($('aS'),b);$('aQ').textContent=T_.cfg.ql=='en'?'القارئ: Ibrahim Walk، ترجمة المعاني بالإنجليزي':'القارئ: '+T_.rec[T_.cfg.q].n;trans(b);qlUI()}
  else{panel('story');ttl($('sT'),s.n);ttl($('sW'),s.t+(this.d.mute?' · text only':''));if($('sSt'))$('sSt').append($('stops'));$('sWho').textContent=b.pr&&T_.cfg.p=='say'?'الراوي ينقل قول النبي ﷺ':b.w||'';$('sWho').hidden=!b.w;$('sX').textContent=b.n||b.q;$('sX').className=b.q?'q':'';$('sX').scrollTop=0;this.src($('sS'),b);const d=$('sD');d.textContent='';s.b.forEach((_,j)=>{const e=document.createElement('i');if(j<=k)e.className='on';d.append(e)});$('sPrev').disabled=!this.i&&!k;$('sC').textContent=count()}
  say(b,k)};
function cut(){T_.tk++;T_.hold=false;if(AU.c){AU.stop();AU.wake()}btn()}
function btn(){lbl($('aPause'),T_.hold?'كمّل':'وقّف',T_.hold)}
async function say(b,k){const me=T_.tk,ok=()=>me==T_.tk;if(!AU.c)return;
  const nx=STORY.d.stops[STORY.i].b[k+1]||(STORY.d.stops[STORY.i+1]||{b:[]}).b[0];const mu=STORY.d.mute;if(nx&&(nx.v||nx.a_id&&!mu))AU.get(nx.v?T_.cfg.ql=='en'?walkUrl(nx.v[0],nx.v[1]):rec(rk(nx)):url(nx.a_id)).catch(()=>0);
  if(b.v)return verses(b,me);
  // مع كلام النبي ﷺ صوت المكان بيسكت خالص في الحالتين
  const v=b.say&&!(b.pr&&T_.cfg.p=='text');AU.level(b.pr||b.hush?0:.5,1);
  const left=T_.end-performance.now();if(left>0&&!await nap(left/1000,me))return;
  if(mu&&b.say){if(!await nap(Math.max(4,words(b.say)/2.4),me))return}
  else if(v){const a=await AU.get(url(b.a_id)).catch(()=>0);if(!ok())return;if(a){if(!await until(AU.play(a,gain()),me))return}else if(!await nap(Math.max(4,words(b.say)/1.8),me))return;if(!await nap(.7,me))return}
  else if(!await nap(Math.max(4,words(b.q)/2),me))return;
  next()}
// الحلقات اللي ماتسجلتش بكل الأصوات بترجع للراوي 1
const gain=()=>vo()=='rayan'?RAYAN:VO[vo()][1],vo=()=>{if(STORY.d&&STORY.d.en)return'rayan';const v=STORY.d&&STORY.d.vo;return v&&!v.includes(T_.cfg.v)?v[0]:T_.cfg.v},rk=b=>b.rk||b.v[0],url=id=>`audio/${vo()}/${id}.mp3`,rec=(n,q=T_.cfg.q)=>`audio/quran/${q}-${n}.mp3`;
// كل الأصوات تسكت، وبعدها القارئ لوحده
// المعنى بالإنجليزي تحت الآية: في الواجهة الإنجليزي، أو لما المستخدم يختار يسمع بالإنجليزي
function trans(b){const E=$('aE');if(!E)return;E.textContent='';E.hidden=!(EN||T_.cfg.ql=='en');if(E.hidden)return;const me=T_.tk;qe(b.v[0]).then(q=>{if(me==T_.tk)for(let a=b.v[1];a<=b.v[2];a++){const e=document.createElement('span');e.textContent=q.a[a-1];E.append(e,' ')}}).catch(()=>{if(me==T_.tk)E.hidden=true})}
const qlUI=()=>[...document.querySelectorAll('[data-ql]')].forEach(e=>e.setAttribute('aria-pressed',e.dataset.ql==T_.cfg.ql));
function setQL(x){if(x==T_.cfg.ql)return;T_.cfg.ql=x;keep();qlUI();if(STORY.on&&!$('ayah').hidden)STORY.show(STORY.b)}
const litTo=n=>['aT','aE'].forEach(k=>$(k)&&[...$(k).children].forEach((e,i)=>{const c=n==null?'':i==n?'now':'dim';if(e.className!=c){e.className=c;if(c=='now'&&k==(T_.cfg.ql=='en'?'aE':'aT'))e.scrollIntoView({block:'nearest'})}}));
async function versesEn(b,me){const[s,a0,a1]=b.v,get=a=>AU.get(walkUrl(s,a)).catch(()=>0);panel('ayah');$('ayah').classList.add('wait');AU.level(0,1);const f=await get(a0);if(me!=T_.tk||!await nap(f?1.2:.4,me))return;$('ayah').classList.remove('wait');$('aPause').focus({preventScroll:true});
  for(let a=a0;a<=a1;a++){const x=await get(a);if(me!=T_.tk)return;if(a<a1)get(a+1);litTo(a-a0);const e=$('aE').children[a-a0];if(x){if(!await until(AU.play(x,WALK),me)||!await nap(.3,me))return}else if(!await nap(Math.max(3,words(e?e.textContent:'')/2),me))return}
  litTo(null);if(!await nap(2,me))return;next()}
async function verses(b,me){if(T_.cfg.ql=='en')return versesEn(b,me);const R=T_.rec[T_.cfg.q],g=QG[T_.cfg.q];panel('ayah');$('ayah').classList.add('wait');AU.level(0,1);const a=await AU.get(rec(rk(b))).catch(()=>0);if(!await nap(2,me))return;$('ayah').classList.remove('wait');$('aPause').focus({preventScroll:true});
  const lit=t=>{let n=-1;R.t[rk(b)].forEach((x,i)=>{if(t>=x-.15)n=i});litTo(n)};
  if(a){if(!await until(AU.play(a,g),me,lit))return}else if(!await nap(20,me))return;litTo(null);if(!await nap(2,me))return;next()}
// الحكاية اللي اتفتحت من آية بترجع لآيتها
function toAyah(){const o=T_.one;T_.one=null;hold();cut();frozen=false;T_.mode='pause';T_.next=null;panel('paused');QUR.open(...o)}
function next(){const s=STORY.d.stops[STORY.i];if(STORY.b+1<s.b.length)return STORY.show(STORY.b+1);if(T_.one)return toAyah();if(s.find&&!T_.found.has(s.find))return invite(s.find);STORY.i+1<STORY.d.stops.length?STORY.go(STORY.i+1,0):finish()}
async function invite(k){cut();const me=T_.tk;T_.mode='invite';T_.next=STORY.i+1;T_.inv=k;ttl($('iN'),T_.finds[k].n);panel('invite');if(await nap(5,me,p=>$('iB').style.transform=`scaleX(${1-p})`))resume()}
async function discover(k){const F=T_.finds[k];if(!STORY.on)return;if(T_.mode=='play')hold();cut();const me=T_.tk;T_.mode='find';closeCard();const L=await ensure(F.p);if(me!=T_.tk)return;const l=L.lms.find(l=>l&&l.id==F.lm);setW(L);frozen=false;T_.sk=T_.sk||{k:M.sky,c:M.cyc};setMood('day',T_.sk.k=='day'&&!T_.sk.c?0:2);
  ttl($('fN'),F.n);$('fX').textContent=F.say;const s=$('fS');s.textContent='';const a=document.createElement('a');a.href=F.url;a.target='_blank';a.rel='noopener';a.textContent=F.src;s.append('المصدر: ',a,' · المكان: '+GR[F.g]);T_.found.add(k);keep();mark(L);$('fC').textContent=count();$('fGo').textContent=T_.fin?'ارجع للنهاية':'كمّل القصة';panel('found');
  const v=near(L,F.z*(VW<821?.7:1)),[e,n]=toG(L,l.x,l.y),ms=flyTo({e,n,el:L.e0+hAt(l.x,l.y)*L.mpc-LIFT()*v.m/v.px,...v,phi:L.fr[2]-(L.yaw||0)});AU.level(.5,1);if(!await nap((ms||0)/1000,me))return;const b=STORY.d.mute?0:await AU.get(url(F.a_id)).catch(()=>0);if(b&&me==T_.tk)await until(AU.play(b,gain()),me)}
// ---------- وقّف وكمّل: بنفتكر الكاميرا ونعيد الجملة من أولها
function sky(){const k=T_.sk;if(!k)return;T_.sk=null;if(k.c){M.cyc=k.c;M.fade=null}else if(M.sky!=k.k)setMood(k.k,1)}
function hold(){const L=LY[STORY.d.stops[STORY.i].p];if(L&&L.mv){T_.mv=[L,L.mv];L.mv=null}if(L&&L.pm&&L.pm.length){T_.pm=[L,L.pm];L.pm=[]}T_.cam=performance.now()<T_.end&&T_.to?T_.to:camG();T_.fol=T_.fw}
function pause(){if(T_.mode!='play'||!STORY.on)return;const b=STORY.d.stops[STORY.i].b[STORY.b];if(b.v){T_.hold=!T_.hold;AU.c[T_.hold?'suspend':'resume']();btn();return}hold();cut();T_.mode='pause';AU.level(.5,1);panel('paused');$('pGo').focus({preventScroll:true})}
function resume(){const n=T_.next;closeCard();if(T_.fin){cut();return finish()}if(n!=null){T_.next=null;if(n<STORY.d.stops.length)return STORY.go(n,0);return finish()}
  const s=STORY.d.stops[STORY.i];if(!LY[s.p])return STORY.go(STORY.i,STORY.b);setW(LY[s.p]);sky();T_.mode='play';if(T_.cam)flyTo(T_.cam,{ms:900});if(T_.mv){if(T_.mv[0]===W)W.mv=T_.mv[1];T_.mv=null}if(T_.pm){if(T_.pm[0]===W)W.pm=T_.pm[1];T_.pm=null}if(W.mv&&T_.fol)W.mv.follow=1;STORY.show(STORY.b)}
function finish(){cut();sky();if(!STORY.d.stops[0].tale){T_.at=null;keep()}T_.mode='end';T_.fin=true;frozen=false;AU.level(.5,1.5);$('eC').textContent=count();const k=Object.keys(T_.finds).find(k=>!T_.found.has(k));$('eTop').hidden=!k;if(k){$('eTop').textContent='اكتشف '+T_.finds[k].n;$('eTop').onclick=()=>discover(k)}const nx=STORY.all[STORY.e+1];$('eH').textContent=STORY.d.stops[0].tale?'خلصت حكايات الآيات':'خلصت الحلقة '+ORD[STORY.e];$('eN').hidden=!nx;if(nx)$('eN').textContent=nx.stops[0].tale?'اسمع '+nx.n:'الحلقة الجاية: '+nx.n;$('eAgain').classList.toggle('go',!nx);panel('fin')}
// قائمة الحلقات في شاشة البداية
function eps(){const o=$('eps');o.textContent='';STORY.all.forEach((d,i)=>{const b=document.createElement('button'),n=document.createElement('b'),m=document.createElement('span');b.dataset.e=i;b.id='ep'+(i+1);const tl=d.stops[0].tale;n.textContent=tl?d.n:`${i+1}. ${d.n}`;m.textContent=`${d.stops.length} ${tl?'حكاية':d.stops.length<11?'وقفات':'وقفة'}`+(d.mute?' · text only':'');if(o.closest('.sheet')){const on=STORY.on&&i==STORY.e,k=document.createElement('i'),z=document.createElement('small');k.textContent=i+1;ttl(n,d.n);z.textContent=on?'بتسمعها دلوقتي':m.textContent;b.append(k,n,z);o.append(b);if(on){b.className='on';const u=document.createElement('div');u.className='sub';d.stops.forEach((s,j)=>{const e=document.createElement('button');e.dataset.s=j;ttl(e,s.n);e.setAttribute('aria-current',j==STORY.i);u.append(e)});o.append(u)}return}b.append(n,m);o.append(b)})}
// ---------- اختيار الأصوات
function chooser(){const row=(box,id,n,kind)=>{const d=document.createElement('div'),b=document.createElement('button'),p=document.createElement('button');b.textContent=n;b.dataset.k=id;b.onclick=()=>{T_.cfg[kind]=id;keep();pick_()};p.textContent='اسمع';p.setAttribute('aria-label','اسمع '+n);p.onclick=()=>sample(kind,id);d.append(b,p);box.append(d)};$('vN').textContent=$('vQ').textContent=$('vP').textContent='';if(EN){const d=document.createElement('div'),b=document.createElement('button'),p=document.createElement('button');b.textContent='Rayan';b.setAttribute('aria-pressed',true);p.textContent='اسمع';p.onclick=()=>sample('v','rayan');d.append(b,p);$('vN').append(d)}else for(const k in VO)row($('vN'),k,VO[k][0],'v');document.querySelectorAll('[data-ql]').forEach(e=>e.onclick=()=>setQL(e.dataset.ql));qlUI();for(const k in PR){const b=document.createElement('button');b.textContent=PR[k];b.dataset.k=k;b.onclick=()=>{T_.cfg.p=k;keep();pick_()};const d=document.createElement('div');d.append(b);$('vP').append(d)}for(const k in QG)row($('vQ'),k,T_.rec[k].n,'q');pick_()}
const pick_=()=>{for(const[b,k]of[['vN','v'],['vQ','q'],['vP','p']])[...$(b).querySelectorAll('[data-k]')].forEach(e=>e.setAttribute('aria-pressed',e.dataset.k==T_.cfg[k]))};
async function sample(kind,id){AU.init();if(T_.mode=='play'&&STORY.on){if(STORY.d.stops[STORY.i].b[STORY.b].v){hold();cut();T_.mode='pause';panel('paused');frozen=false}else pause()}else AU.stop();const me=T_.tk;if(kind=='q')AU.level(0,.4);const a=await AU.get(kind=='q'?rec(96,id):`audio/${id}/old-1.mp3`).catch(()=>0);if(!a||me!=T_.tk)return;const o=AU.play(a,kind=='q'?QG[id]:id=='rayan'?RAYAN:VO[id][1]);if(kind=='q')until(o,me).then(k=>k&&AU.level(.5,1))}
// ---------- التوصيل
addEventListener('load',()=>{const start=(...a)=>{AU.init();$('start').hidden=true;STORY.open(...a).catch(fail)};$('eps').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(window.SHEET)SHEET.close();if(b.dataset.s){T_.fin=false;T_.cam=T_.one=null;AU.init();STORY.go(+b.dataset.s,0).catch(fail)}else start(+b.dataset.e,0,0)};$('eAll').onclick=()=>{if(window.SHEET)return SHEET.open('menu');cut();panel('');$('start').hidden=false;eps()};$('sCont').onclick=()=>start(...T_.at);$('sStory').onclick=()=>start(0,0,0);$('snd').onclick=()=>{const m=T_.mode;stuck(0);AU.fix();if(m=='play'){AU.bed(STORY.d.stops[STORY.i].bed);STORY.show(STORY.b)}else if(m=='find')T_.tk++};$('eN').onclick=()=>start(STORY.e+1,0,0);
  $('sPause').onclick=$('aPause').onclick=pause;$('pGo').onclick=()=>{if(STORY.on)return resume();closeCard();panel('');$('start').hidden=false};$('iNo').onclick=$('fGo').onclick=resume;$('iYes').onclick=()=>discover(T_.inv);$('eAgain').onclick=()=>{T_.fin=false;T_.cam=null;STORY.go(0,0)};$('eLook').onclick=()=>{cut();T_.mode='pause';panel('paused')};
  $('mute').onclick=()=>{const m=T_.cfg.m?0:1;AU.mute(m);$('mute').setAttribute('aria-pressed',!!m);lbl($('mute'),m?'شغّل الصوت':'اقفل الصوت',m)};
  if($('vBtn'))$('vBtn').onclick=()=>{const h=$('voices').hidden;$('voices').hidden=!h;$('vBtn').setAttribute('aria-expanded',h)};
  $('sC').onclick=null;const look=()=>{if(STORY.on&&T_.mode=='play'&&!frozen)pause();else if(T_.mode=='invite'){cut();T_.mode='pause';panel('paused')}};
  // اللمسة الخفيفة ماتوقفش القصة. السحب أو صباعين بس
  let tp=null;const grab=e=>{const t=tp;tp=null;look();[t,e].forEach(q=>q&&q.type=='pointerdown'&&cv.dispatchEvent(new PointerEvent('pointerdown',{pointerId:q.pointerId,clientX:q.clientX,clientY:q.clientY,pointerType:'touch',button:0,bubbles:true})))};
  cv.addEventListener('pointerdown',e=>{if(e.pointerType!='touch'||!STORY.on||!(T_.mode=='play'||T_.mode=='invite'))return look();e.stopImmediatePropagation();if(tp)grab(e);else tp=e},true);
  cv.addEventListener('pointermove',e=>{if(!tp||e.pointerId!=tp.pointerId)return;e.stopImmediatePropagation();if(Math.hypot(e.clientX-tp.clientX,e.clientY-tp.clientY)>14)grab(e)},true);
  ['pointerup','pointercancel'].forEach(k=>cv.addEventListener(k,e=>{if(tp&&e.pointerId==tp.pointerId)tp=null},true));
  // أي لمسة بترجّع الصوت لو نام
  addEventListener('click',()=>{if(AU.c&&!T_.hold&&AU.c.state!='running')AU.wake()},true);
  // الشاشة ماتنامش والقصة شغالة
  let wl=null;const lock=async()=>{const w=STORY.on&&['play','invite','find'].includes(T_.mode)&&!document.hidden;if(w&&!wl&&navigator.wakeLock){wl=1;try{wl=await navigator.wakeLock.request('screen');wl.onrelease=()=>wl=null}catch(e){setTimeout(()=>wl=null,20000)}}else if(!w&&wl&&wl.release)wl.release()};setInterval(lock,1500);
  // الموبايل ممكن يمسح الرسم من الذاكرة: نفتح من نفس الوقفة
  cv.addEventListener('webglcontextlost',()=>location.reload());
cv.addEventListener('wheel',look,{capture:true,passive:true});
  addEventListener('keydown',e=>{if(e.code=='Space'&&STORY.on&&!e.target.closest('button,a')){e.preventDefault();T_.mode=='play'?pause():T_.mode=='pause'&&resume()}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&STORY.on&&!T_.hold){if(T_.mode=='play')pause();else if(AU.c){AU.c.suspend()}}else if(!document.hidden&&AU.c&&!T_.hold)AU.wake()})});
