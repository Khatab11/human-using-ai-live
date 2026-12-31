// The last screen of the course, drawn on a canvas so the picture, the PDF and the print are exactly what is on screen.
// The square of static is made from the person's code: same code, same square, here and on the check page.
window.HUACert=(()=>{
  const F='"Chakra Petch","Changa",sans-serif',INK='#f4f4f1',BLACK='#0b0b0b';
  const seeded=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h=Math.imul(h^h>>>15,2246822519);h^=h>>>13;h=Math.imul(h,3266489917);h^=h>>>16;return(h>>>0)/4294967296}};
  const noise=(x,X,Y,w,h,c,r,k)=>{X=Math.round(X);Y=Math.round(Y);for(let j=0;j<h;j+=c)for(let i=0;i<w;i+=c){const v=Math.min(255,r()*r()*510)*k|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(X+i,Y+j,Math.min(c,w-i),Math.min(c,h-j))}};
  const fonts=()=>Promise.all(['700','600','500'].flatMap(w=>[document.fonts.load(`${w} 60px "Chakra Petch"`,'HUA 0'),document.fonts.load(`${w} 60px "Changa"`,'مبروك')]));
  // d={name,code,at}, o={en,tall}
  function draw(cv,d,o={}){const en=o.en,tall=o.tall,W=tall?1200:2400,H=tall?1500:1697,x=cv.getContext('2d');cv.width=W;cv.height=H;
    const r=seeded(d.code),m=tall?48:96,b=tall?7:12,sh=tall?16:28,L=m,T=m,PW=W-2*m-sh,PH=H-2*m-sh,p=tall?58:116;
    noise(x,0,0,W,H,tall?6:10,r,.45);
    x.fillStyle='#77776f';x.fillRect(L+sh,T+sh,PW,PH);x.fillStyle=INK;x.fillRect(L,T,PW,PH);x.fillStyle=BLACK;x.fillRect(L+b,T+b,PW-2*b,PH-2*b);
    const lx=L+p,rx=L+PW-p,start=en?lx:rx,dir=en?'ltr':'rtl';
    const t=(s,X,Y,size,w=700,c=INK,al,di=dir,max)=>{x.direction=di;x.textAlign=al||(en?'left':'right');x.textBaseline='alphabetic';x.fillStyle=c;x.font=`${w} ${size}px ${F}`;while(max&&x.measureText(s).width>max&&size>30){size-=2;x.font=`${w} ${size}px ${F}`}x.fillText(s,X,Y);return size};
    // logo, always the English lockup
    const s=tall?64:104,y0=T+p,wide=(x.font=`700 ${s*.5}px ${F}`,x.measureText('HUMAN USING AI').width),gx=en?lx:rx-wide-s*1.25;
    noise(x,gx,y0,s,s,tall?4:8,seeded('logo'),1);t('HUMAN USING AI',gx+s*1.25,y0+s*.5,s*.5,700,INK,'left','ltr');t('BY KHATTAB',gx+s*1.25,y0+s*.96,s*.28,500,'#b8b8b3','left','ltr');
    const date=new Date(d.at).toISOString().slice(0,10); // UTC, so the owner and whoever checks see the same day
    
    t(date,en?rx:lx,y0+s*.64,tall?32:50,600,'#d2d2cd',en?'right':'left','ltr');
    // the code's own square
    const barH=tall?178:220,by=T+PH-b-barH,q=tall?308:560,qx=en?rx-q:lx,qy=Math.round(tall?by-q-58:y0+s+(by-y0-s-q)/2);
    noise(x,qx,qy,q,q,q/14,seeded('sq'+d.code),1);x.strokeStyle=INK;x.lineWidth=b*.7;x.strokeRect(qx,qy,q,q);
    // words
    const room=tall?rx-lx:rx-lx-q-90;let y=tall?y0+s+170:y0+s+250;
    t(en?'Congratulations,':'مبروك يا',start,y,tall?62:92,600);
    const big=tall?150:210;x.font=`700 ${big}px ${F}`;let ns=big;while(x.measureText(d.name).width>room&&ns>(tall?56:84)){ns-=4;x.font=`700 ${ns}px ${F}`}
    y+=ns*(en?1.08:1.22);t(d.name,start,y,ns,700,INK,undefined,dir,room);
    const say=en?['You finished “AI at Work”, all of it.','You can now use AI in your work.']:['خلّصت كورس «الـAI في الشغل» كامل،','وبقيت تقدر تستخدم الـAI في شغلك.'];
    y+=tall?112:158;for(const l of say){t(l,start,y,tall?52:70,500,INK,undefined,dir,room);y+=tall?78:106}
    const facts=en?['3 episodes','3 quizzes']:['3 حلقات','3 امتحانات'];
    if(tall)facts.forEach((f,i)=>t(f,start,qy+q-14-(1-i)*62,42,500,'#d2d2cd'));else t(facts.join(' · '),start,y+34,50,500,'#d2d2cd');
    // code
    x.fillStyle=INK;x.fillRect(L+b,by,PW-2*b,barH);
    if(tall){t(d.code,W/2-sh/2,by+86,74,700,BLACK,'center','ltr');t('humanusingai.com/check',W/2-sh/2,by+142,36,600,'#3d3d3a','center','ltr')}
    else{t(d.code,en?lx:rx,by+142,100,700,BLACK,en?'left':'right','ltr');t(en?'Check this code':'اتأكد من الكود',en?rx:lx,by+98,44,600,'#3d3d3a',en?'right':'left');t('humanusingai.com/check',en?rx:lx,by+158,48,700,BLACK,en?'right':'left','ltr')}
  }
  const blob=(cv,type,q)=>new Promise(r=>cv.toBlob(r,type,q));
  // one A4 landscape page holding the picture
  async function pdf(cv){const j=new Uint8Array(await(await blob(cv,'image/jpeg',.94)).arrayBuffer()),e=new TextEncoder(),parts=[],off=[];let n=0;const add=a=>{a=typeof a==='string'?e.encode(a):a;parts.push(a);n+=a.length},obj=s=>{off.push(n);add(s)};
    const c='q 841.89 0 0 595.28 0 0 cm /I Do Q';add('%PDF-1.4\n');
    obj('1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n');obj('2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n');
    obj('3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 841.89 595.28]/Resources<</XObject<</I 5 0 R>>>>/Contents 4 0 R>>endobj\n');
    obj(`4 0 obj<</Length ${c.length}>>stream\n${c}\nendstream endobj\n`);
    obj(`5 0 obj<</Type/XObject/Subtype/Image/Width ${cv.width}/Height ${cv.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>stream\n`);add(j);add('\nendstream endobj\n');
    const x=n;add(`xref\n0 6\n0000000000 65535 f \n${off.map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')}trailer<</Size 6/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);return new Blob(parts,{type:'application/pdf'})}
  return{draw,fonts,blob,pdf,noise}})();
// Our own backend (context-kit/backend): /start = a signed start time, /finish = the code, /check = is this code real?
window.HUAEnd=(()=>{const API=/(^|\.)humanusingai\.com$|\.github\.io$/.test(location.hostname)?'https://clever-salamander-641.eu-west-1.convex.site':'https://healthy-crane-849.eu-west-1.convex.site';
  const ask=async(path,body)=>{const r=await fetch(API+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}),j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||'net'),j);return j};
  return{start:async()=>(await ask('/start',{})).ticket,finish:d=>ask('/finish',d),check:code=>ask('/check',{code}).catch(e=>{if(e.message==='missing')return null;throw e})}})();
