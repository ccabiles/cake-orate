/* ---------- renderer, light, room ---------- */
const canvas=$('gl');
const R=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.02;
let ratio=Math.min(devicePixelRatio||1,2);R.setPixelRatio(ratio);
const scene=new THREE.Scene();scene.background=new THREE.Color('#f3d9d2');
const cam=new THREE.PerspectiveCamera(50,1,.03,60);
const envMap=(()=>{const s=new THREE.Scene(),b=(c,i,x,y,z,w,h,d)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i)}));m.position.set(x,y,z);s.add(m)};
  s.background=new THREE.Color('#8d7168').multiplyScalar(.75);b('#fff1dc',7,-5,3,1,.1,3,3);b('#fff1dc',5,-5,3,-3,.1,3,1.6);b('#ffe2c4',4,1,6,0,3.4,.1,2);b('#dfeaff',3,5,2.5,2,.1,2.4,2.4);b('#c98f86',.7,0,-4,0,12,.1,12);b('#ffffff',3,0,2.5,6,4,1.6,.1);
  const p=new THREE.PMREMGenerator(R),t=p.fromScene(s,.03).texture;p.dispose();return t})();
scene.environment=envMap;scene.environmentIntensity=.62;
const hemi=new THREE.HemisphereLight('#fff3e6','#d9a59a',.75);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffe6c8',2.3);sun.castShadow=true;sun.shadow.mapSize.setScalar(phone?1024:2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.004;scene.add(sun,sun.target);
const lamps=[-1.1,1.1].map(x=>{const l=new THREE.PointLight('#ffcf96',2.6,7,1.8);l.position.set(x,2.05,1);scene.add(l);return l});
function aim(px,py,pz,tx,ty,tz,s,near,far){sun.position.set(px,py,pz);sun.target.position.set(tx,ty,tz);const c=sun.shadow.camera;c.left=c.bottom=-s;c.right=c.top=s;c.near=near;c.far=far;c.updateProjectionMatrix();sun.shadow.normalBias=s*.006}
const shop=new THREE.Group();scene.add(shop);
// these come off when the design view looks in from above
const frontG=new THREE.Group(),rightG=new THREE.Group();shop.add(frontG,rightG);
function mesh(g,m,x=0,y=0,z=0,par=shop,cast=true){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;par.add(o);return o}
const box=(w,h,d,m,x,y,z,par,cast)=>mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z,par,cast);
function textTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.redraw=(f=draw)=>{const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);f(g,w,h);t.needsUpdate=true};return t}
function fit(g,text,font,max,size){g.font=font.replace('$',size);const w=g.measureText(text).width;if(w>max)g.font=font.replace('$',size*max/w|0)}

/* ---- design options: [name, swatch css, cost, data] ---- */
const stripesTex=(a,b,n)=>tex(256,64,(g,w,h)=>{fill(g,a,w,h);g.fillStyle=b;for(let i=0;i<n;i++)g.fillRect((i*2+1)*w/n/2,0,w/n/2,h)},1,1);
const florals=(bg,cols)=>tex(512,512,(g,w,h)=>{fill(g,bg,w,h);for(let j=0;j<4;j++)for(let i=0;i<4;i++){const x=(i+(j%2)/2+.25)*w/4,y=(j+.5)*h/4,c=cols[(i+j)%cols.length];g.strokeStyle='#7f9c68';g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+12,y+30,x-4,y+52);g.stroke();g.fillStyle='#8fae76';g.beginPath();g.ellipse(x+14,y+32,13,5,.7,0,TAU);g.fill();g.fillStyle=c;for(let k=0;k<6;k++){g.beginPath();g.ellipse(x+Math.cos(k*TAU/6)*13,y+Math.sin(k*TAU/6)*13,11,8,k*TAU/6,0,TAU);g.fill()}g.fillStyle='#f2bf4a';g.beginPath();g.arc(x,y,7,0,TAU);g.fill()}},4,2);
const OPT={
  light:[['Morning','linear-gradient(#cfe8ff,#fff4e0)',0,{sun:'#fff0dc',i:2.7,h:.5,lamp:1.8,sky:['#8fc4ee','#fdeedd'],e:.5,ex:1.02}],['Golden hour','linear-gradient(#ffc38a,#ffe9c9)',0,{sun:'#ffc98f',i:2.5,h:.45,lamp:3,sky:['#f2a97e','#ffe1ae'],e:.46,ex:1.02}],['Evening','linear-gradient(#39305f,#e58c7c)',0,{sun:'#ffb880',i:1.5,h:.42,lamp:5.2,sky:['#3a3470','#ee947f',1],e:.4,ex:1.08}]],
  walls:[['Blush','#f2c4c6',0,{c:'#f4cfcd',w:'#fff6f0'}],['Cream','#f7ead2',0,{c:'#f6ebd6',w:'#fffaf0'}],['Sky','#bcd8e8',0,{c:'#c4dde9',w:'#ffffff'}],['Plum','#6f2c4b',30,{c:'#7a3353',w:'#f0d9d3'}],['Stripes','repeating-linear-gradient(90deg,#fff3ee 0 8px,#f0b3bd 8px 16px)',50,{t:()=>{const t=stripesTex('#fff3ee','#f3c0c7',4);t.repeat.set(5,1);return t},w:'#fff8f3'}],['Florals','radial-gradient(circle at 30% 30%,#e7879b 20%,transparent 22%),radial-gradient(circle at 70% 70%,#f2b56b 20%,transparent 22%),#fdf1e6',80,{t:()=>florals('#fdf3e8',['#e98da0','#f3b37a','#d6698a','#c7a4d8']),w:'#f4b8c0'}]],
  floor:[['Checker','conic-gradient(#f0b6bd 25%,#fff3ec 0 50%,#f0b6bd 0 75%,#fff3ec 0) 0 0/24px 24px',0,{t:()=>tiles(2,2,['#fbeee6','#eab1b6'],'#c9a19c',5,6),r:.32}],['Oak','repeating-linear-gradient(#c8935c 0 9px,#a87242 9px 10px)',0,{t:()=>wood('#c8965f','#8a5a30','#e6bd88',2.4,3),r:.48}],['Black & white','conic-gradient(#2c2528 25%,#fff 0 50%,#2c2528 0 75%,#fff 0) 0 0/24px 24px',40,{t:()=>tiles(2,2,['#f6f1ee','#2e2629'],'#8b8284',5,6),r:.25}],['Terrazzo','radial-gradient(circle at 25% 30%,#d47a76 12%,transparent 13%),radial-gradient(circle at 70% 60%,#7d9f9a 12%,transparent 13%),#f3ebe4',60,{t:()=>tex(512,512,(g,w,h)=>{fill(g,'#f1e8e1',w,h);speck(g,w,h,700,['#d47a76','#7d9f9a','#e2b36a','#8c6a62','#fff'],3,11)},3.5,4),r:.28}]],
  counter:[['Raspberry','#b0184d',0,{c:'#b5204f',top:'marble'}],['Walnut','#6b432a',0,{wood:1,top:'marble'}],['Mint','#9fd3c6',30,{c:'#9fd3c6',top:'oak'}],['White','#fbf5f0',30,{c:'#faf3ee',top:'oak'}],['Navy','#26365f',50,{c:'#2a3a66',top:'marble'}]],
  tables:[['Marble','#f0ecec',0,{top:'marble',leg:'#2f282a'}],['Oak','#c8935c',0,{top:'oak',leg:'#8a5a30'}],['Pink','#f2a3b4',20,{c:'#f4aebc',leg:'#f8f0ea'}],['Gold','#d9a94a',60,{top:'marble',leg:'#d9a94a',metal:1}]],
  chairs:[['Bentwood','#7a4a28',0,{k:'bent',c:'#8a5632',s:'#d8b07c'}],['Velvet','#b0184d',40,{k:'plush',c:'#b5204f'}],['Mint metal','#8fcbbd',20,{k:'bent',c:'#8fcbbd',s:'#8fcbbd'}],['Stools','#e2b36a',0,{k:'stool',c:'#3b3033',s:'#d6a264'}]],
  seats:[['No tables','#fff',0,0],['1 table','#fff',0,1],['2 tables','#fff',0,2],['3 tables','#fff',40,3],['4 tables','#fff',60,4]],
  display:[['Glass case','linear-gradient(135deg,#fff,#d8ecef)',0,{c:'#fffaf6',glass:1,trim:'#d9b36c'}],['Marble steps','#ece6e5',0,{top:'marble'}],['Wood crates','#c8935c',0,{top:'oak'}],['Blush & gold','linear-gradient(135deg,#f7b9c5 60%,#d9a94a 61%)',50,{c:'#f8c3cd',glass:1,trim:'#e0a83e'}],['Dark luxe','linear-gradient(135deg,#33282c 60%,#d9a94a 61%)',70,{c:'#33282c',glass:1,trim:'#d9a94a'}]],
  menu:[['Chalkboard','#2e3331',0,{bg:'#2c3230',ink:'#fbf6ec',ac:'#ffc4cf',fr:'#a87242'}],['Blush','#ffdbe3',0,{bg:'#ffe3e8',ink:'#5a1630',ac:'#b0184d',fr:'#fff8f4'}],['Kraft','#d3a978',20,{bg:'#dcb686',ink:'#3c2413',ac:'#9c2a3c',fr:'#4a2e1c'}],['Midnight','#26244a',30,{bg:'#242447',ink:'#fdf3dc',ac:'#ffcb47',fr:'#d9a94a'}]],
  facade:[['Raspberry','#a80f45',0,'#a3123f'],['Duck egg','#9cc9cb',0,'#93c1c4'],['Cream','#f6ead2',0,'#f3e6cc'],['Navy','#26365f',30,'#253660'],['Lilac','#c0a6dc',30,'#bda4d8'],['Sunny','#f8c443',30,'#f3bd3c']],
  awning:[['Pink stripe','repeating-linear-gradient(90deg,#fff 0 8px,#ef8fa4 8px 16px)',0,['#fffaf5','#ee8fa4']],['Red stripe','repeating-linear-gradient(90deg,#fff 0 8px,#c4283c 8px 16px)',0,['#fffaf5','#c4283c']],['Blue stripe','repeating-linear-gradient(90deg,#fff 0 8px,#5f93c4 8px 16px)',20,['#fffaf5','#5f93c4']],['Butter','repeating-linear-gradient(90deg,#fff 0 8px,#ffcb47 8px 16px)',20,['#fffaf5','#ffcb47']],['None','#eee',0,null]],
};
const marbleT=marbleTex(1,1),oakT=wood('#c8965f','#8a5a30','#e9c390',1,1),walT=wood('#6e452b','#3c2214','#8f6142',1,1);
const surf={marble:phy({map:marbleT,roughness:.2,clearcoat:.4}),oak:std({map:oakT,roughness:.5}),walnut:std({map:walT,roughness:.5})};
const brass=std({envMapIntensity:2,color:'#d9a94a',metalness:1,roughness:.28}),steel=std({envMapIntensity:1.6,color:'#eceaec',metalness:.75,roughness:.3}),glass=phy({color:'#ffffff',transparent:true,opacity:.1,roughness:.02,metalness:0,clearcoat:1,depthWrite:false}),white=std({color:'#fffaf5',roughness:.55}),dark=std({color:'#33292c',roughness:.5});
const wallM=std({color:'#fff',roughness:.9,bumpMap:T.crumbB,bumpScale:.25}),wains=std({color:'#fff',roughness:.6}),floorM=std({roughness:.35}),facM=std({roughness:.55}),cntM=std({roughness:.5}),cntTop={m:surf.marble};
const RX=4,RZ=5.4,RB=-3.4,RH=3;
/* shell of the room */
{const f=mesh(new THREE.PlaneGeometry(8,RZ-RB),floorM,0,0,(RZ+RB)/2,shop,false);f.rotation.x=-Math.PI/2;
 const c=mesh(new THREE.PlaneGeometry(8,RZ-RB),std({color:'#fff4ea',roughness:1}),0,RH,(RZ+RB)/2,shop,false);c.rotation.x=Math.PI/2;c.receiveShadow=false;
 for(const s of[-1,1]){const w=mesh(new THREE.PlaneGeometry(RZ-RB,RH),wallM,s*RX,RH/2,(RZ+RB)/2,shop,false);w.rotation.y=-s*Math.PI/2;box(.04,.95,RZ-RB,wains,s*(RX-.02),.475,(RZ+RB)/2,s>0?rightG:shop,false);box(.07,.05,RZ-RB,white,s*(RX-.03),.97,(RZ+RB)/2,s>0?rightG:shop,false);
  for(let z=RB+.5;z<RZ;z+=.6)box(.02,.7,.45,wains,s*(RX-.05),.48,z,s>0?rightG:shop,false)}
 const bw=mesh(new THREE.PlaneGeometry(8,RH),phy({map:tiles(4,4,['#f9dcd8','#fbe9e1','#f6d2d0','#fdf0e8'],'#d9b5ab',14,5.4),bumpMap:tiles(4,4,0,0,14,5.4,true),bumpScale:1.2,roughness:.18,clearcoat:.5}),0,RH/2,RB,shop,false);
 // front wall with a shop window and a door
 const mats=[wallM,wallM,wallM,wallM,facM,wallM],seg=(x0,x1,y0,y1)=>box(x1-x0,y1-y0,.16,mats,(x0+x1)/2,(y0+y1)/2,RZ+.08,frontG,false);
 seg(-4,-3.3,0,RH);seg(.7,1.1,0,RH);seg(2.1,4,0,RH);seg(-3.3,.7,0,.62);seg(-3.3,.7,2.45,RH);seg(1.1,2.1,2.4,RH);
 for(const x of[-3.3,-1.97,-.63,.7])box(.06,1.86,.2,white,x,1.53,RZ+.08,frontG,false);for(const y of[.62,2.02,2.45])box(4.06,.06,.2,white,-1.3,y,RZ+.08,frontG,false);box(4.1,.04,.4,white,-1.3,.66,RZ-.08,frontG,false);
 mesh(new THREE.PlaneGeometry(4,1.8),glass,-1.3,1.53,RZ+.1,frontG,false);for(const x of[1.1,2.1])box(.07,2.4,.22,white,x,1.2,RZ+.08,frontG,false);box(1.07,.07,.22,white,1.6,2.4,RZ+.08,frontG,false)}
const door=new THREE.Group();door.position.set(1.14,0,RZ+.08);frontG.add(door);
{for(const[x,y,w,h]of[[.05,1.18,.1,2.3],[.87,1.18,.1,2.3],[.46,.3,.92,.6],[.46,2.28,.92,.1]])box(w,h,.05,facM,x,y,0,door,false);mesh(new THREE.PlaneGeometry(.72,1.65),glass,.46,1.42,0,door,false);for(const z of[-.06,.06])box(.03,.3,.03,brass,.84,1.1,z,door,false)}
const openTex=textTex(256,150);const openS=mesh(new THREE.PlaneGeometry(.36,.21),new THREE.MeshStandardMaterial({map:openTex,side:2,roughness:.6}),.46,1.6,.035,door,false);const openS2=mesh(new THREE.PlaneGeometry(.36,.21),openS.material,.46,1.6,-.035,door,false);openS2.rotation.y=Math.PI;
const drawOpen=o=>openTex.redraw((g,w,h)=>{fill(g,o?'#ffcb47':'#fff8f4',w,h);g.strokeStyle='#a80f45';g.lineWidth=8;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#a80f45';g.textAlign='center';g.textBaseline='middle';g.font='64px Shrikhand,Georgia,serif';g.fillText(o?'Open':'Closed',w/2,h/2+4)});
/* window light on the floor */
const patch=mesh(new THREE.PlaneGeometry(3.6,3),new THREE.MeshBasicMaterial({map:tex(256,256,(g,w,h)=>{fill(g,'#000',w,h);for(let i=0;i<3;i++){const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#000');l.addColorStop(.25,'#7a5a3a');l.addColorStop(.8,'#3c2a1c');l.addColorStop(1,'#000');g.fillStyle=l;g.save();g.transform(1,0,-.25,1,40,0);g.fillRect(12+i*78,0,66,h);g.restore()}}),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:.5}),-1,.006,3.6,shop,false);patch.rotation.x=-Math.PI/2;
/* street */
const street=new THREE.Group();scene.add(street);
const skyTex=textTex(160,100);const back=mesh(new THREE.PlaneGeometry(26,13),new THREE.MeshBasicMaterial({map:skyTex,toneMapped:false}),0,4.4,16,street,false);back.rotation.y=Math.PI;
const skyF=mesh(new THREE.PlaneGeometry(60,30),new THREE.MeshBasicMaterial({map:skyTex,toneMapped:false}),0,13,-6,street,false);
function drawSky([a,b,n=0]){skyTex.redraw((g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,a);l.addColorStop(.75,b);g.fillStyle=l;g.fillRect(0,0,w,h);const cs=['#d98e86','#e8c08f','#9fb3b8','#c77f74','#efd3b2','#a8929c'];for(let i=0;i<9;i++){const x=i*19-6,y=26+((i*37)%17);g.fillStyle=cs[i%6];g.fillRect(x,y,18,h);if(n){g.fillStyle=`rgba(38,28,78,${.72*n})`;g.fillRect(x,y,18,h)}g.fillStyle=n>.3?'#ffe08a':'#fff2c9aa';for(let j=0;j<4;j++)for(let k=0;k<2;k++)g.fillRect(x+4+k*7,y+6+j*10,4,5)}for(let i=0;i<7;i++){g.fillStyle=i%2?'#7f9f63aa':'#96b070aa';g.beginPath();g.arc(i*27+4,70,9+i%3*2,0,TAU);g.fill();if(n){g.fillStyle=`rgba(30,26,70,${.66*n})`;g.fill()}}fill(g,'#b9a59b',0,0);g.fillRect(0,84,w,16);if(n){g.fillStyle=`rgba(38,28,78,${.5*n})`;g.fillRect(0,84,w,16)}})}
{const pave=mesh(new THREE.PlaneGeometry(26,3),std({map:tiles(4,2,['#d8cbc2','#cdbfb6','#ddd2ca'],'#a89a92',9,2),roughness:.85}),0,-.02,7.05,street,false);pave.rotation.x=-Math.PI/2;const rd=mesh(new THREE.PlaneGeometry(26,9),std({map:tiles(8,8,['#8f8481','#9a8e8a','#857a78'],'#6a605f',10,4),roughness:.9}),0,-.1,13,street,false);rd.rotation.x=-Math.PI/2;box(26,.1,.16,std({color:'#c9bdb5'}),0,-.06,8.6,street,false);
 const brick=tiles(5,14,['#c98470','#bb7764','#d1927d'],'#e6cfc0',6,2.2);box(8.4,3,.3,std({map:brick,roughness:.9}),0,5.1,RZ+.05,street,false);for(const x of[-2.5,0,2.5]){box(1,1.5,.1,white,x,5.1,RZ+.2,street,false);box(.84,1.34,.1,phy({color:'#b9cdd8',roughness:.05,metalness:.3}),x,5.1,RZ+.22,street,false);box(1.2,.1,.3,white,x,4.3,RZ+.3,street,false)}box(8.8,.2,.6,white,0,6.7,RZ+.2,street,false);
 for(const[s,c]of[[-1,'#9db7bd'],[1,'#e9c997']]){box(5,6.2,.3,std({color:c,roughness:.9}),s*6.8,3.1,RZ-.02,street,false);for(const y of[1.3,4])for(const x of[5.6,7.4]){box(1,1.5,.1,white,s*x,y,RZ+.14,street,false);box(.84,1.34,.1,phy({color:'#8aa0ac',roughness:.05,metalness:.3}),s*x,y,RZ+.16,street,false)}}}
const signTex=textTex(1024,150),signM=mesh(new THREE.PlaneGeometry(4.9,.62),std({map:signTex,transparent:true,roughness:.5}),-.6,2.97,RZ+.235,street,false);box(7.7,.72,.1,facM,0,2.97,RZ+.17,street,false);box(7.9,.08,.24,white,0,3.36,RZ+.2,street,false);
const awn=mesh(new THREE.BufferGeometry(),std({roughness:.85,side:2}),0,0,0,street);{const p=[],u=[],ix=[],n=48;for(let i=0;i<=n;i++){const x=-3.6+i/n*6.2,sc=Math.abs(Math.sin(i/n*Math.PI*12))*.09;for(const[y,z]of[[2.58,RZ+.2],[2.12,RZ+1.05],[2.0-sc,RZ+1.06]]){p.push(x,y,z);u.push(i/n,z)}if(i<n){const a=i*3;ix.push(a,a+1,a+3,a+1,a+4,a+3,a+1,a+2,a+4,a+2,a+5,a+4)}}const g=awn.geometry;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals()}
function plant(x,z,s,par,cols){const pot=mesh(lathe([[.0001,0],[.13,0],[.17,.26],[.19,.28],[.17,.29],[.0001,.26]],20),std({color:'#f6e8de',roughness:.6}),x,0,z,par);pot.scale.setScalar(s);const l=[];for(let i=0;i<46;i++){const a=rnd(TAU),t=rnd(.1,1.15),g=leafGeo(.05,.26);g.rotateX(-t);g.applyMatrix4(at(0,.28+rnd(.16),0,0,a,0,rnd(.8,1.35)));l.push(paintGeo(g,pick(['#4f8a42','#67a052','#3f7537'])))}if(cols)for(let i=0;i<16;i++){const a=rnd(TAU),r=rnd(.05,.25);l.push(paintGeo(g0(sph(.032,7,5),at(Math.cos(a)*r,rnd(.42,.62),Math.sin(a)*r)),pick(cols)))}const m=mesh(merge(l),std({vertexColors:true,side:2,roughness:.7}),0,0,0,pot);return pot}
plant(.9,RZ+.5,1.1,street,['#f48aa4','#fff','#ffd0da']);plant(2.5,RZ+.5,1.1,street,['#f48aa4','#fff','#ffd0da']);plant(-3.5,4.9,1.5,shop);const stagePlants=[plant(3.5,4.8,1.5,shop)];plant(3.55,-.9,1.2,shop);
const menuTex=textTex(640,800),menuM=std({map:menuTex,roughness:.8}),menuF=std({roughness:.5});
const board=(x,y,z,w,h,ry,par)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;par.add(g);box(w+.08,h+.08,.03,menuF,0,0,0,g,false);mesh(new THREE.PlaneGeometry(w,h),menuM,0,0,.018,g,false);return g};
board(1.85,2.02,RB+.03,1.05,1.31,0,shop);board(-RX+.04,1.9,1.6,.9,1.12,Math.PI/2,shop);{const a=board(3.05,.52,RZ+1,.62,.78,-.25,street);a.rotation.x=-.16}
const inSign=mesh(new THREE.PlaneGeometry(2.6,.38),new THREE.MeshStandardMaterial({map:signTex,transparent:true,emissive:'#ffffff',emissiveMap:signTex,emissiveIntensity:.25}),-.15,2.55,RB+.04,shop,false);
/* kitchen: bench, shelves and props */
const BY=.92,BZ=-2.95;
{box(5,.05,.86,phy({map:wood('#a9713f','#6b3f20','#cf9a62',1.6,.32),roughness:.34,clearcoat:.35,clearcoatRoughness:.3}),0,BY-.025,BZ,shop,false);box(4.9,.85,.78,wains,0,.45,BZ,shop,false);
 for(const y of[1.55,1.98]){box(2.3,.035,.24,surf.oak,-.25,y,RB+.13);const c=['#f7b9c5','#ffe08a','#c98a4b','#fff4e0','#b0184d','#8fbf7a','#6b4023','#c5b0ec'];for(let i=0;i<8;i++){const x=-1.25+i*.28+rnd(-.02,.02);if((i+(y>1.6?3:0))%4===3){mesh(lathe([[.0001,0],[.05,0],[.09,.06],[.1,.1],[.095,.1],[.0001,.02]],22),std({color:pick(['#f5c6cd','#fffaf5','#bfe0d8']),roughness:.3}),x,y+.018,RB+.14);continue}const h=rnd(.13,.2);mesh(cyl(.048,.048,h*.72,18),std({color:c[(i+(y>1.6?3:0))%8],roughness:.9}),x,y+.02+h*.36,RB+.14);mesh(cyl(.054,.054,h,18),glass,x,y+.02+h/2,RB+.14,shop,false);mesh(cyl(.05,.05,.03,18),brass,x,y+.03+h,RB+.14)}}
 // mixer
 const mx=new THREE.Group();mx.position.set(-1.05,BY,-3.08);mx.rotation.y=.5;shop.add(mx);const pk=phy({color:'#f2a3b4',roughness:.25,clearcoat:.8});mesh(new THREE.CapsuleGeometry(.07,.2,6,16).rotateX(Math.PI/2),pk,0,.33,.06,mx);box(.1,.3,.09,pk,0,.16,-.06,mx);box(.17,.035,.3,pk,0,.018,.04,mx);mesh(lathe([[.0001,0],[.05,0],[.085,.05],[.1,.14],[.097,.14],[.0001,.02]],28),steel,0,.04,.11,mx);
 // oven and fridge
 box(.9,1.0,.7,std({color:'#fbf3ee',roughness:.35}),-3.1,.5,-3.0);box(.66,.45,.03,phy({color:'#3a2420',roughness:.08}),-3.1,.5,-2.64);box(.6,.03,.04,brass,-3.1,.79,-2.61);box(.85,2,.7,phy({color:'#f6b9c4',roughness:.25,clearcoat:.6}),3.2,1,-3.0);box(.03,.5,.04,brass,2.86,1.2,-2.62);
 // things at the back of the worktop
 const bowl=(x,z,c,r,h)=>{const m=mesh(lathe([[.0001,0],[.5*r,0],[.9*r,.45*r],[r,.8*r],[.95*r,.8*r],[.0001,.12*r]],28),std({color:c,roughness:.3}),x,BY,z);return m};
 bowl(.27,-3.24,'#fffaf5',.085);const bs=new THREE.InstancedMesh(itemGeo('strawberry',0),M.berry,14);for(let i=0;i<14;i++)bs.setMatrixAt(i,at(.27+Math.cos(i*2.4)*.018*Math.sqrt(i),BY+.045+(i<7?.02:0),-3.24+Math.sin(i*2.4)*.018*Math.sqrt(i),rnd(2),rnd(3),0,.2));bs.castShadow=true;shop.add(bs);
 bowl(-.09,-3.27,'#f5c6cd',.09);mesh(sph(.075,20,10),std({color:'#fff6e6',roughness:.7}),-.09,BY+.045,-3.27).scale.y=.55;
 const jar=mesh(cyl(.045,.04,.12,20),std({color:'#b9dcd3',roughness:.35}),-.3,BY+.06,-3.25);for(let i=0;i<5;i++){const s=mesh(cyl(.005,.005,.2,8),i%2?surf.oak:steel,-.3+rnd(-.02,.02),BY+.17,-3.25+rnd(-.02,.02));s.rotation.set(rnd(-.2,.2),0,rnd(-.25,.25));mesh(sph(.017,10,8),i%2?surf.oak:steel,0,.11,0,s).scale.set(1,1.6,.35)}
 const rp=mesh(cyl(.026,.026,.26,20).rotateZ(Math.PI/2),surf.oak,.66,BY+.027,-3.05);rp.rotation.y=.5;for(const s of[-1,1])mesh(cyl(.01,.012,.07,12).rotateZ(Math.PI/2),surf.walnut,s*.16,0,0,rp);
 const cl=mesh(new THREE.BoxGeometry(.2,.012,.14),std({map:tex(64,64,(g,w,h)=>{fill(g,'#fff6f0',w,h);g.fillStyle='#d4688366';for(let i=0;i<4;i++){g.fillRect(i*16,0,8,h);g.fillRect(0,i*16,w,8)}},3,2),bumpMap:T.cloth,roughness:.95}),-.5,BY+.006,-2.78);cl.rotation.y=.3}
/* counter */
const counter=new THREE.Group();shop.add(counter);
{box(4.4,.9,.62,cntM,0,.45,0,counter);for(let i=0;i<10;i++){box(.36,.62,.02,cntM,-1.98+i*.44,.47,.32,counter,false)}box(4.44,.08,.03,brass,0,.05,.31,counter,false)}
const ctop=box(4.5,.05,.78,surf.marble,0,.925,0,counter);
/* till */
const till=new THREE.Group();
{const t=till;t.position.set(.98,.95,-.05);t.rotation.y=Math.PI+.35;counter.add(t);const p=phy({color:'#b5204f',roughness:.3,clearcoat:.7});box(.3,.1,.26,p,0,.05,0,t);const u=box(.28,.14,.14,p,0,.16,-.05,t);u.rotation.x=-.3;box(.2,.06,.01,phy({color:'#fff1c8',roughness:.2}),0,.19,.03,t,false).rotation.x=-.3;for(let i=0;i<9;i++)mesh(cyl(.012,.012,.012,10),white,-.04+(i%3)*.04,.11,.05+(i/3|0)*.025,t,false)}
const caseG=new THREE.Group();counter.add(caseG);
const SLOT=[[0,-.15,0],[-.43,-.15,0],[.43,-.15,0],[0,.19,.13],[-.43,.19,.13],[.43,.19,.13]].map(([x,z,h])=>V3(x,.965+h,z));
const shelfM=std({roughness:.4}),glassM=phy({color:'#fff',transparent:true,opacity:.09,roughness:.02,clearcoat:1,depthWrite:false}),trimM=std({envMapIntensity:2,color:'#d9a94a',metalness:1,roughness:.25});
const steps=[box(1.42,.016,.34,shelfM,0,.958,-.15,caseG),box(1.42,.146,.34,shelfM,0,1.023,.19,caseG)];
const glassG=new THREE.Group();caseG.add(glassG);{const q=(w,h,x,y,z,ry)=>{const m=mesh(new THREE.PlaneGeometry(w,h),glassM,x,y,z,glassG,false);m.rotation.y=ry};q(1.44,.5,0,1.2,.37,0);q(.7,.5,-.72,1.2,.02,Math.PI/2);q(.7,.5,.72,1.2,.02,Math.PI/2);for(const x of[-.72,.72]){box(.012,.5,.012,trimM,x,1.2,.37,glassG,false);box(.012,.012,.7,trimM,x,1.45,.02,glassG,false);box(.012,.5,.012,trimM,x,1.2,-.33,glassG,false)}}
/* lamps */
const lampG=new THREE.Group();shop.add(lampG);
for(const x of[-1.1,0,1.1]){mesh(cyl(.006,.006,.8,6),dark,x,2.62,1,lampG,false);mesh(lathe([[.02,.14],[.05,.13],[.16,0],[.155,0],[.045,.12],[.02,.13]],28),phy({color:'#f6b3bf',roughness:.3,clearcoat:.6,side:2}),x,2.1,1,lampG,false);mesh(sph(.045),new THREE.MeshBasicMaterial({color:'#ffe9c4',toneMapped:false}),x,2.11,1,lampG,false)}
/* pictures on the side walls */
for(const[s,z,c]of[[1,1.2,'#f4a9b8'],[1,2.2,'#ffd98a'],[-1,3.1,'#bfe0d8']]){const t=tex(256,320,(g,w,h)=>{fill(g,c,w,h);g.fillStyle='#fffaf5';g.fillRect(58,170,140,80);g.fillStyle='#b0184d';g.beginPath();g.moveTo(58,170);for(let i=0;i<=7;i++)g.arc(68+i*18,172,10,Math.PI,0,true);g.lineTo(198,160);g.lineTo(58,160);g.fill();g.fillStyle='#fffaf5';g.fillRect(58,140,140,24);g.fillStyle='#d2202e';g.beginPath();g.arc(128,122,20,0,TAU);g.fill();g.fillStyle='#8a5a30';g.fillRect(40,250,176,10);g.fillRect(118,260,20,30);g.fillRect(90,288,76,8)});
  const f=new THREE.Group();f.position.set(s*(RX-.03),1.75,z);f.rotation.y=-s*Math.PI/2;(s>0?rightG:shop).add(f);box(.66,.82,.03,white,0,0,0,f,false);mesh(new THREE.PlaneGeometry(.56,.7),std({map:t}),0,0,.02,f,false)}
/* tables and chairs */
const TABLES=[[-1.35,3.3],[3,2.2],[-3,4.0],[-3,1.9]],seatG=new THREE.Group();shop.add(seatG);let seats=[];
function buildSeating(st){seatG.traverse(o=>o.geometry&&o.geometry.dispose());seatG.clear();seats=[];const t=OPT.tables[st.tables][3],c=OPT.chairs[st.chairs][3],n=OPT.seats[st.seats][3];
  const top=t.top?surf[t.top]:std({color:t.c,roughness:.35}),leg=std({color:t.leg,metalness:t.metal||0,roughness:t.metal?.28:.5}),cm=std({color:c.c,roughness:c.k==='plush'?.9:.45}),sm=c.s?std({color:c.s,roughness:.7}):cm;
  if(c.k==='plush'){cm.bumpMap=T.cloth;cm.bumpScale=.3}
  for(let i=0;i<n;i++){const[x,z]=TABLES[i],g=new THREE.Group();g.position.set(x,0,z);seatG.add(g);mesh(cyl(.36,.36,.03,36),top,0,.73,0,g);mesh(cyl(.362,.362,.012,36),leg,0,.712,0,g);mesh(cyl(.025,.025,.7,12),leg,0,.36,0,g);mesh(lathe([[.0001,.03],[.06,.03],[.22,.012],[.22,0],[.0001,0]],28),leg,0,0,0,g);mesh(cyl(.03,.025,.1,14),white,.05,.79,-.12,g);for(let k=0;k<3;k++)mesh(itemGeo('daisy',0),ITEMS.daisy.mat,.05+Math.cos(k*2)*.03,.86+k*.012,-.12+Math.sin(k*2)*.03,g).scale.setScalar(.45);
    for(const s of[-1,1]){const h=new THREE.Group();h.position.set(s*.62,0,0);h.rotation.y=-s*Math.PI/2;g.add(h);seats.push({x:x+s*.56,z,ry:-s*Math.PI/2,tx:x+s*.17,tz:z+.05,who:null});
      if(c.k==='plush'){mesh(cyl(.23,.2,.14,28),cm,0,.4,0,h);const b=mesh(new THREE.CylinderGeometry(.25,.22,.42,28,1,true,Math.PI*.55,Math.PI*.9),cm,0,.62,0,h);b.material.side=2;for(const[a,b2]of[[-1,-1],[1,-1],[-1,1],[1,1]])mesh(cyl(.014,.01,.34,8),brass,a*.13,.17,b2*.13,h)}
      else{mesh(cyl(.2,.2,.035,28),sm,0,.455,0,h);for(const[a,b2]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const l=mesh(cyl(.015,.012,.46,8),cm,a*.14,.23,b2*.14,h);l.rotation.set(b2*.1,0,-a*.1)}mesh(new THREE.TorusGeometry(.14,.008,6,24).rotateX(Math.PI/2),cm,0,.2,0,h);
        if(c.k==='bent'){for(const[w,ht,r]of[[.17,.5,.014],[.1,.38,.01]]){const q=new THREE.CatmullRomCurve3([V3(-w,.46,-.15),V3(-w*1.05,.46+ht*.6,-.2),V3(-w*.55,.46+ht*.95,-.22),V3(w*.55,.46+ht*.95,-.22),V3(w*1.05,.46+ht*.6,-.2),V3(w,.46,-.15)]);mesh(new THREE.TubeGeometry(q,24,r,7),cm,0,0,0,h)}}}}}}
function setMap(m,t,c='#ffffff'){if(m.map&&m.map.owned)m.map.dispose();m.map=t||null;if(t)t.owned=true;m.color.set(c);m.needsUpdate=true}
function applyStyle(st,what){const on=k=>!what||what===k,O=k=>OPT[k][st[k]][3];
  if(on('light')&&S)stepDay(0,0,true);else if(on('light')){const l=O('light');sun.color.set(l.sun);sun.base=l.i;hemi.intensity=l.h;lamps.forEach(x=>x.intensity=l.lamp);scene.environmentIntensity=l.e;R.toneMappingExposure=l.ex;drawSky(l.sky);patch.material.opacity=l.i/4.6}
  if(on('walls')){const w=O('walls');setMap(wallM,w.t?.(),w.c||'#fff');wains.color.set(w.w)}
  if(on('floor')){const f=O('floor');setMap(floorM,f.t());floorM.roughness=f.r}
  if(on('counter')){const c=O('counter');cntM.map=c.wood?walT:null;cntM.color.set(c.c||'#fff');cntM.needsUpdate=true;ctop.material=surf[c.top]}
  if(on('tables')||on('chairs')||on('seats'))buildSeating(st);
  if(on('display')){const d=O('display');for(const s of steps)s.material=d.top?surf[d.top]:shelfM;if(d.c)shelfM.color.set(d.c);glassG.visible=!!d.glass&&glassG.userData.on!==false;if(d.trim)trimM.color.set(d.trim)}
  if(on('facade')){facM.color.set(O('facade'))}
  if(on('awning')){const a=O('awning');awn.visible=!!a&&!!S?.up.front;if(a){setMap(awn.material,stripesTex(a[0],a[1],12))}}
  if(on('name')||on('facade')){const c=new THREE.Color(O('facade')).getHSL({}).l>.5?'#5a1630':'#fff6e9';signTex.redraw((g,w,h)=>{g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';fit(g,st.name,'$px Shrikhand,Georgia,serif',w-60,104);g.shadowColor='#0005';g.shadowBlur=6;g.shadowOffsetY=4;g.fillText(st.name,w/2,h/2+6)})}
}
function drawMenu(st,list){const o=OPT.menu[st.menu][3];menuF.color.set(o.fr);menuTex.redraw((g,w,h)=>{fill(g,o.bg,w,h);if(!st.menu){g.fillStyle='#ffffff08';for(let i=0;i<30;i++)g.fillRect(rnd(w),rnd(h),rnd(40,260),rnd(4,30))}g.strokeStyle=o.ac;g.lineWidth=5;g.strokeRect(26,26,w-52,h-52);g.fillStyle=o.ac;g.textAlign='center';g.textBaseline='alphabetic';fit(g,st.menuTitle,'$px Shrikhand,Georgia,serif',w-110,74);g.fillText(st.menuTitle,w/2,122);g.textAlign='left';
  const dr=S?onMenu():[];if(dr.length){g.fillStyle=o.ac;g.textAlign='center';fit(g,'Drinks: '+dr.map(d=>`${d.n.replace(/Pot of |Fresh |Strawberry |Clean |Rusty /,'').toLowerCase()} $${d.p}`).join(', '),'700 $px Caveat,cursive',w-110,46);g.fillText('Drinks: '+dr.map(d=>`${d.n.replace(/Pot of |Fresh |Strawberry |Clean |Rusty /,'').toLowerCase()} $${d.p}`).join(', '),w/2,h-52);g.textAlign='left'}
  list.slice(0,dr.length?5:6).forEach((c,i)=>{const y=208+i*96;g.fillStyle=o.ink;fit(g,c.name,'700 $px Caveat,cursive',w-240,58);g.fillText(c.name,60,y);g.textAlign='right';g.fillStyle=o.ac;g.font='44px Shrikhand,Georgia,serif';g.fillText('$'+c.price,w-60,y);g.textAlign='left';g.globalAlpha=.25;g.fillRect(60,y+22,w-120,3);g.globalAlpha=1;g.fillRect(60,y+22,(w-120)*c.pop/100,3)})})}
/* ---------- cake stands (cake units; top at y=h) ---------- */
const STANDS=[['Marble','#eee8e7',.34,r=>[[lathe([[.0001,.34],[r,.34],[r+.02,.32],[r,.28],[.0001,.28]],56),surf.marble],[lathe([[.12,.28],[.09,.16],[.2,.05],[.46,.02],[.46,0],[.0001,0]],40),brass]]],
 ['Pink scallop','#f2a3b4',.36,r=>[[(()=>{const g=lathe([[.0001,.36],[r,.36],[r+.05,.4],[r+.07,.36],[r+.06,.22],[r+.03,.22],[r,.32],[.0001,.3]],96),p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)<.25&&Math.hypot(p.getX(i),p.getZ(i))>r)p.setY(i,.25-.07*Math.abs(Math.sin(Math.atan2(p.getZ(i),p.getX(i))*9)));g.computeVertexNormals();return g})(),phy({color:'#f6b3bf',roughness:.25,clearcoat:.7,side:2})],[lathe([[.13,.3],[.1,.18],[.2,.06],[.5,.02],[.5,0],[.0001,0]],40),phy({color:'#f6b3bf',roughness:.25,clearcoat:.7})]]],
 ['Gold board','#d9a94a',.05,r=>[[lathe([[.0001,.05],[r+.06,.05],[r+.08,.03],[r+.06,0],[.0001,0]],64),std({color:'#e6bb62',metalness:.9,roughness:.32})]]],
 ['Wood slice','#a87242',.13,r=>[[lathe([[.0001,.13],[r,.13],[r+.03,.11],[r+.02,.02],[r-.02,0],[.0001,0]],40),surf.oak]]],
 ['Glass','#d8ecef',.36,r=>[[lathe([[.0001,.36],[r,.36],[r+.03,.38],[r+.03,.34],[.14,.3],[.07,.18],[.16,.06],[.48,.02],[.48,0],[.0001,0]],56),phy({color:'#e6f4f4',transparent:true,opacity:.45,roughness:.04,clearcoat:1,metalness:.1})]]]];
function makeStand(k,tiers){const g=new THREE.Group(),S=STANDS[k];for(const[geo,m]of S[3](RAD[tiers-1][0]+.24))mesh(geo,m,0,0,0,g);return g}
