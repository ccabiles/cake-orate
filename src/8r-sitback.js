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
function startLull(){if(lull||station!=='counter'||dialogOpen()||cutScene||ph)return;A.play('tap');shutSay();lull={i:0,cur:null,wait:.7,v0:view,t:0};$('ui').classList.add('lull');const e=$('lull');e.hidden=false;e.classList.remove('q');e.focus({preventScroll:true});veil(850);navigator.wakeLock?.request('screen').then(l=>{if(lull)lull.lock=l;else l.release()}).catch(()=>{})}
function endLull(){if(!lull)return;const l=lull;lull=null;l.lock?.release().catch(()=>{});$('ui').classList.remove('lull');$('lull').hidden=true;if(station==='counter')setView(l.v0);C.snap=true;veil(120);refreshTray();$('sit').focus({preventScroll:true})}
function stepLull(dt){if(!lull)return;if(station!=='counter'||dialogOpen()||cutScene||ph){endLull();return}lull.t+=dt;if(lull.t>4.5)$('lull').classList.add('q');const s=lull.cur;
  if(lull.wait>0){lull.wait-=dt;if(lull.wait<=0){const n=nextShot(innerWidth/innerHeight);lull.cur=n;if(view!==n.v){view=n.v;drawViews()}}}
  // cut away early when the guest gets up, or when somebody is about to walk into the camera
  else if(s.t>s.d-.7||s.t>.8&&(s.p&&(!s.p.g.parent||s.p.g.position.distanceTo(s.at)>.3)||cam.position.y-ZY[s.v]<2&&folk.some(q=>q.g.parent&&Math.abs(q.g.position.y-ZY[s.v])<1&&Math.hypot(q.g.position.x-cam.position.x,q.g.position.z-cam.position.z)<.45))){lull.wait=.7;veil(850)}if(s)s.t+=dt}
// the camera for the shot on screen: a slow, even glide
function lullCam(as,hf){const s=lull.cur,k=calm?.5:clamp(s.t/s.d),L=s.a.map((a,i)=>lerp(a,s.b[i],k));aimAt(...L);G.fov=hf(s.fov[as<1?0:1]);return!!s.out}
const sitRow='<div class="li t"><div><b>Sit back</b><span>Put your feet up and watch the shop drift by. Nobody gets impatient meanwhile.</span></div><button id="sitb">Watch</button></div>',sitTap=()=>{close();go('counter');setTimeout(startLull,60)};
$('sit').onclick=startLull;$('lull').onclick=()=>{if(lull&&lull.t>.35){A.play('tap');endLull()}};
addEventListener('keydown',e=>{if(!lull||e.repeat||['Shift','Control','Alt','Meta'].includes(e.key))return;e.preventDefault();e.stopImmediatePropagation();if(lull.t>.35)endLull()},true);
