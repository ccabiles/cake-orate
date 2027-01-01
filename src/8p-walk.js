/* ---------- design mode: one switch between the inside and the outside, with a walk through the front door ---------- */
const isoDoor=new THREE.Group();shop.add(isoDoor);isoDoor.visible=false;
// with the front wall lifted away, the door stays standing so that it can be tapped
for(const[x,y,w,h]of[[-.035,1.18,.07,2.36],[.955,1.18,.07,2.36],[.46,2.38,1.06,.07]])box(w,h,.1,white,1.14+x,y,RZ+.08,isoDoor,false);let twin=null;
function standDoor(){if(twin)isoDoor.remove(twin);twin=door.clone(true);twin.rotation.y=0;isoDoor.add(twin)}
const doorHit=new THREE.Mesh(new THREE.BoxGeometry(1.1,2.4,.3),new THREE.MeshBasicMaterial());doorHit.position.set(DX,1.2,RZ+.08);doorHit.updateMatrixWorld();const doorTap=r=>r.intersectObject(doorHit,false).length>0;
function drawSide(){const e=$('dsw'),on=station==='design';e.hidden=!on;if(!on)return;const o=OUTA(area);for(const b of e.children)b.setAttribute('aria-pressed',(b.dataset.s==='1')===o);if(!o)standDoor()}
const okArea=k=>{const x=[...DT,...DTO].flatMap(g=>g[2]).find(x=>x[0]===k);return!!x&&(!x[2]||!!S.up[x[2]])};
function setSide(o,now){const was=OUTA(area);if(was)outArea=area;else inArea=area;if(o)area=okArea(outArea)&&outArea||(S.up.front?'facade':'name');else area=okArea(inArea)?inArea:okArea('walls')?'walls':'light';isoOut=false;look.yaw=look.pitch=0;
  if(now||calm||was===!!o){stroll=null;C.snap=true}else{stroll={t:o?-.25:0,o:!!o,from:{p:C.p.clone(),yaw:C.yaw,pitch:C.pitch,fov:C.fov}};if(o)veil()}drawTools();drawOpts()}
function veil(ms=260){const e=$('veil');e.style.opacity=1;clearTimeout(veil.t);veil.t=setTimeout(()=>e.style.opacity=0,ms)}
const WALKT=2.7,sideCam=as=>{const tall=S.up.x_cake?1.7:S.up.x_grand?1:S.up.x_shut?.5:0,x=as<1?0:.35,hf=d=>clamp(2*Math.atan(Math.tan(d*Math.PI/360)/as)*180/Math.PI,34,80),dy=.5+tall*((as<1?1.75:1.25)-.5),y=2.1+tall*.5;return{p:V3(x,y,15.6),pitch:Math.atan2(dy,15.6-RZ),fov:hf(as<1?49:90+tall*6)}};
// u runs from 0 (in the room, facing the counter) to 1 (across the street). The camera always faces the shop, so nothing spins
function walkCam(dt,as){const w=stroll;w.t+=Math.min(dt,.05);if(w.t<0){if(w.o){G.p.copy(w.from.p);G.yaw=w.from.yaw;G.pitch=w.from.pitch;G.fov=w.from.fov}return false}
  const T=clamp(w.t/WALKT),e=smooth(T),u=w.o?e:1-e,S1=sideCam(as),a=clamp(u/.36),b=smooth(clamp((u-.36)/.64));
  G.p.set(lerp(DX,S1.p.x,b),lerp(1.58,S1.p.y,b),u<.36?lerp(2.9,RZ+.5,a):lerp(RZ+.5,S1.p.z,(u-.36)/.64));G.yaw=0;G.pitch=lerp(-.05,S1.pitch,b);G.fov=lerp(as<1?72:58,S1.fov,b);door.rotation.y=1.68*clamp(u<.5?u/.2:(.75-u)/.22);
  if(!w.o&&!w.v&&w.t>WALKT-.25){w.v=1;veil(330)}if(T>=1)stroll=null;return G.p.z>RZ+.1}
for(const b of $('dsw').children)b.onclick=()=>{const o=b.dataset.s==='1';if(o===OUTA(area))return;A.play('tap');setSide(o)};
