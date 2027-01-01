/* ---------- people ---------- */
const SKIN=['#f6d3bd','#eab994','#d69a70','#b0744a','#8a5434','#5d3826'],HAIR=['#2b1b16','#4b2e20','#7a4a28','#b98143','#d9b173','#8f3b22','#8d8687','#1d1a22'],CLOTH=['#c9485b','#3f6f8f','#e7b04b','#6c8f6a','#8a5b94','#efe3d6','#38415f','#d97f55','#e6a3ae','#4b4547'];
const limb=(r1,r2,l)=>{const g=cyl(r1,r2,l,14);g.translate(0,-l/2,0);return merge([g,g0(sph(r1,14,10),at(0,0,0)),g0(sph(r2,14,10),at(0,-l,0))])};
function makePerson(judge){
  const g=new THREE.Group(),sk=std({color:pick(SKIN),roughness:.55}),hc=std({color:judge?'#c9c4c6':pick(HAIR),roughness:.75}),topM=std({color:judge?'#27345c':pick(CLOTH),roughness:.92,bumpMap:T.cloth,bumpScale:.5}),botM=std({color:judge?'#27345c':pick(['#3d4663','#54453f','#2e2b31','#7a6a5c','#5a6d88']),roughness:.9}),shoe=std({color:pick(['#3b2a25','#f3ece6','#7c2f33']),roughness:.5});
  const fem=judge?0:Math.random()<.5,w=judge?1:rnd(.9,1.16),P=(geo,m,x,y,z,par=g)=>mesh(geo,m,x,y,z,par);
  const body=new THREE.Group();g.add(body);
  const torso=P(lathe(fem?[[.0001,.84],[.155,.86],[.165,.95],[.125,1.1],[.15,1.27],[.14,1.37],[.06,1.43],[.0001,1.44]]:[[.0001,.84],[.15,.86],[.152,1],[.158,1.15],[.172,1.3],[.15,1.39],[.06,1.44],[.0001,1.45]],28),topM,0,0,0,body);torso.scale.set(w,1,.68*w);
  const skirt=fem&&Math.random()<.5;if(skirt){const s=P(lathe([[.13,.08],[.17,-.03],[.27,-.48],[.265,-.48],[.15,-.03]],28),Math.random()<.5?topM:botM,0,.98,0,body);s.scale.set(w,1,.8);s.material.side=2;g.userData.skirt=s}
  P(cyl(.045,.055,.1,14),sk,0,1.46,0,body);
  const head=new THREE.Group();head.position.set(0,1.6,0);body.add(head);
  const sk2=P(sph(.105,28,22),sk,0,0,0,head);sk2.scale.set(.93,1.16,1);const jaw=P(sph(.078,20,14),sk,0,-.055,.018,head);jaw.scale.set(.95,.85,.95);
  for(const s of[-1,1]){P(sph(.021,10,8),sk,s*.097,-.008,0,head).scale.set(.5,1,.8);const e=P(sph(.0165,14,10),phy({color:'#fff',roughness:.15}),s*.037,.008,.088,head);e.castShadow=false;const ir=P(sph(.0095,12,8),phy({color:pick(['#4a2d1a','#3c5a3a','#35567a']),roughness:.1,clearcoat:1}),s*.036,.008,.0985,head);ir.scale.z=.6;const pu=P(sph(.005,8,6),new THREE.MeshBasicMaterial({color:'#120a08'}),s*.036,.008,.1035,head);pu.scale.z=.4;
    const lid=P(new THREE.SphereGeometry(.0182,14,8,0,TAU,0,1.25),sk,s*.037,.008,.087,head);lid.rotation.x=.55;(g.userData.lids??=[]).push(lid);
    const br=P(new THREE.CapsuleGeometry(.0042,.026,3,8),hc,s*.038,.042,.1,head);br.rotation.z=Math.PI/2+s*.12;br.rotation.y=s*.25}
  const nose=P(sph(.0145,12,10),sk,0,-.018,.107,head);nose.scale.set(.85,1.35,1);
  const lips=std({color:sk.color.clone().lerp(new THREE.Color('#b0303f'),.5),roughness:.45});
  const smile=P(new THREE.TorusGeometry(.024,.0044,7,18,Math.PI*.8),lips,0,-.04,.094,head);smile.rotation.set(.1,0,Math.PI*1.1);const flat=P(new THREE.CapsuleGeometry(.0045,.03,3,8),lips,0,-.06,.094,head);flat.rotation.z=Math.PI/2;flat.visible=false;
  const ck=new THREE.MeshBasicMaterial({color:'#e2606a',transparent:true,opacity:.13,depthWrite:false});for(const s of[-1,1]){const c=P(new THREE.CircleGeometry(.018,14),ck,s*.06,-.025,.0905,head);c.rotation.y=s*.55;c.castShadow=false}
  // hair
  const cap=(y,th,z=-.012,s=1.09)=>{const h=P(new THREE.SphereGeometry(.105*s,26,16,0,TAU,0,th),hc,0,y,z,head);h.scale.set(.98,1.13,1.04);h.rotation.x=-.42;return h},style=judge?'bun':fem?pick(['bob','long','bun','curl']):pick(['short','short','curl','bald','cap']);
  if(style!=='bald'&&style!=='curl')cap(.012,1.62);
  if(style==='bob'||style==='long'){const L=style==='long'?.3:.15,h=P(new THREE.CylinderGeometry(.112,.122,L,24,1,true,Math.PI*.42,Math.PI*1.16),hc,0,-L/2+.03,-.012,head);h.material.side=2}
  if(style==='bun')P(sph(.05,16,12),hc,0,.11,-.07,head);
  if(style==='curl')for(let i=0;i<46;i++){const a=rnd(TAU),t=Math.acos(rnd(-.15,1)),x=Math.sin(t)*Math.cos(a),y=Math.cos(t),z=Math.sin(t)*Math.sin(a);if(z>.35&&y<.55)continue;P(sph(rnd(.024,.034),8,6),hc,x*.1,y*.125+.01,z*.1-.01,head)}
  if(style==='cap'){const c=P(new THREE.SphereGeometry(.116,24,12,0,TAU,0,1.5),topM,0,.018,-.005,head);c.scale.y=1.05;const v=P(cyl(.085,.085,.008,24),topM,0,.03,.085,head);v.scale.set(1,1,.9);v.rotation.x=.12}
  if(judge||Math.random()<.2)for(const s of[-1,1]){const q=P(new THREE.TorusGeometry(.024,.0028,6,22),judge?brass:dark,s*.037,.008,.11,head);q.castShadow=false}
  if(!fem&&!judge&&Math.random()<.35){const b=P(new THREE.SphereGeometry(.086,20,12,0,TAU,1.75,1.4),hc,0,-.03,.016,head);b.scale.set(1,1,.97);smile.position.z=flat.position.z=.101}
  // arms and legs
  const arm=s=>{const a=new THREE.Group();a.position.set(s*.178*w,1.355,0);body.add(a);P(limb(.046,.037,.27),topM,0,0,0,a);const f=new THREE.Group();f.position.y=-.27;a.add(f);P(limb(.036,.026,.23),topM,0,0,0,f);const h=P(sph(.033,14,10),sk,0,-.265,.006,f);h.scale.set(.75,1.25,1);a.rotation.z=s*.1;f.rotation.x=-.2;return{a,f}};
  const leg=s=>{const a=new THREE.Group();a.position.set(s*.078*w,.88,0);g.add(a);P(limb(.072,.05,.42),skirt?sk:botM,0,0,0,a);const f=new THREE.Group();f.position.y=-.42;a.add(f);P(limb(.05,.036,.38),skirt?sk:botM,0,0,0,f);const sh=P(new THREE.CapsuleGeometry(.04,.13,5,12).rotateX(Math.PI/2),shoe,0,-.415,.045,f);sh.scale.y=.8;return{a,f}};
  const L=arm(-1),Ra=arm(1),l1=leg(-1),l2=leg(1);
  if(judge){const b=box(.17,.23,.012,surf.walnut,0,-.27,.09,L.f);b.rotation.x=-1;box(.15,.2,.004,white,0,0,.009,b,false);mesh(cyl(.035,.035,.012,18).rotateX(Math.PI/2),brass,.09,1.28,.118,body);for(const s of[-1,1]){const r=box(.02,.07,.004,std({color:'#b5204f'}),.09+s*.012,1.23,.112,body,false);r.rotation.z=s*.2}L.a.rotation.x=-.5;L.f.rotation.x=-1.1}
  g.scale.setScalar(rnd(.93,1.05));g.traverse(o=>{if(o.isMesh)o.frustumCulled=true});
  Object.assign(g.userData,{body,head,L,Ra,l1,l2,smile,flat,judge,ph:rnd(9)});return g}
const giftBox=()=>{const g=new THREE.Group();box(.24,.15,.24,std({color:'#f9bcc8',roughness:.6}),0,0,0,g);box(.245,.152,.035,std({color:'#b0184d',roughness:.5}),0,0,0,g,false);box(.035,.152,.245,std({color:'#b0184d',roughness:.5}),0,0,0,g,false);return g};
function pose(p,mode,t,dt){const u=p.userData,k=1-Math.exp(-dt*9),s=Math.sin(t*6.6+u.ph),go=(o,x)=>o.rotation.x=lerp(o.rotation.x,x,k);const w=mode==='walk',sit=mode==='sit',eat=mode==='eat'||mode==='eatsit',S=sit||mode==='eatsit';
  go(u.l1.a,S?-1.5:w?s*.5:0);go(u.l2.a,S?-1.5:w?-s*.5:0);go(u.l1.f,S?1.5:w?Math.max(0,-s)*.7+.08:0);go(u.l2.f,S?1.5:w?Math.max(0,s)*.7+.08:0);
  const hold=u.box?-.75:null;if(!u.judge){go(u.L.a,hold??(S?-.5:w?-s*.4:.04));go(u.L.f,hold??(S?-.9:-.25))}
  const e=Math.sin(t*3);go(u.Ra.a,hold??(eat?-.75-.25*e:w?s*.4:S?-.5:.04));go(u.Ra.f,hold??(eat?-1.5-.55*e:S?-.9:-.25));
  p.position.y=lerp(p.position.y,S?-.4:w?Math.abs(s)*.022:0,k);u.body.scale.y=1+Math.sin(t*1.7+u.ph)*.004;u.head.rotation.z=Math.sin(t*.9+u.ph)*.04;const bl=(t*.31+u.ph)%1<.035;for(const l of u.lids)l.rotation.x=bl?1.5:.55;if(u.skirt){u.skirt.rotation.x=lerp(u.skirt.rotation.x,S?-1.15:0,k);u.skirt.scale.y=lerp(u.skirt.scale.y,S?.85:1,k)}}
