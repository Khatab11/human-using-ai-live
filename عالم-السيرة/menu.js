// القايمة والأصوات والأماكن (lab38). القصة بتقف مكانها والقايمة مفتوحة، وبتكمل من نفس اللحظة لما تتقفل
window.SHEET={ids:['menu','voices','places'],on:null,was:null,last:null,
open(k){if(!this.on){this.last=document.activeElement;this.was=null;this.grab()}
  this.on=k;if(k=='menu')eps();if(k=='places')$('list').hidden=false;this.ids.forEach(i=>$(i).hidden=i!=k);$('mb').setAttribute('aria-expanded',true);const c=$(k).querySelector('[data-x]');c.focus({preventScroll:true});const n=k=='menu'&&$('eps').querySelector('.on');if(n)n.scrollIntoView({block:'start'});dirty=true},
grab(){if(STORY.on&&!T_.hold&&['play','invite','find'].includes(T_.mode)){this.was={tk:T_.tk,fz:frozen};T_.hold=true;frozen=true;if(AU.c)AU.c.suspend().catch(()=>{})}},
close(){if(!this.on)return;this.on=null;this.ids.forEach(i=>$(i).hidden=true);$('mb').setAttribute('aria-expanded',false);const w=this.was;this.was=null;if(w){if(w.tk==T_.tk){T_.hold=false;frozen=w.fz}else if(T_.mode!='play')frozen=false;if(AU.c&&!T_.hold)AU.wake()}dirty=true;if(this.last&&this.last.isConnected)this.last.focus({preventScroll:true})},
// بيقف عشان يتجوّل: نفس وضع «القصة واقفة»
free(){this.close();if(!$('start').hidden){$('start').hidden=true;return panel('paused')}if(!STORY.on)return;if(T_.mode=='play'){const v=STORY.d.stops[STORY.i].b[STORY.b].v;hold();cut();T_.mode='pause';frozen=false;AU.level(.5,1);panel('paused')}else if(T_.mode=='invite'){cut();T_.mode='pause';panel('paused')}}};
addEventListener('load',()=>{$('mb').onclick=()=>SHEET.on?SHEET.close():SHEET.open('menu');
  document.addEventListener('click',e=>{const b=e.target.closest('[data-sh],[data-x]');if(!b)return;b.dataset.sh?SHEET.open(b.dataset.sh):SHEET.close()});
  // تغيير لغة السماع بيعيد الآية: تستنى لحد ما اللوحة تتقفل
  $('voices').addEventListener('click',e=>{if(e.target.closest('[data-ql]'))SHEET.grab()});
  // قبل زرار المكان نفسه: القصة تقف الأول وتفتكر الكاميرا بتاعتها
  $('places').addEventListener('click',e=>{if(e.target.closest('#tabs button,#list button'))SHEET.free()},true);
  $('qBtn').addEventListener('click',()=>SHEET.close(),true);
  addEventListener('keydown',e=>{if(!SHEET.on)return;if(e.key=='Escape'){SHEET.close();e.stopImmediatePropagation()}else if(e.key.startsWith('Arrow')||e.code=='Space')e.stopImmediatePropagation()},true)});
