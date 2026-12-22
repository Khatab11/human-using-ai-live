/* Visit counter. Sends the page, where the visitor came from, the device size and the time zone to our own backend.
   No cookie, no IP stored, no outside service. Owner's browser is skipped once he opens stats.html. */
(()=>{try{
  const q=new URLSearchParams(location.search);
  if(q.get('me')==='on')localStorage.setItem('hua-nocount','1');   // the owner opens ?me=on once per browser: never counted again
  if(q.get('me')==='off')localStorage.removeItem('hua-nocount');
  if(navigator.webdriver||localStorage.getItem('hua-nocount'))return;
  const h=location.hostname;
  const API=/(^|\.)humanusingai\.com$|\.github\.io$/.test(h)?'https://clever-salamander-641.eu-west-1.convex.site':'https://healthy-crane-849.eu-west-1.convex.site';
  let src=q.get('utm_source')||q.get('ref')||'';
  if(!src){try{const r=document.referrer?new URL(document.referrer):null;src=!r?'direct':r.hostname===h?'internal':r.hostname.replace(/^www\./,'')}catch(e){src='direct'}}
  let back=sessionStorage.getItem('hua-b');
  if(back===null){back=localStorage.getItem('hua-seen')?'1':'0';sessionStorage.setItem('hua-b',back);localStorage.setItem('hua-seen','1')}
  const path=(location.pathname.replace(/\.html$/,'').replace(/\/index$/,'/'))||'/';
  const send=(p,b)=>fetch(API+p,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(b),keepalive:true});
  let id=null,shown=0,t0=document.visibilityState==='visible'?Date.now():0;
  send('/hit',{path,src,tz:Intl.DateTimeFormat().resolvedOptions().timeZone||'',lang:navigator.language||'',w:innerWidth,back:back==='1'})
    .then(r=>r.ok?r.json():null).then(j=>{id=j&&j.id}).catch(()=>{});
  const bye=()=>{if(t0){shown+=Date.now()-t0;t0=0}if(id)navigator.sendBeacon(API+'/bye',new Blob([JSON.stringify({id,secs:shown/1000})],{type:'text/plain'}))};
  document.addEventListener('visibilitychange',()=>{document.visibilityState==='hidden'?bye():(t0=Date.now())});
  addEventListener('pagehide',bye);
}catch(e){}})();
