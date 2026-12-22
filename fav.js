// Live favicon: the logo's static square, moving in the browser tab like the mark in the nav.
// Same noise as the logo (index.html "Logo mark"), 16×16 cells on a 32 px icon, one frame every 80 ms
// (2 ticks of the 40 ms brand clock). Reduced motion = one still frame. favicon.svg/.ico stay as the no-JS fallback.
// deploy.sh adds the <script> tag to every page (tools/add-hit.sh), so src/ pages don't carry it.
(()=>{
  const N=16,S=32,c=document.createElement('canvas');c.width=c.height=S;
  const x=c.getContext('2d');if(!x||!c.toDataURL)return;
  const small=document.createElement('canvas');small.width=small.height=N;
  const sx=small.getContext('2d'),img=sx.createImageData(N,N),b=new Uint32Array(img.data.buffer);
  x.imageSmoothingEnabled=false;
  document.querySelectorAll('link[rel~="icon"]').forEach(l=>l.remove());
  const link=document.createElement('link');link.rel='icon';link.type='image/png';document.head.appendChild(link);
  const draw=()=>{for(let i=0;i<b.length;i++){const v=(Math.random()*Math.random()*2*255)|0,k=v>255?255:v;b[i]=0xff000000|k<<16|k<<8|k}
    sx.putImageData(img,0,0);x.drawImage(small,0,0,S,S);link.href=c.toDataURL('image/png')};
  draw();
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(draw,80);
})();
