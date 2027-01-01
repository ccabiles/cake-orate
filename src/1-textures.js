import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), TAU=Math.PI*2;
const $=id=>document.getElementById(id), rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const pick=a=>a[Math.random()*a.length|0], clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t;
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const phone=matchMedia('(pointer:coarse)').matches;

/* ---------- procedural textures ---------- */
// things that are made once and kept must not use up a seeded run of random numbers, or the same seed would give another face the second time
const RND=Math.random,kept=f=>{const o=Math.random;Math.random=RND;try{return f()}finally{Math.random=o}};
function tex(...a){return kept(()=>tex0(...a))}
function tex0(w,h,draw,rx=1,ry=1,color=true){
  const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;
  if(color)t.colorSpace=THREE.SRGBColorSpace;return t;
}
const speck=(g,w,h,n,cols,a,b)=>{for(let i=0;i<n;i++){g.fillStyle=pick(cols);g.globalAlpha=rnd(.15,.7);const r=rnd(a,b);g.beginPath();g.ellipse(rnd(w),rnd(h),r,r*rnd(.5,1),rnd(3),0,TAU);g.fill()}g.globalAlpha=1};
const fill=(g,c,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h)};
function wood(base,dark,light,rx,ry){return tex(512,512,(g,w,h)=>{fill(g,base,w,h);
  for(let i=0;i<260;i++){const y=rnd(h),a=rnd(2,9);g.strokeStyle=Math.random()<.6?dark:light;g.globalAlpha=rnd(.05,.28);g.lineWidth=rnd(.5,3);g.beginPath();for(let x=0;x<=w;x+=16)g.lineTo(x,y+Math.sin(x/w*TAU+i)*a);g.stroke()}
  g.globalAlpha=.5;g.fillStyle=dark;for(let k=0;k<4;k++)g.fillRect(0,k*128,w,2);g.globalAlpha=1},rx,ry)}
function marbleTex(rx,ry){return tex(1024,512,(g,w,h)=>{fill(g,'#f4f0ef',w,h);
  for(let i=0;i<26;i++){let x=rnd(-100,w),y=rnd(h),a=rnd(-.5,.5);g.strokeStyle=pick(['#b9aeb0','#cfc3c4','#a89b9f','#d9c4bd']);
    for(let s=0;s<46;s++){g.globalAlpha=rnd(.05,.32);g.lineWidth=rnd(.5,i%5?3:9);g.beginPath();g.moveTo(x,y);a+=rnd(-.35,.35);a*=.94;x+=Math.cos(a)*rnd(10,26);y+=Math.sin(a+.5)*rnd(6,20);g.lineTo(x,y);g.stroke()}}
  g.globalAlpha=1},rx,ry)}
function tiles(n,m,cols,grout,rx,ry,bump){return tex(512,512,(g,w,h)=>{fill(g,bump?'#000':grout,w,h);const a=w/n,b=h/m,gp=bump?4:3;
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const c=bump?'#ccc':cols[(i+j)%cols.length];g.fillStyle=c;g.fillRect(i*a+gp/2,j*b+gp/2,a-gp,b-gp);
    const l=g.createLinearGradient(i*a,j*b,i*a+a,j*b+b);l.addColorStop(0,`rgba(255,255,255,${rnd(.22)})`);l.addColorStop(1,`rgba(60,10,30,${rnd(.1)})`);g.fillStyle=l;g.fillRect(i*a+gp/2,j*b+gp/2,a-gp,b-gp)}},rx,ry,!bump)}
const noiseTex=(n,a,b,rx=1,ry=1,sx=1)=>tex(256,256,(g,w,h)=>{fill(g,'#808080',w,h);for(let i=0;i<n;i++){const v=rnd(255)|0;g.fillStyle=`rgba(${v},${v},${v},.25)`;const r=rnd(a,b);g.beginPath();g.ellipse(rnd(w),rnd(h),r*sx,r,0,0,TAU);g.fill()}},rx,ry,false);
const T={
  crumb:tex(256,256,(g,w,h)=>{fill(g,'#f4ece4',w,h);speck(g,w,h,900,['#c9a98a','#fff','#b98d68','#e6d2bd'],1,4)}),
  crumbB:noiseTex(1600,1,5),
  streak:noiseTex(900,.6,2,1,1,18),
  cloth:tex(128,128,(g,w,h)=>{fill(g,'#888',w,h);for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8){g.fillStyle=(x/8+y/8)%2?'#aaa':'#666';g.fillRect(x+1,y+1,6,6)}},8,8,false),
};
const std=(o)=>new THREE.MeshStandardMaterial({roughness:.7,...o});
const phy=(o)=>new THREE.MeshPhysicalMaterial({roughness:.4,...o});
