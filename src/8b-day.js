/* ---------- the day outside: morning sun, golden evenings, dusk, and rain on some days ---------- */
// opening hours move the sun. Each stop is [seconds the shop has been open, light]
const DAYLONG=230,MIXC=(a,b,k)=>'#'+new THREE.Color(a).lerp(new THREE.Color(b),k).getHexString();
OPT.light.push(['All day','linear-gradient(90deg,#cfe8ff,#ffc38a 55%,#39305f)',0,{...OPT.light[0][3],auto:1}]);const AUTO=OPT.light.length-1;
let dayT=0;const wet=()=>S.style.light===AUTO&&S.day>1&&(S.day*37+11)%10<3;
function lightAt(k,r){const L=OPT.light,a=k<.5?L[0][3]:L[1][3],b=k<.5?L[1][3]:L[2][3],q=smooth(k<.5?clamp((k-.15)/.35):clamp((k-.55)/.4)),o={};for(const n of['i','h','lamp','e','ex'])o[n]=lerp(a[n],b[n],q);o.sun=MIXC(a.sun,b.sun,q);o.sky=[0,1].map(i=>MIXC(a.sky[i],b.sky[i],q));o.sky[2]=k<.5?0:q;
  if(r){o.i*=.42;o.h*=.95;o.lamp=Math.max(o.lamp,3);o.sun=MIXC(o.sun,'#c9d6e6',.7);o.sky=[MIXC(o.sky[0],'#8795a6',.75),MIXC(o.sky[1],'#c3cad1',.75),Math.max(.22,o.sky[2])]}return o}
let now={...OPT.light[0][3]},lastK=-1;
function stepDay(dt,t,force){if(S.style.light!==AUTO&&!OPT.light[S.style.light])S.style.light=AUTO;const st=S.style.light,auto=st===AUTO;if(auto&&open&&!dialogOpen())dayT=Math.min(DAYLONG,dayT+dt);if(!open&&dayT&&!wind&&!dlg.dataset.dim)dayT=Math.max(0,dayT-dt*DAYLONG/2.5);const k=auto?Math.round(dayT/DAYLONG*60)/60:0,w=wet(),key=st+'/'+k+w;
  if(key!==lastK||force){lastK=key;now=auto?lightAt(k,w):OPT.light[st][3];sun.color.set(now.sun);sun.base=now.i;hemi.intensity=now.h;scene.environmentIntensity=now.e;R.toneMappingExposure=now.ex;drawSky(now.sky);patch.material.opacity=now.i/4.6}
  rainG.visible=w&&street.visible;drip2.visible=w&&street.visible;if(w&&!calm&&rainG.visible){const p=rainG.geometry.attributes.position;for(let i=0;i<p.count;i+=2){let y=p.getY(i)-dt*7.5;if(y<0)y+=4.6;p.setY(i,y);p.setY(i+1,y+.17)}p.needsUpdate=true;rainT.offset.y+=dt*.05}
  A.rain?.(!w||!amb()||station==='title'?0:station==='kitchen'?.03:.05)}
const rainG=(()=>{const n=phone?260:420,p=[];for(let i=0;i<n;i++){const x=rnd(-7,7),y=rnd(0,4.6),z=rnd(5.9,10);p.push(x,y,z,x+.01,y+.17,z)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));const l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:'#e6f0f8',transparent:true,opacity:.5,depthWrite:false}));l.frustumCulled=false;scene.add(l);l.visible=false;return l})();
// drops and runs on the shop window
const rainT=tex(512,256,(g,w,h)=>{g.clearRect(0,0,w,h);for(let i=0;i<190;i++){const x=rnd(w),y=rnd(h),r=rnd(1,3.6);g.fillStyle='rgba(235,244,250,.5)';g.beginPath();g.ellipse(x,y,r*.85,r,0,0,TAU);g.fill();g.fillStyle='rgba(60,80,100,.25)';g.beginPath();g.arc(x,y-r*.4,r*.5,0,TAU);g.fill();if(i%6===0){const l=g.createLinearGradient(0,y-46,0,y);l.addColorStop(0,'rgba(235,244,250,0)');l.addColorStop(1,'rgba(235,244,250,.42)');g.fillStyle=l;g.fillRect(x-1,y-46,2,46)}}},2,1);
const drip2=mesh(new THREE.PlaneGeometry(4,1.85),new THREE.MeshBasicMaterial({map:rainT,transparent:true,depthWrite:false,side:2}),-1.3,1.53,RZ+.06,frontG,false);drip2.visible=false;
A.rain=v=>{if(!A.ctx)return;if(!A.rg){const c=A.ctx,s=c.createBufferSource(),f=c.createBiquadFilter();s.buffer=A.nb;s.loop=true;f.type='lowpass';f.frequency.value=1150;A.rg=c.createGain();A.rg.gain.value=0;s.connect(f).connect(A.rg).connect(A.fx);s.start()}if(A.rv!==v){A.rv=v;A.rg.gain.setTargetAtTime(v,A.ctx.currentTime,.6)}};
/* ---------- the first slice of a new cake, up close ---------- */
let cutScene=null;
function startCut(b,data){if(calm||cutScene||dialogOpen())return;const g=new THREE.Group(),h=STANDS[b.stand][2],a=Cake.from(data,0),s=Cake.from(data,0);a.cut(-6,12);s.cut(-6,12,true);const inn=new THREE.Group();inn.add(makeStand(b.stand,b.tiers),a.group,s.group);a.group.position.y=s.group.position.y=h;g.add(inn);inn.rotation.y=-Math.PI/2+.1;
  const kn=new THREE.Group();mesh(new THREE.BoxGeometry(1.7,.2,.012),steel,.45,.1,0,kn);mesh(new THREE.CapsuleGeometry(.05,.5,6,14).rotateZ(Math.PI/2),surf.walnut,1.6,.12,0,kn);g.add(kn);const table=mesh(cyl(3.2,3.2,.1,60),surf.oak,0,-.05,0,g);
  const el=document.createElement('button');el.id='cut';el.innerHTML=`<b>${esc(b.name)}</b><span>${esc(FLAVORS[b.flavor][0])} sponge, ${b.layers>1?b.layers+' layers':'1 layer'}</span>`;el.onclick=endCut;$('ui').append(el);$('ui').classList.add('cine');
  cutScene={g,inn,a,s,kn,h,H:a.height,el,t:0,cam:new THREE.PerspectiveCamera(34,1,.05,40)};A.play('ta')}
function endCut(){if(!cutScene)return;cutScene.a.dispose();cutScene.s.dispose();cutScene.g.removeFromParent();cutScene.el.remove();$('ui').classList.remove('cine');cutScene=null}
function stepCut(dt){const c=cutScene,T=c.t+=dt;if(T>4.6){endCut();return false}const e=(a,b)=>smooth(clamp((T-a)/(b-a))),H=c.H,top=c.h+H,ang=[-6,6].map(i=>i/96*TAU);
  // two cuts, then the slice comes out and turns to show its layers
  const second=T>.95,d=second?e(.95,1.35):e(.15,.6),up=second?e(1.45,1.8):e(.68,.92);c.kn.rotation.y=-Math.PI/2+.1-ang[second?1:0];c.kn.position.y=lerp(lerp(top+.55,c.h+.02,d),top+.8,up);c.kn.visible=T<1.8;if(!c.p1&&T>.45||c.p1===1&&T>1.25){c.p1=(c.p1||0)+1;A.play('drop')}
  const o=e(1.7,2.7),q=c.s.group;q.position.x=.62*o;q.position.z=-.42*o;q.position.y=c.h+.16*Math.sin(Math.PI*o);q.rotation.y=1.25*o;
  const w=innerWidth,h=innerHeight,as=w/h,k=e(1.5,3),R0=1.5+.3*(RAD.length>1?H:0),D=Math.max((H+c.h+1.1)/(2*Math.tan(17*Math.PI/180)),(R0+1.3)/(2*Math.tan(17*Math.PI/180)*as))*lerp(1.15,1.02,k),el=lerp(.5,.3,k),az=lerp(-.15,.22,k),ty=c.h+H*.45;
  c.cam.aspect=as;c.cam.position.set(Math.sin(az)*Math.cos(el)*D,ty+Math.sin(el)*D,Math.cos(az)*Math.cos(el)*D);c.cam.lookAt(.34*o,ty-.045*D,0);c.cam.updateProjectionMatrix();const bg=tS.background;tS.background=new THREE.Color('#f8d9d6');tS.add(c.g);R.render(tS,c.cam);c.g.removeFromParent();tS.background=bg;return true}
