// القصة: كل حلقة وقفات، وكل وقفة كام جملة. النصوص كلها جاية من data/story-1.json
const STORY={on:false,who:[],all:null,d:null,e:0,i:0,b:0,
// الحلقات كلها بتتحمّل مرة واحدة، وآخر مكان وصلتله متسجل على الجهاز
async load(){if(!this.all){this.all=await Promise.all([1,2].map(n=>fetch(`data/story-${n}.json`,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('story-'+n);return r.json()})));try{const p=JSON.parse(localStorage.getItem('seerah-at'));if(p&&this.all[p[0]]&&this.all[p[0]].stops[p[1]]&&this.all[p[0]].stops[p[1]].b[p[2]]){[this.e,this.i,this.b]=p;this.saved=1}}catch(x){}this.d=this.all[this.e]}return this.all},
off(){const r=innerWidth<821?.15:.15;return innerHeight*r*cam.s/cam.px},
async open(e,i,b){await this.load();this.e=Math.min(Math.max(0,e),this.all.length-1);this.d=this.all[this.e];this.on=true;document.body.dataset.mode='story';closeCard();toggleList(false);$('hint').classList.add('off');const n=$('stops');n.textContent='';const h=document.createElement('b');h.textContent=`${this.e+1}. ${this.d.n}`;n.append(h);this.d.stops.forEach((s,k)=>{const e=document.createElement('button');e.textContent=s.n;e.onclick=()=>this.go(k,0);n.append(e)});i=Math.min(Math.max(0,i),this.d.stops.length-1);await this.go(i,Math.min(Math.max(0,b),this.d.stops[i].b.length-1))},
exit(){this.on=false;this.who=[];delete document.body.dataset.mode;$('story').hidden=true;$('ayah').hidden=true;frozen=false;if(W){M.cyc=0;M.later=null;fresh(W);if(W.eras)setEra('wahy');setMood('day');guide();relayer();timeUI();dirty=true}},
move(d){const s=this.d.stops[this.i];let b=this.b+d;if(b>=0&&b<s.b.length)return this.show(b);const i=this.i+d;if(i<0){const p=this.all[this.e-1];return p&&this.open(this.e-1,p.stops.length-1,1e9)}if(i>=this.d.stops.length)return this.all[this.e+1]&&this.open(this.e+1,0,0);return this.go(i,d>0?0:this.d.stops[i].b.length-1)},
P(a){if(typeof a[0]=='number')return[a[0],a[1]];if(a[0].startsWith('who:')){const p=W.who.find(p=>'who:'+p.id==a[0]);return[p.x0+(a[1]||0),p.y0+(a[2]||0)]}const l=W.lms.find(l=>l&&l.id==a[0]);return[l.x+(a[1]||0),l.y+(a[2]||0)]},
async go(i,b){const s=this.d.stops[i],me=this.run=(this.run||0)+1;this.i=i;frozen=false;$('ayah').hidden=true;closeCard();[...$('stops').querySelectorAll('button')].forEach((e,k)=>{e.setAttribute('aria-current',k==i);if(k==i)e.scrollIntoView({inline:'center',block:'nearest'})});
  const same=W&&W.pid==s.p,jump=!this.seenOne;this.seenOne=1;if(!same){if(!LY[s.p])$('story').hidden=true;const L=await ensure(s.p);if(me!=this.run)return;this.who=s.who;setW(L)}this.who=s.who;timeUI();
  setEra(s.era);W.spot=null;W.trail=null;W.mv=null;W.light=null;W.pm=[];W.who.forEach(p=>{p.x=p.x0;p.y=p.y0;p.z=p.z0;p.s=p.s0;p.f=0});W.quiet=s.quiet?[...this.P(typeof s.cam[0]=='number'?s.cam:[s.cam[0],0,0]),s.quiet]:null;
  for(const[id,path,len,dur,wait,ex,ey]of s.mv||[]){const p=W.who.find(p=>p.id==id),r=W.paths[path].map(q=>[...q]),n=r.length-1;r[n]=[r[n][0]+ex,r[n][1]+ey];let k=n,d=0;while(k>0&&d<len){d+=Math.hypot(r[k][0]-r[k-1][0],r[k][1]-r[k-1][1]);k--}stroll(p,r.slice(k),dur,wait)}
  const sk=s.sky||['day'];if(sk[0]=='cycle'){M.cyc=still?0:.01;M.fade=null}else{setMood(sk[0],1);if(sk[1]&&!still)M.later={k:sk[1],dur:sk[2]}}
  const wait=same||jump?0:2.4;
  // النور: واقف، أو ماشي على طريق
  const L=s.light;if(L){const tail=(r,n)=>{let k=r.length-1,d=0;while(k>0&&d<n){d+=Math.hypot(r[k][0]-r[k-1][0],r[k][1]-r[k-1][1]);k--}return r.slice(k)};
    if(L[0]=='at'||L[0]=='lm'){W.light=this.P(L.slice(1));W.lz=gAt(...W.light)}
    else if(L[0]=='path')walk(L[1],L[2],0,wait);
    else if(L[0]=='route2')walk(W.paths.toWaraqa,L[3],0,wait);
    else if(L[1]=='home')walk(tail(W.paths.home,420),L[2],0,wait);
    else walk(W.paths[L[1]],L[2],L[1]=='down'||innerWidth<1100,wait)}
  if(s.trail){const r=W.paths.hira;W.trail=r.filter((q,k)=>k%2).map(([x,y])=>({x,y,z:hAt(x,y),s:DOT,p:W.dot,mute:1}))}
  if(s.build&&b==0){if(still)raise(1);else{raise(0);W.rise={t:0,q:0}}}
  const c=s.cam,z=c[3]*(innerWidth<821?.75:1);const v=near(W,z),fol=W.mv&&W.mv.follow,[x,y]=fol?W.light:this.P(c),off=innerHeight*.15*v.m/v.px-(typeof c[0]=='number'?c[2]*W.mpc:0),[e,n]=toG(W,x,y),to={e,n,el:W.e0+hAt(x,y)*W.mpc-off,...v,phi:W.fr[2]-(W.yaw||0)};if(jump){anim=null;setCam(to)}else flyTo(to,same?{ms:1100}:{});
  this.show(b)},
seen(){const q=new Set();this.all&&this.all.slice(0,this.e).forEach(e=>e.stops.forEach(s=>s.b.forEach(b=>{if(b.v)for(let n=b.v[1];n<=b.v[2];n++)q.add(b.v[0]+':'+n)})));this.d&&(this.on||this.saved)&&this.d.stops.forEach((s,i)=>s.b.forEach((b,k)=>{if(b.v&&(i<this.i||i==this.i&&k<=this.b))for(let n=b.v[1];n<=b.v[2];n++)q.add(b.v[0]+':'+n)}));return q},
src(el,b){el.textContent='';for(const s of[b.s,b.s2])if(s){if(el.childNodes.length)el.append(' · ');const a=document.createElement('a');a.href=s[1];a.target='_blank';a.rel='noopener';a.textContent=s[0];el.append(a,' ('+s[2]+')')}el.hidden=!el.childNodes.length},
show(k){const s=this.d.stops[this.i],b=s.b[k];this.b=k;history.replaceState(0,'',`?e=${this.e+1}&s=${this.i+1}.${k+1}`);this.saved=1;try{localStorage.setItem('seerah-at',JSON.stringify([this.e,this.i,k]))}catch(x){}W.spot=b.f?'who:'+b.f:null;if(M.later&&k>=1||M.later&&s.b.length==1){setMood(M.later.k,M.later.dur);M.later=null}
  const first=!this.e&&this.i==0&&k==0,nx=this.all[this.e+1];frozen=!!b.v;$('ayah').hidden=!b.v;$('story').hidden=!!b.v;
  if(b.v){const n=b.vn;$('aH').textContent=b.h;$('aN').textContent=b.v[1]==b.v[2]?`سورة ${n}، الآية ${b.v[1]}`:`سورة ${n}، الآيات ${b.v[1]} إلى ${b.v[2]}`;const t=$('aT');t.textContent='';b.a.forEach((x,j)=>{t.append(x+'\u00a0\u06dd'+String(b.v[1]+j).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])+' ')});$('aM').textContent=b.m;this.src($('aS'),b);$('aNext').focus({preventScroll:true})}
  else{$('sT').textContent=s.n;$('sW').textContent=s.t;$('sWho').textContent=b.w||'';$('sWho').hidden=!b.w;$('sX').textContent=b.n||b.q;$('sX').className=b.q?'q':'';this.src($('sS'),b);const d=$('sD');d.textContent='';s.b.forEach((_,j)=>{const e=document.createElement('i');if(j<=k)e.className='on';d.append(e)});$('sPrev').disabled=first;const end=!!b.end;$('sNext').hidden=end;$('sEnd').hidden=!end;$('eNext').hidden=!nx;if(nx)$('eNext').title=nx.n;$('sC').textContent=`نزل في القصة لحد دلوقتي: ${this.seen().size} من 6236 آية`}
  dirty=true}};
$('sNext').onclick=$('aNext').onclick=()=>STORY.move(1);$('sPrev').onclick=$('aPrev').onclick=()=>STORY.move(-1);$('eNext').onclick=()=>STORY.open(STORY.e+1,0,0).catch(fail);$('sExit').onclick=$('eFree').onclick=()=>STORY.exit();$('eMap').onclick=$('sC').onclick=()=>JMAP.open();
