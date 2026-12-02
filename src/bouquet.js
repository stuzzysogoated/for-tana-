import * as THREE from 'three';
export const GL='*@o()/\\|<>~.:;°◎●+O^v8&"', COLS=6, ROWS=4, DONE=13.5;
export const gi=c=>GL.indexOf(c);
const PAL={
  rose:['#ff9fbd','#ffc4d4','#ec6f9a'], crimson:['#ff6b8e','#e8486f','#ff8fa8'], ivory:['#fff6e0','#f2e8cf','#ffe9c7'],
  lav:['#c9a8ff','#e0ccff','#a98cf0'], deep:['#b79bff','#9b7dea','#c9b2ff'], blush:['#ffb3c7','#ffd9e2','#ff8fb0'],
  green:['#7fbf8a','#9bd3a4','#5a9d6a'], sage:['#a9c7a5','#bcd3b4','#8fb391'], gold:['#ffd88a','#ffe7a8','#f6c96b']
};
let FLOWERS=[];
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

export function build(){
  FLOWERS=[]; const V=THREE.Vector3,R=mulberry(23),pts=[],Y=new V(0,1,0);
  const rnd=(a,b)=>a+(b-a)*R(), pick=a=>a[Math.floor(R()*a.length)], rv=s=>new V(rnd(-1,1),rnd(-1,1),rnd(-1,1)).multiplyScalar(s);
  const C=n=>new THREE.Color(pick(PAL[n])).offsetHSL(rnd(-.015,.015),rnd(-.05,.05),rnd(-.07,.07));
  const add=(p,s,ch,c,delay,size,sway,fid)=>pts.push({p,s,ch,c,delay,size,sway,fid});
  const shell=(a,b,k)=>{const th=Math.acos(rnd(-.25,1)),ph=rnd(0,6.283),s=rnd(a,b);return new V(2.55*s*Math.sin(th)*Math.cos(ph),(k||0)+.4+2.5*s*Math.cos(th),2.55*s*Math.sin(th)*Math.sin(ph))};
  const out=p=>p.clone().sub(new V(0,-.9,0)).normalize();
  const stem=(E,d0,sp,dens,cn)=>{
    const S=new V(rnd(-.2,.2),-3.4,rnd(-.2,.2)),M=new V(E.x*.3,E.y*.3-1.3,E.z*.3),n=Math.max(6,Math.round(S.distanceTo(E)/dens));
    const B=t=>new V().addScaledVector(S,(1-t)**2).addScaledVector(M,2*(1-t)*t).addScaledVector(E,t*t), dl=t=>d0+t*sp;
    for(let i=0;i<=n;i++){const t=i/n,p=B(t),d=B(Math.min(1,t+.03)).sub(B(Math.max(0,t-.03))).normalize(),dx=d.x/Math.max(Math.abs(d.y),.05);
      add(p,S.clone(),Math.abs(dx)<.35?'|':dx>0?'/':'\\',C(cn||'green'),dl(t),.85,.8,-2);}
    return {B,dl};
  };
  const leaf=(b,dir,L,w,d0,cn,drp,sw)=>{const sd=new V().crossVectors(dir,Y).normalize(),m=Math.round(L*5);
    for(let a=0;a<=m;a++){const u=a/m;for(let k=-2;k<=2;k++){const v=k/2,p=b.clone().addScaledVector(dir,u*L).addScaledVector(sd,v*w*Math.sin(Math.PI*u)*1.5);p.y-=u*u*drp;
      add(p,b.clone(),v===0?'~':Math.abs(v)===1&&a%2?(v>0?'/':'\\'):(v>0?'>':'<'),C(cn),d0+u*.6,.9,sw,-2);}}};
  const ring=(c,n,r,cnt,ch,cn,dl,sz)=>{const u=new V().crossVectors(n,Math.abs(n.y)>.9?new V(1,0,0):Y).normalize(),w=new V().crossVectors(n,u);
    for(let i=0;i<cnt;i++){const a=i/cnt*6.283;add(c.clone().addScaledVector(u,Math.cos(a)*r).addScaledVector(w,Math.sin(a)*r),c.clone(),ch,C(cn),dl+i*.02,sz,2.4,-2)}};
  const frame=(c,n)=>{const q=new THREE.Quaternion().setFromUnitVectors(Y,n);return(x,y,z)=>new V(x,y,z).applyQuaternion(q).add(c)};

  const rose=(c,n,Rr,open,cn,base,id)=>{const W=frame(c,n),NP=[3,3,4,5,5,6],rot=rnd(0,6.28);
    for(let i=0;i<14;i++){const t=i/14,a=t*12.5+rot,r=Rr*.11*t;add(W(r*Math.cos(a),Rr*.98,r*Math.sin(a)),c.clone(),'@',C(cn).offsetHSL(0,0,-.12),base+.1,1.1,.4,id)}
    for(let l=0;l<6;l++){const k=NP[l],span=6.283/k*1.22,Rl=Rr*(.2+.16*l)*(1+open*.35*l/5),Hl=Rr*(.95-.1*l-.08*open*l),rows=l<3?2:3,cols=Math.max(3,Math.round(Rl*span/.13)),off=rot+l*1.1;
      for(let p=0;p<k;p++){const ac=off+p*6.283/k;
        for(let r=0;r<rows;r++){const s=r/(rows-1);
          for(let j=0;j<cols;j++){const w=j/(cols-1)*2-1,a=ac+w*span/2,rim=r===0,
            rad=Rl*(1-.42*s)+(rim?Rr*.06*l/5:0),y=Hl*(1-s*.8)+(rim?Rr*.07*(1-w*w)-Rr*.03*l/5:0),
            ch=j===0?'(':j===cols-1?')':rim?pick(['~','~','*']):pick(['@','O','@','o']);
            add(W(rad*Math.cos(a),y,rad*Math.sin(a)),c.clone(),ch,C(cn).offsetHSL(0,0,-.1+l*.03+(rim?.07:0)),base+l*.28+s*.2,l<2?1.05:.95,.5,id)}}}}};
  
  const peony=(c,n,Rr,cn,base,id)=>{const W=frame(c,n),N=Math.floor(330*Rr*Rr+120),M=26,cl=[...Array(M)].map(()=>[Rr*Math.sqrt(R()),rnd(0,6.283)]);
    for(let i=0;i<N;i++){const[rm,am]=cl[i%M],a=am+rnd(-.5,.5);let r=Math.min(Rr*1.08,Math.max(0,rm+rnd(-.2,.2)*Rr));r*=.88+.12*Math.sin(a*7+rm*6);
      const f=r/Rr,y=Rr*.55*(1-f**1.6)+Rr*.07*Math.sin(a*5+r*9),ch=f<.1?pick(['*','◎']):f<.7?pick(['@','O','o','8','&','@']):pick(['(',')','~','*','o']);
      add(W(r*Math.cos(a),y,r*Math.sin(a)),c.clone(),ch,C(f<.1?'gold':cn),base+f*1.8,f<.7?1.1:1,.6,id);}};
  const tulip=(c,n,Rr,cn,base,id)=>{const W=frame(c,n),H=Rr*2.4;
    for(let pi=0;pi<6;pi++){const inn=pi%2,al=pi*1.0472;
      for(let u=.04;u<=1.001;u+=.065){
        const rho=Rr*(.35+.8*Math.sin(Math.PI*u*.85))*(inn?.82:1),wd=.565*(1-(Math.max(0,(u-.78)/.22)**1.4)*.9),nb=Math.max(1,Math.round(rho*wd*2/.1));
        for(let k=0;k<=nb;k++){const an=al+(k/nb*2-1)*wd,e=k===0||k===nb;
          const ch=u>.9?'^':e?(Math.cos(an)<0?'(':')'):inn?pick(['@','o','|']):pick(['|','~','|']);
          add(W(rho*Math.cos(an),u*H,rho*Math.sin(an)),W(0,u*H*.4,0),ch,C(cn).offsetHSL(0,0,inn?.07:0),base+u*1.3,.95,.7,id);}}}
    const b=new V(c.x*.35,-1.2,c.z*.35);[0,1].forEach(j=>leaf(b,new V(c.x+(j?.6:-.6),.5,c.z+(j?-.6:.6)).normalize(),1.8,.14,1.6+j*.3,'green',.5,1.3));};

  const placed=[],place=(Rr,tul)=>{for(let k=0;k<600;k++){const p=shell(tul?.72:.8,tul?.98:1.02,tul?.75:0);
    if(placed.every(q=>q.p.distanceTo(p)>=.7*(q.R+Rr))){placed.push({p,R:Rr});return p}}return null};
  const go=(cnt,rr,tul,fn)=>{for(let i=0;i<cnt;i++){const Rr=rr(),p=place(Rr,tul);if(!p)continue;
    const n=out(p).lerp(Y,tul?.55:.18).normalize(),id=FLOWERS.length;
    FLOWERS.push({c:p.toArray(),n:n.toArray(),R:Rr*(tul?1.2:.95)});fn(p,n,Rr,i,id);stem(p.clone().addScaledVector(n,-.25),.2,2.2,.1);}};
  go(6,()=>rnd(.95,1.15),0,(p,n,Rr,i,id)=>peony(p,n,Rr,pick(['blush','rose','ivory','blush']),7+i*.25,id));
  go(13,()=>rnd(.55,.8),0,(p,n,Rr,i,id)=>rose(p,n,Rr,R(),pick(['crimson','rose','blush','ivory','crimson']),4.9+i*.17,id));
  go(6,()=>.45,1,(p,n,Rr,i,id)=>tulip(p,n,Rr,['blush','ivory','lav'][i%3],2.9+i*.15,id));

  // foliage ring
  for(let i=0;i<18;i++){const f=i/18*6.283+rnd(-.2,.2);leaf(new V(0,rnd(-1.4,-.5),0),new V(Math.cos(f),.35,Math.sin(f)).normalize(),rnd(2.4,3.1),.5,.9+R()*.8,pick(['green','sage']),.9,1.5)}
  // eucalyptus
  for(let i=0;i<20;i++){const E=shell(1.05,1.28),st=stem(E,1.2,1.6,.14,'sage');
    for(let t=.4;t<1.01;t+=.09){const p=st.B(t);[-1,1].forEach(s=>{const o=p.clone().add(new V(s*.13,rnd(-.04,.04),rnd(-.1,.1)));
      add(o,p.clone(),'O',C('sage'),st.dl(t)+.3,1.25,1.8,-2);add(o.clone().add(new V(s*.09,0,0)),p.clone(),'o',C('sage'),st.dl(t)+.4,.9,1.8,-2)})}}
  // ferns
  for(let i=0;i<8;i++){const E=shell(1,1.25);E.y-=.4;const st=stem(E,1.4,1.6,.12);
    for(let u=.3;u<.98;u+=.05){const p=st.B(u),d=st.B(Math.min(1,u+.03)).sub(st.B(u-.03)).normalize(),sd=new V(d.z,0,-d.x);if(sd.length()<.1)sd.set(1,0,0);sd.normalize();
      [-1,1].forEach(s=>{for(let k=1;k<=Math.ceil(5*(1-u)**.5+1);k++)add(p.clone().addScaledVector(sd,s*k*.1).addScaledVector(d,k*.05),p.clone(),s>0?'/':'\\',C('green'),st.dl(u)+.4+k*.04,.8,2,-2)})}}
  // baby's breath
  for(let i=0;i<34;i++){const E=shell(.8,1.25),d0=9+rnd(0,2.8);stem(E,d0,.8,.2);
    for(let j=0;j<9;j++)add(E.clone().add(rv(.26)),E.clone(),pick(['o','°','.','°']),C('ivory'),d0+.9+rnd(0,.5),.8,2.6,-2)}
  // lavender
  for(let i=0;i<16;i++){const E=shell(.9,1.3),d0=9.4+rnd(0,2.5),up=out(E);stem(E,d0,.9,.15);
    for(let s=0;s<16;s++)for(let j=0;j<3;j++){const a=s*2.1+j*2.09;add(E.clone().addScaledVector(up,s*.06).add(new V(Math.cos(a),0,Math.sin(a)).multiplyScalar(.08*(1-s/32))),E.clone(),pick([';',':','°']),C(pick(['lav','deep'])),d0+.9+s*.04,.8,2.2,-2)}}
  // wax flowers + daisies + buds
  for(let i=0;i<22;i++){const E=shell(.85,1.3),d0=9.6+rnd(0,2.5),n=out(E);stem(E,d0,.8,.2);
    ring(E,n,.1,5,'o',pick(['blush','ivory','rose']),d0+.9,.85);add(E,E.clone(),'*',C('gold'),d0+1,.8,2.4,-2)}
  for(let i=0;i<12;i++){const E=shell(.8,1.0),d0=10+rnd(0,2),n=out(E);stem(E,d0,.8,.18);
    ring(E,n,.2,10,'o','ivory',d0+.9,.9);ring(E,n,.11,6,':','ivory',d0+1,.7);add(E,E.clone(),'◎',C('gold'),d0+1.1,1,2.4,-2)}
  for(let i=0;i<10;i++){const E=shell(.9,1.3),d0=10+rnd(0,2);stem(E,d0,.8,.2);add(E,E.clone(),'●',C('rose'),d0+.9,1,2.4,-2);add(E.clone().add(new V(0,-.12,0)),E.clone(),'^',C('green'),d0+1,.8,2.4,-2)}
  // vines
  for(let v=0;v<4;v++){const f=v*1.57+rnd(0,.8);for(let i=0;i<=32;i++){const t=i/32,a=f+t*5,r=2.5-t*1.1;
    add(new V(r*Math.cos(a),-t*2.6,r*Math.sin(a)),new V(0,-1,0),pick(['~',':','.','<','>']),C('green'),10.5+t*1.5,.8,2.5,-2)}}

  // wrapping cone + ribbon + bow
  for(let j=0;j<=14;j++){const y=-3.6+j*.17,r=.14+j*.075,n=Math.max(8,Math.floor(r*30));
    for(let i=0;i<n;i++){const a=i/n*6.283+j*.2;add(new V(r*Math.cos(a),y,r*Math.sin(a)),new V(rnd(-.2,.2),-3.2,rnd(-.2,.2)),pick(['/','\\','|','=']),C(j%3===0?'lav':'ivory'),.1+j*.08,.85,.2,-3)}}
  for(let i=0;i<40;i++){const a=i/40*6.283;add(new V(.62*Math.cos(a),-2.15,.62*Math.sin(a)),new V(0,-3.2,0),pick(['~','=','~']),C('rose'),1.5+i*.01,1,.2,-3)}
  for(let i=0;i<12;i++){const s=i<6?-1:1,u=(i%6)/5;add(new V(s*(.1+u*.35),-2.15+Math.sin(u*3.14)*.28*(i%2?1:-1),.66),new V(0,-3,.3),pick(['~','@','o']),C('rose'),2.1+u*.3,1,.5,-3)}
  // ambient particles
  for(let i=0;i<180;i++){const a=rnd(0,6.28),r=rnd(3,5.6);add(new V(r*Math.cos(a),rnd(-3.2,4.4),r*Math.sin(a)),new V(),pick(['.',':','°',';']),new THREE.Color('#fff0dd').multiplyScalar(rnd(.25,.6)),rnd(0,9),.6,4,-4)}
  return pts;
}

export const getFlowers=()=>FLOWERS;
