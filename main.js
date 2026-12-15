const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const sections=$$('main section'),ids=sections.map(s=>s.id);
let current=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- content: edit here ---------- */
// [name, logo file in assets/icons]
const skills={Programming:[['Python','python'],['C','c'],['C++','cplusplus'],['Java','java'],['JavaScript','javascript']],
'Data analytics':[['Power BI','powerbi'],['Excel','excel'],['Pandas','pandas'],['NumPy','numpy'],['Matplotlib','matplotlib']],
'Web and database':[['HTML5','html5'],['CSS3','css3'],['SQL','sql'],['MySQL','mysql']],
Tools:[['VS Code','vscode'],['GitHub','github']]};
// [title, issuer, category, icon]
const certs=[['Power BI Data Analytics Internship','Netleap IT Training & Solutions','Data','📊'],['Data Analytics Masterclass','NoviTech R&D Pvt. Ltd.','Data','📈'],['Power BI Course','Skill Course','Data','📉'],['Database Management System','NPTEL','Data','🗄️'],['C Programming & Logical Building Internship','Giri\'s Tech Hub Pvt. Ltd.','Development','💻'],['Full Stack Development Internship','Thiranex Skill Development & Future Tech','Development','🧩'],['Web Development Course','Softzeal Technology Pvt. Ltd.','Development','🌐'],['GCC TBC English Typing, 30 WPM','Maharashtra State Council of Examinations','Typing','⌨️'],['GCC TBC English Typing, 40 WPM','Maharashtra State Council of Examinations','Typing','🏅']];
// [type, image, title, summary, features, tags]  Add a repo link as a 7th item.
const projects=[
['web','devflow','DevFlow','Smart software project management platform.',['Project, task, sprint and issue workflows','Role-based access for administrators, managers and members','Dashboards for each team'],'Web app,Project management'],
['web','powerwise','PowerWise','Smart electricity bill analyzer.',['Appliance management','Consumption and estimated bill analytics','Dashboard summaries and CSV report export'],'Web app,Analytics'],
['data','cricket','Player Performance and Scouting','Analytics on international cricket players.',['Performance and scouting insights','Opponent-wise statistics','Career trends'],'Power BI,Sports'],
['data','defence','Defence Power Analytics','Compare defence capabilities across countries.',['Country comparison','Data modelling','Dynamic visualizations'],'Power BI,Data modelling'],
['data','ev','India EV Adoption','Trends in India\'s electric vehicle market.',['EV adoption trends','Charging infrastructure','Sales performance'],'Power BI,Mobility']];

const chips=a=>'<ul>'+a.split(',').map(x=>`<li>${x}</li>`).join('')+'</ul>';
$('#projectGrid').innerHTML=projects.map(([f,img,t,s,,tags],i)=>`<article class="card tilt" data-type="${f}"><canvas data-art="${img}" width="640" height="380" role="img" aria-label="Animated preview of ${t}"></canvas><h3>${t}</h3><p>${s}</p>${chips(tags)}<button data-p="${i}">View details</button></article>`).join('');

/* ---------- modal, filters, menu ---------- */
const modal=$('#modal');
$('#projectGrid').onclick=e=>{const i=e.target.dataset.p;if(i===undefined)return;
  const [,img,t,s,f,,url]=projects[i];
  modal.innerHTML=`<canvas data-art="${img}" width="640" height="380"></canvas><img src="assets/shots/${img}.png" alt="Screenshot of ${t}" onerror="this.remove()"><h3>${t}</h3><p>${s}</p><ul>${f.map(x=>`<li>${x}</li>`).join('')}</ul><div class="row"><a class="btn main" target="_blank" rel="noopener" href="${url||'https://github.com/sahilborse824'}">${url?'Open repository':'Visit my GitHub'}</a><button onclick="modal.close()">Close</button></div>`;
  modal.showModal();};
$$('#projTabs button').forEach(b=>b.onclick=()=>{$$('#projTabs button').forEach(x=>x.classList.toggle('on',x===b));
  $$('#projectGrid article').forEach(c=>c.hidden=b.dataset.f!=='all'&&c.dataset.type!==b.dataset.f);});

const themes={blueprint:['Violet','#8b7bff'],ocean:['Ocean','#38bdf8'],sunset:['Sunset','#ff8a7a'],black:['Black','#000'],white:['White','#fff']};
const setTheme=k=>{if(!themes[k])return;document.documentElement.dataset.theme=k;$('#theme').textContent='🎨 Themes';$('#theme').title=themes[k][0]+' theme (click to change)';try{localStorage.setItem('theme',k)}catch{}paint();};
const nextTheme=()=>{const k=Object.keys(themes);setTheme(k[(k.indexOf(document.documentElement.dataset.theme)+1)%k.length]);};
$('#theme').onclick=nextTheme;
const togglePause=()=>{paused=!paused;$('#motion').textContent=paused?'Play':'Pause';};
const go=i=>sections[Math.max(0,Math.min(i,sections.length-1))].scrollIntoView();
$('#motion').onclick=togglePause;$('#motion').textContent=paused?'Play':'Pause';
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||modal.open||e.target.closest?.('input,textarea'))return;
  if(e.key>='1'&&e.key<='7')go(e.key-1);
  else if(e.key==='ArrowRight')go(current+1);else if(e.key==='ArrowLeft')go(current-1);
  else if(e.key==='t')nextTheme();else if(e.key==='p')togglePause();});
$('#copy').onclick=async e=>{try{await navigator.clipboard.writeText('sahilborse824@gmail.com');e.target.textContent='Email copied';}catch{e.target.textContent='sahilborse824@gmail.com';}};

/* ---------- navigation, scroll, tilt, typing ---------- */
['nav','#dots'].forEach(s=>$(s).innerHTML=ids.map(id=>`<a href="#${id}" aria-label="${id}">${s==='nav'?id:''}</a>`).join(''));
function onScroll(){const m=document.documentElement.scrollHeight-innerHeight;$('#bar').style.transform=`scaleX(${scrollY/m||0})`;
  current=sections.reduce((a,s,i)=>s.getBoundingClientRect().top<innerHeight/2?i:a,0);
  $$('nav a,#dots a').forEach(a=>a.classList.toggle('on',a.hash==='#'+ids[current]));}
addEventListener('scroll',onScroll);onScroll();
function tiltAll(){[...$$('.tilt'),$('#stage')].forEach(c=>{c.onpointermove=e=>{if(paused||e.pointerType!=='mouse')return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*12}deg) rotateX(${-y*12}deg)`;};c.onpointerleave=()=>c.style.transform='';});}

function tabs(id,names,show){const el=$(id);el.innerHTML=names.map((n,i)=>`<button class="${i?'':'on'}">${n}</button>`).join('');
  el.onclick=e=>{if(e.target.tagName!=='BUTTON')return;[...el.children].forEach(x=>x.classList.toggle('on',x===e.target));show(e.target.textContent);};show(names[0]);}
tabs('#skillTabs',Object.keys(skills),k=>{$('#skillGrid').innerHTML=skills[k].map(([n,f],i)=>`<article class="card skill tilt" style="--d:${i*80}ms"><div class="logo-tile"><img src="assets/icons/${f}.svg" alt="${n} logo"></div><h3>${n}</h3></article>`).join('');tiltAll();});
tabs('#certTabs',['All','Data','Development','Typing'],k=>{$('#certGrid').innerHTML=certs.filter(c=>k==='All'||c[2]===k).map(([t,i,cat,ic])=>`<article class="card cert tilt"><div class="medal">${ic}</div><h3>${t}</h3><p>${i}</p><small>${cat}</small></article>`).join('');tiltAll();});

/* rotating 3D tag sphere */
const sp=$('#sphere'),words=[...new Set(Object.values(skills).flat().map(x=>x[0]))];
sp.innerHTML=words.map(w=>`<span>${w}</span>`).join('');
let ax=.3,ay=0,hold=null;
sp.onpointerdown=e=>{hold=[e.clientX,e.clientY];sp.setPointerCapture(e.pointerId);};
sp.onpointerup=sp.onpointercancel=()=>hold=null;
sp.onpointermove=e=>{if(!hold)return;ay+=(e.clientX-hold[0])*.008;ax-=(e.clientY-hold[1])*.008;hold=[e.clientX,e.clientY];};
(function spin(){if(!paused&&!hold)ay+=.005;const R=Math.min(sp.clientWidth*.36,150);
  [...sp.children].forEach((el,i)=>{const y=1-2*(i+.5)/words.length,q=Math.sqrt(1-y*y),p=i*2.39996+ay,x=q*Math.cos(p),z=q*Math.sin(p),y2=y*Math.cos(ax)-z*Math.sin(ax),z2=y*Math.sin(ax)+z*Math.cos(ax);
    el.style.transform=`translate(-50%,-50%) translate(${x*R}px,${y2*R}px) scale(${.8+z2*.3})`;el.style.opacity=.65+z2*.35;el.style.zIndex=Math.round(z2*10)+10;});
  requestAnimationFrame(spin);})();
tiltAll();
const roles=['Data Analyst','Full Stack Developer','Software Engineer'];let r=0,n=roles[0].length,dir=-1;
(function type(){let wait=dir>0?90:45;if(!paused){n+=dir;$('#typed').textContent=roles[r].slice(0,n);
  if(n>=roles[r].length){dir=-1;wait=1800;}else if(n<=0){dir=1;r=(r+1)%3;}}setTimeout(type,wait);})();
new IntersectionObserver((en,o)=>{if(!en[0].isIntersecting||paused)return;o.disconnect();$$('[data-count]').forEach(el=>{const end=+el.dataset.count,from=0,t0=performance.now();
  (function f(t){const k=Math.min((t-t0)/1200,1);el.textContent=Math.round(from+(end-from)*k);if(k<1)requestAnimationFrame(f);})(t0);});}).observe($('.stats'));

/* ---------- 3D scene: particles reshape for each section ---------- */
let paint=()=>{};
if(window.THREE)try{
const renderer=new THREE.WebGLRenderer({canvas:$('#scene'),antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(60,1,.1,100);cam.position.z=14;
const world=new THREE.Group();scene.add(world);
const N=2600,R=Math.random,TAU=Math.PI*2;
const shape=fn=>{const a=new Float32Array(N*3);for(let i=0;i<N;i++)a.set(fn(i,i/N),i*3);return a;};
const shapes=[
 shape((i,t)=>{const y=1-2*t,q=Math.sqrt(1-y*y),p=i*2.39996;return[5*q*Math.cos(p),5*y,5*q*Math.sin(p)];}), // globe
 shape(()=>{const u=R()*TAU,v=R()*TAU,q=4.5+1.4*Math.cos(v);return[q*Math.cos(u),q*Math.sin(u),1.4*Math.sin(v)];}), // torus
 shape((i,t)=>{const a=t*TAU*4+(i%2)*Math.PI,k=i%9?1:R()*2-1;return[3*Math.cos(a)*k,(t-.5)*13,3*Math.sin(a)*k];}), // helix
 shape((i,t)=>{const a=t*TAU*5,q=t*7;return[q*Math.cos(a),(R()-.5)*.5+t*3-1.5,q*Math.sin(a)];}), // spiral
 shape(i=>{const x=i%7,z=Math.floor(i/7)%4,h=2+((x*3+z*5)%7);return[(x-3)*1.6+R()*.8,R()*h-4,(z-1.5)*1.6+R()*.8];}), // bar chart
 shape((i,t)=>{const x=(i%65-32)*.3,z=(Math.floor(i/65)-20)*.3;return[x,Math.sin(x)*Math.cos(z)*1.2-2,z];})]; // data wave
const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(shapes[0].slice(),3));
const mat=new THREE.PointsMaterial({size:.05,transparent:true,opacity:.45});
const points=new THREE.Points(geo,mat);points.frustumCulled=false;world.add(points);
const wire=m=>new THREE.MeshBasicMaterial({color:m,wireframe:true,transparent:true,opacity:.28});
const core=new THREE.Mesh(new THREE.IcosahedronGeometry(2.2,1),wire(0xffffff));world.add(core);
const cubes=[...Array(18)].map(()=>{const c=new THREE.Mesh(new THREE.BoxGeometry(.5,.5,.5),wire(0xffffff));c.position.set((R()-.5)*26,(R()-.5)*16,(R()-.5)*8-4);scene.add(c);return c;});
paint=()=>{const s=getComputedStyle(document.documentElement),col=v=>s.getPropertyValue(v).trim();mat.color.set(col('--a'));core.material.color.set(col('--b'));cubes.forEach(c=>c.material.color.set(col('--c')));};paint();
const resize=()=>{renderer.setSize(innerWidth,innerHeight,false);$('#scene').style.cssText='width:100%;height:100%';cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();};
addEventListener('resize',resize);resize();
let drag=null,rx=0,ry=0,mx=0,my=0;
addEventListener('pointerdown',e=>{if(!e.target.closest('a,button,input,textarea,dialog,.card,.panel,header'))drag=[e.clientX,e.clientY];});
addEventListener('pointerup',()=>drag=null);addEventListener('pointercancel',()=>drag=null);
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(drag){ry+=(e.clientX-drag[0])*.006;rx+=(e.clientY-drag[1])*.006;drag=[e.clientX,e.clientY];}});
(function loop(){requestAnimationFrame(loop);
  const p=geo.attributes.position.array,t=shapes[current%6];for(let i=0;i<p.length;i++)p[i]+=(t[i]-p[i])*.045;geo.attributes.position.needsUpdate=true;
  if(!paused){ry+=.0022;core.rotation.x+=.004;core.rotation.y-=.006;cubes.forEach((c,i)=>{c.rotation.x+=.006;c.rotation.y+=.004+i*.0002;});}
  world.rotation.set(rx+.25,ry,0);
  core.visible=current<2;
  const side=innerWidth>760?([4,4,5,5,4,3,0][current]||0):0;world.position.x+=(side-world.position.x)*.04;
  cam.position.x+=(mx*2-cam.position.x)*.05;cam.position.y+=(-my*2-cam.position.y)*.05;cam.lookAt(0,0,0);
  renderer.render(scene,cam);})();
}catch(e){console.warn('3D background unavailable',e);}

let saved;try{saved=localStorage.getItem('theme')}catch{}
setTheme(saved||'blueprint');
