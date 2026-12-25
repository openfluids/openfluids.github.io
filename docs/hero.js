'use strict';
/* The opening: two smoke rings that pass through each other. */
const HEROES={};
const ball=r=>{const c=2*r()-1,t=r()*6.28319,s=Math.sqrt(1-c*c);return[s*Math.cos(t),c,s*Math.sin(t)]};
HEROES.vortex=R=>{
 /* Two smoke rings on one axis pass through each other in turn. Exact velocity of circular vortex lines, smoothed core. */
 const N=3400,K=11,X=new Float64Array(N*2),g=new Geo(31),C=.17,G=2.4;let r=[{R:1.75,Z:-.62},{R:1.75,Z:.62}];
 const o=[0,0],vel=(q,x,z,self)=>{const R0=q.R,dz=z-q.Z,S=(R0+x)**2+dz*dz,D=(R0-x)**2+dz*dz+C*C,m=1-Math.min(1,D/(S+C*C));let a=1,b=Math.sqrt(1-m),c=Math.sqrt(m),s=c*c/2,p=.5;for(let i=0;i<5;i++){const an=(a+b)/2;c=(a-b)/2;b=Math.sqrt(a*b);a=an;p*=2;s+=p*c*c}const Kk=1.5707963/a,E=Kk*(1-s),k=G/6.2831853/Math.sqrt(S+C*C);o[0]+=k*dz/Math.max(x,.02)*(-Kk+E*(R0*R0+x*x+dz*dz)/D);o[1]+=k*(Kk+E*(R0*R0-x*x-dz*dz)/D)};
 const rv=()=>r.map((q,i)=>{o[0]=o[1]=0;vel(r[1-i],q.R,q.Z);return[o[0],o[1]+G/(12.566*q.R)*(Math.log(8*q.R/C)-.25)]});
 for(let i=0;i<N;i++){const q=r[i&1],a=g.r()*6.28,s=i<N*.88?Math.abs(g.g())*.12:.2+.45*g.r();X[i*2]=Math.max(.05,q.R+s*Math.cos(a));X[i*2+1]=q.Z+s*Math.sin(a)}
 const az=new Float32Array(N*K);for(let i=0;i<N*K;i++)az[i]=g.r()*6.28319;const A=new Float32Array(N*K*16),L=R.buf(A,true),Pp=new Float32Array(N*2);let clk=0;
 const far=new Geo(9);for(let i=0;i<1300;i++)far.pt(ball(()=>far.r()).map(x=>x*(27+far.r()*14)),(.5+far.r()**6*3)*4.2);const mF=R.mesh(far),co=new Geo(1);co.ring([0,0,0],1,2,120,1.5,1);const mR=R.mesh(co);
 const st=h=>{const v1=rv(),r0=r;const mid=r.map((q,i)=>({R:q.R+v1[i][0]*h/2,Z:q.Z+v1[i][1]*h/2}));r=mid;const v2=rv();const nx=r0.map((q,i)=>({R:q.R+v2[i][0]*h,Z:q.Z+v2[i][1]*h}));const c=(nx[0].Z+nx[1].Z)/2;for(let i=0;i<N*2;i+=2){r=r0;o[0]=o[1]=0;vel(r[0],X[i],X[i+1]);vel(r[1],X[i],X[i+1]);const x=X[i]+o[0]*h/2,z=X[i+1]+o[1]*h/2;r=mid;o[0]=o[1]=0;vel(r[0],Math.abs(x),z);vel(r[1],Math.abs(x),z);Pp[i]=X[i];Pp[i+1]=X[i+1]-c;X[i]=Math.max(.01,Math.abs(X[i]+o[0]*h));X[i+1]+=o[1]*h-c;if(Math.abs(X[i+1])>2.6||X[i]>3.6){const q=nx[i/2&1],a=g.r()*6.28,s=Math.abs(g.g())*.16;X[i]=Pp[i]=q.R+s*Math.cos(a);X[i+1]=Pp[i+1]=q.Z-c+s*Math.sin(a)}}r=nx.map(q=>({R:q.R,Z:q.Z-c}))};
 const up=()=>{let j=0;for(let i=0;i<N;i++){const x=X[i*2],z=X[i*2+1],px=Pp[i*2],pz=Pp[i*2+1],k=5.5,qx=x-(x-px)*k,qz=z-(z-pz)*k,h=i&1?0:(i%6==0?1:0);for(let c=0;c<K;c++){const a=az[i*K+c]+(i&1?1:-1)*clk*.32,s0=i&1?1:-1,w1=.055*Math.sin(5*a-s0*clk*2.1)+.022*Math.sin(8*a+s0*clk*3+1),w2=.07*Math.cos(5*a-s0*clk*2.1)+.04*Math.cos(3*a-clk*1.3),C0=Math.cos(a),S0=Math.sin(a),lum=.45+.95*Math.pow(.5+.5*Math.sin(2*a-s0*clk*1.5+s0),2);A[j]=(qx+w1)*C0;A[j+1]=(qx+w1)*S0;A[j+2]=qz+w2;A[j+5]=1;A[j+6]=.02;A[j+7]=h;A[j+8]=(x+w1)*C0;A[j+9]=(x+w1)*S0;A[j+10]=z+w2;A[j+13]=1;A[j+14]=(h?.8:.62)*lum;A[j+15]=h;j+=16}}R.update(L,A,A.length)};
 for(let i=0;i<30;i++)st(.03);up();const S=(k,z)=>new Float32Array([k,0,0,0,0,k,0,0,0,0,1,0,0,0,z,1]);
 return{step(dt){clk+=dt;const h=dt*2.3,n=h>.03?2:1;for(let i=0;i<n;i++)st(Math.min(.035,h/n));up()},settle(){for(let i=0;i<20;i++)st(.03);up()},hit(){},items:()=>[{m:mF,gain:.7},{m:{L},gain:.42},{m:mR,M:S(r[0].R,r[0].Z),gain:.12}],
  view:{sway:.34,yaw:.85,pit:.24,D:11,at:[0,0,0],sx:.33,eye2:[.3,.2,3.4],at2:[0,0,0],nar:16,sy:.34},
  marks:[{t:'Smoke rings',s:'each one slips through the other',a:()=>[0,r[0].R,r[0].Z],h:1,lx:.3,ly:.2},{t:'37,400 traces',s:'moved by the computed flow',a:()=>[0,-r[1].R,r[1].Z],lx:.4,ly:.76}]}
};
