/* ---------- cake: every tier is a (angle, profile) grid with paintable frosting and glaze shells ---------- */
const NU=192,NV=61,TJ=22,BJ=28,N=NU*NV,BEV=.075,LAYH=[.34,.47,.6];   // tier height for 1, 2 or 3 sponge layers; cakes saved before layers existed have 3
const heartR=(()=>{const a=new Float32Array(720).fill(-1);for(let k=0;k<20000;k++){const t=k/20000*TAU,x=16*Math.sin(t)**3,y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)+2.5;const i=Math.floor(((Math.atan2(-y,x)+TAU)%TAU)/TAU*720);a[i]=Math.max(a[i],Math.hypot(x,y)/14.6)}
  for(let i=0;i<720;i++)if(a[i]<0)a[i]=a[(i+719)%720];let b=a;for(let p=0;p<5;p++){const c=new Float32Array(720);for(let i=0;i<720;i++){let s=0;for(let k=-7;k<=7;k++)s+=b[(i+k+720)%720];c[i]=s/15}b=c}return b})();
const SHAPES={round:['Round',()=>1],square:['Square',t=>.9*Math.pow(Math.abs(Math.cos(t))**7+Math.abs(Math.sin(t))**7,-1/7)],heart:['Heart',t=>{const x=((t/TAU%1)+1)%1*720,i=Math.floor(x);return lerp(heartR[i%720],heartR[(i+1)%720],x-i)}]};
const RAD=[[.86],[1,.64],[1.06,.74,.44]];
const baseCache={};
function baseGrid(shape,r,TH){return baseCache[shape+r+'/'+TH]??=(()=>{const f=SHAPES[shape][1],p=new Float32Array(N*3),n=new Float32Array(N*3);
  for(let i=0;i<NU;i++){const t=i/NU*TAU,R=f(t)*r,d=(f(t+.01)-f(t-.01))/.02*r,c=Math.cos(t),s=Math.sin(t);let nx=R*c+d*s,nz=R*s-d*c;const l=Math.hypot(nx,nz);nx/=l;nz/=l;
    for(let j=0;j<NV;j++){const k=(j*NU+i)*3;let q,y,ny,h;if(j<=TJ){q=(R-BEV)*j/TJ;y=TH;ny=1;h=0}else if(j<BJ){const a=(j-TJ)/(BJ-TJ)*Math.PI/2;q=R-BEV+BEV*Math.sin(a);y=TH-BEV+BEV*Math.cos(a);ny=Math.cos(a);h=Math.sin(a)}else{q=R;y=(TH-BEV)*(1-(j-BJ)/(NV-1-BJ));ny=0;h=1}
      p[k]=c*q;p[k+1]=y;p[k+2]=s*q;n[k]=nx*h;n[k+1]=ny;n[k+2]=nz*h}}return{p,n}})()}
const gridIndex=(()=>{const c={};return(st)=>c[st]??=(()=>{const nu=NU/st,nv=(NV-1)/st+1,a=[];for(let j=0;j<nv-1;j++)for(let i=0;i<nu;i++){const p=j*(nu+1)+i,q=p+nu+1;a.push(p,p+1,q,p+1,q+1,q)}return a})()})();
function gridGeo(st,r){const nu=NU/st+1,nv=(NV-1)/st+1,g=new THREE.BufferGeometry(),uv=[];for(let j=0;j<nv;j++)for(let i=0;i<nu;i++)uv.push(i/(nu-1)*4*r,j/(nv-1)*1.6);
  for(const k of['position','normal','color'])g.setAttribute(k,new THREE.BufferAttribute(new Float32Array(nu*nv*3),3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(gridIndex(st));return g}
// write positions offset along normals, then derive normals from the grid
function writeGrid(g,base,off,col,st){const nu=NU/st,nv=(NV-1)/st+1,P=g.attributes.position.array,Q=g.attributes.normal.array,C=g.attributes.color.array,{p,n}=base;
  for(let j=0,w=0;j<nv;j++)for(let i=0;i<=nu;i++,w+=3){const s=j*st*NU+(i%nu)*st,k=s*3,o=off(s,i*st,j*st);P[w]=p[k]+n[k]*o;P[w+1]=p[k+1]+n[k+1]*o;P[w+2]=p[k+2]+n[k+2]*o;col(s,C,w,j*st)}
  const W=nu+1;for(let j=0;j<nv;j++)for(let i=0;i<=nu;i++){const k=(j*W+i)*3,a=(j*W+(i?i-1:nu-1))*3,b=(j*W+(i<nu?i+1:1))*3,c=(Math.max(0,j-1)*W+i)*3,d=(Math.min(nv-1,j+1)*W+i)*3;
    if(!j){Q[k]=0;Q[k+1]=1;Q[k+2]=0;continue}
    const ax=P[b]-P[a],ay=P[b+1]-P[a+1],az=P[b+2]-P[a+2],bx=P[d]-P[c],by=P[d+1]-P[c+1],bz=P[d+2]-P[c+2];let x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx;const l=Math.hypot(x,y,z)||1;Q[k]=x/l;Q[k+1]=y/l;Q[k+2]=z/l}
  for(const k of['position','normal','color'])g.attributes[k].needsUpdate=true}
const spongeMat=std({vertexColors:true,map:T.crumb,bumpMap:T.crumbB,bumpScale:2.2,roughness:.95});
// frosting types: surface finish of the whole coat, and how strongly knife marks show
const FROSTS={buttercream:['Buttercream',phy({vertexColors:true,roughness:.5,bumpMap:T.streak,bumpScale:.35,sheen:.35,sheenRoughness:.5,sheenColor:new THREE.Color('#fff')}),1],
  whipped:['Whipped',phy({vertexColors:true,roughness:.72,bumpMap:T.crumbB,bumpScale:.5,sheen:.8,sheenRoughness:.4,sheenColor:new THREE.Color('#fff')}),1.5],
  fondant:['Fondant',phy({vertexColors:true,roughness:.62,sheen:.2,sheenRoughness:.8,sheenColor:new THREE.Color('#fff')}),.22],
  ganache:['Ganache',phy({vertexColors:true,roughness:.2,clearcoat:.8,clearcoatRoughness:.12}),.7]};
// light soaking into cream and fruit: a little glow in the body, and a soft bright rim at grazing angles
function soften(m,body,rim){m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 totalEmissiveRadiance+=diffuseColor.rgb*(${body.toFixed(3)}+${rim.toFixed(3)}*pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.5));`)};m.customProgramCacheKey=()=>'soft'+body+rim}
for(const k in FROSTS)soften(FROSTS[k][1],k==='ganache'?.01:.05,k==='ganache'?.1:.24);soften(M.cream,.05,.24);soften(M.cream2,.05,.24);soften(M.berry,.05,.2);soften(M.fruit,.05,.2);soften(M.petal,.06,.2);soften(M.lemon,.06,.2);
const SIZES=[['Small',.8],['Medium',1],['Large',1.17]];
const glazeMat=phy({vertexColors:true,roughness:.13,clearcoat:1,clearcoatRoughness:.05});
const _c=new THREE.Color();
const _sec={};const sectionMat=(f,ly)=>_sec[f+'/'+ly]??=std({side:2,roughness:.95,bumpMap:T.crumbB,bumpScale:1.5,map:tex(256,256,(g,w,h)=>{const c=FLAVORS[f][1];fill(g,c,w,h);speck(g,w,h,1100,['#0003','#fff5','#0002',c],1,4);g.fillStyle=f===1?'#8a5636':'#fff5e4';const hw=5.4/LAYH[ly-1];for(let k=1;k<ly;k++)g.fillRect(0,h*(1-k/ly)-hw,w,hw*2)})});
class Shell{
  constructor(kind){this.kind=kind;this.cov=new Float32Array(N);this.hgt=new Float32Array(N);this.col=new Float32Array(N*3);this.dirty=false;this.used=false}
  off(s){const c=this.cov[s];return this.kind?-.05+.14*smooth(c*1.15)+this.hgt[s]*c:-.03+.088*smooth(c)+this.hgt[s]*c}
  pack(){if(!this.used)return null;const a=new Uint8Array(N*5);for(let i=0;i<N;i++){a[i*5]=this.cov[i]*255;a[i*5+1]=clamp(this.hgt[i]*2000+128,0,255);for(let k=0;k<3;k++)a[i*5+2+k]=Math.sqrt(this.col[i*3+k])*255}return a}
  unpack(a){this.dirty=true;this.used=!!a;if(!a){this.cov.fill(0);return}for(let i=0;i<N;i++){this.cov[i]=a[i*5]/255;this.hgt[i]=(a[i*5+1]-128)/2000;for(let k=0;k<3;k++)this.col[i*3+k]=(a[i*5+2+k]/255)**2}}
}
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_v=V3(),_s=V3(),UP=V3(0,1,0);
class Cake{
  constructor(spec,detail=1){this.spec=spec;this.ly=spec.layers||3;this.th=LAYH[this.ly-1];this.d=detail;this.group=new THREE.Group();this.items=[];this.meshes={};this.anim=[];this.drips=[];this.proxies=[];this.build()}
  build(){const TH=this.th,ly=this.ly,{shape,tiers,flavor}=this.spec,st=this.d?1:2,fc=new THREE.Color(FLAVORS[flavor][1]),cr=new THREE.Color('#fff3df');let y=0;
    this.tiers=RAD[tiers-1].map((r,i)=>{const b=baseGrid(shape,r,TH),t={r,y,base:b,sh:[new Shell(0),new Shell(1)],m:[]},grp=new THREE.Group();grp.position.y=y;
      const g=gridGeo(st,r),sw=NU/st+1,su=g.attributes.uv;for(let q=0;q<su.count;q++){const a=(q%sw)/(sw-1)*TAU,e=(Math.floor(q/sw)*st)/(NV-1)*(r+TH)*1.25;su.setXY(q,Math.cos(a)*e,Math.sin(a)*e)}// a crumby cake is lumpy, sunk in the middle, and has pieces missing
      const lump=s=>{const x=b.p[s*3],y=b.p[s*3+1],z=b.p[s*3+2],q=Math.hypot(x,z),bite=(cx,cy,cz,R)=>Math.max(0,1-Math.hypot(x-cx,y-cy*TH/.6,z-cz)/R)*R*.75;return-.02-.18*TH*Math.max(0,1-q/.6)*b.n[s*3+1]+.022*Math.sin(x*9+z*5)*Math.cos(z*8-y*7)+.011*Math.sin(x*31+y*27)*Math.sin(z*33)-bite(-.35,.6,.72,.27)-bite(.74,.5,.34,.24)-bite(.2,.18,.86,.2)-bite(-.6,.55,-.55,.3)};
      writeGrid(g,b,this.spec.crumby?lump:s=>-.004+Math.sin(s*12.9898)*.004,(s,C,w,j)=>{const h=b.p[s*3+1]/TH,q0=Math.round(h*ly),fl=q0>0&&q0<ly&&Math.abs(h-q0/ly)<.021/TH,q=fl?cr:fc,k=fl?1:j<BJ?.82:1+Math.sin(s*78.2)*.06;C[w]=q.r*k;C[w+1]=q.g*k;C[w+2]=q.b*k},st);
      const m=new THREE.Mesh(g,spongeMat);m.castShadow=m.receiveShadow=true;grp.add(m);
      for(const k of[0,1]){const q=new THREE.Mesh(gridGeo(st,r),k?glazeMat:FROSTS[this.spec.frost||'buttercream'][1]);q.castShadow=q.receiveShadow=true;q.visible=false;q.frustumCulled=false;grp.add(q);t.m.push(q)}
      if(this.d){const rows=[0,8,16,22,25,28,36,44,52,60],p=[],ij=[],ix=[];rows.forEach(j=>{for(let a=0;a<=48;a++){const s=(j*NU+a*4%NU)*3;p.push(b.p[s]+b.n[s]*.04,b.p[s+1]+b.n[s+1]*.04,b.p[s+2]+b.n[s+2]*.04);ij.push([a*4,j])}});for(let j=0;j<rows.length-1;j++)for(let a=0;a<48;a++){const q=j*49+a;ix.push(q,q+1,q+49,q+1,q+50,q+49)}
        const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(p,3));pg.setIndex(ix);const pm=new THREE.Mesh(pg,new THREE.MeshBasicMaterial({visible:false}));pm.userData={tier:i,ij};grp.add(pm);this.proxies.push(pm)}
      this.group.add(grp);y+=TH;return t});this.height=y}
  setFrost(k){this.spec.frost=k;for(const t of this.tiers)t.m[0].material=FROSTS[k][1]}
  dispose(){this.group.removeFromParent();this.group.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o.geometry&&o.geometry!==flameGeo)o.geometry.dispose()})}
  hit(ray){const h=ray.intersectObjects(this.proxies,false)[0];if(!h)return null;const{tier,ij}=h.object.userData,f=h.face,b=h.barycoord;
    const i=(ij[f.a][0]*b.x+ij[f.b][0]*b.y+ij[f.c][0]*b.z)%NU,j=ij[f.a][1]*b.x+ij[f.b][1]*b.y+ij[f.c][1]*b.z;return this.surf(tier,i,j,this.group.worldToLocal(h.point.clone()))}
  surf(tier,i,j,p){const t=this.tiers[tier],s=(Math.round(j)*NU+Math.round(i)%NU),k=s*3,b=t.base,n=V3(b.n[k],b.n[k+1],b.n[k+2]),q=V3(b.p[k],b.p[k+1]+t.y,b.p[k+2]);
    if(p){const d=p.clone().sub(q).dot(n);q.copy(p).addScaledVector(n,-d)}return{tier,i,j,p:q,n,s,off:Math.max(0,t.sh[0].used?t.sh[0].off(s):0,t.sh[1].used?t.sh[1].off(s):0)}}
  paint(kind,pt,rad,str,hex,style,topOnly){_c.set(hex);const R2=rad*rad,rel=FROSTS[this.spec.frost||'buttercream'][2],om=style==='ombre'&&!kind,wr=om?[lerp(_c.r,1,.88),lerp(_c.g,.98,.88),lerp(_c.b,.94,.88)]:0;
    for(const t of this.tiers){const y=pt.y-t.y;if(y<-rad||y>this.th+rad)continue;const sh=t.sh[kind],{p}=t.base;let any=false;
      for(let s=0;s<N;s++){const k=s*3,dx=p[k]-pt.x,dy=p[k+1]-y,dz=p[k+2]-pt.z,d=dx*dx+dy*dy+dz*dz;if(d>R2)continue;if(topOnly&&s>=TJ*NU+NU*3)break;any=true;
        const w=clamp(str*(1-d/R2)*1.6),c=sh.cov[s],cw=c<.05?1:w*.75;sh.cov[s]=Math.min(1,c+w);
        const o=om?smooth((p[k+1]+t.y)/this.height):0;sh.col[k]=lerp(sh.col[k],om?lerp(_c.r,wr[0],o):_c.r,cw);sh.col[k+1]=lerp(sh.col[k+1],om?lerp(_c.g,wr[1],o):_c.g,cw);sh.col[k+2]=lerp(sh.col[k+2],om?lerp(_c.b,wr[2],o):_c.b,cw);
        if(!kind)sh.hgt[s]=lerp(sh.hgt[s],this.relief(style,p,k,t.r)*rel,w*.8)}
      if(any)sh.dirty=sh.used=true}}
  relief(style,p,k,r){const TH=this.th;const x=p[k],y=p[k+1],z=p[k+2],a=Math.atan2(z,x),q=Math.hypot(x,z);
    if(style==='comb')return y<TH-BEV?.016*Math.sin(y*70):.012*Math.sin(q*48);
    if(style==='rustic')return .019*Math.sin(a*9+y*13+Math.sin(a*4)*2+q*11)*Math.sin(y*19+a*3+q*8+1)+.006*Math.sin(a*23+y*30);
    return .003*Math.sin(a*5+y*7+q*6)}
  // glaze pours over the top, and runs down wherever it meets the rim
  pour(h,hex,len){const t=this.tiers[h.tier];if(h.j>BJ+1)return this.drip(h.tier,h.i,BJ,hex,len);this.paint(1,h.p,.17,.55,hex,0,true);if(h.j>TJ-5)this.drip(h.tier,h.i,TJ-2,hex,len)}
  drip(tier,i,j,hex,len=rnd(.2,.47)){const TH=this.th;len*=TH/.6;if(this.drips.some(d=>d.tier===tier&&Math.abs(((d.i-i+NU*1.5)%NU)-NU/2)*this.tiers[tier].r<6.5))return;this.drips.push({tier,i,j,hex,len,end:BJ+len/(TH-BEV)*(NV-1-BJ),w:rnd(.05,.068),live:true})}
  flow(dt){for(const d of this.drips)if(d.live){const step=dt*lerp(30,10,clamp((d.j-TJ)/(d.end-TJ)));d.j+=Math.min(step,2);const q=this.surf(d.tier,d.i,Math.min(d.j,NV-1));this.paint(1,q.p,d.w*(d.j>d.end-2?1.3:1),.9,d.hex);if(d.j>=d.end)d.live=false}}
  settle(){let n=0;while(this.drips.some(d=>d.live)&&n++<400)this.flow(.06)}
  add(type,h,{color,dir,spin=rnd(TAU),scale=1,drop=0,lift=0}={}){const I=ITEMS[type],n=h.n.clone();let p=h.p.clone();
    if(I.up)n.copy(UP);else if(h.j>55&&I.cat!=='s'){n.addScaledVector(UP,.9).normalize();p.addScaledVector(h.n,.02)}
    p.addScaledVector(h.n,h.off*(I.cat==='s'?1:.8)+lift);
    const z=V3();if(dir)z.copy(dir);else z.set(Math.cos(spin),.01,Math.sin(spin));z.addScaledVector(n,-z.dot(n));if(z.lengthSq()<1e-6)z.set(n.y,n.z,n.x).cross(n);z.normalize();const x=n.clone().cross(z);_m.makeBasis(x,n,z);const q=new THREE.Quaternion().setFromRotationMatrix(_m);
    if(I.yaw)q.multiply(_q.setFromAxisAngle(UP,I.alt&&this.items.length%2?-I.yaw:I.yaw));
    if(I.lay)q.multiply(_q.setFromEuler(new THREE.Euler(Math.PI/2+rnd(-.35,.35),0,0)));
    const c=color??(I.cols?pick(I.cols):'#ffffff');
    this.items.push([type,+p.x.toFixed(4),+p.y.toFixed(4),+p.z.toFixed(4),+q.x.toFixed(4),+q.y.toFixed(4),+q.z.toFixed(4),+q.w.toFixed(4),+scale.toFixed(3),c]);this.place(this.items.length-1,drop)}
  mesh(type,need){let m=this.meshes[type];if(m&&m.instanceMatrix.count>=need)return m;const old=m,cap=Math.max(need,old?old.instanceMatrix.count*2:this.d?64:need);m=new THREE.InstancedMesh(itemGeo(type,this.d),ITEMS[type].mat,cap);m.castShadow=ITEMS[type].cat!=='s';m.receiveShadow=true;m.frustumCulled=false;m.count=0;m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(cap*3).fill(1),3);
    if(old){m.instanceMatrix.array.set(old.instanceMatrix.array);m.instanceColor.array.set(old.instanceColor.array);m.count=old.count;old.removeFromParent();old.dispose()}this.group.add(m);return this.meshes[type]=m}
  write(m,k,it,f=1,up=0){_q.set(it[4],it[5],it[6],it[7]);_v.set(it[1],it[2],it[3]);if(up)_v.addScaledVector(UP,up);_s.setScalar(it[8]*f);_m.compose(_v,_q,_s);m.setMatrixAt(k,_m);m.instanceMatrix.needsUpdate=true}
  place(n,drop){const it=this.items[n],c=(this.cnt??={}),k=c[it[0]]=(c[it[0]]??-1)+1,m=this.mesh(it[0],k+1);m.count=k+1;m.setColorAt(k,_c.set(it[9]));m.instanceColor.needsUpdate=true;
    if(drop){this.anim.push({type:it[0],k,it,t:0,drop});this.write(m,k,it,drop>1?.01:1,drop>1?0:drop)}else this.write(m,k,it);if(it[0]==='candle'&&!this.flames){this.flames=new THREE.Group();this.group.add(this.flames)}if(it[0]==='candle'){const f=new THREE.Mesh(flameGeo,flameMat);f.position.set(it[1],it[2],it[3]);f.scale.setScalar(it[8]);this.flames.add(f)}}
  rebuild(){this.cnt={};this.anim=[];for(const k in this.meshes)this.meshes[k].count=0;if(this.flames)this.flames.clear();this.items.forEach((_,i)=>this.place(i,0))}
  update(dt,time){this.flow(dt);for(const a of this.anim){a.t+=dt*(a.drop>1?9:4.5);const m=this.meshes[a.type],t=Math.min(1,a.t);if(a.drop>1)this.write(m,a.k,a.it,.2+.8*Math.sin(t*Math.PI/2)*(1+.12*Math.sin(t*Math.PI)));else this.write(m,a.k,a.it,1,a.drop*(1-t*t))}this.anim=this.anim.filter(a=>a.t<1);
    if(this.flames)for(const f of this.flames.children)f.scale.y=1+.16*Math.sin(time*11+f.position.x*40)+.08*Math.sin(time*23+f.position.z*30);
    this.sync()}
  sync(){for(const t of this.tiers)for(const k of[0,1]){const s=t.sh[k];if(!s.dirty)continue;s.dirty=false;t.m[k].visible=s.used;if(s.used)writeGrid(t.m[k].geometry,t.base,i=>s.off(i),(i,C,w)=>{C[w]=s.col[i*3];C[w+1]=s.col[i*3+1];C[w+2]=s.col[i*3+2]},this.d?1:2)}}
  // cut the cake: keep only grid columns outside (or inside) a wedge, and show the sponge inside. Angles in 1/96 turns.
  cut(from,count,keep){const nu=NU/2,inW=i=>{const k=((i-from)%nu+nu)%nu;return k<count},show=i=>inW(i)===!!keep;
    if(!count||this.d)return this;const sec=sectionMat(this.spec.flavor,this.ly);
    this.tiers.forEach((t,ti)=>{const grp=this.group.children[ti],full=gridIndex(2),ix=[];for(let q=0;q<full.length;q+=6){if(show((q/6)%nu))for(let k=0;k<6;k++)ix.push(full[q+k])}
      grp.children.forEach(m=>{if(m.isMesh){m.geometry=m.geometry.clone();m.geometry.setIndex(ix)}});
      const fr=t.sh[0].used?t.m[0].geometry:null,src=(fr||grp.children[0].geometry).attributes.position,W=nu+1,nv=(NV-1)/2+1,p=[],uv=[],id=[];
      for(const[c,s]of[[from,1],[from+count,-1]]){const col=((c%nu)+nu)%nu,o=p.length/3;p.push(0,0,0);uv.push(0,0);for(let j=0;j<nv;j++){const k=j*W+col,x=src.getX(k),y=src.getY(k),z=src.getZ(k);p.push(x,y,z);uv.push(Math.hypot(x,z),y/this.th)}p.push(0,0,0);uv.push(0,0);for(let j=0;j<nv;j++)id.push(o,o+j+1,o+j+2)}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(id);g.computeVertexNormals();const m=new THREE.Mesh(g,sec);m.receiveShadow=m.castShadow=true;grp.add(m)});
    const all=this.items;this.items=all.filter(it=>show(Math.floor(((Math.atan2(it[3],it[1])/TAU+1)%1)*nu)));this.rebuild();this.items=all;return this}
  save(){return{spec:{...this.spec},items:this.items.map(i=>[...i]),sh:this.tiers.map(t=>t.sh.map(s=>s.pack())),drips:this.drips.map(d=>({...d,live:false}))}}
  load(d){this.items=d.items.map(i=>[...i]);this.drips=(d.drips||[]).map(x=>({...x}));d.sh.forEach((a,i)=>a.forEach((b,k)=>this.tiers[i].sh[k].unpack(b)));this.rebuild();this.sync();return this}
  static from(d,detail){return new Cake(d.spec,detail).load(d)}
  // icing message: letters are sampled from handwriting and piped as small beads
  write_text(text,where,color){const TH=this.th;const c=document.createElement('canvas'),W=520,H=170;c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});let fs=130;g.textAlign='center';g.textBaseline='middle';const words=text.trim().split(/\s+/),lines=where==='top'&&text.length>9&&words.length>1?(()=>{let b=1,best=1e9;for(let k=1;k<words.length;k++){const m=Math.max(words.slice(0,k).join(' ').length,words.slice(k).join(' ').length);if(m<best){best=m;b=k}}return[words.slice(0,b).join(' '),words.slice(b).join(' ')]})():[text.trim()];
    g.font=`700 ${fs}px Caveat,cursive`;const wide=Math.max(...lines.map(l=>g.measureText(l).width));fs=Math.min(130,fs*500/wide);g.font=`700 ${fs}px Caveat,cursive`;
    const top=this.tiers.length-1,T0=where==='top'?this.tiers[top]:this.tiers[0],span=where==='top'?T0.r*1.55:T0.r*1.9,px=span/W,_=where==='front'&&fs*px>(TH-BEV)*.85&&(fs=(TH-BEV)*.85/px,g.font=`700 ${fs}px Caveat,cursive`),fh=fs*px,rot=-this.group.rotation.y,pts=[];
    lines.forEach((l,li)=>{g.clearRect(0,0,W,H);g.fillText(l,W/2,H/2);const d=g.getImageData(0,0,W,H).data,st=Math.max(4,.0165/px);for(let y=0;y<H;y+=st)for(let x=0;x<W;x+=st)if(d[((y|0)*W+(x|0))*4+3]>110)pts.push([(x-W/2)*px,(y-H/2)*px+(li-(lines.length-1)/2)*fh*.85])});
    const sc=.86;for(const[x,y]of pts){let i,j;if(where==='top'){const a=Math.atan2(y,x)+rot*1,q=Math.hypot(x,y);i=(a/TAU*NU%NU+NU)%NU;const k=Math.round(i)%NU*3,b=T0.base.p,e=Math.hypot(b[(TJ*NU)*3+k],b[(TJ*NU)*3+k+2]);if(q>e)continue;j=q/e*TJ;const s=this.surf(top,i,j);s.p.set(Math.cos(a)*q,s.p.y,Math.sin(a)*q);this.add('line',s,{color,scale:sc})}
      else{const a=Math.PI/2-x/T0.r+rot;i=(a/TAU*NU%NU+NU)%NU;const h=TH*(.6-.046*this.ly)-y;j=BJ+(1-h/(TH-BEV))*(NV-1-BJ);if(j<BJ||j>NV-2)continue;const s=this.surf(0,i,j),f=this.surf(0,i,j);f.p.y=h;const ii=i,i0=Math.floor(ii)%NU,i1=(i0+1)%NU,fr=ii-Math.floor(ii),b=T0.base.p,o=(BJ*NU)*3;f.p.x=lerp(b[o+i0*3],b[o+i1*3],fr);f.p.z=lerp(b[o+i0*3+2],b[o+i1*3+2],fr);f.off=s.off;this.add('line',f,{color,scale:sc})}}return pts.length}
  // helpers used for the house cakes
  coat(hex,style){const rel=FROSTS[this.spec.frost||'buttercream'][2];if(style==='ombre'){for(const t of this.tiers)for(const s of[0,1,2])this.paint(0,V3(0,t.y+this.th/2,0),3,1,hex,style);return}for(const t of this.tiers){const s=t.sh[0];_c.set(hex);for(let i=0;i<N;i++){s.cov[i]=1;s.col.set([_c.r,_c.g,_c.b],i*3);s.hgt[i]=this.relief(style,t.base.p,i*3,t.r)*rel}s.used=s.dirty=true}}
  ring(type,tier,j,n,o={}){for(let k=0;k<n;k++){const i=(k+(o.ph||0))/n*NU,h=this.surf(tier,i,j),b=this.surf(tier,i+2,j);this.add(type,h,{dir:ITEMS[type].dir?b.p.sub(h.p).normalize():null,...o,color:Array.isArray(o.color)?o.color[k%o.color.length]:o.color})}}
}
/* ---------- judging a design ---------- */
// toppings on one side are fine when they look meant: evenly spaced, like a crescent, or nestled together, like a posy
function bunchOf(P,R){const n=P.length;if(n<3)return 0;let x=0,z=0;for(const p of P){x+=p[0]/n;z+=p[2]/n}if(Math.hypot(x,z)/R<.38)return 0;const d=P.map((p,i)=>{let m=9;for(let k=0;k<n;k++)if(k!==i)m=Math.min(m,Math.hypot(p[0]-P[k][0],p[1]-P[k][1],p[2]-P[k][2]));return m}),avg=d.reduce((a,b)=>a+b)/n,sd=Math.sqrt(d.reduce((a,b)=>a+(b-avg)**2,0)/n);return n>3&&(sd/avg<.26||d.filter(x=>x<.245).length>=n*.8)?1:2}
// how patchy the frosting is, 0 to 1. Clean bands and clean stripes count as neat
function patchOf(c){let a=0,b=0,n=0;c.tiers.forEach((t,q)=>{const nx=c.tiers[q+1]?.r||0,row=[],col=[];for(let j=0;j<NV;j+=3)for(let i=0;i<NU;i+=4){const s=j*NU+i;if(j<4||Math.hypot(t.base.p[s*3],t.base.p[s*3+2])<nx)continue;const v=Math.max(t.sh[0].cov[s],t.sh[1].cov[s])>.4?1:0;for(const[l,k]of[[row,j/3],[col,i/4+(j<BJ?0:NU)]]){const e=l[k]??=[0,0];e[0]+=v;e[1]++}n++}const f=l=>l.reduce((x,e)=>x+4*e[0]*(e[1]-e[0])/e[1],0);a+=f(row);b+=f(col)});return n?Math.min(a,b)/n:0}
function judge(c){const cnt={};let cost=[5,10,16][c.spec.tiers-1]*(.7+.1*c.ly);const cols=new Set();let bx=0,bz=0,bw=0;
  for(const it of c.items){const I=ITEMS[it[0]];cnt[it[0]]=(cnt[it[0]]||0)+1;cost+=I.cost;const w=it[0]==='line'?0:I.cat==='t'?1:I.cat==='p'?.3:.05;bx+=it[1]*w;bz+=it[3]*w;bw+=w;if(I.tint)cols.add(it[9])}
  let cov=0,tot=0,gl=0;const avg=[0,0,0];c.tiers.forEach((t,i)=>{const nx=c.tiers[i+1]?.r||0;for(let s=0;s<N;s+=3){if(Math.hypot(t.base.p[s*3],t.base.p[s*3+2])<nx)continue;tot++;const v=t.sh[0].cov[s],g=t.sh[1].cov[s];cov+=Math.max(v,g);gl+=g>.6?1:0;if(v>.3)for(let k=0;k<3;k++)avg[k]+=t.sh[0].col[s*3+k]}});
  cov/=tot;gl/=tot;cost+=c.spec.tiers*(cov+gl*2);const n=cat=>Object.keys(cnt).filter(k=>ITEMS[k].cat===cat).reduce((a,k)=>a+cnt[k],0),pipe=n('p')-(cnt.line||0)*.85,top=n('t'),spr=n('s'),size=c.spec.tiers;
  const kinds=Object.keys(cnt).length+(gl>.05?1:0);
  const sc={Frosting:clamp(cov*1.08),Decoration:clamp(pipe/(22*size)*.5+top/(9*size)*.5+spr/(90*size)*.25+gl*1.2),Balance:bw?clamp(1.12-Math.hypot(bx,bz)/bw*2.2):0,Variety:clamp(kinds/5)*(cols.size>5?.75:1)};
  const yuck=yuckOf(c,cnt,cov),flaws=[],patch=patchOf(c),R=c.tiers[0].r,at3=q=>c.items.filter(i=>ITEMS[i[0]].cat===q&&i[0]!=='line').map(i=>[i[1],i[2],i[3]]),bt=bunchOf(at3('t'),R),bp=bunchOf(at3('p'),R),bunch=top>2?bt:Math.max(bt,bp);
  if(cov>.15&&cov<.85&&patch>.33)flaws.push('patchy');else if(cov>.3&&patch<.25)sc.Frosting=Math.max(sc.Frosting,.8);else if(cov<=.15&&sc.Decoration>.35)sc.Frosting=Math.max(sc.Frosting,.6);
  if(bunch===2)flaws.push('bunched');else if(bw)sc.Balance=Math.max(sc.Balance,bunch===1||bt===1||bp===1?.85:top+pipe<3?.6:sc.Balance);if(sc.Decoration<.22)flaws.push('plain');
  if(c.spec.flavor===MOLDY||c.spec.flavor===TUNA)cost*=.5;if(c.spec.frost==='sour')cost*=.75;
  const appeal=Math.max(.05,(yuck.length?-.06-.09*Math.min(4,yuck.length):0)+sc.Frosting*.28+sc.Decoration*.32+sc.Balance*.2+sc.Variety*.2);
  const tags=[],f=FLAVORS[c.spec.flavor][0],k=tot*cov||1,hsl={};new THREE.Color(avg[0]/k*.99,avg[1]/k*.99,avg[2]/k*.99).getHSL(hsl);const q=(a,m)=>a.reduce((s,x)=>s+(cnt[x]||0),0)>=m;
  const gd=c.tiers.some(t=>t.sh[1].used&&t.sh[1].col[0]<.2&&t.sh[1].cov[0]+t.sh[1].cov[TJ*NU]>.2);
  if(f==='Chocolate'||gd||q(['curl','cookie','wafer'],3)||hsl.l<.14&&cov>.4)tags.push('chocolate');
  if(q(['strawberry','raspberry','blueberry','cherry','lemon','orange','grapes','kiwi','fig'],4))tags.push('fruity');
  if(q(['rose','daisy','tulip','sunflower'],3)||q(['petals'],20))tags.push('floral');
  if(q(['rainbow','starsp','heartsp','confetti'],20))tags.push('sprinkles');
  if(cov>.4&&(hsl.h>.9||hsl.h<.03)&&hsl.s>.25&&hsl.l>.3)tags.push('pink');
  if(size>1)tags.push('tall');
  if(q(['candle'],1))tags.push('birthday');
  if(cnt.crown||q(['pearls','gold','silver'],12)||cnt.swan||q(['gem'],3))tags.push('elegant');
  if(yuck.length)tags.push('yucky');
  return{cost:Math.round(cost*100)/100,scores:sc,appeal,tags,yuck,flaws}}
