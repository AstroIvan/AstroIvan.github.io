/* AstroIvan – Himmelsberechnungen und Standortwahl (läuft komplett im Browser) */
{
const R=Math.PI/180,DAY=864e5,J1970=2440588,J2000=2451545,E=R*23.4397;
const toD=d=>d/DAY-.5+J1970-J2000,fromJ=j=>new Date((j+.5-J1970)*DAY);
const dec=(l,b)=>Math.asin(Math.sin(b)*Math.cos(E)+Math.cos(b)*Math.sin(E)*Math.sin(l));
const ra=(l,b)=>Math.atan2(Math.sin(l)*Math.cos(E)-Math.tan(b)*Math.sin(E),Math.cos(l));
const sM=d=>R*(357.5291+.98560028*d),eL=M=>M+R*(1.9148*Math.sin(M)+.02*Math.sin(2*M)+.0003*Math.sin(3*M))+R*102.9372+Math.PI;

function sunTimes(date,h,lat,lng){const lw=R*-lng,phi=R*lat,d=toD(date),n=Math.round(d-.0009-lw/(2*Math.PI)),ds=.0009+lw/(2*Math.PI)+n,M=sM(ds),L=eL(M),de=dec(L,0),Jn=J2000+ds+.0053*Math.sin(M)-.0069*Math.sin(2*L);
  const c=(Math.sin(h*R)-Math.sin(phi)*Math.sin(de))/(Math.cos(phi)*Math.cos(de));if(c<-1||c>1)return null;
  const w=Math.acos(c),Js=J2000+.0009+(w+lw)/(2*Math.PI)+n+.0053*Math.sin(M)-.0069*Math.sin(2*L);return{rise:fromJ(Jn-(Js-Jn)),set:fromJ(Js)}}
function moonPos(d){const Lm=R*(218.316+13.176396*d),Mm=R*(134.963+13.064993*d),F=R*(93.272+13.22935*d),l=Lm+R*6.289*Math.sin(Mm),b=R*5.128*Math.sin(F);return{ra:ra(l,b),dec:dec(l,b),dist:385001-20905*Math.cos(Mm)}}
function moonIll(date){const d=toD(date),M=sM(d),L=eL(M),s={dec:dec(L,0),ra:ra(L,0)},m=moonPos(d),SD=149598000;
  const p=Math.acos(Math.sin(s.dec)*Math.sin(m.dec)+Math.cos(s.dec)*Math.cos(m.dec)*Math.cos(s.ra-m.ra)),inc=Math.atan2(SD*Math.sin(p),m.dist-SD*Math.cos(p)),
  ang=Math.atan2(Math.cos(s.dec)*Math.sin(s.ra-m.ra),Math.sin(s.dec)*Math.cos(m.dec)-Math.cos(s.dec)*Math.sin(m.dec)*Math.cos(s.ra-m.ra));
  return{frac:(1+Math.cos(inc))/2,phase:.5+.5*inc*(ang<0?-1:1)/Math.PI}}
/* Höhe eines Objekts (RA/Dek in Grad) über dem Horizont, in Grad */
function altitude(date,raDeg,decDeg,lat,lng){const d=toD(date),st=R*(280.16+360.9856235*d)-R*-lng,H=st-raDeg*R,phi=R*lat,de=decDeg*R;
  return Math.asin(Math.sin(phi)*Math.sin(de)+Math.cos(phi)*Math.cos(de)*Math.cos(H))/R}
function moonAlt(date,lat,lng){const m=moonPos(toD(date));return altitude(date,m.ra/R,m.dec/R,lat,lng)}

/* Die Nacht ab dem Abend des gegebenen Tages */
function night(date,lat,lng){const noon=new Date(date);noon.setHours(12,0,0,0);const tom=new Date(noon.getTime()+DAY);
  const set=sunTimes(noon,-.833,lat,lng),dark=sunTimes(noon,-18,lat,lng),dawn=sunTimes(tom,-18,lat,lng),naut=sunTimes(noon,-12,lat,lng),nautM=sunTimes(tom,-12,lat,lng),rise=sunTimes(tom,-.833,lat,lng);
  let from=dark&&dawn?dark.set:naut&&nautM?naut.set:set?set.set:null,to=dark&&dawn?dawn.rise:naut&&nautM?nautM.rise:rise?rise.rise:null;
  return{sunset:set&&set.set,sunrise:rise&&rise.rise,dark:dark&&dawn?dark.set:null,dawn:dark&&dawn?dawn.rise:null,from,to,astro:!!(dark&&dawn)}}

function phaseName(p){return p<.03||p>.97?'Neumond':Math.abs(p-.5)<.03?'Vollmond':Math.abs(p-.25)<.03?'Erstes Viertel':Math.abs(p-.75)<.03?'Letztes Viertel':p<.5?'zunehmend':'abnehmend'}
function shadowPath(frac,phase,r=46,c=50){if(frac>.995)return'';const wax=phase<.5,rx=r*Math.abs(1-2*frac),s1=wax?0:1,s2=wax?(frac<.5?0:1):(frac<.5?1:0);
  return`M${c} ${c-r} A${r} ${r} 0 0 ${s1} ${c} ${c+r} A${rx} ${r} 0 0 ${s2} ${c} ${c-r}Z`}
/* Neumond und Vollmond: Tage eines Monats (lokale Zeit) */
function moonEvents(year,month){const out=[];let prev=moonIll(new Date(year,month,1,0)).phase;
  for(let day=1;day<=new Date(year,month+1,0).getDate();day++){const next=moonIll(new Date(year,month,day+1,0)).phase;
    if(prev>next)out.push({day,type:'new'});else if(prev<.5&&next>=.5)out.push({day,type:'full'});prev=next}return out}
const hm=d=>d?d.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'}):'–';

/* ---------- Standort ---------- */
const DEF={name:'Hofheim am Taunus',lat:50.083,lng:8.444};
const PRESETS=[DEF,{name:'Berlin',lat:52.52,lng:13.405},{name:'Hamburg',lat:53.551,lng:9.994},{name:'München',lat:48.137,lng:11.576},{name:'Köln',lat:50.938,lng:6.96},{name:'Wien',lat:48.208,lng:16.373},{name:'Zürich',lat:47.377,lng:8.541},{name:'Split (Kroatien)',lat:43.508,lng:16.44}];
let loc=DEF;try{const s=JSON.parse(localStorage.getItem('astroLoc')||'null');if(s&&isFinite(s.lat)&&isFinite(s.lng))loc=s}catch(e){}
const subs=[];
function setLoc(l){loc={name:String(l.name).slice(0,80),lat:+l.lat,lng:+l.lng};try{localStorage.setItem('astroLoc',JSON.stringify(loc))}catch(e){}subs.forEach(f=>f(loc))}

/* Dialog zur Standortwahl */
document.body.insertAdjacentHTML('beforeend',`<dialog id="locDlg" aria-label="Standort wählen"><form method="dialog" class="locbox" id="locForm">
  <div class="lochead"><b>Standort wählen</b><button class="locx" value="x" aria-label="Schließen">×</button></div>
  <button type="button" class="btn" id="locGeo">◎ Meinen Standort verwenden</button>
  <p class="locmsg" id="locMsg" role="status"></p>
  <label class="locsearch">Ort suchen<input id="locQ" placeholder="z. B. Wiesbaden, Wien, Split" autocomplete="off"></label>
  <ul class="locres" id="locRes"></ul>
  <p class="locsub">Schnellauswahl</p>
  <div class="locpre" id="locPre"></div>
</form></dialog>`);
const dlg=document.getElementById('locDlg'),msg=document.getElementById('locMsg'),res=document.getElementById('locRes'),q=document.getElementById('locQ');
document.getElementById('locPre').innerHTML=PRESETS.map((p,i)=>`<button type="button" data-i="${i}">${p.name}</button>`).join('');
document.getElementById('locPre').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;setLoc(PRESETS[+b.dataset.i]);dlg.close()});
document.getElementById('locGeo').addEventListener('click',()=>{if(!navigator.geolocation){msg.textContent='Dein Browser kann den Standort nicht bestimmen.';return}
  msg.textContent='Standort wird bestimmt …';
  navigator.geolocation.getCurrentPosition(p=>{setLoc({name:'Mein Standort',lat:p.coords.latitude,lng:p.coords.longitude});msg.textContent='';dlg.close()},
    ()=>{msg.textContent='Standort nicht freigegeben. Such deinen Ort einfach unten.'},{timeout:10000,maximumAge:6e5})});
let qt,found=[];
q.addEventListener('input',()=>{clearTimeout(qt);const v=q.value.trim();if(v.length<2){res.innerHTML='';return}
  qt=setTimeout(()=>{fetch('https://geocoding-api.open-meteo.com/v1/search?count=6&language=de&name='+encodeURIComponent(v)).then(r=>r.json()).then(d=>{
    found=(d.results||[]).map(x=>({name:[x.name,x.admin1,x.country].filter(Boolean).join(', '),lat:x.latitude,lng:x.longitude}));
    res.innerHTML='';found.forEach((f,i)=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.dataset.i=i;b.textContent=f.name;li.appendChild(b);res.appendChild(li)});
    if(!found.length)res.innerHTML='<li class="none">Nichts gefunden.</li>'}).catch(()=>{res.innerHTML='<li class="none">Suche gerade nicht erreichbar – nimm die Schnellauswahl.</li>'})},300)});
res.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const f=found[+b.dataset.i];setLoc({name:f.name.split(',')[0],lat:f.lat,lng:f.lng});dlg.close()});
document.querySelectorAll('[data-loc]').forEach(b=>b.addEventListener('click',()=>{msg.textContent='';res.innerHTML='';q.value='';dlg.showModal()}));

window.Astro={sunTimes,moonIll,altitude,moonAlt,night,phaseName,shadowPath,moonEvents,hm,
  get loc(){return loc},setLoc,onLoc:f=>{subs.push(f);f(loc)},openLoc:()=>dlg.showModal()};
}
