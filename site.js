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
<button class="lbinfo" id="lbInfo" type="button" aria-expanded="true">ⓘ Aufnahmedaten</button></dialog>`);
const lb=document.getElementById('lb'),stage=document.getElementById('lbStage'),side=document.getElementById('lbSide'),items=window.ASTRO_ITEMS,$$=id=>document.getElementById(id);let li=0,list=[],sideOpen=innerWidth>900;
const setSide=o=>{sideOpen=o;lb.classList.toggle('side-open',o);$$('lbInfo').setAttribute('aria-expanded',o);$$('lbInfo').textContent=o?'✕ Daten ausblenden':'ⓘ Aufnahmedaten'};
function show(){const it=items[list[li]];stage.innerHTML='';
  const m=document.createElement(it.video?'video':'img');
  if(it.video){m.src=it.video;m.poster=it.src;m.controls=true;m.autoplay=true;m.playsInline=true}else{m.src=it.src;m.alt=it.t}
  stage.appendChild(m);$$('lbT').textContent=it.t;$$('lbC').textContent=it.c;$$('lbN').textContent=`Bild ${li+1} von ${list.length}`;
  const G=$$('lbG');G.innerHTML='';(it.g||[]).forEach(([h,rows],gi)=>{const sec=document.createElement('section');sec.className='lbsec';sec.style.animationDelay=(gi*.08)+'s';
    const hh=document.createElement('h3');hh.textContent=h;sec.appendChild(hh);
    rows.forEach(([k,v,sub])=>{const r=document.createElement('div');r.className='lbrow';const kk=document.createElement('span');kk.textContent=k;const vv=document.createElement('b');vv.textContent=v;r.append(kk,vv);
      if(sub){const ss=document.createElement('small');ss.textContent=sub;r.appendChild(ss)}sec.appendChild(r)});G.appendChild(sec)});
  const has=!!(it.g&&it.g.length);lb.classList.toggle('has-data',has);$$('lbInfo').hidden=!has;setSide(has&&sideOpen);
  const one=list.length<2;$$('lbPrev').hidden=one;$$('lbNext').hidden=one}
window.openLb=(i,from)=>{list=from||items.map((x,k)=>k);li=Math.max(0,list.indexOf(i));sideOpen=innerWidth>900||sideOpen;show();lb.showModal()};
const step=d=>{li=(li+d+list.length)%list.length;show()};
$$('lbInfo').addEventListener('click',()=>setSide(!sideOpen));
$$('lbPrev').addEventListener('click',()=>step(-1));
$$('lbNext').addEventListener('click',()=>step(1));
$$('lbX').addEventListener('click',()=>lb.close());
lb.addEventListener('close',()=>{stage.innerHTML=''});
lb.addEventListener('click',e=>{if(e.target===lb||e.target===stage)lb.close()});
addEventListener('keydown',e=>{if(!lb.open)return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);if(e.key==='i')setSide(!sideOpen)});
let sx=null;stage.addEventListener('pointerdown',e=>{sx=e.clientX});stage.addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>50)step(e.clientX<sx?1:-1);sx=null});
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>window.openLb(+b.dataset.open,b.dataset.only?[+b.dataset.open]:null)));

/* Jahr im Footer */
const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
}
