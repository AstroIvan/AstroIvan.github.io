/* AstroIvan – gemeinsame Funktionen für alle Seiten */
{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
window.ASTRO_CALM=calm;

/* Alle Aufnahmen – hier neue Bilder ergänzen */
window.ASTRO_ITEMS=[
  {src:'milchstrasse.jpg',t:'Sommermilchstraße',c:'Kroatien, 2026',cat:'Milchstraße',wide:true,
   data:[['Kamera','Sony RX10 IV'],['Nachführung','Sky-Watcher Star Adventurer'],['Belichtung','100 × 15 s (25 min)'],['Filter','keiner'],['Ort','Kroatien'],['Software','PixInsight, Astro Pixel Processor, Photoshop']]},
  {src:'mond.jpg',t:'Der Mond',c:'21.11.2026 · Sternwarte Hofheim',cat:'Mond',
   data:[['Teleskop','Astro-Physics Starfire EDT, 130 mm, 1040 mm, f/8'],['Kamera','ZWO ASI294MM (mono)'],['Belichtung','2000 Frames à 5 ms'],['Zubehör','Zenitspiegel'],['Ort','Sternwarte Hofheim, Langenhain'],['Software','AutoStakkert!, PixInsight, Photoshop']]},
  {src:'milchstrasse-roh.jpg',t:'Milchstraße – Rohbild',c:'Kroatien, 2026 · nur gestackt, unbearbeitet',cat:'Milchstraße',
   data:[['Kamera','Sony RX10 IV'],['Nachführung','Sky-Watcher Star Adventurer'],['Belichtung','100 × 15 s (25 min)'],['Filter','keiner'],['Ort','Kroatien'],['Bearbeitung','nur gestackt']]},
  {video:'mondflug.mp4',src:'mondflug-poster.jpg',t:'Mondflug',c:'Video · aus der Mondaufnahme vom 21.11.2026',cat:'Video',
   data:[['Grundlage','eigene Mondaufnahme vom 21.11.2026'],['Teleskop','Astro-Physics Starfire EDT 130'],['Kamera','ZWO ASI294MM (mono)'],['Ort','Sternwarte Hofheim, Langenhain']]},
  {src:'teleskop.jpg',t:'Mein Setup',c:'TS-Optics 8″ Newton auf EQ6-R Pro',cat:'Ausrüstung'}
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

/* Vollbildansicht */
document.body.insertAdjacentHTML('beforeend',`<dialog id="lb" aria-label="Vollbildansicht"><div class="stage" id="lbStage"></div><button class="lbtn" id="lbX" type="button" aria-label="Schließen">×</button><button class="lbtn" id="lbPrev" type="button" aria-label="Vorheriges Bild">←</button><button class="lbtn" id="lbNext" type="button" aria-label="Nächstes Bild">→</button><div class="info"><b id="lbT"></b><br><small id="lbC"></small><div class="dchips" id="lbD"></div></div></dialog>`);
const lb=document.getElementById('lb'),stage=document.getElementById('lbStage'),items=window.ASTRO_ITEMS;let li=0,list=[];
function show(){const it=items[list[li]];stage.innerHTML='';
  const m=document.createElement(it.video?'video':'img');
  if(it.video){m.src=it.video;m.poster=it.src;m.controls=true;m.autoplay=true;m.playsInline=true}else{m.src=it.src;m.alt=it.t}
  stage.appendChild(m);document.getElementById('lbT').textContent=it.t;document.getElementById('lbC').textContent=`${it.c} · ${li+1} / ${list.length}`;
  const dd=document.getElementById('lbD');dd.innerHTML='';(it.data||[]).forEach(([k,v])=>{const s=document.createElement('span');const b=document.createElement('b');b.textContent=k+' ';s.append(b,v);dd.appendChild(s)});
  lb.classList.toggle('has-data',!!it.data);
  const one=list.length<2;document.getElementById('lbPrev').hidden=one;document.getElementById('lbNext').hidden=one}
window.openLb=(i,from)=>{list=from||items.map((x,k)=>k);li=Math.max(0,list.indexOf(i));show();lb.showModal()};
const step=d=>{li=(li+d+list.length)%list.length;show()};
document.getElementById('lbPrev').addEventListener('click',()=>step(-1));
document.getElementById('lbNext').addEventListener('click',()=>step(1));
document.getElementById('lbX').addEventListener('click',()=>lb.close());
lb.addEventListener('close',()=>{stage.innerHTML=''});
lb.addEventListener('click',e=>{if(e.target===lb||e.target===stage)lb.close()});
addEventListener('keydown',e=>{if(!lb.open)return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
let sx=null;stage.addEventListener('pointerdown',e=>{sx=e.clientX});stage.addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>50)step(e.clientX<sx?1:-1);sx=null});
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>window.openLb(+b.dataset.open,b.dataset.only?[+b.dataset.open]:null)));

/* Jahr im Footer */
const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
}
