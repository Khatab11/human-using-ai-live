// أدوات مشتركة: حالة القصة كل 100 مللي، والأوامر (ابدأ، وقّف، ارجع)، ولوحة القوايم
const IC={play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',pause:'<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/>',fwd:'<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',back:'<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',x:'<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',more:'<g fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></g>',list:'<path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" transform="matrix(-1 0 0 1 24 0)"/>',full:'<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',find:'<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></g>'};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const mk=(tag,cls,txt,box,fn)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;if(fn)e.onclick=fn;if(box)box.append(e);return e};
const icb=(k,name,box,fn,cls='')=>{const b=mk('button','ic '+cls,null,box,fn);b.innerHTML=svg(k);b.setAttribute('aria-label',name);return b};
const cover=e=>`ui/covers/${e>=0?e+1:e}.jpg?v=3`;
const cnt=d=>`${d.stops.length} ${d.stops[0].tale?'حكاية':d.stops.length<11?'وقفات':'وقفة'}`,epn=(d,i)=>d.stops[0].tale?'حكايات':'الحلقة '+ORD[i];
const UI={
begin(e,i=0,b=0){sheet();T_.one=null;AU.init();$('start').hidden=true;STORY.open(e,i,b).catch(fail)},
cont(){T_.at?this.begin(...T_.at):this.begin(0)},
home(){sheet();cut();sky();T_.mode='pause';T_.next=null;T_.fin=false;frozen=false;AU.level(.35,1);M.cyc=0;M.later=null;setMood('day',1);panel('');$('start').hidden=false;eps()},
toggle(){if(T_.mode=='play')return pause();if(T_.mode=='end')return STORY.go(0,0);resume()},
get playing(){return T_.mode=='play'&&!T_.hold},
// نسبة الجملة الحالية
get p(){const o=AU.cur;return o&&T_.mode=='play'?clamp(AU.at(o)/o.d,0,1):0},
// الآية اللي القارئ واقف عليها
lit(b){const R=T_.rec[T_.cfg.q].t[rk(b)],o=AU.cur;if(!o||!R)return -1;let n=-1;R.forEach((x,i)=>{if(AU.at(o)>=x-.15)n=i});return n},
stops(){const d=STORY.d;sheet(d.n,box=>d.stops.forEach((s,i)=>{const r=mk('button','row'+(i==STORY.i?' on':''),null,box,()=>UI.begin(STORY.e,i));mk('i','',i+1,r);mk('span','',s.n,r)}))},
menu(){sheet('الإعدادات',box=>{const R=(t,f)=>{const r=mk('button','row',null,box,f);mk('span','',t,r)};R('الراوي والقارئ',()=>{sheet();$('voices').hidden=false;setTimeout(()=>addEventListener('pointerdown',function h(e){if(!e.target.closest('#voices')){$('voices').hidden=true;removeEventListener('pointerdown',h,true)}},true))});R(T_.cfg.m?'شغّل الصوت':'اقفل الصوت',()=>{$('mute').onclick();sheet()});R(labels?'اخفي أسماء الأماكن':'ورّي أسماء الأماكن',()=>{$('lab').onclick();sheet()});const a=mk('a','row',null,box);a.href='sources.html';mk('span','','كل الجمل ومصادرها',a);const p=mk('p','',null,box);p.innerHTML='نسخة تجريبية للدراسة، ولسه ماراجعهاش مراجع شرعي. الآيات: <a href="https://tanzil.net" target="_blank" rel="noopener" style="color:inherit">تنزيل</a>. التلاوة: <a href="https://mp3quran.net" target="_blank" rel="noopener" style="color:inherit">MP3Quran</a>. الخرائط: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" style="color:inherit">© OpenStreetMap</a> وSRTM.'})},
quran(){sheet();$('sQur').onclick()},
ready(f){const t=setInterval(()=>{if(STORY.all&&!$('start').hidden){clearInterval(t);f()}},60)},
// بينادي f(الحالة, اتغيرت؟)
watch(f){let k='';setInterval(()=>{const h=!$('start').hidden,s={home:h,mode:h?'home':T_.mode,hold:T_.hold,e:STORY.e,i:STORY.i,b:STORY.b},n=JSON.stringify(s);document.body.dataset.st=h?'home':T_.mode;f(s,n!=k);k=n},100)}};
const USH=mk('div','',null,document.body);USH.id='ush';mk('div','',null,USH);USH.onclick=e=>{if(e.target==USH)sheet()};
function sheet(t,fill){if(!t){USH.classList.remove('on');return}if(STORY.on&&UI.playing&&$('start').hidden)UI.toggle();const b=USH.firstChild;b.textContent='';mk('h2','',t,b);fill(b);USH.classList.add('on');b.scrollTop=0;const o=b.querySelector('.on');o&&o.scrollIntoView({block:'center'})}
addEventListener('keydown',e=>{if(e.key=='Escape')sheet()});
