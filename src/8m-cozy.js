/* ---------- cozy things: a mode without hurry or bills, soft room sounds, steam, flour and a mug of tea ---------- */
function setCozy(on){S.cozy=on;if(on)for(const v of queue)v.pat=v.max;save();A.play('pop')}
const COZYSAY='Nobody leaves, however long you take, and there are no weekly bills.';
const cozyRow=()=>`<div class="li t"><div><b>Cozy mode</b><span>${COZYSAY}</span></div><button id="cz" class="sw2" role="switch" aria-label="Cozy mode" aria-checked="${!!S.cozy}"></button></div>`;
const cozyTap=()=>{setCozy(!S.cozy);$('cz').setAttribute('aria-checked',S.cozy);toast(S.cozy?'Cozy mode is on. Take all the time you like':'Cozy mode is off')};
// said once, the first time somebody gives up waiting
function cozyTip(){if(S.cozy||S.taught?.cozy||S.guide<9)return;(S.taught??={}).cozy=1;setTimeout(()=>toast('Want no rush? Tap your money to turn on cozy mode',5200),3600)}
/* soft room sounds, all made from filtered noise, and all behind the sound button */
A.bed=(k,v,f,q=.7)=>{if(!A.ctx||!A.nb)return;const B=A.beds??={};let b=B[k];if(!b){if(!v)return;const c=A.ctx,s=c.createBufferSource(),l=c.createBiquadFilter();s.buffer=A.nb;s.loop=true;s.playbackRate.value=.8;l.type='lowpass';l.frequency.value=f;l.Q.value=q;b=B[k]={g:c.createGain(),v:0};b.g.gain.value=0;s.connect(l).connect(b.g).connect(A.fx);s.start()}if(b.v!==v){b.v=v;b.g.gain.setTargetAtTime(v,A.ctx.currentTime,.9)}};
const amb=()=>S.amb!==false;let patT=0,crT=0;
function roomSound(dt){if(!A.ctx||A.ctx.state!=='running')return;const kit=station==='kitchen',in0=station==='counter'&&!view||station==='design',on=amb()&&!document.hidden&&A.sfx,fire=on&&S.up.fire&&(in0||kit),rain=on&&wet()&&station!=='title',t=A.ctx.currentTime;
  A.bed('fire',fire?(kit?.035:.075):0,210);A.bed('oven',on&&kit?.05:0,330,.4);
  if(rain){patT-=dt;if(patT<0){patT=rnd(.03,.2);A.hiss(t,rnd(.008,.02),rnd(.006,.022)*(kit?.6:1),rnd(1600,3400),A.fx)}}
  if(fire){crT-=dt;if(crT<0){const many=Math.random()<.25?3:1;crT=rnd(.15,1.1);for(let i=0;i<many;i++)A.hiss(t+i*rnd(.03,.07),rnd(.008,.03),rnd(.02,.085)*(kit?.45:1),rnd(900,2300),A.fx)}}}
/* steam: a few soft puffs that rise, widen and fade */
const puffT=textTex(128,128,g=>{for(let i=0;i<9;i++){const a=rnd(TAU),r=rnd(22),x=64+Math.cos(a)*r,y=64+Math.sin(a)*r,s=rnd(20,40),l=g.createRadialGradient(x,y,0,x,y,s);l.addColorStop(0,'rgba(255,255,255,.3)');l.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=l;g.fillRect(0,0,128,128)}});puffT.redraw();
const puffS=()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:puffT,transparent:true,depthWrite:false,opacity:0,color:'#fffaf4'}));s.raycast=()=>{};s.visible=false;return s};
function steamer(par,n,size,rise,pace,wide=.01){const L=Array.from({length:n},(_,i)=>{const s=puffS();s.userData.o=i/n;par.add(s);return s});return(t,k)=>{for(const s of L){const u=(t*pace+s.userData.o)%1,o=k*Math.sin(Math.PI*Math.pow(u,.7));s.visible=o>.01;if(!s.visible)continue;s.material.opacity=o;const a=s.userData.o*19;s.position.set(Math.sin(t*.7+a)*wide*(.4+u*1.6)+Math.sin(a)*wide,rise*u,Math.cos(t*.5+a)*wide*(.4+u));s.scale.setScalar(size*(.45+u*1.1));s.material.rotation=a+t*.15}}}
const teaG=new THREE.Group();SC.kit.parent.add(teaG);{const china=phy({color:'#fff3ee',roughness:.22,clearcoat:.7,side:2}),rim=phy({color:'#e8879f',roughness:.3,clearcoat:.5});
  mesh(lathe([[.0001,0],[.03,0],[.034,.004],[.058,.011],[.061,.014],[.057,.0145],[.033,.008],[.0001,.007]],36),china,0,0,0,teaG);mesh(lathe([[.0001,.008],[.026,.008],[.0335,.014],[.0365,.03],[.0375,.066],[.0385,.07],[.0365,.0705],[.0345,.066],[.0335,.03],[.0001,.02]],40),china,0,0,0,teaG);
  mesh(new THREE.TorusGeometry(.0375,.0016,8,40).rotateX(Math.PI/2),rim,0,.0695,0,teaG,false);const h=mesh(new THREE.TorusGeometry(.0185,.0048,10,24),china,.0475,.04,0,teaG);h.scale.y=1.15;
  mesh(new THREE.CircleGeometry(.0345,36).rotateX(-Math.PI/2),phy({color:'#a4551f',roughness:.06,clearcoat:1}),0,.0615,0,teaG,false);
  // a pink heart on the front, a tea bag's string and its label
  const q=new THREE.Shape();q.moveTo(0,-.011);q.bezierCurveTo(-.019,.002,-.0115,.0145,0,.0065);q.bezierCurveTo(.0115,.0145,.019,.002,0,-.011);const hg=new THREE.ExtrudeGeometry(q,{depth:.0012,bevelEnabled:false,curveSegments:10}),hp=hg.attributes.position;for(let i=0;i<hp.count;i++)hp.setZ(i,Math.sqrt(Math.max(0,.0379**2-hp.getX(i)**2))+hp.getZ(i)*.6);hg.computeVertexNormals();mesh(hg,rim,0,.043,0,teaG,false);
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-.02,.062,.01),V3(-.033,.0715,.017),V3(-.0345,.06,.0185),V3(-.035,.036,.019)]),14,.0007,5),std({color:'#fff8ee'}),0,0,0,teaG,false);const tag=box(.013,.016,.0015,rim,-.0352,.029,.0195,teaG,false);tag.rotation.y=-1.05;
  const bis=mesh(new THREE.CylinderGeometry(.019,.019,.006,26),std({color:'#d9a05c',roughness:.9}),-.033,.02,.033,teaG);bis.rotation.set(.35,0,.3)}
const teaUp=new THREE.Group();teaUp.position.y=.07;teaG.add(teaUp);const teaSteam=steamer(teaUp,4,.06,.13,.16,.007);
const warmG=new THREE.Group();warmG.position.set(0,BY,BZ);SC.kit.parent.add(warmG);const warmSteam=steamer(warmG,7,.2,.3,.2,.07);let warmT=0,ovenSteam;
/* flour: a puff from under the cake when a new sponge lands or a shape changes */
const flour=Array.from({length:12},()=>{const s=puffS();SC.kit.parent.add(s);s.userData.l=0;return s});
function flourPuff(){if(calm||!cake||station!=='kitchen')return;const R=RAD[0][0]*KS(),o=rnd(TAU);flour.forEach((s,i)=>{const a=o+i/flour.length*TAU,u=s.userData;u.l=u.L=rnd(.8,1.5);u.a=a;u.r=R*rnd(.9,1.05);u.v=rnd(.1,.24);u.s=rnd(.1,.19)})}
function fromOven(){warmT=16;flourPuff()}
function stepCozy(dt,t){roomSound(dt);const kit=station==='kitchen'&&!!cake;teaG.visible=warmG.visible=kit;if(kit){const s=cake.spec,R=(RAD[s.tiers-1][0]+.24)*KS(),a=s.tiers>1?.5:TEAA,r=R+.075;teaG.position.set(Math.cos(a)*r,BY+.001,BZ+Math.sin(a)*r);teaSteam(t,calm?0:.5);warmT=Math.max(0,warmT-dt);warmG.position.y=BY+(cake.height*.9+STANDS[s.stand][2])*KS();warmSteam(t,calm?0:.42*clamp(warmT/5))}
  for(const s of flour){const u=s.userData;if(!(u.l>0)){s.visible=false;continue}u.l-=dt;const k=1-u.l/u.L,d=u.r+u.v*(1-(1-k)**3);s.visible=kit&&u.l>0;s.position.set(Math.cos(u.a)*d,BY+.02+.07*k,BZ+Math.sin(u.a)*d);s.scale.setScalar(u.s*(.6+k));s.material.opacity=.5*(1-k)*Math.min(1,k*9);s.material.rotation=u.a+k}
  if(S.up.oven){if(!ovenSteam){const g=new THREE.Group();g.position.set(0,1.0,.1);extra.oven.add(g);ovenSteam=steamer(g,4,.3,.55,.13,.06)}if(!kit)ovenSteam(t,calm?0:.3)}}
const TEAA=5.28;
