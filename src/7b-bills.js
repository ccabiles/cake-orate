/* ---------- weekly bills: rent, utilities and upkeep. They start small and grow with the shop ---------- */
const POWER={ac:9,fan:2,g_light:2,g_cool:6,g_turn:2,k_mach:4,k_robot:4,coffee:2,oven:5,fish:3,neon:4,fire:3,fount:2,chand:2,sconce:2,m_radio:1,m_spk:1,m_ceil:2,x_lamp:1,x_bulb:3,x_cake:4,p_shade:3,upfl:5,room:4};
const needsCare=u=>!/^[isy]_|^(loyal|advert)$/.test(u[0])&&!LOOK[u[0]]&&!FAULTS.includes(u[0])&&!PESTS.includes(u[0])&&u[0]!=='boards';
function billNow(){const rent=5+3*S.lv+(S.up.room?20:0)+(S.up.patio?20:0)+(S.up.upfl?35:0);let util=2,care=0;for(const k in POWER)if(S.up[k])util+=POWER[k];for(const u of UPS)if(S.up[u[0]]&&needsCare(u))care+=u[3]*.01;const keep=Math.round(care);return{rent,util,keep,all:rent+util+keep}}
// kind to slow weeks: the bills never take more than a third of what the shop sold that week, or more than half of what is in the till
const billDays=()=>(7-(S.day-1)%7);
function payBills(){if(S.cozy)return null;const b=billNow(),top=Math.min(b.all,Math.floor(S.week.e/3),Math.floor(S.money/2)),w=S.week;let left=top;w.owed=b.all;w.paid=top;for(const[k,t]of[['rent','Rent'],['util','Utilities'],['keep','Upkeep']]){const n=Math.min(left,b[k]);w[k]=n;left-=n;if(n)pay(-n,'bill',t)}return w}
const billText=b=>`Rent ${usd(b.rent)}, utilities ${usd(b.util)}, upkeep ${usd(b.keep)}.`;
function billNote(){if(S.cozy)return'<div class="li t bill"><div><b>No weekly bills</b><span>Cozy mode is on. Tap your money to change it.</span></div></div>';const b=billNow(),d=billDays();return`<div class="li t bill"><div><b>Next weekly bills: ${usd(b.all)}</b><span>Due when you close ${d===1?'today':d===2?'tomorrow':`on day ${S.day+d-1}`}. ${billText(b)} They never take more than a third of the week’s sales, or half of your money.</span></div></div>`}
