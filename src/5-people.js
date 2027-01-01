/* ---------- people ---------- */
const SKIN=['#f6d3bd','#eab994','#d69a70','#b0744a','#8a5434','#5d3826'],HAIR=['#2b1b16','#4b2e20','#7a4a28','#b98143','#d9b173','#8f3b22','#8d8687','#1d1a22'],CLOTH=['#c9485b','#3f6f8f','#e7b04b','#6c8f6a','#8a5b94','#efe3d6','#38415f','#d97f55','#e6a3ae','#4b4547'];
const limb=(r1,r2,l)=>{const g=cyl(r1,r2,l,14);g.translate(0,-l/2,0);return merge([g,g0(sph(r1,14,10),at(0,0,0)),g0(sph(r2,14,10),at(0,-l,0))])};
/* faces: one sculpted surface with brow, eye sockets, nose, cheekbones, lips and chin; colour is baked into it so it reads at phone size */
const gs=(x,y,a,b,sx,sy)=>Math.exp(-(((x-a)/sx)**2+((y-b)/sy)**2)),sst=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
function faceShape(fem){const f={j:fem?rnd(.26,.34):rnd(.14,.24),ch:rnd(.008,.013),ck:rnd(.005,.008),nw:rnd(.9,1.3),nl:rnd(.9,1.15),br:fem?.003:rnd(.006,.009),ew:rnd(.036,.039),rx:rnd(.096,.101),lp:fem?1.25:1};
  f.tap=y=>1-f.j*sst(0,1,clamp(-y/.13))*1.0;
  f.d=(x,y)=>{const X=Math.abs(x);return-.014*gs(X,y,f.ew,.012,.021,.0145)+f.br*gs(X,y,.032,.04,.026,.0095)+f.ck*gs(X,y,.058,-.014,.022,.02)
    +f.nl*(.008*gs(x,y,0,.016,.0095,.02)+.017*gs(x,y,0,-.006,.0095*f.nw,.016)+.022*gs(x,y,0,-.022,.0105*f.nw,.0085))+.012*gs(X,y,.0125*f.nw,-.0255,.0068,.0062)
    +.0045*gs(x,y,0,-.055,.03,.014)-.004*gs(x,y,0,-.077,.02,.006)+f.ch*gs(x,y,0,-.099,.024,.016)-.004*gs(X,y,.03,-.045,.008,.02)};
  f.z=(x,y)=>{const S=f.pr(y);return.108*S*Math.sqrt(Math.max(.02,1-(x/f.tap(y)/f.rx/S)**2))+f.d(x,y)};
  // the lower half is fuller than an egg, as a jaw is
  f.pr=y=>Math.pow(Math.max(.02,1-(y/.13)**2),y<0?.5+((f.lowP??.37)-.5)*sst(0,-.04,y):.5);return f}
function faceGeo(f,fem,inflate){const nu=70,nv=60,P=[],C=[],U=[],ix=[],up=t=>.42*t+.58*t*t*t;for(let j=0;j<=nv;j++){const b=j/nv*2-1,th=Math.PI/2+Math.PI/2*(b<0?-1:1)*Math.min(1,.55*Math.abs(b)+.45*Math.abs(b)**2.2),cy=Math.cos(th),sy=f.pr(.13*cy)*(j&&j<nv?1:0);for(let i=0;i<=nu;i++){const ph=Math.PI*up(i/nu*2-1);let y=.13*cy,x=Math.sin(ph)*sy*f.rx*f.tap(y),z=Math.cos(ph)*sy*.108;const fr=sst(.1,.55,Math.cos(ph)*sy);z+=f.d(x,y)*fr;if(z<0)z*=1.02;
      const X=Math.abs(x);let m=1;if(inflate){m=sst(-.03,-.052,y-.35*Math.max(0,X-.03))*sst(-.35,.1,Math.cos(ph))*(1-.95*gs(x,y,0,-.058,.026,.0085));const k=-.008+(.0165+.0035*Math.sin(ph*46+9*Math.sin(y*60))*sst(.3,.9,m))*m,l=Math.hypot(x,y+.02,z)||1;x+=x/l*k;y+=(y+.02)/l*k;z+=z/l*k}P.push(x,y,z);
      U.push(i/nu*5,j/nv*3);if(!inflate)C.push(...skinTone(f,x,y,fr,ph))
      if(i<nu&&j<nv){const a=j*(nu+1)+i;ix.push(a,a+nu+1,a+1,a+1,a+nu+1,a+nu+2)}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));if(!inflate)g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(ix);g.computeVertexNormals();return faceMorphs(g)}
// a tube that thins towards both ends, for lips and brows
function taper(pts,r,flat=1){const c=new THREE.CatmullRomCurve3(pts),n=16,m=7,g=new THREE.TubeGeometry(c,n,r,m),p=g.attributes.position,q=V3();for(let i=0;i<=n;i++){c.getPointAt(i/n,q);const k=Math.pow(Math.sin(Math.PI*(.06+.88*i/n)),.7);for(let j=0;j<=m;j++){const a=i*(m+1)+j;p.setXYZ(a,q.x+(p.getX(a)-q.x)*k,q.y+(p.getY(a)-q.y)*k*flat,q.z+(p.getZ(a)-q.z)*k)}}g.computeVertexNormals();return g}
const eyeMs={},eyeMat=c=>eyeMs[c]??=kept(()=>phy({roughness:.12,clearcoat:1,map:(()=>{const t=textTex(512,256,()=>{});t.redraw((g,w,h)=>{const wh=g.createLinearGradient(0,h*.28,0,h*.72);wh.addColorStop(0,'#cfc3bd');wh.addColorStop(.32,'#fbf7f3');wh.addColorStop(1,'#f3e6e0');g.fillStyle=wh;g.fillRect(0,0,w,h);const x=0,y=0,d=(r,f,dx=0,dy=0)=>{g.fillStyle=f;g.beginPath();g.arc(x+dx,y+dy,r,0,TAU);g.fill()};g.save();g.translate(w*.25,h*.5);g.scale(1.3,1.3);
  const halo=g.createRadialGradient(x,y,40,x,y,50);halo.addColorStop(0,'#1d1310');halo.addColorStop(1,'#1d131000');d(50,halo);const C=new THREE.Color(c),lit='#'+C.clone().lerp(new THREE.Color('#ffe9b8'),.45).getHexString();const l=g.createRadialGradient(x,y+9,10,x,y,45);l.addColorStop(0,lit);l.addColorStop(.5,c);l.addColorStop(.86,c);l.addColorStop(1,'#150d0b');d(44,l);
  for(let i=0;i<70;i++){const a=rnd(TAU),r0=rnd(17,23),r1=rnd(30,41);g.strokeStyle=i%3?lit+'66':'#1d131055';g.lineWidth=rnd(.8,1.8);g.beginPath();g.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);g.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);g.stroke()}
  d(19.5,'#070404');const sh=g.createLinearGradient(0,y-46,0,y+6);sh.addColorStop(0,'#000000a0');sh.addColorStop(1,'#00000000');d(44,sh);d(10.5,'#ffffff',13,-14);d(5.5,'#ffffffb0',-13,14);g.restore()});return t})()}));
const hairB=tex(128,128,(g,w,h)=>{fill(g,'#808080',w,h);for(let i=0;i<150;i++){g.strokeStyle=pick(['#ffffff55','#00000055','#ffffff33','#00000066']);g.lineWidth=rnd(.6,2.4);const x=rnd(w);g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+rnd(-5,5),h*.3,x+rnd(-5,5),h*.7,x,h);g.stroke()}},3,1);
function makePerson(judge,kid,dress){dress??={sig:Math.random()*1e9|0,n:0};
  const g=new THREE.Group(),sk=std({color:kid?.skin||pick(SKIN),roughness:.55}),hc=std({color:judge?'#c9c4c6':kid?.hair||pick(HAIR.slice(0,kid?6:8)),roughness:.6,bumpMap:hairB,bumpScale:1.6}),topM=std({color:judge?'#27345c':pick(kid?['#ffb52e','#4fb3a5','#ef6a85','#5c9be0','#8fc15a','#b58be0']:CLOTH),roughness:.92,bumpMap:T.cloth,bumpScale:.5}),botM=std({color:judge?'#27345c':pick(['#3d4663','#54453f','#2e2b31','#7a6a5c','#5a6d88']),roughness:.9}),shoe=std({color:pick(['#3b2a25','#f3ece6','#7c2f33']),roughness:.5});
  const fem=judge?0:Math.random()<.5,w=judge?1:rnd(.9,1.16),P=(geo,m,x,y,z,par=g)=>mesh(geo,m,x,y,z,par);
  const body=new THREE.Group();g.add(body);
  const torso=P(lathe(fem?[[.0001,.84],[.155,.86],[.165,.95],[.125,1.1],[.15,1.27],[.14,1.37],[.06,1.43],[.0001,1.44]]:[[.0001,.84],[.15,.86],[.152,1],[.158,1.15],[.172,1.3],[.15,1.39],[.06,1.44],[.0001,1.45]],28),topM,0,0,0,body);torso.scale.set(w,1,.68*w);
  // the old skirt used ten draws (its colour, geometry and mesh ids); keep them so regulars keep their faces
  if(fem&&Math.random()<.5)for(let i=0;i<9;i++)Math.random();
  P(cyl(.045,.055,.1,14),sk,0,1.46,0,body);
  const head=new THREE.Group();head.position.set(0,1.625,0);head.scale.setScalar(kid?1.62:1.2);if(kid)head.position.y=1.68;body.add(head);
  const grey=!judge&&!kid&&hc.color.getHexString()==='8d8687',F=faceMore(faceShape(fem),dress.sig,fem,!!kid,grey,judge),fm=sk.clone();fm.vertexColors=true;fm.roughness=.5;const U=g.userData;head.scale.multiply(V3(...F.hs));head.position.y+=(kid?.21:.156)*(F.hs[1]-1)*.9;U.skinM=[P(faceGeo(F,fem),fm,0,0,0,head)];U.eyes=[];U.lows=[];U.gp=gaitOf(dress.sig,!!kid,grey||judge,fem);
  const tone=(c,k)=>sk.color.clone().lerp(new THREE.Color(c),k),lidM=std({color:fem?tone('#8a4a58',.28):tone('#5a2a1c',.14),roughness:.6}),lash=new THREE.MeshBasicMaterial({color:'#1c110e'}),iris=eyeMat(pick(['#6b4326','#4f7a4a','#3f78a8','#7d5a34']));
  for(const s of[-1,1]){const ear=P(earGeo(s,F.ear),sk,s*(F.rx-.0015),-.004,-.006,head);ear.rotation.y=-s*.22;
    const ez=F.z(F.ew,.012)-.0128,eye=new THREE.Group();eye.position.set(s*F.ew,.011,ez);eye.scale.setScalar(F.es*Math.cbrt(F.hs[0]*F.hs[1]*F.hs[2])).divide(V3(...F.hs));eye.rotation.z=s*F.et;head.add(eye);const e=P(new THREE.SphereGeometry(.0195,20,14),iris,0,0,0,eye);e.castShadow=false;U.eyes.push(e);
    const lid=new THREE.Group();lid.rotation.x=-.12;eye.add(lid);P(new THREE.SphereGeometry(.0211,18,8,0,TAU,0,1.25),lidM,0,0,0,lid);const ln=P(new THREE.TorusGeometry(.0201,fem?.0021:.0014,6,26),lash,0,.0066,0,lid);ln.rotation.x=Math.PI/2;ln.castShadow=false;(g.userData.lids??=[]).push(lid);
    const low=P(new THREE.SphereGeometry(.0206,16,6,0,TAU,2.15,1),sk,0,0,0,eye);low.rotation.x=-.05;low.castShadow=false;U.lows.push(low);if(F.lx)for(let i=0;i<5;i++){const a=(.1+i*.2)*1.15,c=P(new THREE.ConeGeometry(.0009,.0075*F.lx*(.6+.4*i/4),4),lash,s*Math.sin(a)*.0206,.0066,Math.cos(a)*.0206,lid);c.rotation.set(1.15*Math.cos(a),0,-s*1.15*Math.sin(a));c.castShadow=false}
    const by=fem?.0495:.0475,bc=V3(s*.037,by,F.z(.037,by)),bg=new THREE.Group(),bp=(x,y)=>V3(s*x,y,F.z(x,y)+.0015).sub(bc);bg.position.copy(bc);head.add(bg);P(taper([bp(.018,by+.0005),bp(.03,by+.004+F.arch),bp(.045,by+.0045+F.arch),bp(.0595,by-.003)],(fem?.0036:.0052)*F.bt,1.1),hc,0,0,0,bg).castShadow=false;(g.userData.brows??=[]).push({g:bg,s,y:by})}
  {const c=tone(fem?'#b3243f':'#9c3a3c',fem?.6:.4);U.mouth=P(lipsGeo(F,c,sk.color),phy({vertexColors:true,roughness:.42,clearcoat:fem?.35:.12,side:2}),0,0,0,head);U.mouth.castShadow=false}
  // hair
  const style=judge?'bun':fem?pick(['bob','long','bun','curl']):pick(kid?['short','short','curl','cap']:['short','short','curl','bald','cap']),curls=[];curls.judge=judge;if(style==='bald'){const k=Math.min(1,.97/F.hs[1]);head.scale.y*=k;head.position.y-=.156*F.hs[1]*(1-k);head.scale.x*=1.03}
  if(style==='curl')for(let i=0;i<46;i++){const a=rnd(TAU),t=Math.acos(rnd(-.15,1)),x=Math.sin(t)*Math.cos(a),y=Math.cos(t),z=Math.sin(t)*Math.sin(a);if(z>.35&&y<.55)continue;curls.push([x*.1,y*.125+.01,z*.1-.01,rnd(.024,.034)])}
  const outfit=judge?{acc:new Set()}:seeded((dress.sig^Math.imul((dress.n||0)+1,0x9E3779B1))>>>0,()=>{const o=planOutfit('#'+topM.color.getHexString(),dress,fem,!!kid,!['cap','bun','curl'].includes(style));o.next=Math.random()*4294967295>>>0;return o});
  if(style!=='bald')hairDo(P,head,hc,style,fem,!!kid,dress.sig,outfit,curls);
  if(style==='cap'){const c=P(new THREE.SphereGeometry(.1235,30,14,0,TAU,0,1.5),topM,0,.03,-.012,head);c.scale.set(.96,1.04,1.06);c.rotation.x=-.16;
    // a brim that curves down at the sides, a button on top and a band
    const bg=new THREE.CylinderGeometry(.1,.1,.006,34,3),p=bg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setXYZ(i,x*.98,p.getY(i)-2.6*x*x-.5*Math.max(0,z)*Math.max(0,z),z*1.05)}bg.computeVertexNormals();const v=P(bg,topM,0,.0585,.082,head);v.rotation.x=.16;P(sph(.0085,10,8),topM,0,.157,-.03,head);const bd=P(new THREE.TorusGeometry(.1215,.0055,8,40).rotateX(Math.PI/2),topM,0,.04,-.011,head);bd.scale.set(.965,1,1.06);bd.rotation.x=-.16}
  if(judge||Math.random()<(kid?.12:.2)){const gm=judge?brass:dark,z=F.z(F.ew,.011)+.0165;for(const s of[-1,1]){P(new THREE.TorusGeometry(.0265,.0022,6,26),gm,s*(F.ew+.001),.009,z,head).castShadow=false;const t=P(new THREE.TubeGeometry(new THREE.LineCurve3(V3(s*(F.ew+.027),.014,z-.001),V3(s*(F.rx+.0035),.008,-.008)),2,.0018,6),gm,0,0,0,head);t.castShadow=false}const b=P(cyl(.0018,.0018,.024,6),gm,0,.013,z+.004,head);b.rotation.z=Math.PI/2}
  if(!fem&&!judge&&!kid&&Math.random()<.35)U.skinM.push(P(faceGeo(F,fem,true),hc,0,0,0,head));
  // arms and legs
  const arm=s=>{const a=new THREE.Group();a.position.set(s*.178*w,1.355,0);body.add(a);const u=P(limb(.046,.037,.27),topM,0,0,0,a);const f=new THREE.Group();f.position.y=-.27;a.add(f);const lo=P(limb(.036,.026,.23),topM,0,0,0,f);const h=P(sph(.033,14,10),sk,0,-.265,.006,f);h.scale.set(.75,1.25,1);a.rotation.z=s*.1;f.rotation.x=-.2;return{a,f,h,skin:[u,lo]}};
  const leg=s=>{const a=new THREE.Group();a.position.set(s*.066*w,.88,0);g.add(a);const u=P(limb(.064,.05,.42),botM,0,0,0,a);const f=new THREE.Group();f.position.y=-.42;a.add(f);const lo=P(limb(.05,.036,.38),botM,0,0,0,f);const t=new THREE.Group();t.position.y=-.38;f.add(t);const sh=P(new THREE.CapsuleGeometry(.04,.13,5,12).rotateX(Math.PI/2),shoe,0,-.035,.045,t);sh.scale.y=.8;return{a,f,t,skin:[u,lo],shoe:sh}};
  const L=arm(-1),Ra=arm(1),l1=leg(-1),l2=leg(1);
  if(!judge)seeded(outfit.next,()=>dressUp({g,P,body,torso,head,w,fem,kid,sk,hc,F,L,Ra,l1,l2,o:outfit}));
  if(judge){const b=box(.17,.23,.012,surf.walnut,0,-.27,.09,L.f);b.rotation.x=-1;box(.15,.2,.004,white,0,0,.009,b,false);mesh(cyl(.035,.035,.012,18).rotateX(Math.PI/2),brass,.09,1.28,.118,body);for(const s of[-1,1]){const r=box(.02,.07,.004,std({color:'#b5204f'}),.09+s*.012,1.23,.112,body,false);r.rotation.z=s*.2}L.a.rotation.x=-.5;L.f.rotation.x=-1.1}
  g.scale.setScalar(kid?rnd(.66,.74):rnd(.93,1.05));const fork=mesh(cyl(.0035,.0035,.13,6),steel,-.01,-.285,.05,Ra.f,false);fork.rotation.x=1.25;fork.visible=false;for(const A of[L,Ra]){fuse(A.a);fuse(A.f,[A.h,fork])}for(const G of[l1,l2]){fuse(G.a);fuse(G.f);fuse(G.t)}fuse(torso);fuse(head);fuse(body,[torso]);if(g.userData.skirt)fuse(g.userData.skirt);for(const l of g.userData.lids)fuse(l.parent);
  g.traverse(o=>{if(o.isMesh)o.frustumCulled=true});
  Object.assign(g.userData,{body,head,L,Ra,l1,l2,judge,kid:!!kid,fork,torso,ts:torso.scale.clone(),skin:sk.color.getHex(),hair:hc.color.getHex(),ph:rnd(9),cyc:rnd(),ges:'none',gt:rnd(1,4),gz:[0,0],gzt:rnd(2),blink:rnd(4),shift:rnd()<.5?1:-1,st:rnd(2,5),hw:0,bt:0,bp:3.6,bk:'bite'});return g}
const giftBox=()=>{const g=new THREE.Group();box(.24,.15,.24,std({color:'#f9bcc8',roughness:.6}),0,0,0,g);box(.245,.152,.035,std({color:'#b0184d',roughness:.5}),0,0,0,g,false);box(.035,.152,.245,std({color:'#b0184d',roughness:.5}),0,0,0,g,false);return g};
// expressions: eyelids (lower is wider), brow lift, brow tilt (positive is worried) and mouth
const MOOD={happy:{lid:-.4,up:0,tilt:.07,mouth:'smile'},shock:{lid:-.62,up:.014,tilt:.28,mouth:'shout'},disgust:{lid:.06,up:-.004,tilt:-.38,mouth:'grim'},cringe:{lid:.3,up:.002,tilt:.42,mouth:'grim'},bored:{lid:-.04,up:.001,tilt:-.03,mouth:'flat'},unsure:{lid:-.34,up:.005,tilt:.26,mouth:'flat'},awe:{lid:-.56,up:.013,tilt:.05,mouth:'smile'}};
// play a reaction: a mood on the face plus a movement of the body
function feel(p,mood,move,time){const u=p.g.userData;u.mood=mood;u.act={move,t:0,d:time,side:Math.random()<.5?-1:1}}
function react(u,J,dt){const a=u.act;if(!a)return;a.t+=dt;const x=a.t/a.d,e=Math.sin(Math.PI*clamp(x)),q=sst(0,.14,x)*(1-sst(.78,1,x)),
  arm=(K,ax,fx,ay)=>{if(u.judge&&K==='L')return;J[K+'a']=lerp(J[K+'a'],ax,q);J[K+'f']=lerp(J[K+'f'],fx,q);J[K+'y']=lerp(J[K+'y'],(K==='L'?1:-1)*ay,q)},both=(ax,fx,ay)=>{arm('R',ax,fx,ay);arm('L',ax+.08,fx+.06,ay)};
  if(a.move==='jump'){const c=(a.t*2.1)%1;J.hop=calm||a.t>1.4?0:Math.sin(Math.PI*c)*.15*q;both(-1.15,-2.1,.35);J.yaw=Math.sin(a.t*6)*.3*q;J.nod=.22*q}
  if(a.move==='cringe'){both(-.85,-2.1,.5);J.yaw=a.side*.5*q;J.nod=-.05*q;J.lean=-.1*q;J.roll=-a.side*.06*q}
  if(a.move==='look'){const g=Math.floor(a.t/.9);J.yaw=[.7,-.35,.95,-.75][g%4]*a.side*q;J.nod=[-.12,-.3,.05,-.2][g%4]*q;J.twist=J.yaw*.25}
  if(a.move==='shiver'){J.yaw+=Math.sin(a.t*24)*.06*q;J.lean=-.05*q;both(-.5,-1.75,.95)}
  if(a.move==='admire'){J.yaw=Math.sin(a.t*1.1)*.55*q*a.side;J.nod=-.24*e;J.twist=J.yaw*.3;if(a.side>0)arm('R',-.75,-2.25,.35);else both(-.35,-1.75,.8)}
  if(a.move==='sigh'){J.nod=.2*e;J.yaw=a.side*.35*q;J.lean=.05*e;J.Ra=lerp(J.Ra,.1,q)}
  if(a.t>=a.d){u.act=null;u.mood=u.rest||'happy'}}
// how people move: steps follow the distance walked, hips and feet carry the weight, and hands find something to do
const bump=(c,a,w)=>{let d=Math.abs(c-a);d=Math.min(d,1-d);d/=w;return Math.exp(-d*d)};
const GES={none:{R:[.05,-.22,.1],L:[.05,-.2,.1]},clasp:{R:[-.24,-1.12,.66],L:[-.2,-1.16,.66]},pocket:{R:[.16,-.62,.25],L:[.06,-.22,.1]},chin:{R:[-.62,-2.32,.42],L:[-.3,-1.45,.95]},arms:{R:[-.34,-1.5,1],L:[-.42,-1.42,1]}};
function pose(g,mode,t,dt){const u=g.userData,sc=g.scale.x,k=1-Math.exp(-dt*13),k2=1-Math.exp(-dt*5),gp=u.gp,S=mode==='sit'||mode==='eatsit',eat=mode.startsWith('eat'),kid=u.kid;
  u.sitT=clamp((u.sitT||0)+(S?1:-1.2)*dt/.95);const si=smooth(u.sitT),FL=mode.endsWith('floor'),LE=mode.endsWith('lean');u.flT=clamp((u.flT||0)+(FL?1:-1.3)*dt/1.15);u.leT=clamp((u.leT||0)+(LE?1:-1.6)*dt/.8);const fi=smooth(u.flT),li=smooth(u.leT),mid=Math.sin(Math.PI*u.sitT)+1.5*Math.sin(Math.PI*u.flT),sp=(u.spd||0)/sc,om=Math.abs(u.om||0);
  const G=u.gait=lerp(u.gait||0,clamp(Math.max(sp/1.2,Math.min(.38,om*.16)),0,1.12),1-Math.exp(-dt*9)),c=u.cyc=(u.cyc+dt*Math.max(sp,om*.2)/(lerp(.62,kid?1.2:1.3,Math.min(1,G))*lerp(1,gp.str,G)))%1,still=(1-G)*(1-si)*(1-fi)*(1-li);
  // standing: weight moves from one leg to the other
  u.st-=dt;if(u.st<=0){u.st=kid?rnd(1.2,3):rnd(3,7);u.shift*=-1}u.sh=lerp(u.sh||0,u.shift*still,1-Math.exp(-dt*2.2));
  const legs=[[u.l1,(c+.5)%1,-1],[u.l2,c,1]];let drop=-9;const hx=(.028*(u.sh||0)+.02*G*gp.sway*Math.sin(TAU*c))*.9*(1-si)*(1-fi);for(const[L,q,s]of legs){L.a.position.x=L.x0===undefined?L.x0=L.a.position.x:L.x0+hx;const rel=Math.max(0,-s*(u.sh||0));let h=-(.1+.4*gp.str*Math.cos(TAU*q))*G-.17*rel,n=G*(.05+.2*bump(q,.12,.07)+1.02*bump(q,.72,.115)*lerp(1,gp.str,.5))+.34*rel,f=G*(-.3*bump(q,.0,.05)+.6*bump(q,.58,.085)-.12*bump(q,.9,.06));
    if(kid&&still>.5&&(u.mood==='awe'||u.mood==='happy'))f+=Math.max(0,Math.sin(t*3.2+u.ph))*.3*still;
    h=lerp(h,-1.5-(kid?0:.03*s),si);n=lerp(n,kid?1.3+.28*Math.sin(t*2.6+s):1.46+.12*s,si);if(fi>0){h=lerp(h,kid?-1.42:-2.28-.09*s,fi);n=lerp(n,kid?2.35:2.26+.14*s,fi);f*=1-fi}if(li>0){h=lerp(h,s>0?-.5:-.2,li);n=lerp(n,s>0?1.02:.03,li)}f*=1-si;
    L.a.rotation.x=lerp(L.a.rotation.x,h,k);L.f.rotation.x=lerp(L.f.rotation.x,n,k);h=L.a.rotation.x;n=L.f.rotation.x;L.t.rotation.x=lerp(L.t.rotation.x,f-(kid&&S?0:h+n),k);L.a.rotation.z=lerp(L.a.rotation.z,lerp(s*(.03+.05*si)*(1-G*.6),s*(kid?.92:.13),fi)-hx/.8,k2);
    const pt=L.t.rotation.x+h+n;drop=Math.max(drop,.42*Math.cos(h)+.38*Math.cos(h+n)+(pt>0?.1*Math.sin(pt):-.05*Math.sin(pt)))}
  if(fi>0&&kid)drop=lerp(drop,.09,fi);
  // arms, body and head: start from walking or resting, then eating, talking, carrying or reacting on top
  // starting leans forward, stopping leans back, and a turn leans into the curve
  const ac=clamp((sp-(u.sp0??sp))/Math.max(dt,.001),-4,4);u.sp0=sp;u.ac=lerp(u.ac||0,ac,1-Math.exp(-dt*7));
  const sw=Math.cos(TAU*c),la=Math.cos(TAU*c-.42),J={hop:0,lean:gp.lean*(1-si)+.03*G+clamp(u.ac*.045,-.06,.1)+.018*G*Math.cos(2*TAU*c+.6)*gp.bob+(mid>0?.34*mid:0)-.1*li-(u.plate?.07:0)*fi,roll:-.035*(u.sh||0)+.03*G*Math.sin(TAU*c)*gp.sway-clamp((u.om||0)*.016,-.07,.07)*(G+.3),twist:-.13*G*sw*gp.arm,yaw:0,nod:0,tilt:0};
  for(const[L,,s]of legs){L.a.position.z=lerp(L.a.position.z,s*.02*G*sw,k);L.a.rotation.y=s*gp.toe*(1-si)}
  u.gt-=dt;if(u.gt<=0){u.gt=rnd(4,9);u.ges=kid?pick(['none','none','clasp']):pick(['none','clasp','pocket','chin','arms','none'])}
  const ge=GES[still>.6&&!eat?u.ges:'none'];for(const[K,s]of[['R',1],['L',-1]]){const w=-s*la*gp.arm;const[a,f,y]=ge[K];J[K+'a']=a*(1-G)+G*(.03-.44*w);J[K+'f']=f*(1-G)+G*(-.26-.42*Math.max(0,w+.25));J[K+'y']=-s*y*(1-G*.7);if(si>0){J[K+'a']=lerp(J[K+'a'],-.52,si);J[K+'f']=lerp(J[K+'f'],-.95,si);J[K+'y']=lerp(J[K+'y'],-s*.3,si)}if(fi>0){J[K+'a']=lerp(J[K+'a'],kid?-.6:-.95,fi);J[K+'f']=lerp(J[K+'f'],-.5,fi);J[K+'y']=lerp(J[K+'y'],-s*.12,fi)}}
  u.gzt-=dt;if(u.gzt<=0){u.gzt=kid?rnd(.6,1.9):rnd(1.2,3.6);u.gz=Math.random()<.45?[0,0]:[rnd(-.42,.42)*(kid?1.4:1),rnd(-.1,.13)]}J.yaw=u.gz[0]*(1-.5*G)+(u.lead||0);J.nod=u.gz[1]+(kid&&!S?-.14:0);if(u.eyeAt){const q=u.eyeAt;J.yaw=clamp(q[0],-.95,.95);J.nod=clamp(q[1],-.4,.4)}J.tilt=Math.sin(t*.8+u.ph)*.03;
  if(u.talk&&!eat&&G<.5){const q=Math.sin(t*3.1+u.ph),z=Math.sin(t*4.7+u.ph*2);J.Ra=-.42+.1*q;J.Rf=-1.25-.28*z;J.Ry=-.12+.2*q;J.nod+=.05*z;J.tilt+=.035*q;if(!u.eyeAt)J.yaw*=.3}
  let chew=0,lift=0;if(eat){u.bt+=dt/u.bp;if(u.bt>=1){u.bt=0;u.bk=u.cup&&!u.plate&&Math.random()<.34?'sip':'bite';u.bp=u.bk==='sip'?rnd(3,4):rnd(3.2,5)}const b=u.bt,to=smooth(b/.13),up=smooth((b-.2)/.17)*(1-smooth((b-.5)/.17)),back=smooth((b-.66)/.14),K=u.bk==='sip'?'L':'R',s=K==='R'?1:-1;
    for(const[Q,z]of[['R',1],['L',-1]]){J[Q+'a']=-.5;J[Q+'f']=-1.02;J[Q+'y']=-z*.32}const w=to*(1-back);J[K+'a']=lerp(lerp(-.5,-.7,w),-1.2,up);J[K+'f']=lerp(lerp(-1.02,-.72,w),-2.02,up);J[K+'y']=-s*lerp(.32,.62,up);J.nod=lerp(.16*w,K==='L'?-.1:.05,up);J.yaw*=1-w;J.lean+=.05*w;if(u.plate){J.La=kid?-.4:-.5;J.Lf=-1.5;J.Ly=.45}chew=u.bk==='bite'&&b>.5&&b<.95?1:0;lift=K==='L'?up:0}
  u.lift=lift;u.fork.visible=eat&&u.bk==='bite';
  react(u,J,dt);
  if(u.box)for(const[K,s]of[['R',1],['L',-1]]){J[K+'a']=-.72;J[K+'f']=-.8;J[K+'y']=-s*.3}
  u.hw=lerp(u.hw,u.hold?1:0,1-Math.exp(-dt*6));const hz=u.hold||u.hs||0;if(u.hold)u.hs=u.hold;
  for(const[A,K,s]of[[u.L,'L',-1],[u.Ra,'R',1]]){const h=s===hz?u.hw:0,jl=u.judge&&s<0;if(!jl){A.a.rotation.x=lerp(A.a.rotation.x,lerp(J[K+'a'],kid?-.1:-.05,h),k);A.a.rotation.y=lerp(A.a.rotation.y,lerp(J[K+'y'],0,h),k);A.f.rotation.x=lerp(A.f.rotation.x,lerp(J[K+'f'],-.12,h),k)}A.a.rotation.z=lerp(A.a.rotation.z,s*lerp(.09,kid?1.42:.3,h),k)}
  // turn about the hips, not the floor
  const b=u.body;b.rotation.x=lerp(b.rotation.x,J.lean,k);b.rotation.z=lerp(b.rotation.z,J.roll,k2);b.rotation.y=lerp(b.rotation.y,J.twist,k);b.position.set(.9*Math.sin(b.rotation.z)+.028*(u.sh||0)+.02*G*gp.sway*Math.sin(TAU*c),.9*(1-Math.cos(b.rotation.x)),-.9*Math.sin(b.rotation.x));
  const br=Math.sin(t*(kid?2.3:1.65)+u.ph);u.torso.scale.set(u.ts.x*(1+.006*br),u.ts.y,u.ts.z*(1+.02*br));
  const H=u.head.rotation;u.wy=J.yaw;u.wx=J.nod;const sz=u.act||Math.abs(J.yaw-b.rotation.y-H.y)>.16||G>.2?1:.35;H.y=lerp(H.y,clamp(J.yaw-b.rotation.y,-1.15,1.15),1-Math.exp(-dt*6*sz));H.x=lerp(H.x,J.nod-b.rotation.x*.7,1-Math.exp(-dt*7));H.z=lerp(H.z,J.tilt-b.rotation.z*.8,k2);
  u.hop=lerp(u.hop||0,J.hop,k);g.position.y=sc*(drop-.8)+(kid?.17*si:0)+u.hop;
  face(u,t,dt,chew);
  if(u.skirt){u.skirt.rotation.x=lerp(u.skirt.rotation.x,-1.15*Math.max(si,fi),k);u.skirt.rotation.z=.05*G*Math.sin(TAU*c);u.skirt.scale.z=(1+.38*Math.min(1,G)*(1-si))*(1-.35*si);u.skirt.scale.y=lerp(u.skirt.scale.y,1-.15*si,k)}}
