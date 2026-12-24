// الشخصيات والنخل والجمال: نفس رسم المشاهد الأولى اللي اتوافق عليها
const rnd=s=>{let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
// ---- سبرايت من نص
function spr(rows,map,ax){const w=Math.max(...rows.map(r=>r.length)),h=rows.length,d=new Uint8Array(w*h);rows.forEach((r,y)=>[...r].forEach((c,x)=>{if(c!='.'&&c!=' ')d[y*w+x]=map[c]}));return{w,h,d,ax}}
const PM={H:1,h:2,F:3,R:4,r:5,B:6,S:7,X:8,x:9,q:10};
const body=['..HHH..','.HHHHh.','.HFFHh.','.HFFHh.','..RRr..','.RRRRr.','RRRRRrr','RRBBBrr','.RRRRr.','.RRRRr.'];
const bodyB=['..HHH..','.HHHHh.','.HHHHh.','.HHHhh.','..RRr..','.RRRRr.','RRRRRrr','RRBBBrr','.RRRRr.','.RRRRr.'];
const legs=[['.RRRRr.','..S.S..'],['.RRRrr.','.S...S.'],['.RRRRr.','..S.S..'],['.RRRrr.','..SS...']];
const PERSON=legs.map(l=>spr([...body,...l],PM)),PERSONB=legs.map(l=>spr([...bodyB,...l],PM));
const draped=['..HHH..','.HHHHh.','.HFFHh.','.HFFHh.','.HHHHh.','HHHHHhh','HHHHHhh','HHHHHhh','.RRRRr.','.RRRRr.'];
const DRAPED=legs.map(l=>spr([...draped,...l],PM));
const CARRY=legs.map(l=>spr(['XXXXX..','XxxxX..',...body,...l],PM));
const SIT=spr(['..HHH..','.HHHHh.','.HFFHh.','.HFFHh.','..RRr..','.RRRRr.','RRRRRrr','RRRRRrr'],PM);
const MINI=[spr(['.HH.','.FF.','RRRr','RRRr','.RR.','.S.S'],PM),spr(['.HH.','.FF.','RRRr','RRRr','.RR.','S.S.'],PM)];
const MINIS=[spr(['.HH.q','.FF.q','RRRrq','RRRrq','.RR..','.S.S.'],PM,1),spr(['.HH.q','.FF.q','RRRrq','RRRrq','.RR..','S.S..'],PM,1)];
const CM={C:1,c:2,k:3,D:4,s:5,t:6};
const cb=['......................CCC..','.....................CCCCCc','.......CC............CCk.cc','......CCCC...........CCc...','.....ssssss.........CCc....','....sttttts........CCCc....','..CCstsstsCCCC....CCCc.....','.CCCCtttttCCCCCCCCCCc......','cCCCCssssCCCCCCCCCCc.......','c.CCCCCCCCCCCCCCCcc........','c.CCCCCCCCCCCCCccc.........','k..cCCCcccccCCCcc..........','k..cCCc.....cCCc...........'];
const cl=[['...CCc......cCc............','...Cc........Cc............','...CcC.......CcC...........','..Cc.C......Cc.C...........','..Cc.CC.....Cc.CC..........','..CC.CC.....CC.CC..........'],['...CCc......cCc............','...CCc......cCc............','...CCC......cCC............','...C.C.......C.C...........','...C.C.......C.C...........','...CCCC......CCCC..........'],['...CCc......cCc............','....Cc.......Cc............','...CCc......CCc............','..C..C.....C..Cc...........','..C...C....C...C...........','..CC..CC...CC..CC..........'],['...CCc......cCc............','...CCc......cCc............','...CCc......cCc............','...C.C......C.C............','...C.C......C.C............','...CCCC.....CCCC...........']];
const CAMEL=cl.map(l=>spr([...cb,...l],CM,11));
const RIDER=spr(['..HHH..','.HHHHh.','.HHFFh.','.HHFFh.','..RRr..','.RRRRr.','RRRRRrr','RRRRRrr','.RRRrr.'],PM);
const MCAMEL=spr(['......cC','..CC..C.','.CCCCCc.','CCCCCc..','C.C..C..','C.C..C..'],CM),MHORSE=spr(['.....CC','.....CC.','.CCCCC..','CCCCCc..','.C..C...','.C..C...'],CM);
const SHRUB=spr(['...C.C...','.CCcCCC..','CCCCCcCC.','cCcCCCCcC','.ccCcCcc.','...k.k...'],CM),ROCKS=spr(['..CCC...','.CCCCc..','CCCCCcc.','CCCccccc'],CM);
const ACACIA=spr(['.....CCCCCC.....','..CCCCCcCCCCCC..','.CCcCCCCCCcCCCc.','CCCCCCcCCCCCCccc','..cc.cccccc.cc..','.....k..kk......','......k.k.......','......kk........','......kk........','......kk........','......kk........'],CM);
function palm(h,lean,sw,seed,dates){const w=43,HH=h+14,d=new Uint8Array(w*HH),P=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<w&&y<HH)d[y*w+x]=c};const cx=w>>1;let tx=cx,ty=13;
  for(let k=0;k<=h;k++){const u=k/h,x=cx+lean*u*u+sw*u*u*.5,y=HH-1-k;P(x,y,k%3?4:5);P(x+1,y,k%3?5:5);if(k<3)P(x-1,y,5);tx=x;ty=y}
  const r=rnd(seed);for(let a=0;a<13;a++){const an=Math.PI*(a/12)*1.28-Math.PI*.14,L=13+r()*5,dr=7+r()*5;for(let s=0;s<=L;s+=.5){const u=s/L,x=tx+Math.cos(an)*L*u+sw*u,y=ty-Math.sin(an)*L*.62*u+dr*u*u;const c=a%3==0?1:a%3==1?2:3;P(x,y,u>.75&&c>1?c-1:c);if(s%1.5<.6&&u>.2)P(x,y+1,3)}}
  if(dates){for(const q of[-2,3])for(let k=0;k<3;k++){P(tx+q,ty+2+k,6);P(tx+q+(k&1),ty+3+k,6)}}return{w,h:HH,d,ax:cx}}
const ROBES=[['#d8c39a','#b39a70'],['#b98a5a','#936a43'],['#8f9a78','#6d785a'],['#a3573f','#7f402f'],['#6f86a0','#54687f'],['#c7a24f','#9d7d38'],['#8b6f7d','#6a5360'],['#c0b7a4','#978f7e'],['#7a5b44','#5c4332']];
const HEADS=[['#d9c8a8','#b5a27f'],['#a98762','#846647'],['#8c4a3c','#6a352b'],['#6e7c62','#535f4a'],['#c9b17c','#a38d5c'],['#7c7f92','#5d6072']];
const SKIN=['#b98560','#a06f4c','#8a5c3f','#6b4630'];

// راكب على فرسه بمقاس الجيش، وعلامة الناس المعروفة بالاسم، ونقط الطريق
const MRIDE=[spr(['...HH...q','...FF...q','..RRRr..q','..RRRrX..','XXXRRXXX.','XXXXXXx..','.x..x....','.x..x....'],PM,4),spr(['...HH...q','...FF...q','..RRRr..q','..RRRrX..','XXXRRXXX.','XXXXXXx..','..x..x...','..x..x...'],PM,4)];
const SHEEP=[spr(['......kk','.CCCCCkk','CCCCCCk.','CCCCCCc.','.CcccC..','.k..k...'],{C:1,c:2,k:3}),spr(['........','.CCCCC..','CCCCCCkk','CCCCCCkk','.CcccCk.','.k..k...'],{C:1,c:2,k:3})];
const MARK=spr(['AAA','AAA','.A.'],{A:1},1),DOT=spr(['AA','AA'],{A:1},1),MDOT=spr(Array(13).fill('A'.repeat(13)),{A:1},1),BDOT=spr(Array(30).fill('A'.repeat(30)),{A:1},1);
