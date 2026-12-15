/* Live, interactive project scenes. Move the mouse over a scene to turn the camera. All figures are illustrative. */
(()=>{
const C='#4cc9f0',V='#8b7bff',Y='#ffc857',P='#ff6b9a',G='#4ade80',W='#eef1ff',TAU=Math.PI*2;
let g,yaw,pitch,T;
const pr=(x,y,z)=>{const c=Math.cos(yaw),s=Math.sin(yaw),X=x*c-z*s,Z=x*s+z*c,cp=Math.cos(pitch),sp=Math.sin(pitch),Yy=y*cp-Z*sp,d=y*sp+Z*cp,k=620/(620+d);return[320+X*k,215-Yy*k,k,d];};
const path=(pts,close)=>{g.beginPath();pts.forEach((p,i)=>{const[a,b]=pr(...p);i?g.lineTo(a,b):g.moveTo(a,b);});close&&g.closePath();};
const fill=(pts,c,a=1)=>{path(pts,1);g.globalAlpha=a;g.fillStyle=c;g.fill();g.globalAlpha=1;};
const line=(pts,c,w=2,glow=12)=>{path(pts);g.strokeStyle=c;g.lineWidth=w;g.shadowColor=c;g.shadowBlur=glow;g.stroke();g.shadowBlur=0;};
const dot=(p,r,c)=>{const[a,b,k]=pr(...p);g.beginPath();g.arc(a,b,r*k,0,TAU);g.fillStyle=c;g.shadowColor=c;g.shadowBlur=18;g.fill();g.shadowBlur=0;};
const text=(s,p,c=W,z=15)=>{const[a,b,k]=pr(...p);g.fillStyle=c;g.font=`600 ${z*k}px Poppins,sans-serif`;g.textAlign='center';g.fillText(s,a,b);};
function box(x,y,z,w,h,d,c){const X=x+w,H=y+h,D=z+d,faces=[
 [[x,y,z],[X,y,z],[X,H,z],[x,H,z],.85],[[x,y,D],[X,y,D],[X,H,D],[x,H,D],.5],[[x,y,z],[x,y,D],[x,H,D],[x,H,z],.65],[[X,y,z],[X,y,D],[X,H,D],[X,H,z],.65],[[x,H,z],[X,H,z],[X,H,D],[x,H,D],1]];
 faces.map(f=>[f,f.slice(0,4).reduce((s,p)=>s+pr(...p)[3],0)]).sort((a,b)=>b[1]-a[1]).forEach(([f])=>{fill(f.slice(0,4),'#0b1030');fill(f.slice(0,4),c,f[4]);});}
const floor=()=>{for(let i=-5;i<=5;i++){line([[i*60,-90,-220],[i*60,-90,220]],'#3b449a',1,0);line([[-300,-90,i*44],[300,-90,i*44]],'#3b449a',1,0);}};
const ring=(r,y,a0,a1,cx=0,cz=0)=>Array.from({length:41},(_,i)=>{const a=a0+(a1-a0)*i/40;return[cx+r*Math.cos(a),y,cz+r*Math.sin(a)];});

const scenes={
devflow(){floor();[['To do',C],['In progress',Y],['Done',G]].forEach(([n,c],i)=>{const x=-240+i*170;
   fill([[x,-80,20],[x+140,-80,20],[x+140,130,20],[x,130,20]],c,.14);text(n,[x+70,108,20],c);
   for(let j=0;j<3-(i==1);j++){const y=50-j*52;box(x+12,y,0,116,38,14,'#343d86');box(x+22,y+22,-3,60,6,3,c);dot([x+112,y+14,-6],7,[P,V,C][j]);}});
  const k=(T*.28)%1,hop=Math.sin(k*Math.PI),x=-228+k*340;box(x,-70+hop*130,-30-hop*60,116,38,14,V);text('Sprint task',[x+58,-56+hop*130,-48-hop*60]);},
powerwise(){floor();for(let i=0;i<9;i++){const h=40+90*Math.abs(Math.sin(T*.8+i*.6));box(-20+i*32,-90,20,20,h,30,[C,V,G][i%3]);}
  const v=.55+.2*Math.sin(T);line(ring(1,0,0,0),C,0,0);
  const arc=(e)=>Array.from({length:41},(_,i)=>{const a=Math.PI*1.25-i/40*e*Math.PI*1.5;return[-160+80*Math.cos(a),10+80*Math.sin(a),0];});
  line(arc(1),'#343d86',14,0);line(arc(v),Y,14,22);text(Math.round(v*500)+' kWh',[-160,2,0],W,22);text('sample usage',[-160,-24,0],'#aab0d0',12);
  line(Array.from({length:60},(_,i)=>[-20+i*4.8,95+22*Math.sin(i/6+T*2),0]),P,3);},
cricket(){fill(ring(230,-80,0,TAU),'#1f7a52');fill(ring(150,-79,0,TAU),'#279462');line(ring(230,-78,0,TAU),W,2);
  fill([[-24,-77,-80],[24,-77,-80],[24,-77,80],[-24,-77,80]],'#d8b878');for(const z of[-72,72])for(let i=-1;i<2;i++)line([[i*7,-77,z],[i*7,-40,z]],Y,3);
  for(let i=0;i<8;i++){const a=i*2.4,r=110+(i*47)%110,k=(T*.45+i*.13)%1.3,n=Math.min(k,1);
   const pts=Array.from({length:24},(_,j)=>{const t=j/23*n;return[r*t*Math.cos(a),-70+Math.sin(t*Math.PI)*(30+i*14),r*t*Math.sin(a)];});
   line(pts,[C,Y,P,V][i%4],2.5);dot(pts[23],6,W);}
  text('Shot map',[0,120,0],W,18);},
defence(){const R=115,sph=(la,lo)=>[R*Math.cos(la)*Math.cos(lo),R*Math.sin(la)+10,R*Math.cos(la)*Math.sin(lo)];
  for(let i=0;i<420;i++){const y=1-2*(i+.5)/420,p=sph(Math.asin(y),i*2.39996+T*.35),d=pr(...p)[3];dot(p,d<0?2.2:1.1,d<0?C:'#3b449a');}
  const sites=[[.7,0],[.3,1.4],[-.3,2.6],[.5,3.9],[-.1,5.2]];
  sites.forEach(([la,lo],i)=>{const[b,c]=sites[(i+2)%5],o=T*.35;dot(sph(la,lo+o),5,Y);
   const arc=Array.from({length:25},(_,j)=>{const t=j/24,p=sph(la+(b-la)*t,lo+(c-lo)*t+o),s=1+.35*Math.sin(t*Math.PI);return[p[0]*s,(p[1]-10)*s+10,p[2]*s];});
   line(arc,V,1.5);dot(arc[Math.floor((T*14+i*5)%25)],4,P);});
  [90,70,55,40].forEach((h,i)=>{box(185+i*30,-90,0,20,h+8*Math.sin(T+i),20,[C,V,P,Y][i]);text('ABCD'[i],[195+i*30,-112,0]);});},
ev(){floor();fill([[-300,-89,-60],[300,-89,-60],[300,-89,60],[-300,-89,60]],'#1a1f4d');
  for(let i=0;i<8;i++){const x=300-((T*140+i*80)%620);line([[x,-88,0],[x+30,-88,0]],W,3,6);}
  const b=Math.sin(T*9)*1.5;box(-150,-72+b,-35,180,34,70,C);box(-115,-38+b,-30,95,32,60,'#a5e6fb');
  for(const x of[-112,-8])for(const z of[-38,38]){dot([x,-72,z],19,'#090d24');for(let s=0;s<3;s++){const a=-T*7+s*TAU/3;line([[x,-72,z],[x+14*Math.cos(a),-72+14*Math.sin(a),z]],W,2,0);}}
  dot([32,-50+b,-22],6,Y);box(150,-90,80,46,130,36,G);text('⚡',[173,-10,70],'#062b16',34);
  const pts=Array.from({length:7},(_,i)=>[-230+i*60,40+i*i*2.6+6*Math.sin(T*2+i),90]);const n=Math.min(6,Math.floor((T*2)%9));
  line(pts.slice(0,n+1),Y,4);pts.slice(0,n+1).forEach(p=>dot(p,6,Y));text('Adoption trend',[-150,140,90]);}
};

let clock=0,last=0;const mouse=new WeakMap();
addEventListener('pointermove',e=>{const c=e.target.closest?.('canvas[data-art]');if(c){const r=c.getBoundingClientRect();mouse.set(c,[(e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5,1]);}});
addEventListener('pointerout',e=>{const m=mouse.get(e.target);if(m)m[2]=0;});
(function frame(now){requestAnimationFrame(frame);const dt=Math.min((now-last)/1000||0,.05);last=now;if(!paused)clock+=dt;
  document.querySelectorAll('canvas[data-art]').forEach(c=>{const r=c.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;
   g=c.getContext('2d');const m=mouse.get(c),over=m&&m[2];T=clock+2;yaw=over?m[0]*1.1:Math.sin(clock*.4)*.22;pitch=over?.35+m[1]*.5:.32;
   const bg=g.createRadialGradient(320,160,20,320,200,420);bg.addColorStop(0,'#242a70');bg.addColorStop(1,'#080b1f');g.fillStyle=bg;g.fillRect(0,0,640,380);
   scenes[c.dataset.art]();});})(0);
})();
