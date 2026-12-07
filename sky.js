/* AstroIvan – Objekt-Katalog mit Fotos, Credits und Detailansicht (geteilt von Startseite und Himmel-Seite) */
{
const A=window.Astro;
const T=[
 {n:'Andromeda-Galaxie',id:'M31',ra:10.68,de:41.27,ty:'Spiralgalaxie',c:'Andromeda',d:'2,5 Mio. Lichtjahre',g:'Teleobjektiv oder Teleskop',img:'Andromeda_Galaxy_(M31)_wide-field_image_(heic0512d).jpg',cr:'NASA, ESA und Digitized Sky Survey 2 (Davide De Martin, ESA/Hubble)',li:'pd',
  x:'Unsere große Nachbargalaxie mit mehreren hundert Milliarden Sternen – und das fernste Objekt, das man mit bloßem Auge sehen kann. In einigen Milliarden Jahren wird sie mit unserer Milchstraße verschmelzen. Am Himmel ist sie mehrere Vollmonde breit.'},
 {n:'Orionnebel',id:'M42',ra:83.82,de:-5.39,ty:'Emissionsnebel',c:'Orion',d:'rund 1.350 Lichtjahre',g:'Teleskop',em:1,img:'Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg',cr:'NASA, ESA, M. Robberto (STScI/ESA) und das Hubble Space Telescope Orion Treasury Project Team',li:'pd',
  x:'Die nächste große Sternentstehungsregion – hier werden gerade neue Sterne geboren. Die jungen, heißen Sterne des Trapez-Haufens bringen das Gas zum Leuchten. Schon mit bloßem Auge als Nebelfleck im Schwert des Orion zu sehen.'},
 {n:'Plejaden',id:'M45',ra:56.75,de:24.12,ty:'Offener Sternhaufen',c:'Stier',d:'rund 440 Lichtjahre',g:'Teleobjektiv oder Teleskop',img:'Pleiades_large.jpg',cr:'NASA, ESA, AURA/Caltech, Palomar Observatory',li:'pd',
  x:'Das „Siebengestirn“: eine Familie junger, heißer, blauer Sterne. Der zarte blaue Schleier ist Staub, durch den der Haufen gerade zieht und der das Sternlicht zurückwirft – ein Reflexionsnebel.'},
 {n:'Nordamerikanebel',id:'NGC 7000',ra:314.75,de:44.33,ty:'Emissionsnebel',c:'Schwan',d:'rund 2.600 Lichtjahre',g:'Teleobjektiv oder Teleskop',em:1,mine:1,img:'NGC_7000-_The_North_America_Nebula_and_the_Pelican_Nebula_(noao-n7000mosblock).jpg',cr:'KPNO/NOIRLab/NSF/AURA/Adam Block',li:'by',
  x:'Eine riesige Wolke aus leuchtendem Wasserstoff, deren Umriss an Nordamerika erinnert – mit „Golf von Mexiko“ und allem. Sie liegt nahe dem hellen Stern Deneb und ist auch auf AstroIvans Milchstraßenbild zu finden.'},
 {n:'Herznebel',id:'IC 1805',ra:38.25,de:61.45,ty:'Emissionsnebel',c:'Kassiopeia',d:'rund 7.500 Lichtjahre',g:'Teleskop',em:1,img:'Open_Cluster_IC_1805_(noao-ic1805).jpg',cr:'NOIRLab/NSF/AURA',li:'by',
  x:'Ein leuchtendes Gasgebiet in Herzform. In seinem Zentrum sitzt ein Haufen junger Sterne, deren Strahlung und Sternwinde das Gas formen und zum Glühen bringen.'},
 {n:'Seelennebel',id:'IC 1848',ra:42.75,de:60.42,ty:'Emissionsnebel',c:'Kassiopeia',d:'rund 7.500 Lichtjahre',g:'Teleskop',em:1,img:'Heart_and_Soul_nebulae.jpg',cr:'NASA/JPL-Caltech/UCLA (WISE, Infrarot)',li:'pd',
  x:'Der Nachbar des Herznebels – zusammen heißen sie „Herz und Seele“. In der Seele stecken mehrere kleine, junge Sternhaufen. Ein beliebtes Ziel für Schmalbandfilter. Das Foto ist eine Infrarot-Aufnahme: oben die Seele, unten das Herz.'},
 {n:'Rosettennebel',id:'NGC 2237',ra:98.0,de:5.05,ty:'Emissionsnebel',c:'Einhorn',d:'mehrere tausend Lichtjahre',g:'Teleskop',em:1,img:'Rosette_Nebula,_NGC_2237_(noao-02190).jpg',cr:'NOIRLab/NSF/AURA',li:'by',
  x:'Eine Gas-Rose am Winterhimmel. Der Sternhaufen NGC 2244 in der Mitte hat mit seiner Strahlung ein Loch in die Wolke geblasen – so entsteht die Blütenform.'},
 {n:'Pferdekopfnebel',id:'B 33',ra:85.25,de:-2.46,ty:'Dunkelnebel',c:'Orion',d:'rund 1.300 Lichtjahre',g:'Teleskop',em:1,img:'Horsehead-Hubble.jpg',cr:'NASA, NOAO, ESA und The Hubble Heritage Team (STScI/AURA)',li:'pd',
  x:'Eine kalte, dunkle Staubwolke, die sich als Silhouette vor dem rot leuchtenden Nebel IC 434 abhebt – wie ein Schachpferd. Einer der berühmtesten Anblicke am Himmel, direkt neben dem Gürtelstern Alnitak.'},
 {n:'Kaliforniennebel',id:'NGC 1499',ra:60.75,de:36.42,ty:'Emissionsnebel',c:'Perseus',d:'gut 1.000 Lichtjahre',g:'Teleobjektiv oder Teleskop',em:1,img:'California_nebula_and_the_Pleiades_(pleiades-ch17-bardon-cc).jpg',cr:'Zdeněk Bardon/ESO',li:'by',
  x:'Ein langgezogener roter Nebel in der Form des US-Bundesstaats Kalifornien. Er ist groß, aber lichtschwach – mit H-Alpha-Filter kommt er richtig heraus. Auf diesem Foto links der Kaliforniennebel, rechts die Plejaden.'},
 {n:'Dreiecksgalaxie',id:'M33',ra:23.46,de:30.66,ty:'Spiralgalaxie',c:'Dreieck',d:'rund 2,7 Mio. Lichtjahre',g:'Teleskop',img:'VST_snaps_a_very_detailed_view_of_the_Triangulum_Galaxy.jpg',cr:'ESO',li:'by',
  x:'Die drittgrößte Galaxie unserer Lokalen Gruppe. Ihre Spiralarme sind voller rötlicher Sternentstehungsgebiete. Groß am Himmel, aber flächig schwach – ein Ziel für dunkle Nächte.'},
 {n:'Whirlpool-Galaxie',id:'M51',ra:202.47,de:47.2,ty:'Wechselwirkende Galaxien',c:'Jagdhunde',d:'rund 30 Mio. Lichtjahre',g:'Teleskop',img:'Messier51_sRGB.jpg',cr:'NASA, ESA, S. Beckwith (STScI) und The Hubble Heritage Team (STScI/AURA)',li:'pd',
  x:'Eine Bilderbuch-Spiralgalaxie, an deren Arm eine kleine Begleitgalaxie zieht. Die Schwerkraft der beiden verstärkt die Spiralarme und löst dort Sternentstehung aus.'},
 {n:'Bodes Galaxie',id:'M81',ra:148.89,de:69.07,ty:'Spiralgalaxie',c:'Großer Bär',d:'rund 12 Mio. Lichtjahre',g:'Teleskop',img:'Messier_81_HST.jpg',cr:'NASA, ESA und The Hubble Heritage Team (STScI/AURA)',li:'pd',
  x:'Eine helle, gleichmäßige Spiralgalaxie ähnlich unserer Milchstraße. Direkt daneben liegt die Zigarrengalaxie M82 – beide passen zusammen auf ein Foto.'},
 {n:'Herkules-Kugelsternhaufen',id:'M13',ra:250.42,de:36.46,ty:'Kugelsternhaufen',c:'Herkules',d:'rund 25.000 Lichtjahre',g:'Teleskop',img:'Heart_of_M13_Hercules_Globular_Cluster.jpg',cr:'NASA, ESA und The Hubble Heritage Team (STScI/AURA)',li:'pd',
  x:'Eine Kugel aus mehreren hunderttausend uralten Sternen. 1974 schickte das Arecibo-Radioteleskop eine Botschaft der Menschheit in diese Richtung.'},
 {n:'Ringnebel',id:'M57',ra:283.4,de:33.03,ty:'Planetarischer Nebel',c:'Leier',d:'rund 2.500 Lichtjahre',g:'Teleskop (lange Brennweite)',em:1,img:'M57_The_Ring_Nebula.JPG',cr:'The Hubble Heritage Team (AURA/STScI/NASA)',li:'pd',
  x:'Die abgestoßene Gashülle eines sterbenden, sonnenähnlichen Sterns – so wird auch unsere Sonne einmal enden. Klein am Himmel, daher ideal für lange Brennweiten.'},
 {n:'Hantelnebel',id:'M27',ra:299.9,de:22.72,ty:'Planetarischer Nebel',c:'Füchschen',d:'gut 1.000 Lichtjahre',g:'Teleskop',em:1,img:'M27,_NGC_6853,_Dumbbell_Nebula_(noao-02674).jpg',cr:'NOIRLab/NSF/AURA',li:'by',
  x:'Einer der hellsten planetarischen Nebel: ein Stern am Ende seines Lebens, der seine äußeren Schichten abgeworfen hat. Die Form erinnert an eine Hantel oder einen Apfelkern.'},
 {n:'Schleiernebel',id:'NGC 6960',ra:312.75,de:30.67,ty:'Supernova-Überrest',c:'Schwan',d:'rund 2.400 Lichtjahre',g:'Teleobjektiv oder Teleskop',em:1,img:'Veil_Nebula_(Heic0712g).jpg',cr:'NASA, ESA, Hubble Heritage (STScI/AURA)-ESA/Hubble Collaboration und Digitized Sky Survey 2',li:'pd',
  x:'Die Trümmer einer Sternexplosion vor einigen tausend Jahren. Die Stoßwelle heizt das Gas zu feinen, schleierartigen Fäden auf. Am Himmel ist das ganze Gebilde etwa sechs Vollmonde breit.'},
 {n:'Adlernebel',id:'M16',ra:274.7,de:-13.82,ty:'Emissionsnebel',c:'Schlange',d:'rund 6.000 Lichtjahre',g:'Teleskop',em:1,img:'Eagle_Nebula_from_ESO.jpg',cr:'ESO',li:'by',
  x:'Hier stehen die berühmten „Säulen der Schöpfung“ – Staubsäulen, in denen neue Sterne entstehen. Um sie herum leuchtet ein großer Gasnebel mit einem jungen Sternhaufen.'},
 {n:'Lagunennebel',id:'M8',ra:270.9,de:-24.38,ty:'Emissionsnebel',c:'Schütze',d:'4.000–6.000 Lichtjahre',g:'Teleskop',em:1,img:'Lagoon_Nebula_(ESO).jpg',cr:'ESO',li:'by',
  x:'Eine riesige Gaswolke, durch die ein dunkles Staubband läuft – die „Lagune“. Im Sommer tief im Süden und unter dunklem Himmel sogar mit bloßem Auge zu sehen.'},
 {n:'Helixnebel',id:'NGC 7293',ra:337.41,de:-20.84,ty:'Planetarischer Nebel',c:'Wassermann',d:'rund 650 Lichtjahre',g:'Teleskop',em:1,img:'Iridescent_Glory_of_Nearby_Helix_Nebula.jpg',cr:'NASA, NOAO, ESA, The Hubble Helix Nebula Team, M. Meixner (STScI) und T.A. Rector (NRAO)',li:'pd',
  x:'Einer der nächsten planetarischen Nebel – wegen seiner Form auch „Auge Gottes“ genannt. Ein sterbender Stern hat hier seine Hülle abgestoßen. Groß, aber schwach, und bei uns nur tief im Süden zu sehen.'},
 {n:'Krebsnebel',id:'M1',ra:83.63,de:22.01,ty:'Supernova-Überrest',c:'Stier',d:'rund 6.500 Lichtjahre',g:'Teleskop',em:1,img:'Crab_Nebula.jpg',cr:'NASA, ESA, J. Hester und A. Loll (Arizona State University)',li:'pd',
  x:'Die Trümmer einer Sternexplosion, die chinesische Astronomen im Jahr 1054 als neuen Stern am Himmel sahen. In der Mitte rotiert ein Neutronenstern rund 30-mal pro Sekunde.'},
 {n:'Sombrero-Galaxie',id:'M104',ra:190.0,de:-11.62,ty:'Spiralgalaxie',c:'Jungfrau',d:'rund 28 Mio. Lichtjahre',g:'Teleskop',img:'M104_ngc4594_sombrero_galaxy_hi-res.jpg',cr:'NASA und The Hubble Heritage Team (STScI/AURA)',li:'pd',
  x:'Wir sehen diese Galaxie fast genau von der Kante – mit hellem Kern und dunklem Staubband sieht sie aus wie ein mexikanischer Hut.'},
 {n:'Zigarrengalaxie',id:'M82',ra:148.97,de:69.68,ty:'Starburst-Galaxie',c:'Großer Bär',d:'rund 12 Mio. Lichtjahre',g:'Teleskop',img:'M82_HST_ACS_2006-14-a-large_web.jpg',cr:'NASA, ESA und The Hubble Heritage Team (STScI/AURA)',li:'pd',
  x:'Eine Galaxie im Rausch der Sternentstehung: Aus ihrem Zentrum strömen rote Gasfontänen. Liegt direkt neben Bodes Galaxie M81 – zusammen ein Klassiker.'},
 {n:'Doppelsternhaufen',id:'NGC 869/884',ra:35.1,de:57.13,ty:'Offene Sternhaufen',c:'Perseus',d:'rund 7.500 Lichtjahre',g:'Teleobjektiv oder Teleskop',img:'H_and_chi_Persei_(noao-hcper).jpg',cr:'NOIRLab/NSF/AURA',li:'by',
  x:'Zwei funkelnde Sternhaufen direkt nebeneinander, schon mit bloßem Auge als Nebelfleck zu sehen. Mit Fernglas oder Teleobjektiv ein Schatzkästchen aus Hunderten Sternen.'},
 {n:'Zentrum der Milchstraße',id:'Schütze',ra:266.42,de:-29.0,ty:'Milchstraße',c:'Schütze',d:'rund 26.000 Lichtjahre',g:'Weitwinkel auf Nachführung',img:'ESO_-_Milky_Way.jpg',cr:'ESO/S. Brunier',li:'by',
  x:'In dieser Richtung liegt das Herz unserer Galaxie mit dem Schwarzen Loch Sagittarius A*. Der hellste, dichteste Teil der Milchstraße – bei uns im Sommer tief über dem Südhorizont.'},
 {n:'Sommermilchstraße im Schwan',id:'Cygnus',ra:305.0,de:40.0,ty:'Milchstraße',c:'Schwan',d:'hunderte bis tausende Lichtjahre',g:'Weitwinkel oder Normalobjektiv auf Nachführung',mine:1,own:'milchstrasse.jpg',cr:'AstroIvan',li:'own',
  x:'Das Band der Milchstraße im Sternbild Schwan mit dunklen Staubwolken und roten Wasserstoffnebeln wie dem Nordamerikanebel. Dieses Foto stammt von AstroIvan – aufgenommen in Kroatien.'}
];
const imgUrl=(o,w=640)=>o.own?o.own:`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(o.img)}?width=${w}`;
const srcUrl=o=>o.own?'galerie.html':`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(o.img)}`;
function analyse(L,date=new Date(),max=12){const n=A.night(date,L.lat,L.lng);if(!n.from||!n.to)return{n,list:[]};
  const list=T.map(o=>{let best=-90,bt=null;for(let t=n.from.getTime();t<=n.to.getTime();t+=9e5){const a=A.altitude(new Date(t),o.ra,o.de,L.lat,L.lng);if(a>best){best=a;bt=new Date(t)}}
      const culm=90-Math.abs(L.lat-o.de);return{...o,alt:best,at:bt,score:culm>0?best/culm*.6+best/90*.4:0,culm}})
    .filter(o=>o.alt>=15&&o.culm>=15).sort((a,b)=>b.score-a.score).slice(0,max);return{n,list}}
const od=document.createElement('dialog');od.id='objDlg';od.setAttribute('aria-label','Objekt im Detail');
od.innerHTML='<button class="ox" type="button" aria-label="Schließen">×</button><div class="ohero"><img alt=""></div><div class="obody"><p class="kick ok2"></p><h2></h2><p class="ox2"></p><dl class="ofacts"></dl><p class="ocred"></p></div>';
document.body.appendChild(od);od.querySelector('.ox').addEventListener('click',()=>od.close());od.addEventListener('click',e=>{if(e.target===od)od.close()});
function openObj(o){const im=od.querySelector('.ohero img');im.src=imgUrl(o,1280);im.alt=o.n;od.querySelector('.ohero').classList.remove('noimg');im.onerror=()=>od.querySelector('.ohero').classList.add('noimg');
  od.querySelector('.ok2').textContent=`${o.ty} · ${o.id}`;od.querySelector('h2').textContent=o.n;od.querySelector('.ox2').textContent=o.x;
  const f=od.querySelector('.ofacts');f.innerHTML='';[['Sternbild',o.c],['Entfernung',o.d],['Ausrüstung',o.g]].forEach(([k,v])=>{const d=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;d.append(dt,dd);f.appendChild(d)});
  const c=od.querySelector('.ocred');c.innerHTML='';credit(c,o);od.showModal()}
function credit(c,o){const lk=(h,t)=>{const a=document.createElement('a');a.href=h;a.rel='noopener';a.textContent=t;return a};
  c.append('Foto: '+o.cr+' · ');
  if(o.li==='own'){c.append(lk('galerie.html','Galerie'));return}
  if(o.li==='by'){c.append('Lizenz: ',lk('https://creativecommons.org/licenses/by/4.0/deed.de','CC BY 4.0'),' · zugeschnitten und verkleinert · ')}
  else c.append('gemeinfrei (Public Domain), Nennung erbeten · ');
  c.append(lk(srcUrl(o),'Quelle'))}

window.Sky={T,imgUrl,srcUrl,analyse,openObj,credit};
}
