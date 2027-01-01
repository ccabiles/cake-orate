/* ---------- the run-down shop: every fault is a group that a repair removes ---------- */
const ruin={};for(const k of['leak','rats','walls','floor','lights','front'])(k==='front'?frontG:shop).add(ruin[k]=new THREE.Group());
const decal=(t,w,h,x,y,z,rx,ry,par,op=1)=>{const m=mesh(new THREE.PlaneGeometry(w,h),std({map:t,transparent:true,opacity:op,roughness:.95,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),x,y,z,par,false);m.rotation.set(rx,ry,0);return m};
const grimeT=textTex(512,512,(g,w,h)=>{for(let i=0;i<40;i++){const x=rnd(w),y=rnd(h*.75),r=rnd(30,110),l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,`rgba(92,66,38,${rnd(.1,.3)})`);l.addColorStop(1,'rgba(92,66,38,0)');g.fillStyle=l;g.fillRect(0,0,w,h)}for(let i=0;i<26;i++){const x=rnd(w),y=rnd(h*.4),l=g.createLinearGradient(0,y,0,y+rnd(90,300));l.addColorStop(0,'rgba(74,52,30,.34)');l.addColorStop(1,'rgba(74,52,30,0)');g.fillStyle=l;g.fillRect(x,y,rnd(3,16),300)}});grimeT.redraw();
function holeTex(){const t=textTex(512,512,(g,w,h)=>{const P=[];let n=15;for(let i=0;i<n;i++){const a=i/n*TAU,r=rnd(95,165);P.push([256+Math.cos(a)*r,256+Math.sin(a)*r*.85])}const path=s=>{g.beginPath();P.forEach(([x,y],i)=>{const X=256+(x-256)*s,Y=256+(y-256)*s;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.closePath()};
  g.strokeStyle='#4a3628';for(let i=0;i<9;i++){let[x,y]=pick(P),a=Math.atan2(y-256,x-256);g.lineWidth=rnd(1.5,4);g.beginPath();g.moveTo(x,y);for(let k=0;k<7;k++){a+=rnd(-.7,.7);x+=Math.cos(a)*rnd(8,24);y+=Math.sin(a)*rnd(8,24);g.lineTo(x,y)}g.stroke()}
  path(1.08);g.fillStyle='#e6d9c8';g.fill();path(1);g.save();g.clip();fill(g,'#6e4a3c',w,h);for(let j=0;j<18;j++)for(let i=-1;i<9;i++){g.fillStyle=pick(['#a8634c','#9a5743','#b57058']);g.fillRect(i*62+(j%2)*31+3,j*29+3,56,23)}const l=g.createRadialGradient(256,270,40,256,256,170);l.addColorStop(0,'rgba(20,10,8,.45)');l.addColorStop(1,'rgba(20,10,8,.05)');g.fillStyle=l;g.fillRect(0,0,w,h);g.restore();path(1);g.strokeStyle='rgba(40,22,14,.7)';g.lineWidth=7;g.stroke()});t.redraw();return t}
const partition=new THREE.Group();shop.add(partition);box(.1,RH,4.7,wallM,-2.25,RH/2,3.05,partition,false);box(.12,.95,4.7,wains,-2.25,.475,3.05,partition,false);
{const hs=[holeTex(),holeTex(),holeTex()],W=ruin.walls;
 decal(hs[0],1.3,1.3,-2.19,1.85,2.3,0,Math.PI/2,W);decal(hs[1],.8,.8,-2.19,.9,3.9,0,Math.PI/2,W);decal(grimeT,4.6,RH,-2.185,RH/2,3.05,0,Math.PI/2,W);decal(hs[2],1.2,1.2,RX-.005,1.5,3.2,0,-Math.PI/2,W);decal(grimeT,RZ-RB,RH,RX-.008,RH/2,1,0,-Math.PI/2,W);decal(grimeT,RZ-RB,RH,-RX+.008,RH/2,1,0,Math.PI/2,W);decal(hs[1],1,1,3.1,1.7,RZ-.006,0,Math.PI,W);decal(grimeT,8,RH,0,RH/2,RZ-.01,0,Math.PI,W);decal(grimeT,8,RH,0,RH/2,RB+.012,0,0,W,.35);decal(hs[0],.7,.7,1.05,1.55,RB+.014,0,0,W)}
/* leak: stain, falling drops, bucket and puddle */
const LK=[.55,2.05],dropM=phy({color:'#b9dcea',roughness:.05,transparent:true,opacity:.8}),drops=[0,1,2].map(i=>{const m=mesh(sph(.012,8,8),dropM,LK[0],2.9,LK[1],ruin.leak,false);m.scale.y=1.7;m.ph=i/3;return m});
{const L=ruin.leak,st=textTex(256,256,(g)=>{for(const[r,a]of[[120,.22],[92,.25],[55,.3]]){const l=g.createRadialGradient(128,128,r*.55,128,128,r);l.addColorStop(0,`rgba(122,84,40,${a*.6})`);l.addColorStop(.85,`rgba(104,66,28,${a*1.6})`);l.addColorStop(1,'rgba(104,66,28,0)');g.fillStyle=l;g.beginPath();g.arc(128,128,r,0,TAU);g.fill()}});st.redraw();decal(st,1.7,1.5,LK[0],RH-.01,LK[1],Math.PI/2,0,L);
 const b=mesh(lathe([[.0001,.01],[.1,.01],[.14,.24],[.147,.24],[.105,0],[.0001,0]],28),std({color:'#9aa5aa',metalness:.8,roughness:.45}),LK[0],0,LK[1],L);const wt=mesh(new THREE.CircleGeometry(.128,24).rotateX(-Math.PI/2),phy({color:'#6d8f98',roughness:.04}),0,.17,0,b,false);
 const pd=mesh(new THREE.CircleGeometry(.36,30).rotateX(-Math.PI/2),phy({color:'#8fa9ad',roughness:.03,transparent:true,opacity:.42}),LK[0]-.12,.008,LK[1]+.1,L,false);pd.scale.z=.7}
/* floor: cracked and missing tiles, dirt */
{const t=textTex(1024,1024,(g,w,h)=>{for(let i=0;i<60;i++){const x=rnd(w),y=rnd(h),r=rnd(40,170),l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,`rgba(70,50,34,${rnd(.1,.3)})`);l.addColorStop(1,'rgba(70,50,34,0)');g.fillStyle=l;g.fillRect(0,0,w,h)}
  for(let i=0;i<13;i++){const x=(rnd(20)|0)*51,y=(rnd(17)|0)*58;g.fillStyle='#5d4a3e';g.fillRect(x,y,51,58);speck(g,1,1,0,[],0,0);for(let k=0;k<30;k++){g.fillStyle=pick(['#75604f','#4b3a30','#8b7764']);g.fillRect(x+rnd(46),y+rnd(52),rnd(2,7),rnd(2,7))}}
  g.strokeStyle='rgba(50,32,24,.75)';for(let i=0;i<26;i++){let x=rnd(w),y=rnd(h),a=rnd(TAU);g.lineWidth=rnd(1,3);g.beginPath();g.moveTo(x,y);for(let k=0;k<9;k++){a+=rnd(-.6,.6);x+=Math.cos(a)*22;y+=Math.sin(a)*22;g.lineTo(x,y)}g.stroke()}});t.redraw();decal(t,8,RZ-RB,0,.004,(RZ+RB)/2,-Math.PI/2,0,ruin.floor)}
/* windows boarded up, dusty glass */
{const o=std({color:'#c9b8a4',map:oakT,roughness:.9});for(const[x,y,r,l]of[[-1.25,1.25,.13,1.6],[-1.2,1.75,-.1,1.65],[-2.6,1.5,.22,1.5]])for(const z of[RZ-.05,RZ+.22]){const b=box(l,.16,.03,o,x,y,z,ruin.front);b.rotation.z=r}
 decal(grimeT,4,1.85,-1.3,1.53,RZ+.12,0,0,ruin.front,.75);for(const[x,w]of[[-3.65,.8],[3.05,1.9]])decal(grimeT,w,RH,x,RH/2,RZ+.172,0,0,ruin.front);const h=holeTex();decal(h,1,1,3.1,1.2,RZ+.175,0,0,ruin.front);decal(grimeT,7.7,.72,0,2.97,RZ+.228,0,0,ruin.front,.9)}
/* rats */
const RATS=[];{const fur=std({color:'#6f625c',roughness:.95}),pk=std({color:'#e0a29b',roughness:.6}),eye=phy({color:'#120c0a',roughness:.1});
 for(let i=0;i<3;i++){const g=new THREE.Group();ruin.rats.add(g);const b=mesh(sph(.06,18,14),fur,0,.055,0,g);b.scale.set(.78,.82,1.5);const h=mesh(sph(.036,16,12),fur,0,.06,.1,g);h.scale.set(.85,.85,1.35);mesh(sph(.008,8,6),pk,0,.06,.15,g);for(const s of[-1,1]){const e=mesh(sph(.018,12,8),pk,s*.026,.092,.082,g);e.scale.z=.35;mesh(sph(.0055,8,6),eye,s*.02,.072,.125,g);for(const z of[-.05,.05])mesh(sph(.012,8,6),pk,s*.035,.01,z,g)}
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0,.045,-.08),V3(.03,.02,-.15),V3(-.02,.012,-.22),V3(.03,.015,-.29)]),18,.0055,6),pk,0,0,0,g);
  g.userData={x:rnd(-1.5,2),z:rnd(1,4),wait:rnd(3),hide:0};g.position.set(g.userData.x,0,g.userData.z);g.scale.setScalar(1.15);RATS.push(g)}}
let fl=1;function stepRuin(dt,t){
  if(ruin.leak.visible)for(const d of drops){const k=(t*.62+d.ph)%1;if(k<(d.k||0)&&station!=='kitchen'&&Math.random()<.5)A.plink?.();d.k=k;d.position.y=2.95-2.75*k*k;d.visible=k>.02}
  if(ruin.rats.visible)for(const r of RATS){const u=r.userData;if(u.hide>0){u.hide-=dt;r.visible=false;if(u.hide<=0){r.position.set(3.7,0,rnd(1,4));r.visible=true}continue}if(u.wait>0){u.wait-=dt;r.rotation.x=Math.sin(t*9)*.03;if(u.wait<=0){u.x=rnd(-1.7,3);u.z=rnd(.75,4.6);if(u.run){u.x=3.9}}}else{const dx=u.x-r.position.x,dz=u.z-r.position.z,d=Math.hypot(dx,dz),s=(u.run?3.4:1.5)*dt;if(d<s){if(u.run){u.run=0;u.hide=rnd(8,16)}u.wait=rnd(.6,3.5)}else{r.position.x+=dx/d*s;r.position.z+=dz/d*s;r.rotation.y=turn(r.rotation.y,Math.atan2(dx,dz),1-Math.exp(-dt*12));r.position.y=Math.abs(Math.sin(t*26))*.008}}}
  fl=ruin.lights.visible?(Math.sin(t*3.1)+Math.sin(t*7.7)>1.25?.25:1):1;if(S){const L=OPT.light[S.style.light][3].lamp;lamps[0].intensity=ruin.lights.visible?L*.45:L;lamps[1].intensity=(ruin.lights.visible?.7:1)*L*fl}}
/* ---------- growth: levels, unlocks, repairs, upgrades, skills ---------- */
// Twenty levels. Each needs a little more experience than the last, and a few cakes sold while on that level.
const TOP=20,needXP=n=>(n-1)*(60+12*(n-2)),oldLevel=x=>{let n=1;while(n<20&&x>=Math.round(40*Math.pow(n,1.6)/5)*5)n++;return n};
// [cakes to sell before leaving the level, which cakes count, wording]
const GOAL=n=>({1:[5,b=>b.layers===1&&b.tiers===1,'one-layer'],2:[5,b=>b.layers>1,'two-layer'],6:[5,b=>b.tiers>1,'two-tier'],8:[5,b=>b.layers>2,'three-layer'],13:[5,b=>b.tiers>2,'three-tier']})[n]||[Math.min(12,4+Math.ceil(n/2)),()=>true,''];
const goalText=n=>{const g=GOAL(n);return`Sell your ${g[2]?g[2]+' ':''}cakes to ${g[0]} customers`};
// what opens at each level: [level, group, key, name, level it opened at before there were 20]
const OPENS=[[2,'layers',2,'a second sponge layer',2],[2,'tool','drip','drips',2],[2,'item','raspberry','raspberries',2],
 [3,'shape','square','square cakes',2],[3,'item','star','star piping',2],[3,'style','comb','the combed finish',2],[3,'item','cookie','cookies',2],
 [4,'frost','whipped','whipped frosting',2],[4,'flavor',2,'strawberry sponge',2],[4,'item','blueberry','blueberries',2],[4,'more','judge','visits from the cake judge',3],
 [5,'shape','heart','heart cakes',3],[5,'item','daisy','daisies',3],[5,'item','lemon','lemon slices',3],
 [6,'tiers',2,'two tiers',3],[6,'stand',1,'the pink scallop stand',2],
 [7,'tool','write','icing messages',3],[7,'item','mint','mint leaves',3],[7,'item','coco','coconut',2],
 [8,'layers',3,'a third sponge layer',3],[8,'item','pearls','pearls',3],
 [9,'style','ombre','the ombré finish',3],[9,'item','rope','rope piping',3],
 [10,'size',2,'large cakes',4],[10,'flavor',3,'red velvet sponge',4],
 [11,'item','rose','roses',4],[12,'frost','fondant','fondant',4],[12,'item','curl','chocolate curls',3],
 [13,'tiers',3,'three tiers',5],[14,'item','macaron','macarons',4],[14,'flavor',4,'lemon sponge',3],
 [15,'frost','ganache','glossy ganache',5],[15,'stand',3,'the wood slice stand',3],[16,'item','leafp','ruffle piping',4],
 [17,'flavor',5,'matcha sponge',5],[17,'more','rival','rival cake shops, once your shop is repaired and the dining room is open',7],
 [18,'stand',4,'the glass stand',5],[19,'item','gold','gold leaf',5],[20,'item','crown','the gold crown, for the finest cakes in town',99]];
const LV={};for(const[l,g,k,,o]of OPENS)(LV[g]??={})[k]=[l,o];
// 0 when open, otherwise the level it opens at. S.keep is the level a shop had under the old, shorter climb, so nothing it had gets locked again
const lock=(g,k)=>{const e=LV[g]?.[k];return!e||S.lv>=e[0]||(S.keep||0)>=e[1]?0:e[0]};
const canMake=t=>t==='floral'?!lock('item','daisy')||!lock('item','rose'):t==='elegant'?!lock('item','pearls')||!lock('item','gold'):t==='tall'?!lock('tiers',2):true;
const upLock=u=>S.lv>=u[4]||(S.keep||0)>=u[6]?0:u[4];
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const newsOf=n=>{const a=OPENS.filter(x=>x[0]===n).map(x=>x[3]),u=UPS.filter(x=>x[4]===n).map(x=>x[1].toLowerCase());return[a.length?'New: '+list(a)+'.':'',u.length?'Upgrades you can buy: '+list(u)+'.':''].filter(Boolean).join(' ')};
// [id, name, what it does, cost, level, needs]
const UPS=[['leak','Mend the leaking roof','No more drips in the shop',15,1,null,1],['rats','Catch the rats','Seals the holes they come through',25,1,null,1],['case2','Second cake place','Show two cakes at once',20,2,null,1],['walls','Plaster the walls','Covers the holes. You can then choose a wall style',35,2,null,1],['lights','Fix the lights','No more flickering',25,3,null,2],['floor','Repair the floor','You can then choose a floor style',45,4,null,2],['case3','Third cake place','Show three cakes at once',45,4,'case2',2],['front','Restore the shop front','Takes the boards off. You can then choose front and awning colors',70,5,null,2],
  ['table1','First table for two','Guests can eat in, and couples come on dates',80,5,null,3],['case6','Full display case','Six places behind glass',130,7,'case3',3],['table2','Second table','Room for more guests',110,10,'table1',4],['deliv','Delivery bike','Phone orders come in, and pay a little extra',120,8,null,4],['party','Party service','Groups come to celebrate, and birthdays need candles',100,9,'table1',4],['room','Open up the dining room','Takes out the old wall for a bigger shop',300,14,'table2',5],['table3','Third table','In the new dining room',150,15,'room',6],['table4','Fourth table','In the new dining room',180,16,'table3',6]];
const SKILLS=[['charm','Charm','Guests wait 30% longer'],['trade','Good trader','Prices rise by 6%'],['fame','Word of mouth','Popularity grows 25% faster'],['thrift','Thrifty baker','Ingredients cost 15% less']];
const FAULTS=['leak','rats','walls','lights','floor','front'];
const condition=()=>FAULTS.filter(k=>S.up[k]).length/FAULTS.length,sk=k=>S.skill[k]||0,tablesN=()=>[1,2,3,4].filter(n=>S.up['table'+n]).length,capN=()=>S.up.case6?6:S.up.case3?3:S.up.case2?2:1;
function applyGrowth(){for(const k of FAULTS)ruin[k].visible=!S.up[k];partition.visible=!S.up.room;ruin.walls.children.forEach((m,i)=>{if(i<3)m.visible=!S.up.room});S.style.seats=tablesN();const n=capN();
  steps[1].visible=n>3;steps[0].scale.x=n>1?1:.3;glassG.userData.on=n>3;glassG.visible=n>3&&!!OPT.display[S.style.display][3].glass;awn.visible=!!S.up.front&&!!OPT.awning[S.style.awning][3];signM.rotation.z=S.up.front?0:-.045;signM.position.y=S.up.front?2.97:2.93;patch.visible=!!S.up.front;
  facM.map=S.up.front?null:grime2;facM.needsUpdate=true}
const grime2=tex(256,256,(g,w,h)=>{fill(g,'#d8cbbd',w,h);speck(g,w,h,120,['#b8a48f','#f6eee2','#a5907c'],2,12)},1,1);
