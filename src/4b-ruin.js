/* ---------- the run-down shop: every fault is a group that a repair removes ---------- */
const ruin={};for(const k of['leak','rats','walls','floor','lights','front','roach','flies'])(k==='front'?frontG:shop).add(ruin[k]=new THREE.Group());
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
/* cockroaches: on the floor, and one that likes the counter */
const ROACH=[],FLIES=[],bugTop=()=>.957;{const sh=phy({color:'#5b2a14',roughness:.22,clearcoat:.8}),dk=std({color:'#2c140a',roughness:.5}),leg=new THREE.BoxGeometry(.05,.004,.005),hair=new THREE.BoxGeometry(.055,.0025,.0025);
 for(let i=0;i<5;i++){const g=new THREE.Group();ruin.roach.add(g);const b=mesh(sph(.032,16,10),sh,0,.014,0,g);b.scale.set(.72,.42,1.35);const h=mesh(sph(.015,10,8),dk,0,.013,.045,g);h.scale.set(1.1,.7,.8);mesh(new THREE.BoxGeometry(.002,.003,.055),dk,0,.0275,-.012,g);g.legs=[];for(const s of[-1,1]){for(let k=0;k<3;k++){const l=mesh(leg,dk,s*.034,.008,.022-k*.022,g);l.rotation.y=s*(k-1)*.55;l.rotation.z=-s*.2;l.userData.y=l.rotation.y;g.legs.push(l)}const a=mesh(hair,dk,s*.02,.022,.078,g);a.rotation.y=s*1.15;a.rotation.z=s*.1}
  const up=i>3;g.userData={up,wait:rnd(2),hide:0,x:up?-1:rnd(-1.5,2),z:up?.25:rnd(.9,3.6)};g.position.set(g.userData.x,up?bugTop():0,g.userData.z);g.scale.setScalar(up?.85:1.35);ROACH.push(g)}
 const body=phy({color:'#23262b',roughness:.25,clearcoat:.7}),red=std({color:'#7c1f16',roughness:.4}),wing=new THREE.MeshBasicMaterial({color:'#eef6ff',transparent:true,opacity:.5,side:2,depthWrite:false}),wg=new THREE.CircleGeometry(.014,12);wg.scale(.6,1.25,1);wg.rotateX(-Math.PI/2);wg.translate(0,0,-.014);
 for(let i=0;i<6;i++){const g=new THREE.Group();ruin.flies.add(g);const b=mesh(sph(.011,12,9),body,0,0,-.004,g);b.scale.z=1.35;mesh(sph(.0075,10,8),body,0,.002,.013,g);for(const s of[-1,1]){mesh(sph(.0048,8,6),red,s*.005,.004,.017,g);const w=new THREE.Mesh(wg,wing);w.position.set(s*.005,.009,0);w.rotation.y=-s*.7;g.add(w);(g.wings??=[]).push([w,s])}
  // most of them circle the cakes, and two stay near the lamp and the guests
  g.userData={i,ph:rnd(99),off:0,c:i<4?[[-.35,1.32,.05],[.35,1.36,.1],[0,1.42,.25],[.1,1.3,.3]][i]:[[-.9,1.95,1.2],[1.1,1.85,1.5]][i-4]};g.scale.setScalar(1.25);FLIES.push(g)}}
const scurry=g=>{g.userData.run=1;g.userData.wait=.01};
function stepBugs(dt,t){
  if(ruin.roach.visible)for(const r of ROACH){const u=r.userData;if(u.hide>0){u.hide-=dt;r.visible=false;if(u.hide<=0){r.position.set(u.up?-1.75:rnd()<.5?-1.9:3.7,r.position.y,u.up?.25:rnd(1,3.6));r.visible=true}continue}if(u.wait>0){u.wait-=dt;if(u.wait<=0){const e=u.run;u.x=u.up?(e?-1.9:rnd(-1.6,S.up.glass?-.85:.9)):e?(r.position.x>1?3.8:-2):rnd(-1.7,2.8);u.z=u.up?rnd(.21,.3):rnd(.8,4)}}else{const dx=u.x-r.position.x,dz=u.z-r.position.z,d=Math.hypot(dx,dz),s=(u.run?3:1.05)*dt;if(d<s){if(u.run){u.run=0;u.hide=rnd(7,15)}u.wait=rnd(.4,3)}else{r.position.x+=dx/d*s;r.position.z+=dz/d*s;r.rotation.y=turn(r.rotation.y,Math.atan2(dx,dz)+Math.sin(t*5+u.x)*.25,1-Math.exp(-dt*14));r.legs.forEach((l,k)=>l.rotation.y=l.userData.y+Math.sin(t*46+k*2)*.35)}}}
  if(ruin.flies.visible)for(const g of FLIES){const u=g.userData,q=t*(.55+u.i*.06)+u.ph,c=u.c,R=u.i<4?.34:.55;if(u.off>0)u.off-=dt;const far=clamp(u.off>0?u.off>7?8-u.off:u.off:0)*1.6,x=c[0]+R*Math.sin(q*1.9)+.05*Math.sin(t*9.3+u.ph),y=c[1]+(u.i<4&&S.up.glass?.27:0)+.13*Math.sin(q*2.7+1)+.03*Math.sin(t*12+u.ph)+far,z=c[2]+R*.6*Math.cos(q*1.4)+.05*Math.cos(t*8.1+u.ph);g.rotation.y=Math.atan2(x-g.position.x,z-g.position.z);g.position.set(x,y,z);for(const[w,s]of g.wings)w.rotation.z=s*(.25+.75*Math.abs(Math.sin(t*70+u.ph)))}}
let fl=1;function stepRuin(dt,t){stepBugs(dt,t);
  if(ruin.leak.visible)for(const d of drops){const k=(t*.62+d.ph)%1;if(k<(d.k||0)&&station!=='kitchen'&&Math.random()<.5)A.plink?.();d.k=k;d.position.y=2.95-2.75*k*k;d.visible=k>.02}
  if(ruin.rats.visible)for(const r of RATS){const u=r.userData;if(u.hide>0){u.hide-=dt;r.visible=false;if(u.hide<=0){r.position.set(3.7,0,rnd(1,4));r.visible=true}continue}if(u.wait>0){u.wait-=dt;r.rotation.x=Math.sin(t*9)*.03;if(u.wait<=0){u.x=rnd(-1.7,3);u.z=rnd(.75,4.6);if(u.run){u.x=3.9}}}else{const dx=u.x-r.position.x,dz=u.z-r.position.z,d=Math.hypot(dx,dz),s=(u.run?3.4:1.5)*dt;if(d<s){if(u.run){u.run=0;u.hide=rnd(8,16)}u.wait=rnd(.6,3.5)}else{r.position.x+=dx/d*s;r.position.z+=dz/d*s;r.rotation.y=turn(r.rotation.y,Math.atan2(dx,dz),1-Math.exp(-dt*12));r.position.y=Math.abs(Math.sin(t*26))*.008}}}
  fl=ruin.lights.visible?(Math.sin(t*3.1)+Math.sin(t*7.7)>1.25?.25:1):1;if(S){const L=now.lamp;lamps[0].intensity=ruin.lights.visible?L*.45:L;lamps[1].intensity=(ruin.lights.visible?.7:1)*L*fl}}
/* ---------- growth: levels, unlocks, repairs, upgrades, skills ---------- */
// Twenty levels. Each needs a little more experience than the last, and a few cakes sold while on that level.
const TOP=20,needXP=n=>(n-1)*(60+12*(n-2)),oldLevel=x=>{let n=1;while(n<20&&x>=Math.round(40*Math.pow(n,1.6)/5)*5)n++;return n};
// whole cakes' worth to sell before leaving each level (a slice is an eighth), and which cakes count at some of them
const CAKES=[5,5,6,6,7,7,8,8,8,9,9,9,10,10,10,11,11,12,12],ONLY={1:[b=>b.layers===1&&b.tiers===1,'one-layer'],2:[b=>b.layers>1,'two-layer'],6:[b=>b.tiers>1,'two-tier'],8:[b=>b.layers>2,'three-layer'],4:[b=>b.flavor===2,'strawberry sponge'],10:[b=>b.flavor===3,'red velvet'],13:[b=>b.tiers>2,'three-tier'],14:[b=>b.flavor===4,'lemon sponge'],17:[b=>b.flavor===5,'matcha']};
const GOAL=n=>[CAKES[n-1]||12,...(ONLY[n]||[()=>true,''])];
const goalText=n=>{const g=GOAL(n);return`Sell ${g[0]} ${g[2]?g[2]+' ':''}cakes`},soldOf=n=>{const g=GOAL(n)[0];return`${Math.min(g,Math.floor(S.lvSold*10+1e-6)/10)} of ${g}`};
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
const newsOf=n=>{const a=OPENS.filter(x=>x[0]===n).map(x=>x[3]),u=UPS.filter(x=>x[4]===n).map(x=>x[1].toLowerCase());return[a.length?'New: '+list(a)+'.':'',u.length?u.length+' new upgrades to buy.':''].filter(Boolean).join(' ')};
// [id, name, what it does, cost, level, needs]
const UPS=[['leak','Mend the leaking roof','No more drips in the shop',15,1,null,1],['rats','Catch the rats','Seals the holes they come through',25,1,null,1],['flies','Hang up fly paper','No more flies around the cakes',12,1,null,1],['roach','Call pest control','Sends the cockroaches packing',30,1,null,1],['glass','Glass cake display','A real glass case. It keeps flies off the cakes, and prices rise by 3%',35,1,null,99],['case2','Longer display','Show two cakes at once',20,2,'glass',1],['g_light','Display lights','Warm light on every cake. Prices rise by 3%',60,3,'glass',99],['g_cool','Chilled display','Cakes stay fresh, so guests enjoy them more',120,6,'glass',99],['g_turn','Turning cake plates','Every cake slowly turns. Guests come 4% more often',180,9,'glass',99],['g_curve','Curved glass front','Smooth, bent glass. Prices rise by 4%',280,12,'glass',99],['g_crown','Golden display crest','A crown for your cakes. Word spreads 10% faster',460,16,'glass',99],['walls','Plaster the walls','Covers the holes. You can then choose a wall style',35,2,null,1],['lights','Fix the lights','No more flickering',25,3,null,2],['floor','Repair the floor','You can then choose a floor style',45,4,null,2],['case3','Third display place','Show three cakes at once',45,4,'case2',2],['front','Restore the shop front','Takes the boards off. You can then choose front and awning colors',70,5,null,2],
  ['table1','First table for two','Guests can eat in, and couples come on dates',80,5,null,3],['case6','Second display shelf','Show six cakes at once',130,7,'case3',3],['table2','Second table','Room for more guests',110,10,'table1',4],['deliv','Delivery bike','Phone orders come in, and pay a little extra',120,8,null,4],['bell','Brass shop bell','Guests feel looked after and wait 15% longer',30,3,null,99],['coffee','Coffee machine','Adds coffee to your drinks',140,6,null,99],['party','Party service','Groups come to celebrate, and birthdays need candles',100,9,'table1',4],['room','Open up the dining room','Takes out the old wall for a bigger shop',300,14,'table2',5],['table3','Third table','In the new dining room',150,15,'room',6],['table4','Fourth table','In the new dining room',180,16,'table3',6],
  ['stool1','Wobbly counter stools','Two second-hand stools, so guests can sit at the counter',40,3,null,99],['stool2','Cushioned bar stools','Three steady stools. Guests enjoy their cake more',110,7,'stool1',99],['stool3','Velvet counter chairs','Soft seats with a back. Guests enjoy their cake even more',240,11,'stool2',99],['k_pitch','Water pitcher','Water with a slice of lemon. Guests mind the rust less',16,1,null,99],['k_mach','Drink machine','Drinks are ready at once, so more guests order one',130,7,null,99],['k_fresh','Freshly made drinks','Squeezed while you wait. Drinks sell for 25% more, and guests like them better',230,11,null,99],['f_sturdy','Sturdy tables and chairs','No more wobbling. Also opens new looks under Design',70,6,'table1',99],['f_cloth','Tablecloths','Fresh linen on every table. Guests enjoy their visit more',95,8,'f_sturdy',99],['f_set','Set tables','Plates, napkins and cutlery on every table',140,10,'f_cloth',99],['f_center','Flowers, candles and menus','A little something on every table. Guests feel spoiled',190,12,'f_set',99],['f_fine','Fine furniture','Gold trim and velvet cushions on every table and chair',390,16,'f_center',99],['r_till','Proper cash register','A real till with buttons and a ding. The line moves quicker, so guests wait longer',28,2,null,99],['r_brass','Antique brass register','Polished brass and a big bell. Guests wait longer',170,8,'r_till',99],['r_touch','Touchscreen register','Tap, pay, done. Guests arrive a little faster',290,13,'r_brass',99],['r_gold','Golden register','Gold, marble and a little crown. Your prices rise by 3%',640,18,'r_touch',99],['fan','Ceiling fan','A gentle breeze. Guests enjoy hot summer days more',55,4,null,99],['ac','Air conditioning','Cool in summer and warm in winter. Guests enjoy their visit more',260,9,'fan',99],['k_wait','Waiter','Carries drinks to the tables. Guests enjoy their visit more',320,13,'table1',99],['k_robot','Robot waiter','Rolls drinks over in no time. Word spreads 10% faster',620,17,'k_wait',99],['d_tap','New water pipes','Clean tap water instead of rusty',18,2,null,99],['d_tea','Teapot','Adds tea to your drinks',45,4,null,99],['d_lem','Lemonade jug','Adds fresh lemonade to your drinks',110,8,null,99],['d_choc','Cocoa pot','Adds hot chocolate to your drinks',150,10,null,99],['d_shake','Milkshake maker','Adds strawberry milkshakes to your drinks',190,12,null,99],['d_iced','Iced tea jar','Adds iced fruit tea to your drinks',260,15,null,99],['d_fizz','Fizz fountain','Adds sparkling rose fizz to your drinks',380,18,null,99],['flowers','Flower boxes','Blooms under the window. Guests enjoy their cake a little more',170,11,null,99],['gram','Gramophone','Old records, lovely sound. Guests wait 20% longer',200,12,null,99],['oven','Copper oven','Ingredients cost 20% less',260,13,null,99],
  ['window','Window display','Cakes in the window bring guests in 20% more often',340,17,null,99],['chand','Crystal chandelier','A touch of luxury. Your prices rise by 6%',480,18,null,99],['fount','Chocolate fountain','Guests enjoy their cake even more',650,19,null,99],['statue','Golden cake statue','The pride of the town. Good opinions spread twice as fast',1000,20,null,99]];
// the rest of each level's upgrades: toppings, looks, things for the shop, services and music
UPS.push(["mat","Welcome mat","A tidy way in. Guests wait 5% longer",10,1,null,99],
  ["jar","Flower jar","Fresh flowers by the till. Guests enjoy their cake a little more",10,1,null,99],
  ["i_marsh","Marshmallows","A soft new topping, in any color",5,1,null,99],
  ["bunting","Paper bunting","Cheerful flags across the front. Guests come 3% more often",14,2,null,99],
  ["i_popcorn","Caramel popcorn","A crunchy new topping",8,2,null,99],
  ["clock","Wall clock","It shows the real time. Guests wait 5% longer",19,3,null,99],
  ["i_hearts","Sugar hearts","A sweet new topping, in any color",10,3,null,99],
  ["i_starsp","Star sprinkles","Sprinkles for guests who like a colorful cake",10,3,null,99],
  ["m_radio","Little radio","The first music in your shop. A bit crackly. Guests wait 4% longer",21,3,null,99],
  ["i_orange","Orange slices","A topping for guests who like fruit",14,4,null,99],
  ["cookies","Cookie jar","A free bite while guests choose. Guests enjoy their cake a little more",25,4,null,99],
  ["curtains","Velvet curtains","Soft pink drapes on the window. Guests enjoy their cake a little more",30,5,null,99],
  ["i_gummy","Gummy bears","A chewy new topping, in any color",17,5,null,99],
  ["y_ging","Gingham wallpaper","A new look for your walls",29,5,null,99],
  ["i_grapes","Grapes","A topping for guests who like fruit",21,6,null,99],
  ["i_silver","Silver balls","Shiny sprinkles for elegant cakes",21,6,null,99],
  ["coat","Coat stand","Guests settle in. Guests wait 5% longer",40,6,null,99],
  ["y_herr","Herringbone floor","A new look for your floor",40,6,null,99],
  ["i_pretzel","Pretzels","A salty, crunchy new topping",26,7,null,99],
  ["photos","Photo wall","Happy guests tell their friends. Good word spreads 5% faster",45,7,null,99],
  ["s_mint","Mint scallop stand","A new cake stand",30,7,null,99],
  ["loyal","Loyalty cards","A stamp for every slice. Guests come 4% more often",45,7,null,99],
  ["i_lolly","Lollipops","A tall new topping, in any color",30,8,null,99],
  ["toys","Toy corner","Families visit more often",55,8,null,99],
  ["y_pist","Pistachio counter","A new look for your counter",50,8,null,99],
  ["m_spk","Bookshelf speakers","Clear, warm music for the whole shop. Guests wait 4% longer",65,8,null,99],
  ["i_bow","Sugar bows","A pretty new topping, in any color",35,9,null,99],
  ["balloons","Balloon bunch","Parties pay 15% more",65,9,null,99],
  ["i_heartsp","Heart sprinkles","Sprinkles for guests who like a colorful cake",35,9,null,99],
  ["tips","Tip jar","Guests leave a little extra, about 4%",65,9,null,99],
  ["i_kiwi","Kiwi slices","A topping for guests who like fruit",40,10,null,99],
  ["rug","Round rug","Cozy underfoot. Guests enjoy their cake a little more",75,10,null,99],
  ["y_mintw","Mint stripe wallpaper","A new look for your walls",70,10,null,99],
  ["i_butterfly","Sugar butterflies","A delicate new topping, in any color",45,11,null,99],
  ["mirror","Gold mirror","Guests like to check for crumbs. Guests wait 5% longer",85,11,null,99],
  ["i_petals","Petal sprinkles","Soft petals for guests who like flowers",45,11,null,99],
  ["advert","Newspaper advert","The whole town reads about you. Guests come 5% more often",85,11,null,99],
  ["i_tulip","Tulips","A topping for guests who like flowers",55,12,null,99],
  ["neon","Neon cake sign","It glows all the way down the street. Guests come 4% more often",95,12,null,99],
  ["y_rose","Rose mosaic floor","A new look for your floor",95,12,null,99],
  ["i_wafer","Wafer rolls","A topping for guests who like chocolate",60,13,null,99],
  ["s_copper","Copper stand","A new cake stand",80,13,null,99],
  ["pans","Copper pans","Good tools waste less. Ingredients cost 4% less",110,13,null,99],
  ["deliv2","Second delivery bike","Phone orders pay 20% more",120,13,"deliv",99],
  ["i_seashell","Sugar seashells","A seaside topping, in any color",65,14,null,99],
  ["books","Bookcase","Something to read. Guests wait 6% longer",120,14,null,99],
  ["y_stars","Starry night wallpaper","A new look for your walls",110,14,null,99],
  ["chair","Cozy armchair","The softest corner of the shop. Guests enjoy their cake a little more",120,14,null,99],
  ["i_sunflower","Sunflowers","A topping for guests who like flowers",75,15,null,99],
  ["fish","Fish tank","Guests love to watch the fish. Guests wait 7% longer",145,15,null,99],
  ["i_pistachio","Chopped pistachios","A crunchy green sprinkle",75,15,null,99],
  ["i_sugarstar","Star toppers","A tall sugar star for the top of a cake",80,16,null,99],
  ["fire","Fireplace","A crackling fire in the corner. Guests enjoy their cake a little more",175,16,null,99],
  ["y_rosg","Rose gold counter","A new look for your counter",135,16,null,99],
  ["s_porc","Painted porcelain stand","A new cake stand",105,16,null,99],
  ["m_ceil","Ceiling speakers","Rich sound in every corner. Guests wait 5% longer",175,16,null,99],
  ["i_fig","Figs","A topping for guests who like fruit",85,17,null,99],
  ["cat","Shop cat","It naps by the door and everyone adores it. Guests enjoy their cake a little more. good word spreads 5% faster",175,17,null,99],
  ["i_confetti","Confetti","Sprinkles for guests who like a colorful cake",85,17,null,99],
  ["y_sakura","Cherry blossom wallpaper","A new look for your walls",145,17,null,99],
  ["i_swan","Sugar swan","An elegant topper",95,18,null,99],
  ["sconce","Wall lamps","A warm glow all round. Prices rise by 2%",175,18,null,99],
  ["y_marbf","White marble floor","A new look for your floor",175,18,null,99],
  ["live1","Live guitarist","A musician plays on a little stage. Guests come 5% more often. Guests enjoy their cake a little more",240,18,null,99],
  ["i_gem","Sugar gems","A sparkling topping, in any color",105,19,null,99],
  ["live2","Live pianist","A piano, and someone who can play it. Guests come 5% more often. Guests enjoy their cake a little more",270,19,"live1",99],
  ["s_royal","Royal gold stand","A new cake stand",155,19,null,99],
  ["y_crys","Crystal display","A new look for your cake display",170,19,null,99],
  ["i_horn","Unicorn horns","A magical golden topper",110,20,null,99],
  ["carpet","Red carpet","Every guest is a star. Your prices rise. Prices rise by 4%",240,20,null,99],
  ["i_glitter","Edible glitter","Everything sparkles",110,20,null,99],
  ["y_gild","Gilded wall panels","A new look for your walls",200,20,null,99],
  ["live3","Live band","Guitar, piano and double bass together. Guests come 6% more often. Guests enjoy their cake a little more",330,20,"live2",99]);
// small lasting effects, added up over everything bought
const FX={"r_till":{"wait":0.04},"r_brass":{"wait":0.05},"r_touch":{"gap":0.04},"r_gold":{"price":0.03},"k_robot":{"buzz":0.1},"glass":{"price":0.03},"g_light":{"price":0.03},"g_cool":{"op":0.02},"g_turn":{"gap":0.04},"g_curve":{"price":0.04},"g_crown":{"buzz":0.1},"mat":{"wait":0.05},"jar":{"op":0.01},"bunting":{"gap":0.03},"clock":{"wait":0.05},"m_radio":{"wait":0.04},"cookies":{"op":0.01},"curtains":{"op":0.01},"coat":{"wait":0.05},"photos":{"buzz":0.05},"loyal":{"gap":0.04},"m_spk":{"wait":0.04},"rug":{"op":0.01},"mirror":{"wait":0.05},"advert":{"gap":0.05},"neon":{"gap":0.04},"pans":{"cost":0.04},"books":{"wait":0.06},"chair":{"op":0.015},"fish":{"wait":0.07},"fire":{"op":0.02},"m_ceil":{"wait":0.05},"cat":{"op":0.02,"buzz":0.05},"sconce":{"price":0.02},"live1":{"gap":0.05,"op":0.01},"live2":{"gap":0.05,"op":0.01},"carpet":{"price":0.04},"live3":{"gap":0.06,"op":0.015}},fx=k=>{let a=0;for(const id in FX)if(S.up[id])a+=FX[id][k]||0;return a};
UPS.sort((a,b)=>a[4]-b[4]);
const UPG={};for(const u of UPS)UPG[u[0]]=u;
// 0 when it can be used, 1 when it is for sale, 2 when it belongs to a later level
const gate=id=>!UPG[id]||S.up[id]?0:upLock(UPG[id])?2:1;
/* ---------- bigger upgrades you can see in the shop ---------- */
const extra={};for(const k of['bell','coffee','flowers','gram','oven','window','chand','fount','statue'])shop.add(extra[k]=new THREE.Group());
{const gold=std({envMapIntensity:2.2,color:'#ffc94d',metalness:1,roughness:.2}),cop=std({envMapIntensity:2,color:'#d07a4c',metalness:1,roughness:.27}),choc=phy({color:'#3d1d10',roughness:.12,clearcoat:1}),G=extra,put=(k,x,y,z,r=0)=>{G[k].position.set(x,y,z);G[k].rotation.y=r;return G[k]};
 let g=put('bell',1.42,.95,-.06);mesh(cyl(.06,.065,.015,24),surf.walnut,0,.008,0,g);mesh(lathe([[.05,.015],[.052,.03],[.042,.058],[.02,.072],[.0001,.074]],28),gold,0,0,0,g);mesh(sph(.009,10,8),gold,0,.08,0,g);
 g=put('coffee',-1.72,.95,-.02,Math.PI);box(.42,.06,.32,steel,0,.03,0,g);box(.42,.16,.2,cop,0,.35,-.05,g);box(.36,.28,.1,steel,0,.18,-.1,g);box(.44,.025,.34,steel,0,.44,0,g);for(const x of[-.1,.1]){mesh(cyl(.03,.03,.05,16),steel,x,.25,.06,g);box(.02,.018,.12,dark,x,.235,.13,g);mesh(lathe([[.0001,0],[.02,0],[.032,.05],[.029,.05],[.0001,.008]],18),white,x,.06,.06,g)}mesh(cyl(.006,.006,.16,8),steel,.2,.2,.1,g);for(let i=0;i<4;i++)mesh(lathe([[.0001,0],[.022,0],[.036,.045],[.033,.045],[.0001,.008]],18),white,-.14+i*.092,.455,0,g);mesh(sph(.05,20,12),gold,0,.51,-.1,g).scale.y=.6;
 g=G.flowers;for(const x of[-1.8,0]){box(.7,.24,.24,surf.walnut,x,.12,5.08,g);box(.72,.03,.26,brass,x,.235,5.08,g);for(const q of[-.2,0,.2]){const p=plant(x+q,5.08,.72,g,['#f48aa4','#fff','#ffd0da','#c5a2e8','#ffd76a']);p.position.y=.08}}
 g=put('gram',3.45,0,.75,-Math.PI/2);box(.5,.04,.42,surf.walnut,0,.68,0,g);for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])mesh(cyl(.018,.012,.66,10),surf.walnut,a*.2,.33,b*.16,g);box(.34,.13,.3,surf.oak,0,.765,0,g);box(.36,.015,.32,brass,0,.835,0,g);mesh(cyl(.13,.13,.01,36),dark,0,.85,.01,g);mesh(cyl(.045,.045,.012,24),std({color:'#b5204f'}),0,.851,.01,g);{const h=mesh(lathe([[.012,0],[.016,.08],[.03,.18],[.07,.28],[.15,.35],[.2,.37],[.15,.345],[.065,.27],[.02,.17]],36),std({envMapIntensity:2,color:'#ffc94d',metalness:1,roughness:.25,side:2}),0,1.02,-.1,g);h.rotation.x=.75;mesh(cyl(.011,.011,.22,10),gold,0,.94,-.1,g)}
 g=put('oven',-3.1,0,-3);box(.96,.72,.04,cop,0,.55,.345,g);box(.64,.34,.02,phy({color:'#2a1612',roughness:.08}),0,.5,.372,g);box(.5,.16,.01,new THREE.MeshBasicMaterial({color:'#ff9a3c',transparent:true,opacity:.55}),0,.42,.384,g,false);box(.62,.03,.04,gold,0,.74,.4,g);for(let i=0;i<4;i++)mesh(cyl(.026,.026,.03,18).rotateX(Math.PI/2),gold,-.27+i*.18,.84,.375,g);mesh(lathe([[.5,0],[.5,.04],[.4,.2],[.16,.38],[.13,.5],[.0001,.5]],4),cop,0,1.0,-.02,g).rotation.y=Math.PI/4;mesh(cyl(.1,.1,1.55,24),cop,0,2.25,-.02,g);for(const y of[1.55,2.3])mesh(cyl(.108,.108,.03,24),gold,0,y,-.02,g);
 g=put('window',-.9,0,4.92);mesh(cyl(.5,.5,.035,48),surf.marble,0,.76,0,g);mesh(cyl(.505,.505,.014,48),gold,0,.738,0,g);mesh(cyl(.05,.05,.72,18),gold,0,.37,0,g);mesh(lathe([[.0001,.05],[.1,.05],[.3,.02],[.3,0],[.0001,0]],36),gold,0,0,0,g);
 const show=[[-.24,.06,'#f6b3c4',[.15,.1]],[.25,.04,'#bcd79c',[.15]],[0,-.2,'#fff3e2',[.17,.125,.08]]];for(const[x,z,c,rs]of show){mesh(cyl(.19,.19,.012,40),gold,x,.79,z,g);mesh(cyl(.05,.08,.06,20),gold,x,.805,z,g);let y=.8;for(const r of rs){mesh(lathe([[.0001,0],[r,0],[r+.004,.02],[r,.1],[r-.015,.115],[.0001,.115]],44),std({color:c,roughness:.55}),x,y,z,g);for(let i=0;i<12;i++){const a=i*TAU/12;mesh(sph(.016,8,6),white,x+Math.cos(a)*(r-.018),y+.118,z+Math.sin(a)*(r-.018),g)}y+=.115}mesh(itemGeo('strawberry',0),M.berry,x,y+.01,z,g).scale.setScalar(.35)}
 g=put('chand',-.4,2.3,3.1);mesh(cyl(.008,.008,.55,8),gold,0,.42,0,g,false);mesh(lathe([[.0001,-.16],[.03,-.12],[.05,-.02],[.02,.06],[.035,.14],[.0001,.18]],24),gold,0,0,0,g,false);const cr=phy({color:'#ffffff',roughness:.02,metalness:.1,transparent:true,opacity:.75,clearcoat:1,envMapIntensity:2.5}),fl=new THREE.MeshBasicMaterial({color:'#ffe2ac',toneMapped:false}),dr=[];for(const[r,y,n]of[[.46,-.04,10],[.25,.1,6]]){mesh(new THREE.TorusGeometry(r,.009,8,56).rotateX(Math.PI/2),gold,0,y,0,g,false);for(let i=0;i<n;i++){const a=i*TAU/n,x=Math.cos(a)*r,z=Math.sin(a)*r;mesh(cyl(.012,.012,.07,10),white,x,y+.04,z,g,false);mesh(sph(.016,10,8),fl,x,y+.088,z,g,false).scale.y=1.5;const arm=mesh(cyl(.006,.006,r,6).rotateZ(Math.PI/2),gold,x/2,y,z/2,g,false);arm.rotation.y=-a;for(let k=1;k<=3;k++)dr.push(at(x,y-.035*k,z))}}for(let i=0;i<30;i++){const a=i*TAU/30;dr.push(at(Math.cos(a)*.34,-.09-.05*Math.sin(i*1.7)**2,Math.sin(a)*.34))}const ci=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.016),cr,dr.length);dr.forEach((m,i)=>ci.setMatrixAt(i,m));g.add(ci);
 g=put('fount',-1.14,.95,-.05);mesh(lathe([[.0001,0],[.16,0],[.17,.05],[.15,.06],[.0001,.03]],44),steel,0,0,0,g);mesh(cyl(.145,.145,.012,44),choc,0,.045,0,g);mesh(cyl(.02,.03,.42,20),steel,0,.24,0,g);for(const[y,r,h]of[[.17,.12,.1],[.29,.085,.09],[.4,.05,.07]]){mesh(lathe([[.0001,y+.012],[r*.7,y+.01],[r,y],[r+.01,y-.02],[r+.006,y-h],[r-.004,y-h],[r-.002,y-.02],[.0001,y-.012]],44),choc,0,0,0,g)}mesh(sph(.028,18,12),choc,0,.43,0,g);for(let i=0;i<7;i++){const a=i*TAU/7;mesh(itemGeo('strawberry',0),M.berry,Math.cos(a)*.215,.012,Math.sin(a)*.215,g).scale.setScalar(.28)}
 g=put('statue',.72,0,4.95,Math.PI+.3);mesh(cyl(.3,.34,.1,40),surf.marble,0,.05,0,g);mesh(cyl(.24,.26,.6,40),surf.marble,0,.4,0,g);mesh(cyl(.3,.27,.07,40),surf.marble,0,.73,0,g);let y=.77;for(const r of[.24,.175,.11]){mesh(lathe([[.0001,0],[r,0],[r+.012,.02],[r,.045],[r,.15],[r-.02,.175],[.0001,.175]],48),gold,0,y,0,g);for(let i=0;i<14;i++){const a=i*TAU/14;mesh(sph(r*.12,10,8),gold,Math.cos(a)*(r-.02),y+.175,Math.sin(a)*(r-.02),g)}y+=.175}mesh(itemGeo('crown',0),gold,0,y+.01,0,g).scale.setScalar(.55)}
const SKILLS=[['charm','Charm','Guests wait 30% longer'],['trade','Good trader','Prices rise by 6%'],['fame','Word of mouth','Popularity grows 25% faster'],['thrift','Thrifty baker','Ingredients cost 15% less']];
const FAULTS=['leak','rats','walls','lights','floor','front'],PESTS=['flies','roach'],amiss=()=>[...FAULTS,...PESTS].filter(k=>!S.up[k]);
const condition=()=>FAULTS.filter(k=>S.up[k]).length/FAULTS.length,sk=k=>S.skill[k]||0,tablesN=()=>[1,2,3,4].filter(n=>S.up['table'+n]).length,capN=()=>S.up.case6?6:S.up.case3?3:S.up.case2?2:1;
function applyGrowth(){for(const k in extra)extra[k].visible=!!S.up[k];extra.pipe.visible=!S.up.d_tap;leftG.position.x=S.up.room?-4:-2.2;for(const k of[...FAULTS,...PESTS])ruin[k].visible=!S.up[k];partition.visible=!S.up.room;ruin.walls.children.forEach((m,i)=>{if(i<3)m.visible=!S.up.room});S.style.seats=tablesN();const n=capN();
  steps[1].visible=n>3;steps[0].visible=n>1||!!S.up.glass;steps[0].scale.x=n>1?1:.32;drawCase();if(S.up.stool2||S.up.stool3)extra.stool1.visible=false;if(S.up.stool3)extra.stool2.visible=false;hire();drawTill();awn.visible=!!S.up.front&&!!OPT.awning[S.style.awning][3];applyLive();applyFest();signM.rotation.z=S.up.front?0:-.045;signM.position.y=S.up.front?2.97:2.93;patch.visible=!!S.up.front;
  facM.map=S.up.front?null:grime2;facM.needsUpdate=true}
const grime2=tex(256,256,(g,w,h)=>{fill(g,'#d8cbbd',w,h);speck(g,w,h,120,['#b8a48f','#f6eee2','#a5907c'],2,12)},1,1);
