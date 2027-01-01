/* ---------- music and sounds, all synthesised ---------- */
const A={on:true,sfx:true,ctx:null};
A.start=()=>{if(A.ctx){A.ctx.resume?.();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=A.ctx=new C();
  A.out=c.createGain();const lim=c.createDynamicsCompressor();A.out.connect(lim).connect(c.destination);
  A.mus=c.createGain();A.mus.gain.value=.5;A.mg=c.createGain();A.pg=c.createGain();A.hp=c.createBiquadFilter();A.hp.type='highpass';A.lp=c.createBiquadFilter();A.lp.type='lowpass';A.hp.frequency.value=20;A.lp.frequency.value=18000;A.mus.connect(A.hp).connect(A.lp).connect(A.pg).connect(A.mg);A.fx=c.createGain();A.mix();const ir=c.createBuffer(2,c.sampleRate*1.8,c.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3}
  const rv=c.createConvolver();rv.buffer=ir;const rg=c.createGain();rg.gain.value=.22;A.mg.connect(A.out);A.mg.connect(rv);A.fx.connect(A.out);rv.connect(rg).connect(A.out);
  A.nb=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=A.nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  // soft squish loop, opened while frosting
  const s=c.createBufferSource();s.buffer=A.nb;s.loop=true;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=700;f.Q.value=.8;A.sq=c.createGain();A.sq.gain.value=0;s.connect(f).connect(A.sq).connect(A.fx);s.start();A.sf=f;
  {const q=c.createBufferSource(),b=c.createBuffer(1,c.sampleRate*3,c.sampleRate),z=b.getChannelData(0);for(let i=0;i<z.length;i++)z[i]=(Math.random()*2-1)*.12+(Math.random()<.0004?(Math.random()*2-1)*3:0);q.buffer=b;q.loop=true;A.cr=c.createGain();A.cr.gain.value=0;q.connect(A.cr).connect(A.pg);q.start()}A.place();
  A.next=c.currentTime+.1;A.step=0;setInterval(()=>{if(c.state==='running'&&A.on)while(A.next<c.currentTime+.25)A.tick()},60)};
A.note=(f,t,len,vol,type='sine',dest=A.mus,att=.008)=>{const c=A.ctx,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.0004,t+len);o.connect(g).connect(dest);o.start(t);o.stop(t+len+.05);return o};
A.keys=(f,t,len,vol)=>{const c=A.ctx,o=c.createOscillator(),m=c.createOscillator(),mg=c.createGain(),g=c.createGain();o.frequency.value=f;m.frequency.value=f*2;mg.gain.setValueAtTime(f*1.1,t);mg.gain.exponentialRampToValueAtTime(f*.05,t+len*.6);m.connect(mg).connect(o.frequency);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0005,t+len);o.connect(g).connect(A.mus);o.start(t);m.start(t);o.stop(t+len+.05);m.stop(t+len+.05)};
A.hiss=(t,len,vol,fr,dest=A.mus)=>{const c=A.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=A.nb;f.type='bandpass';f.frequency.value=fr;f.Q.value=.9;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0004,t+len);s.connect(f).connect(g).connect(dest);s.start(t,Math.random()*.5,len+.05)};
const hz=m=>440*2**((m-69)/12);
// eight bars, easy bossa feel: [bass, chord]
const SONG=[[36,[64,67,71,74]],[33,[64,67,72,76]],[38,[65,69,72,76]],[43,[65,69,71,76]],[40,[67,71,74,78-2]],[45,[67,70,73,76]],[38,[65,69,72,77]],[43,[65,69,74,77]]],SCALE=[72,74,76,79,81,84,86];
// four cosy pieces built from the same chords, each with its own tempo, instruments and feel
const TUNES=[['Bossa morning','Warm keys and a light shaker'],['Rainy day lo-fi','Slow, mellow and a little dusty'],['Music box waltz','Soft bells in three'],['Fireside guitar','Gentle fingerpicking']];
A.tune=0;A.pluck=(f,t,len,vol)=>{A.note(f,t,len,vol,'triangle',A.mus,.004);A.note(f*2,t,len*.45,vol*.3,'sine',A.mus,.003)};
A.mel=[];A.tick=()=>{const k=A.tune,N=k===2?12:16,st=A.step%N,bar=(A.step/N|0)%8,sec=A.step/(N*8)|0,b=60/[92,70,96,78,76,104][k]/(k===2?4:4),t=A.next+(st%2?b*[.18,.28,0,.06,.05,.2][k]:0),[bs,ch]=SONG[bar];
  if(A.step%(N*8)===0)A.mel=Array.from({length:32},(_,i)=>Math.random()<(i%4?.3:.6)?Math.random()*7|0:-1);
  const m=st%2===0?A.mel[((bar%4)*8+st/2)%32]:-1;
  if(k===0){if([0,3,6,10,13].includes(st))for(const n of ch)A.keys(hz(n),t+rnd(.008),st?.5:1.3,(st?.035:.05)*rnd(.8,1.1));if([0,6,8,14].includes(st))A.note(hz(st===8||st===6?bs+7:bs),t,.42,.26,'triangle');if(st%8===0)A.note(58,t,.16,.3);A.hiss(t,.045,st%4===2?.05:.022,7200);if(st===4||st===12)A.hiss(t,.09,.06,1900);if(sec%4!==3&&m>=0){A.note(hz(SCALE[m]),t,.7,.085);A.note(hz(SCALE[m])*4,t,.12,.018)}}
  if(k===1){if(st===0||st===10)ch.forEach((n,i)=>A.keys(hz(n-12+(i>1?0:12)),t+i*.022,2.1,.05));if(st===0||st===7)A.note(hz(bs),t,.9,.3,'sine');if(st===0||st===10)A.note(52,t,.22,.42);if(st===4||st===12)A.hiss(t,.16,.1,1500);if(st%2===0)A.hiss(t,.04,.03,6000);if(Math.random()<.35)A.hiss(t+rnd(b),.012,.035,rnd(2500,5000));if(st===0)A.hiss(t,b*15,.012,900);if(sec%3!==2&&m>=0&&m%2===0)A.keys(hz(SCALE[m]-12),t,1.1,.05)}
  if(k===2){if(st===0)A.note(hz(bs+12),t,1.2,.13);if(st===4||st===8)for(const n of ch.slice(1))A.note(hz(n),t,.5,.03,'triangle');const q=m>=0?SCALE[m]:st%4===0&&Math.random()<.6?ch[st/4]+12:0;if(q){A.note(hz(q+12),t,1.5,.07);A.note(hz(q+12)*3,t,.5,.014);A.note(hz(q+12)*5.4,t,.15,.006)}}
  if(k===3){const P=[bs,0,ch[0],0,ch[2],0,ch[1],ch[3],bs+7,0,ch[0],0,ch[3],0,ch[1],0][st];if(P)A.pluck(hz(P<50?P+12:P-0),t,1.5,st%8===0?.17:.09);if(st===0)A.note(hz(bs),t,1.3,.14);if(sec%3!==2&&m>=0&&st%4===0)A.pluck(hz(SCALE[m]),t,1.2,.075);if(Math.random()<.05)A.hiss(t,.02,.03,2600)}
  // a solo piano, then the full band
  if(k===4){const P=[0,2,1,3,2,1,3,2];if(st%2===0)A.keys(hz(ch[P[st/2]]),t,1.5,.055);if(st===0||st===8)A.keys(hz(st?bs+19:bs+12),t,2,.12);if(sec%4!==3&&m>=0){A.keys(hz(SCALE[m]),t,1.6,.09);if(st%8===0)A.keys(hz(SCALE[m]+12),t+.02,1.1,.035)}}
  if(k===5){if([0,3,6,10,13].includes(st))for(const n of ch)A.keys(hz(n),t+rnd(.008),.5,.036);if(st%4===0)A.note(hz([bs,bs+4,bs+7,bs+9][st/4]),t,.5,.3,'triangle');if([2,5,8,11,14].includes(st))for(const n of ch.slice(1,3))A.pluck(hz(n),t,.4,.05);A.hiss(t,.05,st%4===2?.06:.022,7600);if(st===4||st===12)A.hiss(t,.12,.05,2100);if(sec%4!==3&&m>=0)(sec%2?A.pluck:(f,a,b,c)=>A.keys(f,a,b,c))(hz(SCALE[m]),t,1,.085)}
  A.next+=b;A.step++};
// music and sound effects have their own switches
A.mix=()=>{if(!A.mg)return;const t=A.ctx.currentTime;A.mg.gain.setTargetAtTime(A.on?1:0,t,.06);A.fx.gain.setTargetAtTime(A.sfx?.6:0,t,.03);A.next=Math.max(A.next||0,t+.1)};
A.play=n=>{if(!A.ctx||!A.sfx||A.ctx.state!=='running')return;const t=A.ctx.currentTime,F=A.fx;
  if(n==='pop'){const f=hz([67,69,72,74,76,79,81,84][Math.min(7,A.run>>1)]);A.run=(A.run||0)+1;A.note(f*.5,t,.11,.24,'sine',F).frequency.exponentialRampToValueAtTime(f*.27,t+.09);A.note(f,t+.02,.16,.035,'sine',F);A.hiss(t,.06,.05,1400,F)}
  if(n==='plop'){A.note(260,t,.14,.34,'sine',F).frequency.exponentialRampToValueAtTime(95,t+.11);A.hiss(t,.04,.1,900,F);A.note(hz(pick([84,86,88,91])),t+.05,.45,.04,'sine',F)}
  if(n==='turn')A.hiss(t,.018,.05,2600,F);
  if(n==='tick'){A.hiss(t,.025,.1,rnd(4200,7800),F);A.note(rnd(2400,4200),t,.05,.014,'sine',F)}
  if(n==='drop')A.note(rnd(170,220),t,.12,.35,'sine',F).frequency.exponentialRampToValueAtTime(80,t+.1);
  if(n==='bell')for(const[f,d]of[[1318,0],[1760,.13]]){A.note(f,t+d,1.1,.16,'sine',F);A.note(f*2.76,t+d,.5,.05,'sine',F)}
  if(n==='cash'){A.hiss(t,.06,.3,3000,F);for(const[f,d]of[[1046,.07],[1568,.14],[2093,.2]])A.note(f,t+d,.5,.13,'triangle',F)}
  if(n==='ta')[523,659,784,1046].forEach((f,i)=>A.note(f,t+i*.1,.7,.13,'triangle',F));
  if(n==='no')A.note(220,t,.25,.16,'triangle',F).frequency.linearRampToValueAtTime(170,t+.2);
  if(n==='eek'){const o=A.note(950,t,.34,.1,'triangle',F);o.frequency.linearRampToValueAtTime(1500,t+.09);o.frequency.linearRampToValueAtTime(1250,t+.3);A.note(1900,t+.02,.26,.03,'sine',F).frequency.linearRampToValueAtTime(2700,t+.12)}
  if(n==='tap')A.note(880,t,.05,.07,'sine',F)};
A.birthday=()=>{if(!A.ctx||!A.sfx)return;const t=A.ctx.currentTime+.2,b=.42;let x=0;A.mus.gain.setTargetAtTime(.12,t,.1);for(const[n,l]of[[67,.75],[67,.25],[69,1],[67,1],[72,1],[71,2],[67,.75],[67,.25],[69,1],[67,1],[74,1],[72,2]]){A.note(hz(n),t+x*b,l*b+.25,.2,'triangle',A.fx);A.note(hz(n-12),t+x*b,l*b+.2,.08,'sine',A.fx);x+=l}A.mus.gain.setTargetAtTime(.5,t+x*b+.5,.4)};
A.plink=()=>{if(A.ctx&&A.sfx&&A.ctx.state==='running')A.note(rnd(900,1300),A.ctx.currentTime,.1,.05,'sine',A.fx)};
A.squish=(v,f=700)=>{if(A.sq){A.sq.gain.setTargetAtTime(v,A.ctx.currentTime,.05);A.sf.frequency.setTargetAtTime(f,A.ctx.currentTime,.08)}};
document.addEventListener('visibilitychange',()=>{if(A.ctx)document.hidden?A.ctx.suspend():A.ctx.resume()});
