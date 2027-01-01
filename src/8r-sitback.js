/* ---------- sit back: nobody has to do anything. The view drifts between the street, the room, the cakes and the guests until the player taps ---------- */
// lull: the running view, or null. cur is the shot on screen. Guests at the counter do not lose patience meanwhile
let lull=null;const LULLORD=['street','room','cakes','guest','window','cab','guest','fire','patio','guest','behind','up','guest'];
const shotOf=(d,a,b,fov,o={})=>({d,a,b,fov,v:0,...o});
const LULL={
  street:as=>{const q=sideCam(as).p;return shotOf(10,[q.x-1.7,q.y+.25,q.z,-.1,2.3,RZ],[q.x+1.5,q.y-.15,q.z-1.1,.3,2.1,RZ],[49,88],{out:true})},
  room:()=>shotOf(10,[1.5,2.3,4.1,-.9,1.05,.1],[.3,2.2,4.3,-.3,1.05,0],[48,82]),
  behind:()=>shotOf(9,[-1.3,2.05,-1.75,.7,.95,3],[.3,1.95,-1.6,.1,1,3],[46,82]),
  window:()=>shotOf(9,[-1.1,1.82,2.4,-.9,1.45,RZ],[.3,1.78,2.6,.3,1.4,RZ],[46,74]),
  cakes:as=>{const x=S.case.slice(0,Math.min(6,capN())).map((c,i)=>c&&SLOT[i].x).filter(c=>c===0||c);if(!x.length)return null;const l=Math.min(...x),r=Math.max(...x),m=r-l<.2?.16:0,ly=as<1?1.2:1.1;return shotOf(10,[l-m-.05,1.5,-.86,l,ly,-.02],[r+m+.05,1.44,-.8,r,ly,-.02],[36,58])},
  cab:()=>S.up.cab&&S.case.slice(6).some(Boolean)?shotOf(9,[2.5,1.98,2.8,3.72,1.7,1.64],[2.62,1.8,2.55,3.72,1.1,1.62],[34,58]):null,
  fire:()=>S.up.fire?shotOf(8,[-1.5,1.5,-.75,-3.8,.95,-1.8],[-2.05,1.3,-1.0,-3.8,.85,-1.84],[40,62]):null,
  patio:as=>S.up.patio?as<1?shotOf(9,[2.3,2.05,11.3,-1.75,1.1,6.7],[1.1,1.95,11.2,-1.9,1.05,6.7],[40,84],{v:1,out:true}):shotOf(9,[1.95,2.5,8.2,-2.1,.7,6.75],[1.1,2.4,8.5,-2.1,.7,6.75],[40,80],{v:1,out:true}):null,
  up:()=>S.up.upfl?shotOf(9,[-.5,UPY+1.8,-1,.1,UPY+1.1,3.2],[.7,UPY+1.7,-.95,-.1,UPY+1.1,3.2],[50,82],{v:2}):null,
  guest:()=>guestShot()};
const shown=o=>{for(let q=o;q;q=q.parent)if(!q.visible)return false;return true};
const sightR=new THREE.Raycaster();
// one guest who is not walking, seen from the front at a polite distance, with nothing and nobody in between
function guestShot(){const L=folk.filter(p=>p.g.parent&&!p.acts[0]?.go&&!p.acts[0]?.climb&&p!==lull.last&&p.g.userData.head);L.sort(()=>Math.random()-.5);
  for(const p of L.slice(0,5)){const zone=p.g.position.y>1.5?2:p.g.position.z>RZ+.2?1:0;if(zone===1&&!S.up.patio)continue;const h=headPos(p).clone();h.y-=.2;const f=p.g.rotation.y;
    for(const d of[1.55,1.2])for(const a of[.45,-.45,.85,-.85,.1,1.2,-1.2]){const at=(k,s)=>V3(h.x+Math.sin(f+k)*s,h.y+.1,h.z+Math.cos(f+k)*s),c=at(a,d);if(zone===0&&(Math.abs(c.x)>3.55||c.z>5||c.z<-2.1||c.z>-.62&&c.z<.62))continue;if(zone===1&&(c.z<RZ+.5||c.z>12))continue;if(zone===2&&(Math.abs(c.x)>3.5||c.z>5||c.z<-1.6))continue;
      if(folk.some(q=>q!==p&&q.g.parent&&Math.abs(q.g.position.y-p.g.position.y)<1.5&&Math.hypot(q.g.position.x-c.x,q.g.position.z-c.z)<.5))continue;
      // nobody else between the camera and the guest
      if(folk.some(q=>{if(q===p||!q.g.parent||Math.abs(q.g.position.y-p.g.position.y)>1.5)return false;const k=clamp(((q.g.position.x-h.x)*(c.x-h.x)+(q.g.position.z-h.z)*(c.z-h.z))/(d*d));return k>.12&&Math.hypot(h.x+(c.x-h.x)*k-q.g.position.x,h.z+(c.z-h.z)*k-q.g.position.z)<.4}))continue;
      const e=Math.sign(a)*.13,ends=[at(a-e,d*1.06),at(a+e,d*.94)];if(!ends.every(q=>openTo(h,q,p)))continue;lull.last=p;const[u,w]=ends;return shotOf(8,[u.x,u.y,u.z,h.x,h.y-.1,h.z],[w.x,w.y,w.z,h.x,h.y-.07,h.z],[30,50],{v:zone,out:zone===1,p,at:p.g.position.clone()})}}
  return null}
function openTo(h,c,p){const dir=c.clone().sub(h),len=dir.length();sightR.set(h,dir.normalize());sightR.near=.2;sightR.far=len+.28;return!sightR.intersectObjects([shop,guestG,patioG,upG],true).some(q=>{if(q.object.material.transparent||!shown(q.object))return false;for(let o=q.object;o;o=o.parent)if(o===p.g)return false;return true})}
function nextShot(as){for(let i=0;i<LULLORD.length;i++){const k=LULLORD[lull.i++%LULLORD.length],s=LULL[k](as);if(s){s.k=k;s.t=0;return s}}return LULL.room()}
function startLull(){if(lull||station!=='counter'||dialogOpen()||cutScene||ph)return;(S.taught??={}).sit=1;save();A.play('tap');shutSay();lull={i:0,cur:null,wait:.7,v0:view,t:0,at:performance.now()};$('ui').classList.add('lull');const e=$('lull');e.hidden=false;e.classList.remove('q');e.focus({preventScroll:true});veil(850);navigator.wakeLock?.request('screen').then(l=>{if(lull)lull.lock=l;else l.release()}).catch(()=>{})}
function endLull(){if(!lull)return;const l=lull;lull=null;l.lock?.release().catch(()=>{});$('ui').classList.remove('lull');$('lull').hidden=true;if(station==='counter')setView(l.v0);C.snap=true;veil(120);refreshTray()}
function stepLull(dt){stepChair(dt);if(!lull)return;if(station!=='counter'||dialogOpen()||cutScene||ph){endLull();return}lull.t+=dt;if(lull.t>4.5)$('lull').classList.add('q');const s=lull.cur;
  if(lull.wait>0){lull.wait-=dt;if(lull.wait<=0){const n=nextShot(innerWidth/innerHeight);lull.cur=n;if(view!==n.v){view=n.v;drawViews()}}}
  // cut away early when the guest gets up, or when somebody is about to walk into the camera
  else if(s.t>s.d-.7||s.t>.8&&(s.p&&(!s.p.g.parent||s.p.g.position.distanceTo(s.at)>.3)||cam.position.y-ZY[s.v]<2&&folk.some(q=>q.g.parent&&Math.abs(q.g.position.y-ZY[s.v])<1&&Math.hypot(q.g.position.x-cam.position.x,q.g.position.z-cam.position.z)<.45))){lull.wait=.7;veil(850)}if(s)s.t+=dt}
// the camera for the shot on screen: a slow, even glide
function lullCam(as,hf){const s=lull.cur,k=calm?.5:clamp(s.t/s.d),L=s.a.map((a,i)=>lerp(a,s.b[i],k));aimAt(...L);G.fov=hf(s.fov[as<1?0:1]);return!!s.out}
/* the way in: a little armchair that lives on the counter, next to the register. Tap it to sit back */
const restG=new THREE.Group();restG.position.set(.87,.95,-.13);restG.rotation.y=Math.PI+.2;shop.add(restG);const chairB=new THREE.Group();restG.add(chairB);
{const g=chairB,vel=kept(()=>phy({color:'#e0718f',roughness:.78,sheen:1,sheenRoughness:.4,sheenColor:new THREE.Color('#ffd3de')})),deep=kept(()=>phy({color:'#c9557a',roughness:.8,sheen:1,sheenRoughness:.4,sheenColor:new THREE.Color('#ffc4d4')})),cream=kept(()=>std({color:'#fff1dc',roughness:.95})),
  // a soft block: rounded corners, a little puffed
  soft=(w,h,d,r,m,x,y,z,rx=0)=>{const s=new THREE.Shape(),a=w/2-r,b=h/2-r;s.moveTo(-a,-h/2);s.lineTo(a,-h/2);s.absarc(a,-b,r,-Math.PI/2,0);s.absarc(a,b,r,0,Math.PI/2);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.absarc(-a,-b,r,Math.PI,Math.PI*1.5);const e=Math.min(r*.55,d*.4),q=new THREE.ExtrudeGeometry(s,{depth:d-2*e,bevelEnabled:true,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:5,curveSegments:10});q.translate(0,0,-(d-2*e)/2);const o=mesh(q,m,x,y,z,g);o.rotation.x=rx;return o};
  for(const[x,z]of[[-.075,.065],[.075,.065],[-.075,-.06],[.075,-.06]]){const l=mesh(cyl(.011,.007,.035,12),surf.walnut,x,.0175,z,g);l.rotation.set(z>0?-.12:.12,0,x>0?.12:-.12)}
  soft(.19,.055,.165,.02,deep,0,.06,0);soft(.135,.045,.14,.02,vel,0,.1,.018);soft(.185,.17,.05,.055,vel,0,.17,-.07,-.14);
  for(const x of[-1,1]){soft(.045,.1,.155,.02,vel,x*.088,.095,.008);const r=mesh(new THREE.CapsuleGeometry(.0245,.115,8,18),vel,x*.089,.147,.008,g);r.rotation.x=Math.PI/2;mesh(sph(.0085,12,9),brass,x*.089,.147,.0905,g,false).scale.z=.4}
  for(const[x,y]of[[-.045,.2],[0,.2],[.045,.2],[-.023,.165],[.023,.165]])mesh(sph(.0052,10,8),deep,x,y,-.0435-(y-.17)*.14,g,false).scale.z=.5;
  const pil=soft(.07,.07,.03,.02,cream,.022,.15,-.012,-.3);pil.rotation.z=.35;const ht=mesh(sph(.011,12,9),std({color:'#b5204f',roughness:.8}),.022,.151,.006,g,false);ht.scale.z=.4;
  // a knitted throw over one arm
  const th=box(.056,.004,.075,cream,-.089,.1735,.01,g);box(.004,.06,.075,cream,-.1165,.144,.01,g);for(let i=0;i<6;i++)box(.003,.014,.004,cream,-.1165,.108,-.021+i*.0125,g,false)}
const chairAt=V3(.87,1.06,-.13);
function chairHit(r){return!view&&!lull&&r.ray.distanceToPoint(chairAt)<.155}
function chairBox(){let l=1e9,t=1e9,r=-1e9,b=-1e9;for(const x of[-.12,.12])for(const y of[.95,1.2]){_v.set(chairAt.x+x,y,chairAt.z).project(cam);const X=(_v.x+1)/2*innerWidth,Y=(1-_v.y)/2*innerHeight;l=Math.min(l,X);r=Math.max(r,X);t=Math.min(t,Y);b=Math.max(b,Y)}return[l,t,r,b,60]}
// until it has been used once, it gives a small hop now and then, and it is introduced once in words
let hopT=0;function stepChair(dt){const on=station==='counter'&&!view&&!lull&&!S.taught?.sit;if(!on||calm){chairB.position.y=0;chairB.rotation.z=0}else{hopT=(hopT+dt)%5;const k=hopT<.9?hopT/.9:0;chairB.position.y=Math.abs(Math.sin(k*TAU))*.022*(1-k);chairB.rotation.z=Math.sin(k*TAU*1.5)*.07*(1-k)}
  if(!on||S.taught?.chair||GUIDE[S.guide]||dialogOpen()||cutScene||ph||opened||$('toast').style.opacity==='1'){stepChair.t=0;return}stepChair.t=(stepChair.t||0)+dt;if(stepChair.t>1.6){(S.taught??={}).chair=1;save();hopT=0;toast('Tap the little armchair by the register to sit back and watch your shop',6500)}}
const sitRow='<div class="li t"><div><b>Sit back</b><span>Watch the shop drift by. You can also tap the little armchair by the register.</span></div><button id="sitb">Watch</button></div>',sitTap=()=>{close();go('counter');setTimeout(startLull,60)};
// the tap that opened the view can end on top of it, so only a touch that also began here counts
$('lull').onpointerdown=()=>{if(lull)lull.down=1};$('lull').onclick=()=>{if(lull?.down){A.play('tap');endLull()}};
addEventListener('keydown',e=>{if(!lull||e.repeat||['Shift','Control','Alt','Meta'].includes(e.key))return;e.preventDefault();e.stopImmediatePropagation();if(performance.now()-lull.at>350)endLull()},true);
