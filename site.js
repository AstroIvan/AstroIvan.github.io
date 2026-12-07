/* AstroIvan – gemeinsame Funktionen für alle Seiten */
{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
window.ASTRO_CALM=calm;

/* Alle Aufnahmen – hier neue Bilder ergänzen */
window.ASTRO_ITEMS=[
  {src:'milchstrasse.jpg',t:'Sommermilchstraße',c:'Kroatien, 2026',cat:'Milchstraße',wide:true,
   g:[['Equipment',[['Kamera','Sony RX10 IV','Bridgekamera, 24–600 mm (KB)'],['Nachführung','Sky-Watcher Star Adventurer'],['Filter','keiner']]],
      ['Aufnahme',[['Belichtung','100 × 15 s','25 Minuten Gesamtbelichtung'],['Ort','Kroatien'],['Jahr','2026']]],
      ['Bearbeitung',[['Stacking & Bearbeitung','PixInsight'],['Stacking','Astro Pixel Processor'],['Feinschliff','Adobe Photoshop']]]],
   data:[['Kamera','Sony RX10 IV'],['Nachführung','Sky-Watcher Star Adventurer'],['Belichtung','100 × 15 s (25 min)'],['Filter','keiner'],['Ort','Kroatien'],['Software','PixInsight, Astro Pixel Processor, Photoshop']]},
  {src:'mond.jpg',t:'Der Mond',c:'21.11.2026 · Sternwarte Hofheim',cat:'Mond',
   g:[['Equipment',[['Teleskop','Astro-Physics Starfire EDT','Apochromat · 130 mm · 1040 mm · f/8'],['Kamera','ZWO ASI294MM','monochrom · First Light dieser Kamera'],['Zubehör','Zenitspiegel']]],
      ['Aufnahme',[['Belichtung','2000 Frames à 5 ms','die schärfsten Frames gestackt'],['Datum','21.11.2026'],['Ort','Sternwarte Hofheim','Langenhain']]],
      ['Bearbeitung',[['Stacking','AutoStakkert!','Ausrichten und Stacken der Einzelbilder'],['Schärfung','PixInsight','MultiscaleLinearTransform'],['Feinschliff','Adobe Photoshop']]]],
   data:[['Teleskop','Astro-Physics Starfire EDT, 130 mm, 1040 mm, f/8'],['Kamera','ZWO ASI294MM (mono)'],['Belichtung','2000 Frames à 5 ms'],['Zubehör','Zenitspiegel'],['Ort','Sternwarte Hofheim, Langenhain'],['Software','AutoStakkert!, PixInsight, Photoshop']]},
  {src:'milchstrasse-roh.jpg',t:'Milchstraße – Rohbild',c:'Kroatien, 2026 · nur gestackt, unbearbeitet',cat:'Milchstraße',
   g:[['Equipment',[['Kamera','Sony RX10 IV'],['Nachführung','Sky-Watcher Star Adventurer'],['Filter','keiner']]],
      ['Aufnahme',[['Belichtung','100 × 15 s','25 Minuten Gesamtbelichtung'],['Ort','Kroatien'],['Jahr','2026']]],
      ['Bearbeitung',[['Stand','nur gestackt','ohne weitere Bearbeitung – zum Vergleich']]]],
   data:[['Kamera','Sony RX10 IV'],['Nachführung','Sky-Watcher Star Adventurer'],['Belichtung','100 × 15 s (25 min)'],['Filter','keiner'],['Ort','Kroatien'],['Bearbeitung','nur gestackt']]},
  {video:'mondflug.mp4',src:'mondflug-poster.jpg',t:'Mondflug',c:'Video · aus der Mondaufnahme vom 21.11.2026',cat:'Video',
   g:[['Grundlage',[['Aufnahme','eigene Mondaufnahme','vom 21.11.2026 an der Sternwarte Hofheim']]],
      ['Equipment',[['Teleskop','Astro-Physics Starfire EDT','130 mm · 1040 mm · f/8'],['Kamera','ZWO ASI294MM','monochrom']]]],
   data:[['Grundlage','eigene Mondaufnahme vom 21.11.2026'],['Teleskop','Astro-Physics Starfire EDT 130'],['Kamera','ZWO ASI294MM (mono)'],['Ort','Sternwarte Hofheim, Langenhain']]},
  {src:'teleskop.jpg',t:'Mein Setup',c:'TS-Optics 8″ Newton auf EQ6-R Pro',cat:'Ausrüstung',
   g:[['Optik',[['Teleskop','TS-Optics Newton 8″','200 mm · 800 mm · f/4'],['Komakorrektor','Lacerta']]],
      ['Montierung & Steuerung',[['Montierung','Sky-Watcher EQ6-R Pro'],['Steuerung','ZWO ASIAIR Plus']]],
      ['Kameras & Guiding',[['Hauptkamera','ZWO ASI2600MC Pro','gekühlte Farbkamera'],['Guiding-Kamera','ZWO ASI120 Mini'],['Guiding','Off-Axis-Guider']]]]}
];

/* Navigation */
const nav=document.querySelector('.nav'),page=document.body.dataset.page;
document.querySelectorAll('[data-p]').forEach(a=>{if(a.dataset.p===page)a.setAttribute('aria-current','page')});
const burger=document.getElementById('burger'),menu=document.getElementById('menu');
const setMenu=o=>{menu.hidden=!o;document.body.classList.toggle('menu-open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Menü schließen':'Menü öffnen');document.body.style.overflow=o?'hidden':''};
burger.addEventListener('click',()=>setMenu(menu.hidden));
menu.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden)setMenu(false)});
const solid=()=>nav.classList.toggle('solid',scrollY>40||page!=='start');
addEventListener('scroll',solid,{passive:true});solid();

/* Einblenden beim Scrollen */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
window.astroReveal=el=>calm?el.classList.add('in'):io.observe(el);
document.querySelectorAll('.reveal').forEach(window.astroReveal);

/* Vollbildansicht mit Seitenfenster für Aufnahmedaten */
document.body.insertAdjacentHTML('beforeend',`<dialog id="lb" aria-label="Vollbildansicht"><div class="lbwrap"><div class="stage" id="lbStage"></div>
<aside class="lbside" id="lbSide" aria-label="Aufnahmedaten"><p class="kick" id="lbK">Aufnahmedaten</p><h2 id="lbT"></h2><p class="lbc" id="lbC"></p><div id="lbG"></div><p class="lbn" id="lbN"></p></aside></div>
<button class="lbtn" id="lbX" type="button" aria-label="Schließen">×</button><button class="lbtn" id="lbPrev" type="button" aria-label="Vorheriges Bild">←</button><button class="lbtn" id="lbNext" type="button" aria-label="Nächstes Bild">→</button>
<button class="lbinfo" id="lbInfo" type="button" aria-expanded="true">ⓘ Aufnahmedaten</button>
<div class="lbzoom" id="lbZoom" role="group" aria-label="Zoom"><div class="zmini" id="lbMini" aria-hidden="true"><img id="lbMiniImg" alt=""><i id="lbMiniBox"></i></div><div class="zbtns"><button type="button" id="lbZin" title="Vergrößern"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 15l5.5 5.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M10 7v6M7 10h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>Vergrößern</span></button><button type="button" id="lbZout" title="Verkleinern"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 15l5.5 5.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M7 10h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>Verkleinern</span></button><div class="zpan" id="lbPan"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 12V6.5a1.5 1.5 0 013 0V11m0-5.5V5a1.5 1.5 0 013 0v6m0-5a1.5 1.5 0 013 0v7m0-4.5a1.5 1.5 0 013 0V15a6 6 0 01-6 6h-1.5a6 6 0 01-4.6-2.2L4.5 14a1.6 1.6 0 012.4-2.1L8 13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg><span id="lbPanT">Erst vergrößern, dann mit der Hand ziehen</span></div><button type="button" id="lbZr" title="Zurücksetzen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 108-8 8 8 0 00-5.7 2.3L4 8.5M4 4v4.5h4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span id="lbZl">100 %</span></button></div></div></dialog>`);
const lb=document.getElementById('lb'),stage=document.getElementById('lbStage'),side=document.getElementById('lbSide'),items=window.ASTRO_ITEMS,$$=id=>document.getElementById(id);let li=0,list=[],sideOpen=innerWidth>900;
const setSide=o=>{sideOpen=o;lb.classList.toggle('side-open',o);$$('lbInfo').setAttribute('aria-expanded',o);$$('lbInfo').textContent=o?'✕ Daten ausblenden':'ⓘ Aufnahmedaten'};
function show(){const it=items[list[li]];stage.innerHTML='';
  const m=document.createElement(it.video?'video':'img');
  if(it.video){m.src=it.video;m.poster=it.src;m.controls=true;m.autoplay=true;m.playsInline=true}else{m.src=it.src;m.alt=it.t;m.draggable=false;m.decoding='async'}
  stage.appendChild(m);zImg=it.video?null:m;if(!it.video){const mi=$$('lbMiniImg');mi.onload=()=>{$$('lbMini').style.aspectRatio=mi.naturalWidth+'/'+mi.naturalHeight};mi.src=it.src}zReset();$$('lbZoom').hidden=!!it.video;$$('lbT').textContent=it.t;$$('lbC').textContent=it.c;$$('lbN').textContent=`Bild ${li+1} von ${list.length}`;
  const G=$$('lbG');G.innerHTML='';(it.g||[]).forEach(([h,rows],gi)=>{const sec=document.createElement('section');sec.className='lbsec';sec.style.animationDelay=(gi*.08)+'s';
    const hh=document.createElement('h3');hh.textContent=h;sec.appendChild(hh);
    rows.forEach(([k,v,sub])=>{const r=document.createElement('div');r.className='lbrow';const kk=document.createElement('span');kk.textContent=k;const vw=document.createElement('div'),vv=document.createElement('b');vv.textContent=v;vw.appendChild(vv);
      if(sub){const ss=document.createElement('small');ss.textContent=sub;vw.appendChild(ss)}r.append(kk,vw);sec.appendChild(r)});G.appendChild(sec)});
  const has=!!(it.g&&it.g.length);lb.classList.toggle('has-data',has);$$('lbInfo').hidden=!has;setSide(has&&sideOpen);
  const one=list.length<2;$$('lbPrev').hidden=one;$$('lbNext').hidden=one}
window.openLb=(i,from)=>{list=from||items.map((x,k)=>k);li=Math.max(0,list.indexOf(i));sideOpen=innerWidth>900||sideOpen;show();lb.showModal()};
const step=d=>{li=(li+d+list.length)%list.length;show()};
$$('lbInfo').addEventListener('click',()=>setSide(!sideOpen));
/* Zoom: Mausrad, Doppelklick, Ziehen, zwei Finger */
let zImg=null,zs=1,zx=0,zy=0,ptr=new Map(),pinch=0,drag=null;
const zApply=()=>{if(!zImg)return;const r=zImg.getBoundingClientRect(),w=r.width/zs,h=r.height/zs,mx=Math.max(0,(w*zs-w)/2),my=Math.max(0,(h*zs-h)/2);zx=Math.min(mx,Math.max(-mx,zx));zy=Math.min(my,Math.max(-my,zy));
  zImg.style.transform=`translate(${zx}px,${zy}px) scale(${zs})`;zImg.style.cursor=zs>1?(drag?'grabbing':'grab'):'zoom-in';lb.classList.toggle('zoomed',zs>1.01);$$('lbZl').textContent=Math.round(zs*100)+' %';
  $$('lbPanT').textContent=zs>1.01?'Mit der Hand ziehen zum Verschieben':'Erst vergrößern, dann mit der Hand ziehen';
  const bw=Math.min(100,100/zs),cxp=50-zx/(w*zs)*100,cyp=50-zy/(h*zs)*100,mb=$$('lbMiniBox');mb.style.width=bw+'%';mb.style.height=bw+'%';mb.style.left=(cxp-bw/2)+'%';mb.style.top=(cyp-bw/2)+'%'};
function zReset(){zs=1;zx=0;zy=0;if(zImg){zImg.style.transition='';zImg.style.transform=''};lb.classList.remove('zoomed');if($$('lbZl'))$$('lbZl').textContent='100 %'}
function zAt(f,px,py,smooth){if(!zImg)return;const r=zImg.getBoundingClientRect(),cx=r.left+r.width/2-zx,cy=r.top+r.height/2-zy,ns=Math.min(6,Math.max(1,zs*f)),k=ns/zs;
  zx=(px-cx)*(1-k)+k*zx;zy=(py-cy)*(1-k)+k*zy;zs=ns;if(zs===1){zx=0;zy=0}zImg.style.transition=smooth?'transform .3s ease':'';zApply()}
stage.addEventListener('wheel',e=>{if(!zImg)return;e.preventDefault();const dy=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?400:1);zAt(Math.exp(-Math.max(-300,Math.min(300,dy))*.002),e.clientX,e.clientY,false)},{passive:false});
stage.addEventListener('dblclick',e=>{if(!zImg)return;zs>1.01?zAt(1/zs,e.clientX,e.clientY,true):zAt(2.5,e.clientX,e.clientY,true)});
stage.addEventListener('pointerdown',e=>{if(!zImg||e.target!==zImg)return;ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});zImg.setPointerCapture(e.pointerId);if(ptr.size===2){const[a,b]=[...ptr.values()];pinch=Math.hypot(a.x-b.x,a.y-b.y)}else if(zs>1){drag={x:e.clientX,y:e.clientY};zImg.style.transition=''}});
stage.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(ptr.size===2){const[a,b]=[...ptr.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch)zAt(d/pinch,(a.x+b.x)/2,(a.y+b.y)/2,false);pinch=d}
  else if(drag){zx+=e.clientX-drag.x;zy+=e.clientY-drag.y;drag={x:e.clientX,y:e.clientY};zApply()}});
const zUp=e=>{ptr.delete(e.pointerId);pinch=0;if(!ptr.size){drag=null;zApply()}};
stage.addEventListener('pointerup',zUp);stage.addEventListener('pointercancel',zUp);
$$('lbZin').addEventListener('click',()=>{const r=stage.getBoundingClientRect();zAt(1.6,r.left+r.width/2,r.top+r.height/2,true)});
$$('lbZout').addEventListener('click',()=>{const r=stage.getBoundingClientRect();zAt(1/1.6,r.left+r.width/2,r.top+r.height/2,true)});
$$('lbZr').addEventListener('click',()=>zAt(1/zs,0,0,true));
$$('lbPrev').addEventListener('click',()=>step(-1));
$$('lbNext').addEventListener('click',()=>step(1));
$$('lbX').addEventListener('click',()=>lb.close());
lb.addEventListener('close',()=>{stage.innerHTML=''});
lb.addEventListener('click',e=>{if((e.target===lb||e.target===stage)&&zs<=1.01)lb.close()});
addEventListener('keydown',e=>{if(!lb.open)return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);if(e.key==='i')setSide(!sideOpen)});
let sx=null;stage.addEventListener('pointerdown',e=>{sx=zs>1.01?null:e.clientX});stage.addEventListener('pointerup',e=>{if(sx!==null&&ptr.size===0&&Math.abs(e.clientX-sx)>50)step(e.clientX<sx?1:-1);sx=null});
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>window.openLb(+b.dataset.open,b.dataset.only?[+b.dataset.open]:null)));

/* Jahr im Footer */
const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
}
