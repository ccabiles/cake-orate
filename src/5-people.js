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
  f.z=(x,y)=>.108*Math.sqrt(Math.max(.02,1-(x/f.tap(y)/f.rx)**2-(y/.13)**2))+f.d(x,y);return f}
function faceGeo(f,fem,inflate){const nu=64,nv=54,P=[],C=[],ix=[],up=t=>.42*t+.58*t*t*t;for(let j=0;j<=nv;j++){const b=j/nv*2-1,th=Math.PI/2+Math.PI/2*(b<0?-1:1)*Math.min(1,.55*Math.abs(b)+.45*Math.abs(b)**2.2),cy=Math.cos(th),sy=Math.sin(th);for(let i=0;i<=nu;i++){const ph=Math.PI*up(i/nu*2-1);let y=.13*cy,x=Math.sin(ph)*sy*f.rx*f.tap(y),z=Math.cos(ph)*sy*.108;const fr=sst(.1,.55,Math.cos(ph)*sy);z+=f.d(x,y)*fr;if(z<0)z*=1.02;
      const X=Math.abs(x);let m=1;if(inflate){m=sst(-.03,-.052,y-.35*Math.max(0,X-.03))*sst(-.35,.1,Math.cos(ph))*(1-.95*gs(x,y,0,-.058,.026,.0085));const k=-.008+.0165*m,l=Math.hypot(x,y+.02,z)||1;x+=x/l*k;y+=(y+.02)/l*k;z+=z/l*k}P.push(x,y,z);
      if(!inflate){const bl=fr*(.42*gs(X,y,.056,-.024,.02,.016)+.22*gs(x,y,0,-.022,.012,.01)),sh=1-fr*(.2*gs(X,y,f.ew,.02,.024,.011)+.16*gs(x,y,0,-.0345,.014,.0045)+.13*gs(x,y,0,-.0765,.02,.006)+.1*gs(X,y,.0175*f.nw,-.021,.004,.008))-.22*sst(-.085,-.128,y)*(1-.5*fr);C.push(sh,sh*(1-.42*bl),sh*(1-.36*bl))}
      if(i<nu&&j<nv){const a=j*(nu+1)+i;ix.push(a,a+nu+1,a+1,a+1,a+nu+1,a+nu+2)}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));if(!inflate)g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(ix);g.computeVertexNormals();return g}
// a tube that thins towards both ends, for lips and brows
function taper(pts,r,flat=1){const c=new THREE.CatmullRomCurve3(pts),n=16,m=7,g=new THREE.TubeGeometry(c,n,r,m),p=g.attributes.position,q=V3();for(let i=0;i<=n;i++){c.getPointAt(i/n,q);const k=Math.pow(Math.sin(Math.PI*(.06+.88*i/n)),.7);for(let j=0;j<=m;j++){const a=i*(m+1)+j;p.setXYZ(a,q.x+(p.getX(a)-q.x)*k,q.y+(p.getY(a)-q.y)*k*flat,q.z+(p.getZ(a)-q.z)*k)}}g.computeVertexNormals();return g}
const eyeMs={},eyeMat=c=>eyeMs[c]??=phy({roughness:.12,clearcoat:1,map:(()=>{const t=textTex(512,256,()=>{});t.redraw((g,w,h)=>{g.fillStyle='#fbf6f1';g.fillRect(0,0,w,h);const x=w*.25,y=h*.5,d=(r,f,dx=0,dy=0)=>{g.fillStyle=f;g.beginPath();g.arc(x+dx,y+dy,r,0,TAU);g.fill()};d(49,'#1d1310');const l=g.createRadialGradient(x,y+8,8,x,y,46);l.addColorStop(0,c);l.addColorStop(.55,c);l.addColorStop(1,'#1d1310');d(45,l);d(23,'#0b0706');d(11,'#ffffff',15,-17);d(5,'#ffffffb0',-14,15)});return t})()});
const hairB=tex(128,128,(g,w,h)=>{fill(g,'#808080',w,h);for(let i=0;i<150;i++){g.strokeStyle=pick(['#ffffff55','#00000055','#ffffff33','#00000066']);g.lineWidth=rnd(.6,2.4);const x=rnd(w);g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+rnd(-5,5),h*.3,x+rnd(-5,5),h*.7,x,h);g.stroke()}},3,1);
function makePerson(judge){
  const g=new THREE.Group(),sk=std({color:pick(SKIN),roughness:.55}),hc=std({color:judge?'#c9c4c6':pick(HAIR),roughness:.6,bumpMap:hairB,bumpScale:1.6}),topM=std({color:judge?'#27345c':pick(CLOTH),roughness:.92,bumpMap:T.cloth,bumpScale:.5}),botM=std({color:judge?'#27345c':pick(['#3d4663','#54453f','#2e2b31','#7a6a5c','#5a6d88']),roughness:.9}),shoe=std({color:pick(['#3b2a25','#f3ece6','#7c2f33']),roughness:.5});
  const fem=judge?0:Math.random()<.5,w=judge?1:rnd(.9,1.16),P=(geo,m,x,y,z,par=g)=>mesh(geo,m,x,y,z,par);
  const body=new THREE.Group();g.add(body);
  const torso=P(lathe(fem?[[.0001,.84],[.155,.86],[.165,.95],[.125,1.1],[.15,1.27],[.14,1.37],[.06,1.43],[.0001,1.44]]:[[.0001,.84],[.15,.86],[.152,1],[.158,1.15],[.172,1.3],[.15,1.39],[.06,1.44],[.0001,1.45]],28),topM,0,0,0,body);torso.scale.set(w,1,.68*w);
  const skirt=fem&&Math.random()<.5;if(skirt){const s=P(lathe([[.13,.08],[.17,-.03],[.27,-.48],[.265,-.48],[.15,-.03]],28),Math.random()<.5?topM:botM,0,.98,0,body);s.scale.set(w,1,.8);s.material.side=2;g.userData.skirt=s}
  P(cyl(.045,.055,.1,14),sk,0,1.46,0,body);
  const head=new THREE.Group();head.position.set(0,1.625,0);head.scale.setScalar(1.2);body.add(head);
  const F=faceShape(fem),fm=sk.clone();fm.vertexColors=true;P(faceGeo(F,fem),fm,0,0,0,head);
  const tone=(c,k)=>sk.color.clone().lerp(new THREE.Color(c),k),lidM=std({color:fem?tone('#8a4a58',.28):tone('#5a2a1c',.14),roughness:.6}),lash=new THREE.MeshBasicMaterial({color:'#1c110e'}),iris=eyeMat(pick(['#6b4326','#4f7a4a','#3f78a8','#7d5a34']));
  for(const s of[-1,1]){const ear=P(sph(.024,12,10),sk,s*(F.rx+.001),-.006,-.008,head);ear.scale.set(.42,1.2,.8);const er=P(new THREE.TorusGeometry(.016,.0038,6,14),sk,s*(F.rx+.006),-.005,-.006,head);er.scale.y=1.3;er.rotation.y=Math.PI/2-s*.3;
    const ez=F.z(F.ew,.012)-.0085,eye=new THREE.Group();eye.position.set(s*F.ew,.011,ez);head.add(eye);const e=P(new THREE.SphereGeometry(.0195,20,14),iris,0,0,0,eye);e.castShadow=false;e.rotation.y=-s*.05;
    const lid=new THREE.Group();lid.rotation.x=-.12;eye.add(lid);P(new THREE.SphereGeometry(.0211,18,8,0,TAU,0,1.25),lidM,0,0,0,lid);const ln=P(new THREE.TorusGeometry(.0201,fem?.0019:.0013,6,26),lash,0,.0066,0,lid);ln.rotation.x=Math.PI/2;ln.castShadow=false;(g.userData.lids??=[]).push(lid);
    const low=P(new THREE.SphereGeometry(.0206,16,6,0,TAU,2.15,1),sk,0,0,0,eye);low.rotation.x=-.28;low.castShadow=false;
    const by=fem?.043:.0405,bc=V3(s*.037,by,F.z(.037,by)),bg=new THREE.Group(),bp=(x,y)=>V3(s*x,y,F.z(x,y)+.0015).sub(bc);bg.position.copy(bc);head.add(bg);P(taper([bp(.016,by-.002),bp(.03,by+.0045),bp(.045,by+.0045),bp(.059,by-.003)],fem?.0036:.0052,1),hc,0,0,0,bg).castShadow=false;(g.userData.brows??=[]).push({g:bg,s,y:by})}
  const lips=std({color:tone(fem?'#b3243f':'#9c3a3c',fem?.62:.45),roughness:.38}),dk=new THREE.MeshBasicMaterial({color:tone('#3a0d10',.85)});
  const mouth=(w,up,op)=>{const m=new THREE.Group();head.add(m);const X=[-1,-.55,-.2,0,.2,.55,1],L=(o,b)=>X.map(x=>{const y=-.0565+up*x*x*w*.42+o*(1-x*x),q=x*w;return V3(q,y,F.z(q,y)+b)});P(taper(L(.0032+op*.4,.001),.0038*F.lp,.8),lips,0,0,0,m).castShadow=false;P(taper(L(-.0042-op,.0012),.0047*F.lp,.85),lips,0,0,0,m).castShadow=false;const k=P(taper(L(-op*.3,.0034),.0013+op*.5,1),dk,0,0,0,m);k.castShadow=false;return m},smile=mouth(.027,.9,.0012),flat=mouth(.021,-.35,0),grim=mouth(.026,-.62,.0042),shout=new THREE.Group();
  {const t=P(taper([-1,-.5,0,.5,1].map(x=>V3(x*.021,-.0575-.0085*x*x,F.z(x*.021,-.0575)+.0052)),.0036,1),white,0,0,0,grim);t.castShadow=false;const z=F.z(0,-.06)-.001;shout.position.set(0,-.064,z);shout.rotation.x=.12;head.add(shout);const o=P(sph(.0135,18,12),dk,0,0,0,shout);o.scale.set(.95,1.3,.45);const rr=P(new THREE.TorusGeometry(.0135,.0036*F.lp,8,26),lips,0,0,.003,shout);rr.scale.set(.98,1.32,1);const tg=P(sph(.0085,12,8),std({color:'#c4495a',roughness:.4}),0,-.0085,.003,shout);tg.scale.set(1,.6,.5);for(const q of[o,rr,tg])q.castShadow=false}
  const mouths={smile,flat,grim,shout};for(const m in mouths)mouths[m].visible=m==='smile';

  // hair
  const cap=(y,th,z=-.012,s=1.13)=>{const h=P(new THREE.SphereGeometry(.105*s,26,16,0,TAU,0,th),hc,0,y,z,head);h.scale.set(.96,1.1,1.07);h.rotation.x=-.42;return h},style=judge?'bun':fem?pick(['bob','long','bun','curl']):pick(['short','short','curl','bald','cap']);
  if(style!=='bald'&&style!=='curl')cap(.012,1.62);
  if(style==='bob'||style==='long'){const L=style==='long'?.3:.15,h=P(new THREE.CylinderGeometry(.112,.122,L,24,1,true,Math.PI*.42,Math.PI*1.16),hc,0,-L/2+.03,-.012,head);h.material.side=2}
  if(style==='bun')P(sph(.05,16,12),hc,0,.11,-.07,head);
  if(style==='curl')for(let i=0;i<46;i++){const a=rnd(TAU),t=Math.acos(rnd(-.15,1)),x=Math.sin(t)*Math.cos(a),y=Math.cos(t),z=Math.sin(t)*Math.sin(a);if(z>.35&&y<.55)continue;P(sph(rnd(.024,.034),8,6),hc,x*.1,y*.125+.01,z*.1-.01,head)}
  if(style==='cap'){const c=P(new THREE.SphereGeometry(.127,28,14,0,TAU,0,1.5),topM,0,.036,-.01,head);c.scale.set(.98,1,1.05);c.rotation.x=-.1;const v=P(cyl(.088,.088,.008,28),topM,0,.062,.098,head);v.scale.set(1,1,.95);v.rotation.x=.14}
  if(judge||Math.random()<.2){const gm=judge?brass:dark,z=F.z(F.ew,.011)+.0165;for(const s of[-1,1]){P(new THREE.TorusGeometry(.0265,.0022,6,26),gm,s*(F.ew+.001),.009,z,head).castShadow=false;const t=P(cyl(.0017,.0017,.1,6),gm,s*(F.rx-.006),.012,z-.055,head);t.rotation.x=Math.PI/2;t.castShadow=false}const b=P(cyl(.0018,.0018,.024,6),gm,0,.013,z+.004,head);b.rotation.z=Math.PI/2}
  if(!fem&&!judge&&Math.random()<.35)P(faceGeo(F,fem,true),hc,0,0,0,head);
  // arms and legs
  const arm=s=>{const a=new THREE.Group();a.position.set(s*.178*w,1.355,0);body.add(a);P(limb(.046,.037,.27),topM,0,0,0,a);const f=new THREE.Group();f.position.y=-.27;a.add(f);P(limb(.036,.026,.23),topM,0,0,0,f);const h=P(sph(.033,14,10),sk,0,-.265,.006,f);h.scale.set(.75,1.25,1);a.rotation.z=s*.1;f.rotation.x=-.2;return{a,f}};
  const leg=s=>{const a=new THREE.Group();a.position.set(s*.078*w,.88,0);g.add(a);P(limb(.072,.05,.42),skirt?sk:botM,0,0,0,a);const f=new THREE.Group();f.position.y=-.42;a.add(f);P(limb(.05,.036,.38),skirt?sk:botM,0,0,0,f);const sh=P(new THREE.CapsuleGeometry(.04,.13,5,12).rotateX(Math.PI/2),shoe,0,-.415,.045,f);sh.scale.y=.8;return{a,f}};
  const L=arm(-1),Ra=arm(1),l1=leg(-1),l2=leg(1);
  if(judge){const b=box(.17,.23,.012,surf.walnut,0,-.27,.09,L.f);b.rotation.x=-1;box(.15,.2,.004,white,0,0,.009,b,false);mesh(cyl(.035,.035,.012,18).rotateX(Math.PI/2),brass,.09,1.28,.118,body);for(const s of[-1,1]){const r=box(.02,.07,.004,std({color:'#b5204f'}),.09+s*.012,1.23,.112,body,false);r.rotation.z=s*.2}L.a.rotation.x=-.5;L.f.rotation.x=-1.1}
  g.scale.setScalar(rnd(.93,1.05));g.traverse(o=>{if(o.isMesh)o.frustumCulled=true});
  Object.assign(g.userData,{body,head,L,Ra,l1,l2,mouths,judge,ph:rnd(9)});return g}
const giftBox=()=>{const g=new THREE.Group();box(.24,.15,.24,std({color:'#f9bcc8',roughness:.6}),0,0,0,g);box(.245,.152,.035,std({color:'#b0184d',roughness:.5}),0,0,0,g,false);box(.035,.152,.245,std({color:'#b0184d',roughness:.5}),0,0,0,g,false);return g};
// expressions: eyelids (lower is wider), brow lift, brow tilt (positive is worried) and mouth
const MOOD={happy:{lid:-.12,up:0,tilt:0,mouth:'smile'},shock:{lid:-.62,up:.014,tilt:.28,mouth:'shout'},disgust:{lid:.28,up:-.004,tilt:-.38,mouth:'grim'},cringe:{lid:.42,up:.002,tilt:.42,mouth:'grim'},bored:{lid:.34,up:.001,tilt:-.03,mouth:'flat'},unsure:{lid:-.2,up:.005,tilt:.26,mouth:'flat'},awe:{lid:-.5,up:.013,tilt:.05,mouth:'smile'}};
// play a reaction: a mood on the face plus a movement of the body
function feel(p,mood,move,time){const u=p.g.userData;u.mood=mood;u.act={move,t:0,d:time,side:Math.random()<.5?-1:1}}
function react(u,t,dt,k,sit){const a=u.act;let yaw=0,nod=0,lean=0,jump=0;if(a){a.t+=dt;const x=a.t/a.d,e=Math.sin(Math.PI*clamp(x)),q=sst(0,.12,x)*(1-sst(.82,1,x)),arm=(A,ax,fx,az)=>{A.a.rotation.x=lerp(A.a.rotation.x,ax,q);A.f.rotation.x=lerp(A.f.rotation.x,fx,q);A.z=az*q};
  if(a.move==='jump'){const c=(a.t*2.1)%1;jump=calm||a.t>1.4?0:Math.abs(Math.sin(Math.PI*c))*(sit?.05:.15)*q;arm(u.Ra,-2.3,-.9,.35);if(!u.judge)arm(u.L,-2.3,-.9,.35);yaw=Math.sin(a.t*7)*.3*q;nod=.22*q}
  if(a.move==='cringe'){arm(u.Ra,-1.25,-1.95,-.25);if(!u.judge)arm(u.L,-1.1,-1.95,-.25);yaw=a.side*.5*q;nod=-.05*q;lean=-.13*q}
  if(a.move==='look'){yaw=Math.sin(a.t*1.9)*.85*q*a.side;nod=Math.sin(a.t*1.3)*-.22*q}
  if(a.move==='shiver'){yaw=Math.sin(a.t*24)*.07*q;lean=-.06*q;arm(u.Ra,-.95,-1.9,-.3);if(!u.judge)arm(u.L,-.95,-1.9,-.3)}
  if(a.move==='admire'){yaw=Math.sin(a.t*1.3)*.6*q*a.side;nod=-.24*e;arm(u.Ra,-1.2,-1.75,-.25)}
  if(a.move==='sigh'){nod=.2*e;yaw=a.side*.35*q}
  if(a.t>=a.d){u.act=null;u.mood=u.rest||'happy'}}
 u.head.rotation.y=lerp(u.head.rotation.y,yaw,k*.9);u.head.rotation.x=lerp(u.head.rotation.x,nod,k*.9);u.body.rotation.x=lerp(u.body.rotation.x,lean,k);u.body.position.y=jump;for(const[A,s]of[[u.L,-1],[u.Ra,1]]){A.a.rotation.z=lerp(A.a.rotation.z,s*(.1+(a?A.z||0:0)),k)}}
function pose(p,mode,t,dt){const u=p.userData,k=1-Math.exp(-dt*9),s=Math.sin(t*6.6+u.ph),go=(o,x)=>o.rotation.x=lerp(o.rotation.x,x,k);const w=mode==='walk',sit=mode==='sit',eat=mode==='eat'||mode==='eatsit',S=sit||mode==='eatsit';
  go(u.l1.a,S?-1.5:w?s*.5:0);go(u.l2.a,S?-1.5:w?-s*.5:0);go(u.l1.f,S?1.5:w?Math.max(0,-s)*.7+.08:0);go(u.l2.f,S?1.5:w?Math.max(0,s)*.7+.08:0);
  const hold=u.box?-.75:null;if(!u.judge){go(u.L.a,hold??(S?-.5:w?-s*.4:.04));go(u.L.f,hold??(S?-.9:-.25))}
  const e=Math.sin(t*3);go(u.Ra.a,hold??(eat?-.75-.25*e:w?s*.4:S?-.5:.04));go(u.Ra.f,hold??(eat?-1.5-.55*e:S?-.9:-.25));
  p.position.y=lerp(p.position.y,S?-.4:w?Math.abs(s)*.022:0,k);u.body.scale.y=1+Math.sin(t*1.7+u.ph)*.004;u.head.rotation.z=Math.sin(t*.9+u.ph)*.04;const bl=(t*.31+u.ph)%1<.035;const M=MOOD[u.mood]||MOOD.happy;for(const l of u.lids)l.rotation.x=lerp(l.rotation.x,bl&&M.lid<.3&&M.lid>-.3?.8:M.lid,bl?1:k);for(const b of u.brows){b.g.position.y=lerp(b.g.position.y,b.y+M.up,k);b.g.rotation.z=lerp(b.g.rotation.z,b.s*M.tilt,k)}for(const m in u.mouths)u.mouths[m].visible=m===M.mouth;react(u,t,dt,k,S);if(u.skirt){u.skirt.rotation.x=lerp(u.skirt.rotation.x,S?-1.15:0,k);u.skirt.scale.y=lerp(u.skirt.scale.y,S?.85:1,k)}}
