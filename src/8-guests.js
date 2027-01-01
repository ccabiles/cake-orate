/* ---------- customers ---------- */
const queue=[],folk=[],visits=[],SPOT=[[0,1.02],[.8,1.85],[-.85,2.0]],guestG=new THREE.Group();scene.add(guestG);
let open=false,nextGuest=0,pendingCard=null;
const act={go:(x,z)=>({go:[x,z]}),face:r=>({face:r}),wait:(w,mode='stand')=>({wait:w,mode}),f:f=>({f})};
const hatM=['#ffcb47','#e7879b','#7fb8d9','#9bd0a8'].map(c=>std({color:c,roughness:.5}));
function newFolk(v,kind){const g=makePerson(kind==='judge');g.position.set(rnd(3.4,4.6),0,rnd(7,7.6));guestG.add(g);const u=g.userData;
  if(v.type==='party'){const h=mesh(new THREE.ConeGeometry(.06,.15,18),pick(hatM),0,.17,-.01,u.head);h.rotation.x=-.12;mesh(sph(.016,8,6),white,0,.08,0,h)}
  if(v.type==='deliv'){const m=std({color:'#1f7a78',roughness:.4}),h=mesh(new THREE.SphereGeometry(.124,24,14,0,TAU,0,1.55),m,0,.03,-.01,u.head);h.scale.y=1.08;box(.34,.34,.22,m,0,1.2,-.25,u.body)}
  const p={g,v,acts:[],name:pick(NAMES),face:Math.PI};folk.push(p);return p}
const inDoor=()=>[act.go(1.6,6.3),act.f(()=>{A.play('bell')}),act.go(1.6,4.9),act.go(1,3.05)];
const leave=(p,d=0)=>[act.wait(d),act.go(1.35,2.9),act.go(1.6,4.9),act.go(1.6,6.5),act.go(rnd()<.5?4.8:-5,7.3),act.f(()=>{p.g.removeFromParent();p.g.traverse(o=>{if(o.geometry&&!o.isInstancedMesh)o.geometry.dispose()});folk.splice(folk.indexOf(p),1)})];
const freeTable=()=>{for(let i=0;i<seats.length;i+=2)if(!seats[i].who&&!seats[i+1].who)return i;return-1};
const stocked=()=>S.case.filter(Boolean).map(c=>({c,b:byId(c.id)}));
function rollVisit(){const t=freeTable(),n=S.st.served;if(!lock('more','judge')&&n>=S.st.nextJudge&&!visits.some(v=>v.type==='judge'))return{type:'judge'};const r=Math.random();
  if(S.up.party&&r<.15&&t>=0)return{type:'party',table:t,bday:Math.random()<.65};if(r<.3&&t>=0)return{type:'date',table:t};if(r<.45&&S.up.deliv)return{type:'deliv'};if(r<.68)return{type:'take'};return{type:'solo',table:t}}
function spawn(force){const v=force||rollVisit();if(v.table===undefined||v.table<0)v.table=-1;
  const n=v.type==='date'?2:v.type==='party'?4:1;v.folk=Array.from({length:n},()=>newFolk(v,v.type));v.name=v.folk[0].name;
  if(v.table>=0){seats[v.table].who=v;if(n>1)seats[v.table+1].who=v}
  const all=Object.keys(WANT).filter(canMake);v.likes=[pick(all),pick(all)];v.dis=pick(all.filter(x=>!v.likes.includes(x)&&x!=='birthday'&&x!=='tall'));v.whole=v.type==='party'||v.type==='deliv'||(v.type==='take'&&Math.random()<(stocked().some(x=>x.c.left===8)?.6:.08));
  if(v.type==='judge')v.say='Good day. I am the cake judge. Please carry on while I taste.';else{
    const[st,tag]=pick(STORY[v.bday?'bday':v.type].filter(x=>canMake(x[1])));v.likes[0]=tag;if(v.dis===tag)v.dis='floral'===tag?'sprinkles':'floral';const guest=v.folk[1]?.name;v.star=guest;
    const inS=stocked().filter(x=>!v.whole||x.c.left===8),have=new Set(inS.flatMap(x=>x.b.tags));
    // popular cakes are asked for by name
    const fans=inS.map(x=>({...x,w:(x.b.pop/100)**2})),sum=fans.reduce((a,x)=>a+x.w,0);let want=tag;if(!v.bday){const ad=inS.filter(x=>push(x.b)).find(x=>Math.random()<push(x.b));if(ad){v.named=ad.b.id;v.ad=badge(ad.b)}else if(Math.random()<Math.min(.62,sum*.55)){let r=Math.random()*sum;for(const x of fans)if((r-=x.w)<=0){v.named=x.b.id;break}}else if(!have.has(want)&&have.size&&Math.random()<.65)want=pick([...have].filter(x=>x!=='birthday'))||tag}
    v.want=want;const size=v.whole?'a whole cake':v.type==='date'?'a slice to share':'just a slice',ask=v.ad?(v.ad==='Cake of the day'?`I saw the cake of the day on your menu. Could I have ${v.whole?'a whole':'a slice of the'} ${byId(v.named).name}?`:`You recommend the ${byId(v.named).name}? Then ${v.whole?'I will take one.':'a slice of that, please.'}`):v.named?`Could we have ${v.whole?'':'a slice of '}the ${byId(v.named).name}? People keep talking about it.`:v.bday?'We need a whole cake with candles. We can wait if you have to make one.':`I would love ${WANT[want][0]}.`;
    const how={solo:v.table>=0?`For here, ${size}, please.`:'A slice, please. I will eat it here at the counter.',take:`To take away, ${size}, please.`,date:'One slice and two forks, please.',party:'A whole cake, for our party here.',deliv:''}[v.type];
    v.say=v.type==='deliv'?`Delivery order. ${v.name} is collecting a whole cake for ${st}. ${v.named?`They asked for the ${byId(v.named).name}.`:`They want ${WANT[want][0]}.`}`:`${st.replace('{n}',guest)} ${v.named&&v.type!=='party'?ask.replace('Could we','Could I'):ask} ${v.bday?'':how}`}
  v.pat=v.max=(v.type==='party'?200:v.type==='judge'?999:75)*(1+.3*sk('charm'))*(S.up.bell?1.15:1)*(S.up.gram?1.2:1);queue.push(v);visits.push(v);v.folk.forEach((p,i)=>p.acts.push(act.wait(i*.5),...inDoor(),act.face(Math.PI),act.f(()=>firstLook(p,!i)),act.wait(i?1.5:2.5)));lineUp();return v}
function lineUp(){queue.forEach((v,q)=>{if(v.slot===q)return;v.slot=q;v.ready=false;v.folk.forEach((p,i)=>{p.acts=p.acts.filter(a=>!a.line);const[x,z]=SPOT[Math.min(q,2)];p.acts.push({...act.go(x+[0,.5,-.5,.15][i],z+[0,.18,.28,.62][i]),line:1},{...act.face(Math.PI+[0,-.25,.25,0][i]),line:1});if(!i)p.acts.push({...act.f(()=>{v.ready=true;if(v.type==='judge')judgeTour(v);else if(!q){if(station!=='counter')toast(`${v.name} is waiting at the counter`);refreshTray()}}),line:1})})})}
function dropOut(v){const i=queue.indexOf(v);if(i>=0)queue.splice(i,1);lineUp();refreshTray()}
const freeSeats=v=>{for(const s of seats)if(s.who===v)s.who=null};
function goodbye(v,d=0){v.folk.forEach((p,i)=>p.acts.push(act.f(()=>{if(!i){freeSeats(v);v.props?.forEach(o=>o.removeFromParent());visits.splice(visits.indexOf(v),1)}}),...leave(p,d+i*.4)))}
const matches=(v,b)=>v.named?b.id===v.named||b.tags.includes(v.want)&&b.pop>=byId(v.named)?.pop:b.tags.includes(v.want);
function serve(k){const v=queue[0],c=S.case[k];if(!c)return;const b=byId(c.id);if(!v||!v.ready||v.type==='judge'){station==='counter'&&cakeCard(b.id);return}
  if(v.whole&&c.left<8){toast(`${v.name} needs a whole cake, and this one is cut`);A.play('no');return}
  const ok=matches(v,b)||!v.bday&&Math.random()<push(b)*1.5;if(v.bday&&!b.tags.includes('birthday')){bubble(v.folk[0],'It is lovely, but it has no candles!',2.6);A.play('no');return}
  if(b.crumby&&Math.random()<.5){bubble(v.folk[0],pick(['It looks a bit crumby. Do you have anything nicer?','Oh. Is that the only cake?','It is very plain, isn’t it?']),3);A.play('no');v.pat=Math.min(v.pat,v.max*.4);if((v.no=(v.no||0)+1)>1)sendOff(v);return}
  if(b.mark===2&&!v.named&&b.pop<60&&Math.random()<.35||!ok&&b.appeal<.45&&!b.crumby){bubble(v.folk[0],b.mark===2?'That is a bit pricey for me.':'That is not quite what I am after.',2.6);A.play('no');v.pat=Math.min(v.pat,v.max*.4);if((v.no=(v.no||0)+1)>1)sendOff(v);return}
  let p=v.whole?priceOf(b):sliceOf(b);if(ok)p=Math.round(p*(S.trend.some(t=>b.tags.includes(t))?1.25:1.08));else p=Math.round(p*.75);if(v.type==='deliv')p+=5;if(v.type==='party')p+=8;
  pay(p,'sale',b.name,v.name);if(S.up.coffee&&v.type!=='deliv')pay(3*v.folk.length,'sale','Coffee',v.name);if(!b.crumby&&GOAL(S.lv)[1]({...b,layers:b.layers||3}))S.lvSold++;gain(v.whole?12:6);A.play('cash');const s=S.st;s.served++;s.sold++;v.whole?s.whole++:s.slices++;s.todayS[b.name]=(s.todayS[b.name]||0)+1;b.sold++;b.earned+=p;b.pop=clamp(b.pop+(ok?2.2+.5*sk('fame'):.3)+push(b)*3+(b.mark?0:1),0,100);if(v.type==='date')s.dates++;if(v.type==='deliv')s.deliveries++;if(v.type==='party'){s.parties++;if(v.bday)s.birthdays++}
  const from=SLOT[k].clone(),data=DATA.get(b.id);if(v.whole)c.left=0;else c.left--;if(c.left<=0)S.case[k]=null;rebuildCase(k);floatText('+'+usd(p),from);fly(v.whole&&v.type!=='party'?giftBox():sliceObj(b,data,v.whole),from,v.folk[0]);
  eatOrGo(v,b,data);dropOut(v);checkMiles();drawMenuNow();if(!stocked().length)toast('The case is empty. Bake again from the cake book, or make something new',4200)}
function sliceObj(b,data,whole){const c=Cake.from(data,0),g=new THREE.Group(),k=.105*SIZES[b.size][1];if(!whole){c.cut(66,12,true);c.group.position.z=.5;const i=new THREE.Group();i.add(c.group);i.scale.setScalar(k*1.1);i.position.y=.012;g.add(i)}else{const st=makeStand(b.stand,b.tiers);c.group.position.y=STANDS[b.stand][2];const i=new THREE.Group();i.add(st,c.group);i.scale.setScalar(k);g.add(i);g.userData.cake=c}
  if(!whole)mesh(lathe([[.0001,.004],[.06,.004],[.095,.014],[.095,.01],[.06,0],[.0001,0]],32),std({color:'#fffaf6',roughness:.25}),0,0,0,g);return g}
function eatOrGo(v,b,data){const L=v.folk[0],later=()=>{const o=opinion(b,v.likes,v.dis,1);setTimeout(()=>{review(b,v.name,o,v.type==='deliv'?'delivery':'takeaway');toast(`${v.name} sent a note: “${o.s}”`,4600)},9000)};
  if(v.type==='deliv'||v.type==='take'){L.acts.push(act.wait(.9),act.f(()=>{const u=L.g.userData;u.box=giftBox();u.box.position.set(0,1.1,.3);u.body.add(u.box);later()}));goodbye(v,.2);return}
  v.props=[];const put=(o,x,y,z)=>{o.position.set(x,y,z);guestG.add(o);v.props.push(o)},say=(p,d)=>{const o=opinion(b,[pick(v.likes),pick(Object.keys(WANT))],v.dis);p.acts.push(act.f(()=>{feel(p,o.l>.72?'awe':o.l>.48?'happy':'disgust',o.l>.72?'admire':o.l>.48?'none':'cringe',4);bubble(p,o.s,4.6);review(b,p.name,o,v.type==='party'?(v.bday?'birthday':'party'):v.type==='date'?'date':'')}),act.wait(d,p.mode))};
  if(v.table<0){L.mode='eat';L.acts.push(act.wait(.7),act.go(-.95,1.0),act.face(Math.PI),act.f(()=>put(sliceObj(b,data),-.95,.955,.27)),act.wait(4,'eat'));say(L,4.5);goodbye(v);return}
  const a=seats[v.table],z=seats[v.table+1],cx=(a.x+z.x)/2,P=v.type==='party',tiers=b.tiers;
  v.folk.forEach((p,i)=>{const s=i<2?(i?z:a):null;p.mode=s?'eatsit':'eat';p.acts.push(act.wait(.8+i*.3));
    if(s)p.acts.push(act.go(s.x,s.z+.5),act.go(s.x,s.z),act.face(s.ry),act.wait(.6,'sit'));else p.acts.push(act.go(cx+(i===2?.12:-.14),a.z+(i===2?-.72:.72)),act.face(i===2?0:Math.PI));
    if(!i)p.acts.push(act.f(()=>{if(P){const w=sliceObj(b,data,true);put(w,cx+.04,.747,a.z+.06);v.cake=w.userData.cake;if(v.bday)A.birthday()}else if(v.type==='date')put(sliceObj(b,data),cx,.747,a.z+.08);else put(sliceObj(b,data),s.tx,.747,s.tz)}));
    if(P){p.acts.push(act.wait(v.bday?7.2:2.4,s?'sit':'stand'));if(!i)p.acts.push(act.f(()=>{if(v.bday&&v.cake?.flames){v.cake.flames.visible=false;bubble(v.folk[1],'I made a wish!',2.5)}}))}
    p.acts.push(act.wait(3.5+i*1.9,p.mode));if(!P||i<3)say(p,5-i*.6);else p.acts.push(act.wait(4,p.mode))});
  // leave together
  let n=0;v.folk.forEach(p=>p.acts.push(act.f(()=>{if(++n===v.folk.length)goodbye(v)}),act.wait(1,p.mode)))}
function sendOff(v,msg='Maybe another day, then.'){if(!v)return;feel(v.folk[0],'bored','sigh',3);bubble(v.folk[0],msg,2.4);S.week.miss++;dropOut(v);v.folk.forEach(p=>p.acts=p.acts.filter(a=>!a.line));goodbye(v,1)}
/* judge: tastes every cake in the case, then scores the cakes and the shop */
function judgeTour(v){const L=v.folk[0];L.acts=[];const ids=[...new Set(stocked().map(x=>x.c.id))].slice(0,5);const seen=[];
  L.acts.push(act.wait(1.6));ids.forEach((id,i)=>{const k=S.case.findIndex(c=>c&&c.id===id),b=byId(id);if(k<0||!b)return;const n=clamp(3.4+b.appeal*5.2+Math.min(3,b.tags.length)*.35+rnd(-.5,.6),1,10);seen.push({b,n:Math.round(n*2)/2});L.acts.push(act.go(SLOT[k].x,.98),act.face(Math.PI),act.f(()=>bubble(L,`The ${b.name}. ${pick(['Let me taste.','A small forkful…','Hmm, interesting.'])}`,2.2)),act.wait(2.6,'eat'))});
  L.acts.push(act.f(()=>{const st=S.style,sty=Object.keys(S.st.styled).length,nS=tablesN();const range=clamp(ids.length/5),shopN=Math.round(clamp(4+range*2.2+Math.min(nS,4)*.4+Math.min(sty,8)*.16+condition()*1.8-1+rnd(-.3,.3),1,10)*2)/2;
    const avg=seen.length?seen.reduce((a,x)=>a+x.n,0)/seen.length:0,tot=Math.round((avg*.65+shopN*.35)*2)/2,prize=!seen.length?0:tot>=8?90:tot>=6.5?45:tot>=5?15:0;
    for(const x of seen){x.b.judge=x.n;x.b.pop=clamp(x.b.pop+(x.n-5.5)*3.2,2,100)}S.st.judge=Math.max(S.st.judge,tot);S.st.judged++;S.st.shopScore=shopN;S.st.nextJudge=S.st.served+6+(rnd(5)|0);pay(prize,'prize','Cake judge');
    const tip=!seen.length?'There was nothing in the case for me to taste.':!S.up.rats?'I saw a rat. Deal with that first.':condition()<1?'The building still needs repairs.':range<.6?'I would like a wider choice in the case.':nS<1&&S.lv>4?'Somewhere more to sit would be welcome.':sty<4?'The shop could show more of your own style.':'A charming shop. I felt at home.';
    pendingCard={seen,shopN,tot,prize,tip};bubble(L,tot>=7?'Splendid. I will put that in writing.':'Thank you. Here are my notes.',3);S.notes.unshift({who:'Cake judge',cake:'the whole shop',s:`${tot} out of 10. ${tip}`,l:tot/10,day:S.day,extra:'judge'});checkMiles();showCard();drawMenuNow();refreshTray()}),act.wait(2.5),act.f(()=>{dropOut(v)}));
  goodbye(v)}
// word of mouth (0-100) grows with good tastings and slowly brings more people; rivals pull some away
const rivalPull=()=>S.rival&&!S.rival.won?clamp(S.rival.power/(S.rival.power+S.buzz/12+4)):0;
const gapTime=()=>rnd(.75,1.25)*lerp(25,8,Math.pow(S.buzz/100,.7))*(1+.45*rivalPull())*(S.up.window?.83:1);
/* floating speech */
/* what guests make of the room: it follows the repairs you have done and how you have decorated */
const ROOM={rats:['rats',[['shock','jump','Eek! A rat!'],['shock','jump','Something just ran over my shoe!'],['disgust','shiver','I can hear squeaking in the walls. Ugh.'],['cringe','cringe','Please tell me that was a cat.']]],
 leak:['leak',[['cringe','cringe','Oh! A drip went right down my collar.'],['unsure','look','It is raining. Indoors.'],['disgust','shiver','It smells damp in here.']]],
 walls:['walls',[['disgust','look','You can see right through that wall.'],['cringe','cringe','Did a bit of plaster just fall on me?']]],
 lights:['lights',[['unsure','look','Why do the lights keep flickering?'],['shock','look','Is this place haunted?']]],
 floor:['floor',[['cringe','cringe','My foot nearly went through that tile!'],['unsure','look','I will just step around that hole.']]],
 front:['front',[['bored','sigh','I thought this place had closed down.'],['unsure','look','The windows are boarded up. Is it safe in here?']]]};
const PLAIN=[['bored','sigh','Tidy enough. A bit plain, though.'],['bored','sigh','It could use some color in here.'],['bored','look','Nothing much to look at while I wait.'],['happy','look','It is clean in here, at least.']];
const NICE={walls:'I love what you did with the walls.',floor:'What a lovely floor.',light:'The light in here is so cozy.',counter:'That counter is beautiful.',display:'The cake display looks so elegant.',menu:'What a charming menu board.',tables:'These tables are so pretty.',chairs:'These chairs are adorable.',facade:'The shop front drew me right in.',awning:'I spotted that awning from down the street.'};
const WOW={coffee:'Mmm, that coffee smells wonderful.',flowers:'The flowers under the window are gorgeous.',gram:'Is that a real gramophone? How lovely.',oven:'Look at that copper oven!',window:'The cakes in the window made me stop.',chand:'That chandelier is stunning!',fount:'Is that a chocolate fountain?!',statue:'A golden cake! I have to take a photo.'};
const TOPS=['This is the prettiest cake shop in town!','Wow. I could stay here all day.','It feels like stepping into a storybook.'];
function roomView(){const bad=FAULTS.filter(k=>!S.up[k]),n=Object.keys(NICE).filter(k=>S.style[k]>0&&S.st.styled[k]&&!(['tables','chairs'].includes(k)&&!tablesN()));
  if(bad.length&&Math.random()<.35+bad.length*.13){const r=pick(ROOM[pick(bad)][1]);return{mood:r[0],move:r[1],s:r[2],bad:1}}
  const wow=Object.keys(WOW).filter(k=>S.up[k]);if(wow.length&&Math.random()<.2+wow.length*.05)return{mood:'awe',move:'admire',s:WOW[pick(wow)]};
  if(!bad.length&&n.length>=5&&Math.random()<.5)return{mood:'awe',move:'admire',s:pick(TOPS)};
  if(n.length&&Math.random()<.3+n.length*.15)return{mood:n.length>2?'awe':'happy',move:'admire',s:NICE[pick(n)]};
  const r=pick(PLAIN);return{mood:r[0],move:r[1],s:r[2]}}
const said=[];const roomTalk=()=>bubbles.filter(b=>b.room).length;
function comment(p,r,life=3.4){feel(p,r.mood,r.move,r.move==='jump'?2.2:life);if(r.move==='jump')A.play('eek');if(r.s&&roomTalk()<1&&!said.includes(r.s)){bubble(p,r.s,life).room=1;said.push(r.s);if(said.length>3)said.shift()}}
function firstLook(p,lead){if(p.v.type==='judge'){feel(p,condition()<1?'disgust':'unsure','look',2.6);return}const r=roomView();p.g.userData.rest=r.bad&&FAULTS.filter(k=>!S.up[k]).length>2?'unsure':'happy';p.look=rnd(5,10);if(lead)comment(p,r);else feel(p,r.mood,r.move==='jump'?'look':r.move,2.4)}
// while inside: shriek when a rat comes close, and glance around or remark on the room now and then
function notice(p,dt,mode){const g=p.g,u=g.userData;p.fright=(p.fright||0)-dt;if(g.position.z>4.6||p.v.type==='judge')return;
  if(ruin.rats.visible&&p.fright<=0&&mode!=='walk')for(const q of RATS)if(q.visible&&Math.hypot(q.position.x-g.position.x,q.position.z-g.position.z)<.6){p.fright=rnd(14,22);q.userData.run=1;q.userData.wait=.01;const active=queue[0]===p.v&&p.v.ready&&p.v.folk[0]===p;comment(p,{mood:'shock',move:'jump',s:active?'':pick(['Eek! A rat!','Aaah! It touched my foot!','Rat! RAT!'])},2.6);return}
  if(p.look===undefined||u.act||mode==='walk')return;p.look-=dt;if(p.look>0)return;p.look=rnd(8,15);const r=roomView(),active=queue[0]===p.v&&p.v.ready;if(r.move==='jump')r.move='look';if(active||mode.startsWith('eat')||Math.random()<.45)feel(p,r.mood,mode.startsWith('eat')?'none':r.move,3);else comment(p,r)}
const bubbles=[];function bubble(p,text,life){for(const b of bubbles)if(b.p===p)b.t=0;const e=document.createElement('div');e.className='bub';e.textContent=text;$('ui').append(e);const o={p,e,t:life};bubbles.push(o);return o}
const flights=[];function fly(o,from,p){o.position.copy(from);guestG.add(o);flights.push({o,from,p,t:0})}
const _h=V3();function headPos(p){p.g.userData.head.getWorldPosition(_h);_h.y+=.2;return _h}
const turn=(a,b,k)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return a+d*k};
function stepGuests(dt,t){let near=false;
  for(const p of[...folk]){const a=p.acts[0],g=p.g;let mode='stand';if(a){if(a.go){const dx=a.go[0]-g.position.x,dz=a.go[1]-g.position.z,d=Math.hypot(dx,dz),s=1.25*dt;if(d<s+.01){g.position.x=a.go[0];g.position.z=a.go[1];p.acts.shift()}else{g.position.x+=dx/d*s;g.position.z+=dz/d*s;p.face=Math.atan2(dx,dz)}mode='walk'}else if(a.face!==undefined){p.face=a.face;p.acts.shift()}else if(a.f){p.acts.shift();a.f()}else{a.wait-=dt;mode=a.mode||'stand';if(a.wait<=0)p.acts.shift()}}notice(p,dt,mode);
    if(p.acts[0]?.go&&mode==='stand')mode='walk';g.rotation.y=turn(g.rotation.y,p.face,1-Math.exp(-dt*8));pose(g,mode,t,dt);if(Math.hypot(g.position.x-1.6,g.position.z-5.4)<1.3)near=true}
  door.rotation.y=lerp(door.rotation.y,near?1.45:0,1-Math.exp(-dt*5));
  for(const f of[...flights]){f.t+=dt*1.5;const k=smooth(f.t),e=headPos(f.p);f.o.position.set(lerp(f.from.x,e.x,k),lerp(f.from.y,1.15,k)+Math.sin(k*Math.PI)*.3,lerp(f.from.z,e.z-.15,k));if(f.t>=1){f.o.removeFromParent();flights.splice(flights.indexOf(f),1)}}
  for(const v of visits)v.cake?.update(0,t);
  const v=queue[0];if(v&&v.ready&&v.type!=='judge'){v.pat-=dt*(station==='counter'?1:.55)*(dialogOpen()?0:1);if(v.pat<=0)sendOff(v,'I have to run. Maybe next time!')}
  if(open&&!dialogOpen()){nextGuest-=dt;if(nextGuest<=0&&queue.length<3&&visits.length<7&&(stocked().length||queue.length===0&&Math.random()<.2)){if(stocked().length)spawn();nextGuest=gapTime()}}}
