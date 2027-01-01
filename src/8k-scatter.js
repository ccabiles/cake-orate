/* ---------- small scattered details: they follow the shop's condition, its furniture and the real season ---------- */
// Everything in one area that shares a finish is joined into one mesh, so a whole floor of bits costs a draw call or two
const bitM=std({vertexColors:true,roughness:.85,side:2}),glossM=phy({vertexColors:true,roughness:.22,clearcoat:.5}),wireM=std({envMapIntensity:2,color:'#cfd4d8',metalness:.95,roughness:.28});
const P1=(g,c,...a)=>{g=g.applyMatrix4(at(...a));g=g.index?g.toNonIndexed():g;return paintGeo(g,c)};
const BIT={
  crumb:(x,y,z,s=1,c=['#d9a766','#c48d4c','#e8c28a'])=>P1(new THREE.IcosahedronGeometry(.0065*s,0),pick(c),x,y+.003*s,z,rnd(3),rnd(3),0,rnd(.7,1.4),rnd(.5,.9),rnd(.7,1.3)),
  strand:(x,y,z,s=1)=>P1(new THREE.CapsuleGeometry(.0032*s,.015*s,2,5),pick(['#ff7aa2','#ffd25e','#7fd0c0','#9fb8f5','#fffaf0','#c79be8']),x,y+.0035*s,z,Math.PI/2,0,rnd(6)),
  petal:(x,y,z,s=1,c=['#f9bfd0','#fbd3dc','#f3a6bb'])=>P1(petal(.018*s,.045*s,.2,.002),pick(c),x,y+.003,z,-Math.PI/2+rnd(-.15,.15),0,rnd(6)),
  leaf:(x,y,z,s=1,c=['#d9702a','#c34e22','#e3a33a','#a9692c'])=>P1(leafGeo(.03*s,.085*s),pick(c),x,y-.006,z,rnd(-.15,.15),rnd(6),rnd(-.2,.2)),
  stone:(x,y,z,s=1,c=['#a79e96','#8f867f','#bdb3a8'])=>P1(new THREE.IcosahedronGeometry(.018*s,1),pick(c),x,y+.006*s,z,rnd(3),rnd(6),0,rnd(.8,1.4),rnd(.5,.8),rnd(.7,1.2)),
  chip:(x,y,z,s=1,c=['#e6d9c8','#d7c6b1','#f1e7da'])=>P1(new THREE.CylinderGeometry(.03*s,.026*s,.007,pick([4,5,6])),pick(c),x,y+.005,z,rnd(-.12,.12),rnd(6),rnd(-.12,.12),rnd(.6,1.3),1,rnd(.6,1.3)),
  paper:(x,y,z,s=1,c=['#f4ecdc','#e6dcc4','#f3d6d9'])=>{const g=new THREE.IcosahedronGeometry(.045*s,2),p=g.attributes.position,q=rnd(9);for(let i=0;i<p.count;i++){const a=p.getX(i)*90,b=p.getY(i)*80,d=p.getZ(i)*85,k=1+.17*Math.sin(a+q)*Math.cos(b-q)+.1*Math.sin(d*1.7+a);p.setXYZ(i,p.getX(i)*k,p.getY(i)*k*.85,p.getZ(i)*k)}g.computeVertexNormals();return P1(g,pick(c),x,y+.036*s,z,rnd(3),rnd(6),0)},
  tuft:(x,y,z,s=1)=>merge(Array.from({length:9},()=>P1(new THREE.ConeGeometry(.006*s,rnd(.09,.2)*s,3),pick(['#6d9a4b','#86b05c','#587f3c']),x+rnd(-.03,.03)*s,y+.06*s,z+rnd(-.03,.03)*s,rnd(-.35,.35),rnd(6),rnd(-.35,.35)))),
  snow:(x,y,z,s=1)=>P1(new THREE.SphereGeometry(.1*s,16,8),'#f7fbff',x,y-.004,z,0,rnd(6),0,rnd(1.1,2),rnd(.16,.3),rnd(.7,1.1)),
  daisy:(x,y,z)=>merge([P1(new THREE.CylinderGeometry(.002,.002,.09,4),'#6d9a4b',x,y+.045,z),...Array.from({length:6},(_,i)=>P1(petal(.009,.02,.1,.001),'#fffaf0',x+Math.cos(i*TAU/6)*.008,y+.092,z+Math.sin(i*TAU/6)*.008,-Math.PI/2,0,-i*TAU/6-Math.PI/2)),P1(new THREE.SphereGeometry(.007,8,6),'#ffc93c',x,y+.095,z)])};
const many=(n,f)=>Array.from({length:n},f).filter(Boolean),pile=(l,m,par,sh)=>{if(!l.length)return;const o=new THREE.Mesh(merge(l),m);o.castShadow=!!sh;o.receiveShadow=true;o.raycast=()=>{};par.add(o);return o};
const flourT=textTex(256,256,g=>{for(let i=0;i<15;i++){const x=rnd(70,186),y=rnd(70,186),r=rnd(18,64),l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,`rgba(255,252,244,${rnd(.16,.4)})`);l.addColorStop(1,'rgba(255,252,244,0)');g.fillStyle=l;g.fillRect(0,0,256,256)}for(let i=0;i<900;i++){const a=rnd(TAU),r=120*Math.sqrt(rnd());g.fillStyle=`rgba(255,253,247,${rnd(.15,.75)})`;const s=rnd(.5,2);g.fillRect(128+Math.cos(a)*r,128+Math.sin(a)*r,s,s)}});flourT.redraw();
const webT=textTex(256,256,g=>{g.strokeStyle='rgba(255,253,249,.95)';g.lineWidth=3.2;const R=[];for(let i=0;i<7;i++){const a=i/6*Math.PI/2,r=rnd(190,250);R.push([a,r]);g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*r,Math.sin(a)*r);g.stroke()}for(let k=1;k<9;k++){g.beginPath();R.forEach(([a,r],i)=>{const q=r*k/9,x=Math.cos(a)*q,y=Math.sin(a)*q;if(!i)return g.moveTo(x,y);const b=(R[i-1][0]+a)/2,m=q*.88;g.quadraticCurveTo(Math.cos(b)*m,Math.sin(b)*m,x,y)});g.stroke()}});webT.redraw();
const flatten=m=>{m.raycast=()=>{};return m};
/* one group for each place; the street ones hide with the street, and the patio and upstairs with theirs */
const CAKEXZ=[0,BZ],PY=.003,SC={kit:new THREE.Group(),shop:new THREE.Group(),out:new THREE.Group(),patio:new THREE.Group(),up:new THREE.Group()};shop.add(SC.kit,SC.shop);street.add(SC.out);patioG.add(SC.patio);upG.add(SC.up);let scK='';
const clearG=g=>{g.traverse(o=>o.geometry?.dispose());g.clear();};
// the middle of the worktop belongs to the cake
const benchXZ=()=>{for(let i=0;i<30;i++){const x=rnd(-1.9,1.9),z=rnd(-3.28,-2.56);if(Math.hypot(x-CAKEXZ[0],z-CAKEXZ[1])>.42)return[x,z]}return[1.5,-2.7]};
function bench(season){const G=SC.kit,y=BY+.001,l=[],e=[];for(const[x,z,s]of[[-.72,-2.72,.62],[.95,-2.78,.55],[1.5,-3.1,.5]])flatten(decal(flourT,s,s*.8,x,y,z,-Math.PI/2,0,G,.9)).rotation.z=rnd(6);
  for(const[cx,cz,n]of[[-.72,-2.7,16],[.98,-2.76,18],[1.35,-2.66,9]])for(let i=0;i<n;i++){const a=rnd(TAU),r=.17*Math.sqrt(rnd());l.push(BIT.crumb(cx+Math.cos(a)*r,y,cz+Math.sin(a)*r,rnd(.6,1.3)))}
  for(let i=0;i<26;i++){const[x,z]=i<16?[1.18+rnd(-.14,.14),-2.72+rnd(-.1,.1)]:benchXZ();e.push(BIT.strand(x,y,z))}
  // two egg shells, a wooden spoon and a whisk
  for(const[x,z,r,t]of[[-.9,-2.62,.4,.35],[-.82,-2.585,2.5,-.3]])e.push(P1(new THREE.SphereGeometry(.026,18,10,0,TAU,0,Math.PI*.52),'#f3d9bd',x,y+.021,z,Math.PI-.3+t,r,0,1,1.25,1));
  const wood='#c79058';e.push(P1(new THREE.CapsuleGeometry(.0065,.2,3,8),wood,1.1,y+.011,-2.62,0,-.25,Math.PI/2),P1(new THREE.SphereGeometry(.027,16,10),wood,1.1-.122*Math.cos(.25),y+.012,-2.62-.122*Math.sin(.25),0,-.25,0,1.35,.36,.9));
  const w=new THREE.Group();w.position.set(-1.45,y+.03,-2.68);w.rotation.y=.5;G.add(w);flatten(mesh(new THREE.CapsuleGeometry(.0095,.1,3,10).rotateZ(Math.PI/2),shineRed,.1,-.016,0,w));for(let k=0;k<4;k++){const c=new THREE.CatmullRomCurve3([V3(.05,0,0),V3(-.03,.024,0),V3(-.095,.028,0),V3(-.125,0,0),V3(-.095,-.028,0),V3(-.03,-.024,0),V3(.05,0,0)]),q=flatten(mesh(new THREE.TubeGeometry(c,30,.0016,5),wireM,0,0,0,w));q.rotation.x=k*Math.PI/4}
  for(let i=0;i<22;i++)l.push(BIT.crumb(rnd(-1.6,1.9),.001,rnd(-2.35,-1.5),1.6,['#fffaf0','#e8c28a']));
  if(season==='autumn'||season==='winter')for(let i=0;i<3;i++){const a=i*2;e.push(P1(new THREE.CapsuleGeometry(.007,.07,3,8),'#8a4a22',1.62+Math.cos(a)*.01,y+.008+i*.006,-2.84+i*.014,0,a*.12,Math.PI/2))}
  if(season==='spring'||season==='summer')for(let i=0;i<7;i++)l.push(BIT.petal(1.62+rnd(-.09,.09),y,-2.84+rnd(-.07,.07)));
  pile(l,bitM,G);pile(e,glossM,G,true)}
const shineRed=phy({color:'#d8567c',roughness:.3,clearcoat:.6});
// what lands around the cake you are working on. It keeps clear of the stand, however big the cake gets
const nearG=new THREE.Group();nearG.position.set(0,BY+.001,BZ);SC.kit.add(nearG);let nearK='';
function stepNear(){if(!cake||station!=='kitchen')return;const s=cake.spec,k=s.tiers+'|'+s.size+'|'+scK;if(k===nearK)return;nearK=k;clearG(nearG);SC.kit.add(nearG);const R=(RAD[s.tiers-1][0]+.24)*KS(),c=calendar().season;seeded(81,()=>{const l=[],e=[],ring=(a0,a1,d)=>{const a=rnd(a0,a1),r=R+.008+d*rnd()**1.6;return[Math.cos(a)*r,0,Math.sin(a)*r]};
  for(const[a,d,z]of[[2.5,.1,.3],[.35,.12,.26],[5.4,.1,.22]])flatten(decal(flourT,z,z*.75,Math.cos(a)*(R+d),0,Math.sin(a)*(R+d),-Math.PI/2,0,nearG,.95)).rotation.z=rnd(6);
  for(let i=0;i<46;i++)l.push(BIT.crumb(...ring(0,TAU,.16),rnd(.35,.8)));for(let i=0;i<13;i++)l.push(BIT.crumb(...ring(1.9,2.5,.05),rnd(.5,1)));for(let i=0;i<26;i++)e.push(BIT.strand(...ring(.5,1.5,.13),.72));for(let i=0;i<9;i++)e.push(BIT.strand(...ring(3,4,.15),.72));
  if(c==='spring'||c==='summer')for(let i=0;i<5;i++)l.push(BIT.petal(...ring(3.4,4.2,.1),.7));
  // a wooden spoon resting at the front left
  const a=2.28,r=R+.085,x=Math.cos(a)*r,z=Math.sin(a)*r,t=-a-Math.PI/2,wd='#c98f55',hx=Math.cos(t)*.085,hz=-Math.sin(t)*.085;e.push(P1(new THREE.CapsuleGeometry(.0052,.16,4,10),wd,x,.008,z,0,t,Math.PI/2),P1(new THREE.SphereGeometry(.019,18,12),wd,x+hx*1.1,.009,z+hz*1.1,0,t,0,1.35,.4,.95),P1(new THREE.SphereGeometry(.0135,16,10),'#fbe3e6',x+hx*1.1,.0135,z+hz*1.1,0,t,0,1.3,.35,.9));
  pile(l,bitM,nearG);pile(e,glossM,nearG,true)})}
function floorBits(c){const G=SC.shop,l=[],e=[],x0=S.up.room?-3.75:-2.08,bad=!S.up.walls,dirty=!S.up.floor,edge=()=>{const r=rnd();return r<.4?[x0+rnd(.02,.3),rnd(.9,4.9)]:r<.75?[3.85-rnd(.02,.3),rnd(.3,4.2)]:[rnd(x0,.8),5.25-rnd(.02,.22)]},open=()=>[rnd(x0+.2,3.5),rnd(.6,4.7)];
  if(bad){for(let i=0;i<46;i++)l.push(BIT.chip(...(([x,z])=>[x,.001,z])(edge()),rnd(.9,2.2)));for(const[x,z]of[[x0+.16,2.3],[3.8,3.2]])for(let i=0;i<14;i++)l.push(BIT.stone(x+rnd(-.14,.2)*(x>0?-1:1),.001,z+rnd(-.35,.35),rnd(.7,2),['#a8634c','#9a5743','#d7c6b1']));
    // cobwebs high in the corners, and paint curling off the walls
    for(const[x,z,r,s]of[[x0+.02,5.38,Math.PI,.75],[3.98,5.38,Math.PI,.9],[x0===-3.75?-3.98:-2.18,.9,Math.PI/2,.55]]){const m=flatten(decal(webT,s,s,0,0,0,0,0,G,.9));m.material.side=2;const sx=x>0?-1:1;if(r===Math.PI){m.position.set(x+sx*s*.5,RH-s*.5,z-.02);m.scale.x=sx}else{m.position.set(x,RH-s*.5,z+s*.5);m.rotation.y=Math.PI/2;m.scale.x=-1}}
    for(const[x,y,s,f]of[[1.17,2.33,.42,1],[-3.24,2.4,.55,1],[.64,2.4,.46,-1],[2.16,2.42,.5,1]]){const m=flatten(decal(webT,s,s,x+f*s/2,y-s/2+(x>2?.35:0),5.34,0,Math.PI,G,1));m.material.side=2;m.material.emissive.set('#8d8580');m.scale.x=f}
    for(const[x,y,z,ry,s]of[[3.96,2.25,1.9,-Math.PI/2,.34],[3.96,2.5,.7,-Math.PI/2,.26],[3.96,1.95,4.4,-Math.PI/2,.3]]){const g=new THREE.PlaneGeometry(s*.62,s,6,12),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=.5-p.getY(i)/s,w=1-.35*Math.abs(Math.sin(t*7+p.getX(i)*20));p.setXYZ(i,p.getX(i)*w,p.getY(i)+t*t*s*.32,t*t*s*.55+.006)}g.computeVertexNormals();l.push(P1(g,pick(['#f4e6da','#ead6c9']),x,y,z,0,ry,0))}}
  if(dirty){for(const[x,z]of[[1.95,4.1],[-1.55,1.25],[2.7,3.2],[.25,4.6],[-1.5,4],[.95,3.1]])l.push(BIT.paper(x,0,z,rnd(1.4,1.9)));for(let i=0;i<30;i++)l.push(BIT.crumb(...(([x,z])=>[x,.001,z])(open()),rnd(1.4,2.6),['#6d5a48','#8b7560','#4d4035']));
    for(const[x,z,r]of[[2.75,4.5,.6],[-.75,3.6,2]]){const can=new THREE.CylinderGeometry(.033,.033,.1,20);e.push(P1(can,'#8fb0a8',x,.034,z,0,r,Math.PI/2),P1(new THREE.CylinderGeometry(.0335,.0335,.04,20),'#c65a4a',x,.034,z,0,r,Math.PI/2))}
    for(let i=0;i<7;i++){const[x,z]=open();e.push(P1(new THREE.CylinderGeometry(.014,.016,.006,14),pick(['#c9a04a','#a33b3b','#77858c']),x,.004,z))}}
  else{for(let i=0;i<34;i++){const[x,z]=i<20?[rnd(-1.8,1.9),.5+rnd(.45)]:open();l.push(BIT.crumb(x,.001,z,rnd(1,1.7)))}for(let i=0;i<14;i++)e.push(BIT.strand(rnd(-1.6,1.9),.001,rnd(.5,1.4),1.3))}
  // things people bring in on their shoes, near the door
  if(!dirty)for(let i=0;i<12;i++){const x=1.6+rnd(-.55,.55),z=5.15-rnd(.9);l.push(c==='autumn'?BIT.leaf(x,.004,z,rnd(.8,1.1)):c==='winter'?null:BIT.petal(x,.001,z,1.1))}
  if(S.up.f_cloth&&!dirty)for(const i of spots(tablesN())){const[x,z,Z]=TABLES[i];if(Z)continue;for(let k=0;k<7;k++){const a=rnd(TAU),r=rnd(.42,.62);l.push(k<4?BIT.petal(x+Math.cos(a)*r,.001,z+Math.sin(a)*r,1.1):BIT.crumb(x+Math.cos(a)*r,.001,z+Math.sin(a)*r,1.5))}}
  // the counter: crumbs by the cakes, and folded napkins once the place is tidy
  for(let i=0;i<16;i++)l.push(BIT.crumb(rnd(-1.5,-.8)+(i%3?0:2.9),.951,rnd(-.25,.3)));
  // petals and paper confetti swept over from the tables
  if(!bad&&!dirty)for(let i=0;i<56;i++){const x=rnd(-1.9,3),z=rnd(2.1,4.9);l.push(i%2?BIT.petal(x,.001,z,rnd(1.6,2.3)):P1(new THREE.CircleGeometry(.02,10),pick(['#f48aa4','#ffd25e','#8fcdbf','#c3b0e4']),x,.0045,z,-Math.PI/2))}
  if(!bad&&!dirty)for(let i=0;i<7;i++)l.push(P1(new THREE.BoxGeometry(.11,.0035,.11),i%2?'#f6b9c8':'#fff6f0',-1.12,.953+i*.0037,.02,0,.25+(i%3)*.05,0));
  pile(l.filter(Boolean),bitM,G);pile(e,glossM,G)}
function streetBits(c){const G=SC.out,l=[],y=-.019,wall=()=>{const r=rnd();return r<.5?[rnd(-3.9,.9),5.62+rnd(.14)]:[rnd(2.3,7),5.62+rnd(.16)]},curb=()=>[rnd(-7,7),8.38+rnd(.14)],any=()=>[rnd(-6.5,6.5),rnd(5.8,8.4)];
  for(let i=0;i<46;i++){const[x,z]=i<30?curb():any();l.push(BIT.stone(x,y,z,rnd(.5,1.5)))}
  if(c!=='winter')for(let i=0;i<26;i++){const[x,z]=i<13?wall():curb();l.push(BIT.tuft(x,y,z,rnd(1,1.9)))}
  const n=S.up.x_sweep?.45:!S.up.front?1.5:1;for(let i=0;i<(c==='summer'?26:72)*n;i++){const[x,z]=i%3?any():i%2?curb():wall();l.push(c==='winter'?i<34?BIT.snow(...(i%2?[rnd(-7,7),y,8.42]:[wall()[0],y,5.66]),rnd(.8,2)):null:c==='autumn'?BIT.leaf(x,y+.006,z,rnd(1.3,2)):c==='spring'?BIT.petal(x,y,z,rnd(1.6,2.4)):BIT.leaf(x,y+.006,z,rnd(.7,1),['#6d9a4b','#86b05c']))}
  if(c==='spring'||c==='summer')for(let i=0;i<12;i++){const[x,z]=i%2?wall():curb();l.push(BIT.daisy(x,y,z))}
  if(!S.up.front&&!S.up.x_sweep)for(let i=0;i<9;i++)l.push(BIT.paper(rnd(-3.6,3.4),y,5.75+rnd(.3),rnd(.8,1.1)));
  pile(l.filter(Boolean),bitM,G)}
function floorsUp(c){const p=[],u=[];for(const[i,l]of[[1,p],[2,u]])for(const t of spots(tablesN())){const[x,z,Z]=TABLES[t];if(Z!==i)continue;for(let k=0;k<9;k++){const a=rnd(TAU),r=rnd(.42,.75),X=x+Math.cos(a)*r,Y=i===2?UPY+.004:PY,Zz=z+Math.sin(a)*r;l.push(k<5?BIT.crumb(X,Y,Zz,1.5):i===1&&c==='autumn'?BIT.leaf(X,Y+.004,Zz):i===1&&c==='winter'?null:BIT.petal(X,Y,Zz,1.1))}}pile(p.filter(Boolean),bitM,SC.patio);pile(u.filter(Boolean),bitM,SC.up)}
function applyScatter(){const c=calendar().season,u=S.up,k=[c,S.up.room,u.walls,u.floor,u.front,u.x_sweep,u.f_cloth,spots(tablesN()).join()].map(x=>x?x===1?1:x:0).join('|');if(k===scK)return;scK=k;for(const g in SC)clearG(SC[g]);seeded(77,()=>bench(c));seeded(78,()=>floorBits(c));seeded(79,()=>streetBits(c));seeded(80,()=>floorsUp(c))}
