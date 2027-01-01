/* ---------- things you can put on a cake ---------- */
const g0=(g,m)=>{if(m)g.applyMatrix4(m);return g};
const at=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>new THREE.Matrix4().compose(V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V3(sx,sy,sz));
function paintGeo(g,hex){const c=new THREE.Color(hex),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}g.setAttribute('color',new THREE.BufferAttribute(a,3));return g}
const merge=l=>mergeGeometries(l.map(g=>{g=g.index?g.toNonIndexed():g;for(const k in g.attributes)if(!['position','normal','uv','color'].includes(k))g.deleteAttribute(k);return g}));
const sph=(r,a=16,b=12)=>new THREE.SphereGeometry(r,a,b), cyl=(a,b,h,n=12)=>new THREE.CylinderGeometry(a,b,h,n);
// make faces point outward whichever way a profile was drawn
function outward(g){const p=g.attributes.position,i=g.index.array,a=V3(),b=V3(),c=V3();let v=0;for(let k=0;k<i.length;k+=3){a.fromBufferAttribute(p,i[k]);b.fromBufferAttribute(p,i[k+1]);c.fromBufferAttribute(p,i[k+2]);v+=a.dot(b.cross(c))}if(v<0){for(let k=0;k<i.length;k+=3){const t=i[k];i[k]=i[k+1];i[k+1]=t}const n=g.attributes.normal.array;for(let k=0;k<n.length;k++)n[k]*=-1}return g}
const lathe=(pts,n)=>outward(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),n));
// closed ridged surface: f(angle,t)->[x,y,z]
function blob(nu,nt,f){const p=[],ix=[];for(let j=0;j<=nt;j++)for(let i=0;i<nu;i++)p.push(...f(i/nu*TAU,j/nt));
  for(let j=0;j<nt;j++)for(let i=0;i<nu;i++){const a=j*nu+i,b=j*nu+(i+1)%nu,c=a+nu,d=b+nu;ix.push(a,c,b,b,c,d)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return outward(g)}
function petal(w,l,cup,curl){const g=new THREE.PlaneGeometry(1,1,6,6),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)*2,t=p.getY(i)+.5,wd=w*Math.pow(Math.sin(Math.PI*clamp(t*.86+.08)),.7);p.setXYZ(i,x*wd,t*l,cup*x*x*wd*2+curl*t*t)}g.computeVertexNormals();return g}
function leafGeo(w,l){const g=new THREE.PlaneGeometry(1,1,4,8),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)*2,t=p.getY(i)+.5,wd=w*Math.sin(Math.PI*Math.pow(t,.75));p.setXYZ(i,x*wd,.012+.05*Math.sin(t*3)+Math.abs(x)*.03+.006*Math.sin(t*26),t*l-l*.3)}g.computeVertexNormals();return g}

const berryTex=tex(256,256,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#f0a58a');l.addColorStop(.12,'#dd2b2b');l.addColorStop(.6,'#c8141e');l.addColorStop(1,'#a80d18');g.fillStyle=l;g.fillRect(0,0,w,h);
  for(let j=0;j<11;j++)for(let i=0;i<14;i++){const x=(i+(j%2)/2)*w/14+4,y=(j+.7)*h/11.5;g.fillStyle='#7d0911';g.beginPath();g.ellipse(x,y,4.6,6.4,0,0,TAU);g.fill();g.fillStyle='#f3cf6b';g.beginPath();g.ellipse(x,y-.5,2.3,3.7,0,0,TAU);g.fill()}
  fill(g,'#4f8d2f',8,8)});
const lemonTex=tex(256,256,(g,w,h)=>{fill(g,'#ffe89a',w,h);g.translate(128,128);g.fillStyle='#f6c11d';g.beginPath();g.arc(0,0,126,0,TAU);g.fill();g.fillStyle='#fff6d2';g.beginPath();g.arc(0,0,112,0,TAU);g.fill();
  for(let i=0;i<9;i++){g.save();g.rotate(i*TAU/9);g.fillStyle='#ffd84a';g.beginPath();g.moveTo(8,0);g.lineTo(98,-30);g.quadraticCurveTo(110,0,98,30);g.fill();g.strokeStyle='#fff0a8';g.lineWidth=2;for(let k=-2;k<3;k++){g.beginPath();g.moveTo(22,k*2);g.lineTo(94,k*10);g.stroke()}g.restore()}});
const vc=(o)=>phy({vertexColors:true,...o});
const cream=()=>phy({roughness:.52,sheen:.4,sheenRoughness:.6,sheenColor:new THREE.Color('#fff')});
const M={cream:cream(),berry:phy({map:berryTex,roughness:.3,clearcoat:.6,clearcoatRoughness:.25}),lemon:phy({map:lemonTex,roughness:.25,clearcoat:.5}),
  fruit:vc({roughness:.3,clearcoat:.5,clearcoatRoughness:.2}),matte:vc({roughness:.62}),dust:vc({roughness:.55,sheen:.6,sheenColor:new THREE.Color('#b9c6ff')}),
  choc:vc({roughness:.38,clearcoat:.25}),petal:vc({roughness:.6,side:2}),leaf:phy({color:'#4f9440',roughness:.45,side:2}),candy:phy({roughness:.25,clearcoat:.6}),pearl:phy({roughness:.18,clearcoat:1,sheen:1,sheenColor:new THREE.Color('#ffd6ea')}),
  gold:std({color:'#ffc858',metalness:1,roughness:.25,side:2}),coco:std({color:'#fffaf0',roughness:.9})};

// d: 1 = worktable, 0 = display case. cat p=piping, t=topping, s=sprinkle
const ITEMS={
  rosette:{cat:'p',name:'Rosette',mat:M.cream,tint:1,gap:.2,cost:.06,h:.13,geo:d=>blob(d?40:20,d?20:9,(a,t)=>{const q=a+t*3.4,r=.105*Math.pow(1-t,.62)*(t<.06?.86+t*2.4:1)*(1+.17*Math.cos(q*7))*(1+.1*Math.sin(t*15-a));return[Math.cos(a)*r,t*.17,Math.sin(a)*r]})},
  shell:{cat:'p',name:'Shell',mat:M.cream,tint:1,gap:.125,cost:.04,h:.07,dir:1,geo:d=>blob(d?30:14,d?18:8,(a,t)=>{const e=Math.sin(Math.PI*Math.pow(t,.62)),r=.078*Math.pow(e,.8)*(1+.15*Math.cos(a*8))+.001;return[Math.cos(a)*r,Math.max(-.01,.05+Math.sin(a)*r*.95-.05*t),-.1+t*.24]})},
  star:{cat:'p',name:'Star',mat:M.cream,tint:1,gap:.115,cost:.03,h:.06,geo:d=>blob(d?30:15,d?12:6,(a,t)=>{const r=.06*Math.pow(1-t,.75)*(1+.24*Math.cos(a*5));return[Math.cos(a)*r,t*.095,Math.sin(a)*r]})},
  pearlp:{cat:'p',name:'Dot',mat:M.cream,tint:1,gap:.1,cost:.03,h:.06,geo:d=>lathe([[.0001,0],[.046,0],[.055,.02],[.05,.045],[.034,.062],[.014,.073],[.005,.085],[.0001,.088]],d?20:10)},
  rope:{cat:'p',name:'Rope',mat:M.cream,tint:1,gap:.055,cost:.03,h:.06,dir:1,yaw:.75,geo:d=>blob(d?18:10,d?12:6,(a,t)=>{const r=.046*Math.pow(Math.sin(Math.PI*clamp(t,.01,.99)),.6)*(1+.12*Math.cos(a*6));return[Math.cos(a)*r,.03+Math.sin(a)*r,-.085+t*.17]})},
  leafp:{cat:'p',name:'Ruffle',mat:M.cream2=phy({roughness:.55,side:2}),tint:1,gap:.085,cost:.04,h:.05,dir:1,yaw:.5,alt:1,geo:d=>leafGeo(.062,.19)},
  line:{cat:'p',name:'Fine line',mat:M.cream,tint:1,gap:.02,cost:.004,h:.02,geo:d=>sph(.02,d?10:6,d?8:5)},

  rainbow:{cat:'s',name:'Rainbow',mat:M.candy,cols:['#ff4f79','#ffd23e','#4fc3f7','#7ed957','#ff914d','#b388ff','#ffffff'],cost:.01,lay:1,geo:d=>new THREE.CapsuleGeometry(.0085,.04,2,d?7:5)},
  pearls:{cat:'s',name:'Pearls',mat:M.pearl,cols:['#ffffff','#fff3ea','#ffe6ef'],cost:.02,geo:d=>g0(sph(.016,d?12:7,d?9:5),at(0,.012,0))},
  chocs:{cat:'s',name:'Choc flakes',mat:std({roughness:.5}),cols:['#4a2615','#6b3a20','#39190c'],cost:.01,lay:1,geo:d=>new THREE.BoxGeometry(.014,.055,.005)},
  coco:{cat:'s',name:'Coconut',mat:M.coco,cols:['#ffffff','#fff4df'],cost:.01,lay:1,geo:d=>g0(new THREE.TorusGeometry(.03,.006,4,6,1.6),at(0,0,0))},
  gold:{cat:'s',name:'Gold leaf',mat:M.gold,cols:['#ffffff','#fff0d0'],cost:.12,lock:90,geo:d=>{const g=new THREE.PlaneGeometry(.06,.05,3,3),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+Math.sin(i*7)*.008,p.getY(i)+Math.cos(i*5)*.008,Math.sin(i*3.3)*.009);g.rotateX(-Math.PI/2);g.translate(0,.008,0);g.computeVertexNormals();return g}},

  crumb:{cat:'x',name:'Crumb',mat:std({roughness:1,bumpMap:T.crumbB}),cols:['#d9ae6c','#c4924f','#edc98d','#b07c3e'],cost:0,geo:d=>{const g=new THREE.IcosahedronGeometry(.03,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const k=1+.3*Math.sin(p.getX(i)*190+p.getY(i)*130+p.getZ(i)*160);p.setXYZ(i,p.getX(i)*k,p.getY(i)*k*.8+.018,p.getZ(i)*k)}g.computeVertexNormals();return g}},
  strawberry:{cat:'t',name:'Strawberry',mat:M.berry,cost:.4,h:.2,geo:d=>{const b=lathe([[.0001,.235],[.022,.228],[.055,.19],[.088,.125],[.1,.07],[.088,.025],[.05,.003],[.0001,0]],d?24:12);
      const uv=b.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,clamp(uv.getY(i),.04,.96));return merge([b])}},
  raspberry:{cat:'t',name:'Raspberry',mat:M.fruit,cost:.25,h:.12,geo:d=>{const l=[];for(let j=0;j<6;j++){const t=j/5,n=[11,11,10,8,5,1][j],r=[.05,.056,.052,.041,.023,0][j];for(let i=0;i<n;i++){const a=(i+j*.5)/n*TAU;l.push(paintGeo(g0(sph(.0175,d?8:5,d?6:4),at(Math.cos(a)*r,.014+t*.098,Math.sin(a)*r)),j%2?'#c4123f':'#d21d49'))}}l.push(paintGeo(g0(sph(.05,10,8),at(0,.055,0)),'#8c0a2a'));return merge(l)}},
  blueberry:{cat:'t',name:'Blueberry',mat:M.dust,cost:.15,h:.09,geo:d=>{const l=[paintGeo(g0(sph(.052,d?20:10,d?14:8),at(0,.046,0,0,0,0,1,.9,1)),'#33407f')];for(let i=0;i<5;i++)l.push(paintGeo(g0(new THREE.ConeGeometry(.009,.02,4),at(Math.cos(i*TAU/5)*.018,.096,Math.sin(i*TAU/5)*.018,0,-i*TAU/5,-.6)),'#232a57'));l.push(paintGeo(g0(cyl(.015,.015,.004,10),at(0,.092,0)),'#171b3d'));return merge(l)}},
  cherry:{cat:'t',name:'Cherry',mat:phy({vertexColors:true,roughness:.14,clearcoat:1,clearcoatRoughness:.06}),cost:.3,h:.13,geo:d=>merge([paintGeo(lathe([[.0001,0],[.035,.004],[.062,.03],[.068,.062],[.055,.1],[.03,.116],[.012,.11],[.0001,.1]],d?24:12),'#a30a20'),paintGeo(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V3(0,.1,0),V3(.01,.19,0),V3(.07,.27,.02)),d?10:5,.005,5),'#5d7a2b')])},
  lemon:{cat:'t',name:'Lemon',mat:M.lemon,cost:.2,h:.03,geo:d=>{const c=cyl(.1,.1,.022,d?30:16);const u=c.attributes.uv,n=c.attributes.normal;for(let i=0;i<u.count;i++)if(Math.abs(n.getY(i))<.5)u.setXY(i,.98,.5);c.translate(0,.011,0);return merge([c])}},
  macaron:{cat:'t',name:'Macaron',mat:M.matte,tint:1,cost:.6,h:.12,lock:80,geo:d=>{const s=[[.0001,.05],[.05,.048],[.082,.032],[.09,.014],[.086,.01],[.094,.005],[.09,0],[.0001,0]],n=d?28:14;return merge([paintGeo(g0(lathe(s,n),at(0,.07,0)),'#ffffff'),paintGeo(g0(lathe(s,n),at(0,.05,0,Math.PI)),'#ffffff'),paintGeo(g0(cyl(.082,.082,.024,n),at(0,.06,0)),'#fff1dd')])}},
  cookie:{cat:'t',name:'Cookie',mat:M.matte,cost:.35,h:.07,geo:d=>{const n=d?40:20,disc=y=>paintGeo(blob(n,8,(a,t)=>{const k=t<.5?t*2:(1-t)*2,r=.088*clamp(k*1.6,.001)*(1+(k>.6?.03*Math.cos(a*20):0));return[Math.cos(a)*r,y+(t<.5?0:.02),Math.sin(a)*r]}),'#2f1a14');return merge([disc(0),disc(.042),paintGeo(g0(cyl(.078,.078,.024,n),at(0,.031,0)),'#fff6e8')].map(g=>{g.deleteAttribute('uv');return g}))}},
  curl:{cat:'t',name:'Choc curl',mat:M.choc,cost:.3,h:.06,geo:d=>{const p=[],ix=[],N=d?34:16;for(let i=0;i<=N;i++)for(let j=0;j<2;j++){const t=i/N,a=t*9,r=.016+t*.017;p.push((j-.5)*.2+Math.sin(t*9)*.006,.034+Math.sin(a)*r,Math.cos(a)*r)}for(let i=0;i<N;i++){const a=i*2;ix.push(a,a+1,a+2,a+2,a+1,a+3)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return paintGeo(g,'#54280f')}},
  rose:{cat:'t',name:'Rose',mat:M.petal,tint:1,cost:.6,h:.1,lock:60,geo:d=>{const l=[];[[3,.015,.1,1.35],[5,.03,.1,1.1],[6,.045,.095,.8],[7,.058,.085,.48]].forEach(([n,r,len,up],k)=>{for(let i=0;i<n;i++){const a=i/n*TAU+k*.6;const g=petal(.05,len,.55,-.014*k);g.rotateX(up-Math.PI/2+.0);g.scale(1,1,1);g.applyMatrix4(at(Math.sin(a)*r*.6,0,Math.cos(a)*r*.6,0,a,0));l.push(paintGeo(g,['#e0c4c4','#f2dada','#ffeeee','#ffffff'][k]))}});return merge(l)}},
  daisy:{cat:'t',name:'Daisy',mat:M.petal,cost:.35,h:.04,lock:40,geo:d=>{const l=[];for(let i=0;i<12;i++){const a=i/12*TAU,g=petal(.021,.085,.3,.016);g.rotateX(Math.PI/2);g.scale(1,-1,1);g.applyMatrix4(at(Math.sin(a)*.015,.016,Math.cos(a)*.015,0,a,0));l.push(paintGeo(g,'#fffdf6'))}l.push(paintGeo(g0(sph(.028,12,8),at(0,.016,0,0,0,0,1,.55,1)),'#f4b41a'));return merge(l)}},
  mint:{cat:'t',name:'Mint leaf',mat:M.leaf,cost:.1,h:.01,geo:d=>{const a=leafGeo(.045,.16),b=g0(leafGeo(.036,.12),at(.05,0,-.02,0,1.3,0));return merge([a,b])}},
  candle:{cat:'t',name:'Candle',mat:phy({vertexColors:true,roughness:.35,clearcoat:.3}),tint:1,cost:.3,h:.3,up:1,geo:d=>{const c=cyl(.017,.017,.3,14,1).toNonIndexed();c.translate(0,.14,0);const g=new THREE.CylinderGeometry(.0172,.0172,.3,14,24).toNonIndexed(),p=g.attributes.position,col=new Float32Array(p.count*3);for(let i=0;i<p.count;i+=3){const y=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3,x=(p.getX(i)+p.getX(i+1))/2,z=(p.getZ(i)+p.getZ(i+1))/2,s=Math.sin(Math.atan2(z,x)+y*48)>0?1:.0;for(let k=0;k<3;k++){const q=(i+k)*3;col[q]=s?1:.95;col[q+1]=s?1:.55;col[q+2]=s?1:.62}}g.setAttribute('color',new THREE.BufferAttribute(col,3));g.translate(0,.14,0);return merge([g,paintGeo(g0(cyl(.003,.003,.03,5),at(0,.305,0)),'#333333')])}},
};
const geoCache={};const itemGeo=(k,d)=>geoCache[k+d]??=ITEMS[k].geo(d);
const flameMat=new THREE.MeshBasicMaterial({color:'#ffd27a',toneMapped:false,transparent:true,opacity:.95}),flameGeo=lathe([[.0001,0],[.012,.012],[.014,.026],[.007,.05],[.0001,.072]],10).translate(0,.318,0);
const CREAMS=[['White','#fffaf3'],['Vanilla','#fff0cf'],['Blush','#f8c0cb'],['Raspberry','#d43a6c'],['Peach','#ffb58c'],['Lemon','#ffe27c'],['Pistachio','#bcd79c'],['Mint','#a6e0d0'],['Sky','#9ccaf0'],['Lavender','#c5b0ec'],['Caramel','#c98a4b'],['Chocolate','#5a3020'],['Midnight','#2a2230']];
const GLAZES=[['Dark chocolate','#331509'],['Milk chocolate','#70401f'],['White chocolate','#fff3dc'],['Caramel','#c0752a'],['Strawberry','#e2476b'],['Blueberry','#5b4aa8'],['Matcha','#8fae4e']];
const FLAVORS=[['Vanilla','#eecb8c'],['Chocolate','#4a2616'],['Strawberry','#ef9fa9'],['Red velvet','#8f1b22'],['Lemon','#f6d869'],['Matcha','#9dab55']];
