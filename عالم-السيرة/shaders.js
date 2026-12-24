// الكارت بيرسم خريطة الارتفاعات بيكسل بيكسل: شعاع لكل بيكسل بنفس إسقاط المشاهد الأولى
const COMMON=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform vec2 uRes,uOrg,uG0,uGS,uRot;uniform float uS,uZ,uT;
float B4(ivec2 p){int i=(p.y&3)*4+(p.x&3);float b[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);return b[i]/16.-.47;}
int hs(int x,int y,int s){int h=x*374761393+y*668265263+s*1274126177;h=(h^int(uint(h)>>13))*1274126177;return h^int(uint(h)>>16);}
float hash(float x,float y,int s){return float(uint(hs(int(floor(x)),int(floor(y)),s))>>8)/16777216.;}
vec2 unrot(float u,float v){return vec2(uRot.x*u-uRot.y*v,uRot.y*u+uRot.x*v);}
float fl(float a){return floor(a+1e-3);}
float imod(float a,float b){return a-b*floor(a/b);}
`;
const VS=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FS_SCENE=COMMON+`
uniform sampler2D uA,uB,uMip,uMip4,uObj,uRamp;uniform vec3 uSun;uniform float uAmb,uDif;uniform vec3 uBg;uniform float uBare;
// uP0: نقطة بداية الشعاع لأول بيكسل، محسوبة بدقة على المعالج. uH: أماكن أدق مرسومة لوحدها فبنسيب مكانها فاضي
uniform vec2 uP0,uZab,uEl;uniform vec4 uH[4],uHr[4];uniform int uHn;uniform float uK,uMpc,uFirst,uLod,uOwn;
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
const int SAND=0,ROCK=2,ROCK2=3,BAS=4,STONE=6,STONEL=7,MUD=8,MUDL=9,WOOD=10,WOODD=11,DARK=12,CLR=13,CLC=14,FROND=18,TRUNK=19,RR=25,RR2=26;
bool isRock(int m){return m==ROCK||m==ROCK2||m==BAS||m==RR||m==RR2;}
float Ht(ivec2 c){vec4 a=texelFetch(uA,c,0);return(floor(a.r*255.+.5)+floor(a.g*255.+.5)*256.)/8.;}
vec2 kaaba(float u,float L,float z,float H,int f){ // f: 0 الباب (+x) ، 1 اليماني (+y) ، 2 الظهر (-x) ، 3 الحِجر (-y)
  float hem=22.+(imod(u,8.)<4.?0.:2.);
  if(f==0&&u>=L-17.&&u<=L-7.&&z>=11.&&z<=27.){bool e=u==L-17.||u==L-7.||z==27.||z==11.;return vec2(float(e?WOODD:WOOD),e?.2:(u==L-12.?-1.4:imod(z,6.)==0.?-.8:.9));}
  if(z>=hem&&uBare<.5){float fo=sin(u*.55)*.55+(imod(u,11.)==0.?-.7:0.);if(z<hem+2.)return vec2(float(CLC),fo);float b=imod(floor(u/4.),3.);return vec2(float(b==0.?CLC:CLR),fo+(b==2.?-.6:0.)+(z>H-3.?.6:0.));}
  if((f==0||f==1)&&u>=L-3.&&z>=7.&&z<=11.)return vec2(float(DARK),(u==L-1.||z==7.)?1.6:.3);
  if(z<3.)return vec2(float(STONEL),.4);
  float c=floor(z/2.);if(imod(c,2.)==1.)return vec2(float(WOOD),(hash(floor(u/8.),c,0)-.5)*.7+.5);
  float q=u+imod(c,4.)*2.;return vec2(float(STONEL),(hash(floor(q/6.),c,3)-.5)*1.5-(imod(q,6.)==0.?.9:0.));}
float vno(vec2 p,int s){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(hash(i.x,i.y,s),hash(i.x+1.,i.y,s),f.x),mix(hash(i.x,i.y+1.,s),hash(i.x+1.,i.y+1.,s),f.x),f.y);}
float rdg(vec2 p,int s){return 1.-abs(2.*vno(p,s)-1.);}
bool blk(ivec2 c){vec4 b=texelFetch(uB,c,0);return b.b+b.a>0.;}
// أرض مكبّرة: بننعّم بين الخلايا الواسعة ونزوّد تفاصيل صخر ورمل بمقاسها الحقيقي بالمتر
float rockK=0.;
float surf(vec2 p){ivec2 mx=ivec2(uGS)-1,n=clamp(ivec2(floor(p)),ivec2(0),mx);float H0=Ht(n);if(blk(n)){rockK=0.;return H0;}
  vec2 q=p-.5,f=fract(q);ivec2 i=ivec2(floor(q)),a=clamp(i,ivec2(0),mx),b=clamp(i+ivec2(1,0),ivec2(0),mx),c=clamp(i+ivec2(0,1),ivec2(0),mx),d=clamp(i+1,ivec2(0),mx);
  float ha=blk(a)?H0:Ht(a),hb=blk(b)?H0:Ht(b),hc=blk(c)?H0:Ht(c),hd=blk(d)?H0:Ht(d),h=mix(mix(ha,hb,f.x),mix(hc,hd,f.x),f.y);
  float sl=length(vec2(hb-ha+hd-hc,hc-ha+hd-hb))*.5,vc=uMpc/uK,det=1.-smoothstep(4.,14.,vc);vec2 M=(p+uG0)*uMpc;rockK=smoothstep(.13,.3,sl);if(int(texelFetch(uA,n,0).b*255.+.5)==20)return h;
  float m=h*uMpc+(vno(M/38.,31)-.5)*1.3*det;if(rockK>0.){m+=rockK*det*((rdg(M/64.,32)-.5)*11.+(rdg(M/19.,33)-.5)*5.);float st=floor(m/3.6+vno(M/5.,34)*.9)*3.6;m=mix(m,st,rockK*.85*det);}return m/uMpc;}
void main(){
  vec2 fx=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);ivec2 ip=ivec2(floor(fx+uOrg));
  vec2 px=fx+uOrg;float du=fx.y*uS+fx.x*uS*.5,dv=fx.y*uS-fx.x*uS*.5;gl_FragDepth=1.;
  vec2 P=uP0+unrot(du,dv),D=vec2(uRot.x-uRot.y,uRot.y+uRot.x);
  float t0=0.,t1=uZ;int ax=-1;
  for(int k=0;k<2;k++){if(abs(D[k])<1e-4){if(P[k]<0.||P[k]>=uGS[k])t1=-1.;}else{float a=(P[k]-uGS[k])/D[k],b=P[k]/D[k];if(a>b){float q=a;a=b;b=q;}if(a>t0){t0=a;ax=k;}t1=min(t1,b);}}
  o0=vec4(uBg*(hash(px.x,px.y,5)<.012?1.35:1.),1.);o1=vec4(1.);
  if(t0>=t1){if(uFirst<.5)discard;return;}
  vec2 hr[4];for(int k=0;k<4;k++){hr[k]=vec2(1e9);if(k>=uHn)continue;vec2 q=P-uH[k].xy,A=vec2(uHr[k].x*q.x+uHr[k].y*q.y,uHr[k].x*q.y-uHr[k].y*q.x),B=vec2(uHr[k].x*D.x+uHr[k].y*D.y,uHr[k].x*D.y-uHr[k].y*D.x);float a=-1e9,b=1e9;
    for(int j=0;j<2;j++){if(abs(B[j])<1e-5){if(abs(A[j])>uH[k][2+j])b=-1e9;}else{float m=(A[j]-uH[k][2+j])/B[j],n=(A[j]+uH[k][2+j])/B[j];a=max(a,min(m,n));b=min(b,max(m,n));}}if(b>a)hr[k]=vec2(a,b);}
  float E=uK>1.?min(.004,.1/uK):.004,t=t0+E,z=0.;bool hit=false,top=false;ivec2 c;vec2 vq=vec2(0.);
  if(uK>1.){float mg=11./uMpc;
    for(int n=0;n<1400;n++){if(t>=t1)break;bool j=false;for(int k=0;k<uHn;k++)if(t>=hr[k].x&&t<hr[k].y){t=hr[k].y+E;ax=max(ax,0);j=true;}if(j)continue;
      vec2 q=P-D*t;c=clamp(ivec2(floor(q)),ivec2(0),ivec2(uGS)-1);bool sk=false;
      for(int l=0;l<2;l++){float bs=l==0?16.:4.;ivec2 b=l==0?c>>4:c>>2;vec2 bb=vec2(b)*bs;float bx=abs(D.x)<1e-4?1e9:(P.x-(D.x>0.?bb.x:bb.x+bs))/D.x,by=abs(D.y)<1e-4?1e9:(P.y-(D.y>0.?bb.y:bb.y+bs))/D.y,tb=min(bx,by),m=l==0?texelFetch(uMip,b,0).r:texelFetch(uMip4,b,0).r;if(m+mg<=uZ-min(tb,t1)){t=max(t,tb)+E;ax=bx<by?0:1;sk=true;break;}}
      if(sk)continue;vec2 v=floor(q*uK);float h=surf((v+.5)/uK);if(h>=uZ-t+E*1.5&&ax>=0){hit=true;z=uZ-t;vq=(v+.5)/uK;break;}
      float cx=abs(D.x)<1e-4?1e9:(P.x-(D.x>0.?v.x:v.x+1.)/uK)/D.x,cy=abs(D.y)<1e-4?1e9:(P.y-(D.y>0.?v.y:v.y+1.)/uK)/D.y,tc=min(cx,cy);
      if(h>=uZ-tc||n==1399){float th=uZ-h;bool in_=false;for(int k=0;k<uHn;k++)if(th>=hr[k].x&&th<hr[k].y)in_=true;if(!in_){hit=true;top=true;z=h;vq=(v+.5)/uK;break;}}
      t=max(t,tc)+E;ax=cx<cy?0:1;}
    if(!hit){if(uFirst<.5)discard;return;}
    c=clamp(ivec2(floor(vq)),ivec2(0),ivec2(uGS)-1);bool bk=blk(c);vec2 M=(vq+uG0)*uMpc;surf(vq);float rk=rockK,L,d=0.;int m;
    if(bk){vec4 A=texelFetch(uA,c,0);m=int((top?A.b:A.a)*255.+.5);if(top)L=floor(texelFetch(uB,c,0).r*255.+.5)/28.+(hash(M.x/1.5,M.y/1.5,3)-.5)*.6;else{vec2 nf=ax==0?vec2(sign(D.x),0.):vec2(0.,sign(D.y));L=(uAmb+uDif*max(0.,dot(nf,uSun.xy)))*8.;}}
    else{vec2 w=vq+(vec2(vno(M/11.,41),vno(M/11.,42))-.5)*1.1+(vec2(vno(M/3.,43),vno(M/3.,44))-.5)*.35;ivec2 wc=clamp(ivec2(floor(w)),ivec2(0),ivec2(uGS)-1);if(blk(wc))wc=c;m=int(texelFetch(uA,wc,0).b*255.+.5);
      if(top){float e=max(1.4/uMpc,2./uK);vec2 g=vec2(surf(vq-vec2(e,0.))-surf(vq+vec2(e,0.)),surf(vq-vec2(0.,e))-surf(vq+vec2(0.,e)))/(2.*e);g*=1.+1.4*smoothstep(1.,7.,uMpc/uK);vec3 N=normalize(vec3(clamp(g,-2.,2.),1.));
        vec2 q=vq-.5,f=fract(q);ivec2 i=ivec2(floor(q));float sh=0.;for(int k=0;k<4;k++){ivec2 o=ivec2(k&1,k>>1);vec4 b=texelFetch(uB,clamp(i+o,ivec2(0),ivec2(uGS)-1),0);sh+=(b.g>.004?1.:0.)*(k%2==1?f.x:1.-f.x)*(k>1?f.y:1.-f.y);}
        bool sd=sh+(vno(M/7.,45)-.5)*.4>.5;L=(uAmb+uDif*max(0.,dot(N,uSun))*(sd?0.:1.))*8.;d=(vno(M/1.8,46)-.5)*1.1+(hash(M.x*2.,M.y*2.,47)<.03?-1.:0.);}
      else{vec2 nf=ax==0?vec2(sign(D.x),0.):vec2(0.,sign(D.y));L=(uAmb+uDif*uSun.z)*8.-.6+(dot(nf,uSun.xy)-.2)*1.6;d=(hash(M.x+M.y,z*uMpc*1.5,9)-.5)*(rk>.3?1.4:.5);}L+=d*.75;}
    L+=B4(ip)*.9;L=clamp(floor(L+.5),0.,8.);o0=texelFetch(uRamp,ivec2(int(L),m),0);float zw=clamp(z*uZab.x+uZab.y,0.,8100.),zq=floor(zw*8.+.5);int id=uOwn>.5?int(texelFetch(uB,c,0).b*255.+.5)+int(texelFetch(uB,c,0).a*255.+.5)*256:0;o1=vec4(imod(zq,256.),floor(zq/256.),float(id&255),float(id>>8))/255.;gl_FragDepth=clamp(1.-(z*uEl.x+uEl.y+500.)/6000.,0.,.9999);return;}
  for(int n=0;n<1500;n++){if(t>=t1)break;bool j=false;for(int k=0;k<uHn;k++)if(t>=hr[k].x&&t<hr[k].y){t=hr[k].y+E;ax=max(ax,0);j=true;}if(j)continue;vec2 q=P-D*t;c=clamp(ivec2(floor(q)),ivec2(0),ivec2(uGS)-1);ivec2 b=c>>4;
    float bx=abs(D.x)<1e-4?1e9:(P.x-float(D.x>0.?b.x*16:b.x*16+16))/D.x,by=abs(D.y)<1e-4?1e9:(P.y-float(D.y>0.?b.y*16:b.y*16+16))/D.y,tb=min(bx,by);
    if(texelFetch(uMip,b,0).r<=uZ-min(tb,t1)){t=tb+E;ax=bx<by?0:1;continue;}
    float h=Ht(c);if(h>=uZ-t+E*1.5&&ax>=0){hit=true;z=uZ-t;break;}
    float cx=abs(D.x)<1e-4?1e9:(P.x-float(D.x>0.?c.x:c.x+1))/D.x,cy=abs(D.y)<1e-4?1e9:(P.y-float(D.y>0.?c.y:c.y+1))/D.y,tc=min(cx,cy);
    if(h>=uZ-tc){float th=uZ-h;bool in_=false;for(int k=0;k<uHn;k++)if(th>=hr[k].x&&th<hr[k].y)in_=true;if(!in_){hit=true;top=true;z=h;break;}}
    t=tc+E;ax=cx<cy?0:1;}
  if(!hit){if(uFirst<.5)discard;return;}
  gl_FragDepth=clamp(1.-(z*uEl.x+uEl.y+500.)/6000.,0.,.9999);
  vec4 A=texelFetch(uA,c,0),Bt=texelFetch(uB,c,0);int id=int(Bt.b*255.+.5)+int(Bt.a*255.+.5)*256;float H=Ht(c);
  float tone=floor(Bt.r*255.+.5)/28.;int m=int((top?A.b:A.a)*255.+.5);bool nat=id==0||uLod>1.;if(uOwn<.5&&nat)id=0;float L=tone,x=float(c.x)+uG0.x,y=float(c.y)+uG0.y,det=1./max(1.,uS*uS);
  vec4 Oa=vec4(0.),Ob=vec4(0.);int ty=0;bool sq=true;if(!nat){Oa=texelFetch(uObj,ivec2((id&1023)*2,id>>10),0);Ob=texelFetch(uObj,ivec2((id&1023)*2+1,id>>10),0);ty=int(imod(Ob.w,16.));sq=Ob.w>=16.;}
  float d=0.;
  if(top){if(ty==2)d+=imod(x+y,9.)==0.?-.6:.2;else if(ty==4){d+=(imod(x+floor(y/8.),4.)==0.?-1.:0.)+(imod(y,8.)==0.?-.8:.2)+(hash(floor(x/2.),floor(y/2.),8)-.5)*1.4;}L+=d*.75*det;}
  else{vec2 nf=ax==0?vec2(sign(D.x),0.):vec2(0.,sign(D.y));ivec2 fc=c+ivec2(nf);float zi=floor(z),uc=ax==0?y:x;
    if(nat){L-=.45;L+=(dot(nf,uSun.xy)-.2)*.9;if(isRock(m)){d+=(hash(floor(uc/2.),zi,9)-.5)*1.4;if(m==STONE)d-=.2;}else d+=(hash(uc,zi,4)-.5)*.5;L+=d*.75*det;}
    else{float g=0.,SH=-1e4;bool inb=fc.x>=0&&fc.y>=0&&fc.x<int(uGS.x)&&fc.y<int(uGS.y);if(inb){g=Ht(fc);SH=g+texelFetch(uB,fc,0).g*255.;if(texelFetch(uB,fc,0).g<.002)SH=-1e4;}
      vec2 n=nf,r=vec2(x+.5-Oa.x,y+.5-Oa.y);float an=atan(r.y,r.x),us=uc;if(!sq&&(ty==1||ty==6)){n=normalize(r);us=floor(an*Ob.x);}
      float dt=max(0.,dot(vec3(n,0.),uSun));bool sh=z<SH-.5;float lum=uAmb+uDif*dt*(sh?0.:1.)+.03*n.x;L=lum*8.;
      if(ty==2){int f=ax==0?(D.x>0.?0:2):(D.y>0.?1:3);float w=ax==0?58.:50.,uu=uc+w*.5;vec2 k=kaaba(uu,w,zi-Oa.w,Oa.z-Oa.w,f);m=int(k.x);d+=k.y;}
      else if(ty==4){if(zi>=Oa.z-3.){m=FROND;d+=(hash(x+y,zi,0)-.5)*2.;}else{float k=imod(uc,13.);if(k<3.){m=TRUNK;d+=k==2.?-1.:(imod(zi,3.)==0.?-.4:1.1);}else{m=DARK;d+=zi-Oa.w<4.?1.6:.5;}}}
      else if(ty==8){vec2 q=vec2(x,y)+nf;bool out_=q.x<-25.||q.x>=25.||q.y<-44.||q.y>=29.;float h0=zi-Oa.w;
        if(out_&&h0>=11.+(imod(uc,9.)<4.?0.:1.)+hash(floor(uc/5.),0.,2)*2.){m=imod(floor(uc/5.),3.)==0.?CLC:CLR;d+=sin(uc*.7)*.6+(imod(uc,12.)==0.?-.7:0.)+(h0<13.?-.5:0.);}
        else{m=STONE;vec2 k=vec2(floor((uc+hash(0.,floor(zi/3.),6)*5.)/5.),floor(zi/3.));d+=(hash(k.x,k.y,5)-.5)*2.6-(imod(zi,3.)==0.?.8:0.)-(hash(uc,zi,7)<.16?1.2:0.);}}
      else{
        if(m==STONE||m==STONEL){float row=floor(zi/3.),q=us+(imod(row,2.)==1.?3.:0.);if(imod(zi,3.)==0.||(imod(q,6.)==0.&&hash(q,row,0)<.7))d-=.7;d+=(hash(floor(q/6.),row,5)-.5)*1.3;}
        else if(m==MUD||m==MUDL){d+=(hash(floor(us/2.),floor(zi/2.),3)-.5)*.9;if(imod(zi,4.)==0.&&hash(floor(us/4.),zi,0)<.45)d-=.6;}
        if(ty==1){float dz=zi-floor(g),da=an-Ob.y;da=atan(sin(da),cos(da));float p=floor(da*Ob.x+.5),R=length(r);bool outer=R>Ob.x*.62;
          if(outer&&abs(p)<=2.&&dz<10.&&dz>=0.){bool fr=abs(p)==2.||dz>=9.;m=fr?WOODD:WOOD;d=fr?-.4:(imod(p,2.)==1.?-.5:0.);}
          else if(outer&&Ob.z<13.&&abs(p)<=6.&&zi<Oa.z-1.&&zi>=Oa.z-4.){m=imod(floor(p/2.),2.)==1.?CLR:CLC;d=.8;}
          else if(Oa.z-zi>3.&&Oa.z-zi<7.&&Ob.x>12.&&abs(p)>4.){float k=imod(us+Ob.z,11.);if(k>=3.&&k<=4.){m=DARK;d=.5;}}
          if(zi>=Oa.z)d+=.7;if(z-g<2.)d-=.8;}
      }
      L+=d*.75*det;}}
  if(nat)L+=B4(ip)*.9;
  L=clamp(floor(L+.5),0.,8.);o0=texelFetch(uRamp,ivec2(int(L),m),0);if(uOwn<.5)id=0;float zq=floor(clamp(z*uZab.x+uZab.y,0.,8100.)*8.+.5);o1=vec4(imod(zq,256.),floor(zq/256.),float(id&255),float(id>>8))/255.;}`;
const FS_COMP=COMMON+`
uniform sampler2D uC,uD;uniform float uHover;uniform vec4 uRing,uBox;out vec4 o;
float idAt(ivec2 p){vec4 d=texelFetch(uD,clamp(p,ivec2(0),ivec2(uRes)-1),0);return d.g>.999&&d.r>.999?0.:floor(d.b*255.+.5)+floor(d.a*255.+.5)*256.;}
void main(){ivec2 p=ivec2(gl_FragCoord.xy);o=texelFetch(uC,p,0);
  if(uHover>0.){float i=idAt(p);if(i!=uHover){float n=0.;for(int k=0;k<4;k++){ivec2 e=k==0?ivec2(1,0):k==1?ivec2(-1,0):k==2?ivec2(0,1):ivec2(0,-1);if(idAt(p+e)==uHover)n=1.;}if(n>0.)o=vec4(.655,.2,.165,1.);}}
  if(uRing.w>0.){vec4 d=texelFetch(uD,p,0);if(!(d.g>.999&&d.r>.999)){float z=(floor(d.r*255.+.5)+floor(d.g*255.+.5)*256.)/8.;vec2 q=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)+uOrg;float sx=q.x*uS,sy=q.y*uS;vec2 w=unrot(sy+z+sx*.5,sy+z-sx*.5)-uRing.xy*step(uRing.w,1.5);float r=length(w);
    if(abs(r-uRing.z)<uS*1.3&&fract(atan(w.y,w.x)*uRing.z/(uS*14.))<.62&&uRing.w<1.5)o=vec4(.655,.2,.165,1.);
    if(uRing.w>1.5){vec2 b=w-uBox.xy,e=abs(b)-uBox.zw;if(abs(max(e.x,e.y))<uS*1.3&&fract((b.x+b.y)/(uS*14.))<.62)o=vec4(.655,.2,.165,1.);}}}}`;
// سبرايت وظلال ونور
const VS_SPR=`#version 300 es
precision highp float;in vec2 a;in vec4 i0;in vec4 i1;in vec4 i2;uniform vec2 uRes;out vec2 q;flat out vec4 f1;flat out vec4 f2;flat out vec2 sz;flat out vec2 o;
void main(){vec2 p=i0.xy+a*i0.zw;o=i0.xy;sz=i0.zw;q=a;f1=i1;f2=i2;gl_Position=vec4(p.x/uRes.x*2.-1.,1.-p.y/uRes.y*2.,0.,1.);}`;
// i0: موضع ومقاس بالبيكسل ، i1: موضع الأطلس u,v,w,h ، i2: رقم الألوان، قلب، نص العمق، نوع
const FS_SPR=COMMON+`
uniform sampler2D uD,uAt,uPal;in vec2 q;flat in vec4 f1;flat in vec4 f2;flat in vec2 sz;flat in vec2 o;out vec4 c;
void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec4 d=texelFetch(uD,p,0);bool none=d.g>.999&&d.r>.999;float z=(floor(d.r*255.+.5)+floor(d.g*255.+.5)*256.)/8.,sy=(uRes.y-gl_FragCoord.y+uOrg.y)*uS;
  if(f2.w>.5){if(none||abs(z-f2.z)>4.)discard;vec2 e=q*2.-1.;if(dot(e,e)>1.)discard;c=vec4(.1,.05,.16,f2.x);return;}
  if(!none&&z>f2.z-sy)discard;vec2 t=floor((gl_FragCoord.xy*vec2(1.,-1.)+vec2(0.,uRes.y)-o)*uS);if(f2.y>.5)t.x=f1.z-1.-t.x;if(t.x<0.||t.y<0.||t.x>=f1.z||t.y>=f1.w)discard;
  int i=int(texelFetch(uAt,ivec2(f1.xy+t),0).r*255.+.5);if(i==0)discard;c=texelFetch(uPal,ivec2(i,int(f2.x)),0);}`;
// النور: المصدر الوحيد للتوهج في العالم كله، من غير أي شكل إنسان. القلب مدوّر ومصمت، والحواف بيكسلات متفرقة مش متلاصقة عشان مايتكوّنش منها شبه جسم
const FS_LIGHT=COMMON+`
uniform sampler2D uD;uniform vec3 uL;uniform vec2 uLs;uniform float uGlow,uLh;out vec4 o;
void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec4 d=texelFetch(uD,p,0);bool none=d.g>.999&&d.r>.999;float z=(floor(d.r*255.+.5)+floor(d.g*255.+.5)*256.)/8.;vec2 s=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)+uOrg;float sx=s.x*uS,sy=s.y*uS;ivec2 ip=ivec2(floor(s));float k=0.;vec3 col=vec3(1.,.965,.87);
  if(!none){vec2 w=unrot(sy+z+sx*.5,sy+z-sx*.5);float R=46.*(1.+.05*sin(uT*1.7)),dd=length(vec3((w-uL.xy)*.8,(z-uL.z-5.)*.9))/R;if(dd<1.){k=pow(1.-dd,1.7)*uGlow+B4(ip)*.11;k=floor(clamp(k,0.,1.)*7.+.5)/7.;}}
  float a=floor(sx-uLs.x),b=floor(sy-uLs.y);bool vis=none||z<=uLh-sy+2.;
  if(vis){float h=length(vec2(a/13.,b/15.));if(h<1.){float al=clamp(floor((1.-h)*(1.-h)*6.+B4(ip)+.5)/6.*.75,0.,1.);if(al>k){k=al;col=vec3(1.,.98,.91);}}
    float c=length(vec2(a/7.4,b/8.6));if(c<.74||mod(a+b,2.)>.5&&c+hash(a,b,int(uT*4.))*.5<1.12){k=1.;col=vec3(1.);}
    for(int i=0;i<16;i++){float f=float(i),ph=fract(uT*.28+f*.618);if(ph<.85){vec2 q=vec2(floor(sin(f*2.4+uT*.7)*(4.+6.*hash(f,1.,0))+.5),floor(6.-ph*30.+.5));if(abs(a-q.x)<.6*max(1.,uS)&&abs(b-q.y)<.6*max(1.,uS)){k=max(k,ph<.5?1.:.6);col=vec3(1.);}}}}
  if(k<=0.)discard;o=vec4(col,k);}`;
