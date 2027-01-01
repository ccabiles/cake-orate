/* ---------- keeping a full shop quick to draw ---------- */
// joins still meshes that look alike into one. With tint, plain colors are painted on, so that different colors can share one mesh too
function joinStill(root,{tint=false,deep=false}={}){root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),by=new Map(),L=[];
  const see=o=>{for(const c of o.children){if(c.userData.keep)continue;if(c.isMesh&&!c.isInstancedMesh&&!Array.isArray(c.material)&&!c.children.length&&c.visible&&c.raycast===THREE.Mesh.prototype.raycast)L.push(c);else if(deep&&!c.isMesh&&c.visible)see(c);else if(deep&&c.isMesh&&!c.isInstancedMesh&&!Array.isArray(c.material))see(c)}};see(root);
  for(const c of L){const m=c.material,plain=tint&&m.isMeshStandardMaterial&&!m.map&&!m.vertexColors&&!m.transparent&&!m.bumpMap&&!m.normalMap,k=[plain?['t',m.type,m.roughness,m.metalness,m.clearcoat||0,m.clearcoatRoughness||0,m.sheen||0,m.emissive.getHex(),m.emissiveIntensity,m.side,m.envMapIntensity]:m.uuid,c.castShadow,c.receiveShadow,c.renderOrder,c.geometry.attributes.color?1:0].join();by.has(k)?by.get(k).push([c,plain]):by.set(k,[[c,plain]])}
  for(const l of by.values()){if(l.length<2)continue;const gs=l.map(([c,pl])=>{let g=c.geometry.clone().applyMatrix4(inv.clone().multiply(c.matrixWorld));if(c.matrixWorld.determinant()<0){g=g.index?g.toNonIndexed():g;for(const a of Object.values(g.attributes))for(let i=0;i+2<a.count;i+=3)for(let j=0;j<a.itemSize;j++){const t=a.array[(i+1)*a.itemSize+j];a.array[(i+1)*a.itemSize+j]=a.array[(i+2)*a.itemSize+j];a.array[(i+2)*a.itemSize+j]=t}}if(pl)paintGeo(g,'#'+c.material.color.getHexString());return g}),q=merge(gs);if(!q)continue;
    const[c,pl]=l[0];let m=c.material;if(pl){m=m.clone();m.color.set('#fff');m.vertexColors=true}const o=new THREE.Mesh(q,m);o.castShadow=c.castShadow;o.receiveShadow=c.receiveShadow;o.renderOrder=c.renderOrder;for(const[x]of l)x.removeFromParent();root.add(o)}}
for(const g of[shop,frontG,rightG,lampG,counter])joinStill(g);
for(const k of['books','stool1','stool2','stool3','k_mach','k_fresh','k_pitch'])if(extra[k])joinStill(extra[k],{tint:true,deep:true});
for(const t of TILLS)joinStill(t[1],{tint:true,deep:true});
// shadows: tiny things do not need one, and on a busy phone the shadow picture is refreshed every second frame
const lightCast=g=>{g.updateMatrixWorld(true);g.traverse(o=>{if(!o.isMesh||!o.castShadow)return;const q=o.geometry;q.boundingSphere||q.computeBoundingSphere();if(q.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis()<.05)o.castShadow=false})};
let shTick=0,shSkip=phone;const shadowBeat=()=>{R.shadowMap.autoUpdate=!shSkip||!!ph||!!cutScene;if(shSkip&&(shTick++&1))R.shadowMap.needsUpdate=true};
// a guest's still parts (not the eyelids, brows, mouths and limbs that move) are joined joint by joint
function joinGuest(g){const ref=new Set(),seen=new Set(),walk=(x,d)=>{if(!x||typeof x!=='object'||seen.has(x)||d>5)return;seen.add(x);if(x.isObject3D){if(x!==g)ref.add(x);return}if(x.isMaterial){ref.add(x);return}if(x.isBufferGeometry||x.isTexture||ArrayBuffer.isView(x))return;for(const k in x)if(k!=='v')walk(x[k],d+1)};walk(g.userData,0);
  const J=[];g.traverse(o=>{if(!o.isMesh&&o.children.length>1)J.push(o)});for(const j of J){const hold=j.children.filter(c=>ref.has(c)||c.material&&ref.has(c.material)),was=hold.map(c=>c.userData.keep);hold.forEach(c=>c.userData.keep=1);joinStill(j,{tint:true});hold.forEach((c,i)=>{if(was[i])return;delete c.userData.keep})}lightCast(g)}
joinStill(lampG,{tint:true,deep:true});
for(const o of PL)joinGuest(o.g);
