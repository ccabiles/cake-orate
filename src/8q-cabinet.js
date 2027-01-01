/* the tall cabinet against the side wall: three lit shelves, two cakes on each */
const PLACES=12,cabG=extraOf('cab');{const g=new THREE.Group();g.position.set(3.765,0,1.62);g.rotation.y=-Math.PI/2;cabG.add(g);const W=.76,D=.37,wd=phy({color:'#b5204f',roughness:.34,clearcoat:.6}),X=W/2-.012,Z=D/2-.012;
  box(W,.42,D,wd,0,.27,0,g);box(W+.03,.06,D+.03,trimM,0,.03,0,g);box(W+.03,.03,D+.03,trimM,0,.487,0,g);for(const s of[-1,1]){box(W/2-.04,.31,.012,wd,s*W/4,.27,D/2+.004,g,false);mesh(sph(.012,12,8),trimM,s*.035,.29,D/2+.018,g,false)}
  for(const sx of[-1,1])for(const sz of[-1,1])box(.018,1.56,.018,trimM,sx*X,1.27,sz*Z,g,false);box(W+.03,.05,D+.03,wd,0,2.065,0,g);box(W+.05,.014,D+.05,trimM,0,2.096,0,g);
  const pane=new THREE.PlaneGeometry(1,1),put=(w,h,x,y,z,ry)=>{for(const m of[glassM,shineM]){const q=mesh(pane,m,x,y,z,g,false);q.scale.set(w,h,1);q.rotation.y=ry;q.receiveShadow=false;if(m===shineM)q.renderOrder=3}};put(W-.03,1.54,0,1.27,Z+.004,0);put(D-.03,1.54,X,1.27,0,Math.PI/2);put(D-.03,1.54,-X,1.27,0,-Math.PI/2);
  box(W-.03,1.54,.008,std({color:'#ffe9e4',roughness:.9}),0,1.27,-Z,g,false);for(const y of[1.005,1.505]){box(W-.03,.012,D-.03,glassM,0,y,0,g,false);box(W-.03,.014,.008,trimM,0,y,Z-.004,g,false)}box(W-.03,.006,D-.03,surf.marble,0,.506,0,g,false);
  for(const y of[.995,1.495,2.034])box(W-.07,.008,.014,ledM,0,y-.012,Z-.03,g,false);const gl=new THREE.PlaneGeometry(W-.04,.46);for(const y of[.76,1.26,1.77]){const q=mesh(gl,warmM,0,y,-Z+.01,g,false);q.receiveShadow=false;q.renderOrder=2}
  const sc=mesh(itemGeo('crown',0),trimM,0,2.1,0,g,false);sc.scale.setScalar(.32)}
WOW.cab=SEEN.cab='So many cakes in that tall cabinet! How do I choose?';ULAB.cab='the cake cabinet';
