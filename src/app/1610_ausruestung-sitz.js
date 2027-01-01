/* Ausrüstung & Sitz (29.12.2026): zwei Themen, ein Motor. Bild mit Punkten oben, Erklärung an festem Platz, darunter die Liste.
   Pferd: Hermann Dittrich, Tafel 1 (gemeinfrei). Ausrüstung: img/*_pferd.webp, gebaut mit src/stich_pferd.py. Reiter: img/sitz_*.webp, gebaut mit src/stich_reiter.py. */
(function(){
const K='#1a1a1a',W='#fff',G='#ebebeb';

/* ---- Trense am Kopf ---- */
function trense(){return '<image href="img/trense_pferd.webp" x="1002" y="4" width="420" height="357"/>';}

/* ---- Sattel ---- */
function sattel(){return '<image href="img/sattel_pferd.webp" x="322" y="268" width="660" height="562"/>';}

/* ---- Reiter (01.01.2027) ---- Stich nach einem Foto, auf Dittrichs Pferd; Koordinaten wie in src/stich_reiter.py */
const lin=(a,b,c,d)=>'<g class="azL"><path d="M'+a+' '+b+'L'+c+' '+d+'" stroke="'+W+'" stroke-width="9"/><path d="M'+a+' '+b+'L'+c+' '+d+'" stroke="#e30613" stroke-width="4" stroke-dasharray="14 10"/></g>';
function reiter(x){return (x==='bein'?'<image href="img/sitz_bein.webp" x="455" y="285" width="545" height="464"/>':'<image href="img/sitz_reiter.webp" x="215" y="-190" width="1210" height="1030"/>')
 +(x==='ruecken'?lin(619,-186,619,716):'')+(x==='hand'?lin(616,193,1312,303):'');}

/* ---- Gebisse, von vorn ---- */
const gb=(n,x,y,w,h)=>()=>'<image href="img/stich_'+n+'.webp" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>';
const GB={w:gb('wassertrense',10,80,410,206.5),o:gb('olivenkopf',10,80,410,206.5),d:gb('dtrense',10,80,410,206.5),k:gb('knebeltrense',10,80,410,206.5),u:gb('ungebrochen',10,80,410,206.5),c:gb('kandare',38,64,354,236.9)};
const OK='In Dressurprüfungen der Klassen A & L erlaubt.';

const V={kopf:'1002 4 420 357',sattel:'322 268 660 562',ganz:'215 -190 1210 1030',hand:'447 -188 975 830',bein:'455 285 545 464'};
/* n = Name, p = Punkt im Bild, r = Zeilen [Etikett, Text] */
const TH={
thEq:{t:[
 {k:'Trense',v:V.kopf,b:trense,alt:'Pferdekopf mit angelegter Trense',l:[
  {n:'Genickstück',p:[1189,89],r:[['Wo','Hinter den Ohren, es trägt die ganze Trense.'],['Prüfen','Es liegt glatt & drückt nicht an den Ohren.']]},
  {n:'Stirnriemen',p:[1240,114],r:[['Wo','Unter den Ohren quer über die Stirn.'],['Prüfen','Er hält das Genickstück vorn & darf es nicht an die Ohren ziehen.']]},
  {n:'Backenstück',p:[1248,216],r:[['Wo','Vom Genick zum Gebissring, auf beiden Seiten.'],['Prüfen','Links & rechts gleich lang. Hier stellt man die Höhe des Gebisses ein.']]},
  {n:'Kehlriemen',p:[1177,238],r:[['Wo','Locker um die Kehle, damit die Trense nicht abrutscht.'],['Prüfen','Eine aufgestellte Faust passt dazwischen.']]},
  {n:'Nasenriemen',p:[1326,229],r:[['Wo','Rund um die Nase, hier ein englisches Reithalfter.'],['Prüfen','Zwei Finger passen auf dem Nasenrücken darunter. Das Pferd muss kauen können.']]},
  {n:'Gebissring',p:[1308,301],r:[['Wo','Am Maulwinkel. Hier treffen sich Backenstück, Gebiss & Zügel.'],['Prüfen','Das Gebiss liegt ruhig am Maulwinkel, es zieht ihn nicht hoch & klemmt nicht.']]},
  {n:'Zügel',p:[1120,326],r:[['Wo','Vom Gebissring zur Hand des Reiters.'],['Prüfen','Nicht verdreht, beide Seiten gleich lang.']]}]},
 {k:'Gebisse',bits:1,v:'0 0 430 366',l:[
  {n:'Wassertrense',b:'w',r:[['Form','Runde Ringe, die frei durch das Mundstück laufen.'],['Wirkung','Beweglich & weich. Das Pferd kann gut darauf kauen.'],['Regel',OK]]},
  {n:'Olivenkopftrense',b:'o',r:[['Form','Feste Ringe mit einem glatten, runden Übergang.'],['Wirkung','Liegt ruhig im Maul & klemmt den Maulwinkel nicht ein.'],['Regel',OK]]},
  {n:'D-Trense',b:'d',r:[['Form','Ringe wie ein D, die gerade Seite liegt am Maul.'],['Wirkung','Liegt ruhig & hilft seitlich beim Wenden.'],['Regel',OK]]},
  {n:'Knebeltrense',b:'k',r:[['Form','Lange Stege neben den Ringen, auch Schenkeltrense.'],['Wirkung','Die Stege wirken seitlich & das Gebiss rutscht nicht durch das Maul.'],['Regel',OK]]},
  {n:'Ungebrochen',b:'u',r:[['Form','Eine biegsame Stange aus Kunststoff, Gummi oder Leder.'],['Wirkung','Kein Gelenk, liegt sehr ruhig auf der Zunge.'],['Regel',OK]]},
  {n:'Kandare',b:'c',r:[['Form','Stange mit Hebeln & Kinnkette, darüber eine dünne Unterlegtrense.'],['Wirkung','Der Hebel verstärkt jede Bewegung der Hand. Nur für erfahrene Reiter.'],['Regel','In A & L nicht erlaubt, ab Klasse LM nach Wahl.']]}]},
 {k:'Sattel',v:V.sattel,b:sattel,alt:'Dressursattel auf dem Pferderücken',l:[
  {n:'Vorderzwiesel',p:[720,316],r:[['Was','Der vordere Bogen über dem Widerrist.'],['Prüfen','Zwischen Sattel & Widerrist bleibt Luft, auch mit Reiter.']]},
  {n:'Sitzfläche',p:[592,357],r:[['Was','Hier sitzt der Reiter. Der tiefste Punkt liegt in der Mitte.'],['Prüfen','Der Sattel kippt nicht nach vorn oder hinten.']]},
  {n:'Hinterzwiesel',p:[490,320],r:[['Was','Der hintere, höhere Rand der Sitzfläche.'],['Prüfen','Hinter dem Gesäß bleibt etwa eine Handbreit Platz.']]},
  {n:'Sattelblatt',p:[655,545],r:[['Was','Liegt zwischen Bein & Pferd. Am Dressursattel ist es lang & gerade.'],['Prüfen','Es darf die Schulter des Pferdes nicht einengen.']]},
  {n:'Pausche',p:[746,460],r:[['Was','Das Polster vor dem Knie.'],['Prüfen','Es stützt das Knie, klemmt es aber nicht fest.']]},
  {n:'Steigbügel',p:[683,696],r:[['Was','Er trägt den Fußballen, der Absatz federt tief.'],['Prüfen','Beide Riemen gleich lang. Beim Führen sind die Bügel hochgezogen.']]},
  {n:'Sattelgurt',p:[743,690],r:[['Was','Er hält den Sattel, etwa eine Handbreit hinter dem Ellbogen.'],['Prüfen','Langsam gurten. Vor dem Aufsitzen & nach dem Anreiten nachgurten.']]},
  {n:'Schabracke',p:[498,587],r:[['Was','Die Decke unter dem Sattel nimmt den Schweiß auf.'],['Prüfen','Sauber, ohne Falten & am Widerrist hochgezogen.']]}]}]},
thSz:{t:[
 {k:'Rücken',v:V.ganz,b:()=>reiter('ruecken'),alt:'Reiter von der Seite: Ohr, Schulter, Hüfte & Absatz auf einer Linie',l:[
  {n:'Kopf',p:[619,-68],r:[['So','Aufrecht, der Blick geht über die Pferdeohren voraus.'],['Fehler','Auf den Hals des Pferdes schauen.'],['Das Pferd spürt','Schaust du hinunter, kippt dein Gewicht nach vorn.']]},
  {n:'Schulter',p:[619,42],r:[['So','Locker zurück & tief, beide gleich hoch.'],['Fehler','Hochgezogene Schultern.'],['Das Pferd spürt','Deine Spannung läuft über Arm & Zügel bis ins Maul.']]},
  {n:'Kreuz',p:[536,184],r:[['So','Gerade & beweglich, der untere Rücken schwingt mit.'],['Fehler','Hohlkreuz oder runder Rücken.'],['Das Pferd spürt','Schwingst du mit, kann auch sein Rücken schwingen.']]},
  {n:'Gesäß',p:[619,338],r:[['So','Beide Gesäßknochen sind gleich belastet, tief im Sattel.'],['Fehler','In der Hüfte einknicken & schief sitzen.'],['Das Pferd spürt','Es tritt dorthin, wo dein Gewicht sitzt.']]},
  {n:'Absatz',p:[626,690],r:[['So','Unter der Hüfte & der tiefste Punkt des Reiters.'],['Fehler','Fuß weit vorn (Stuhlsitz) oder weit hinten (Spaltsitz).'],['Das Pferd spürt','Nur mit ruhigem Bein versteht es deine Schenkelhilfe.']]}]},
 {k:'Hand',v:V.hand,b:()=>reiter('hand'),alt:'Gerade Linie vom Ellbogen über Hand & Zügel zum Pferdemaul',l:[
  {n:'Ellbogen',p:[616,193],r:[['So','Leicht gewinkelt, locker am Körper.'],['Fehler','Gestreckte Arme oder abstehende Ellbogen.'],['Das Pferd spürt','Der Ellbogen federt, so bleibt die Verbindung weich.']]},
  {n:'Handgelenk',p:[747,214],r:[['So','Gerade & weich. Kleine Hilfen kommen von hier.'],['Fehler','Eingedrehte oder flache Hände.'],['Das Pferd spürt','Aus dem Handgelenk ist die Hilfe fein, aus dem Arm grob.']]},
  {n:'Faust',p:[790,221],r:[['So','Aufrecht, geschlossen & getragen, der Daumen liegt oben wie ein Dach.'],['Fehler','Offene Finger oder Hände, die sich am Sattel abstützen.'],['Das Pferd spürt','Eine ruhige Faust hält die Verbindung gleichmäßig.']]},
  {n:'Zügel',p:[1060,263],r:[['So','Ellbogen, Hand & Pferdemaul bilden eine gerade Linie.'],['Fehler','Ziehen oder springende Zügel.'],['Das Pferd spürt','Jedes Nachgeben ist ein Lob, jedes Rucken tut weh.']]}]},
 {k:'Bein',v:V.bein,b:()=>reiter('bein'),alt:'Bein des Reiters am Gurt & verwahrend dahinter',l:[
  {n:'Oberschenkel',p:[650,392],r:[['So','Flach & lang am Sattel, aus der Hüfte locker.'],['Fehler','Klemmen.'],['Das Pferd spürt','Klemmst du, hebt es dich aus dem Sattel & es wird fest.']]},
  {n:'Knie',p:[706,437],r:[['So','Tief & flach am Sattel, ohne Druck.'],['Fehler','Hochgezogenes oder abstehendes Knie.'],['Das Pferd spürt','Mit lockerem Knie kommt dein Unterschenkel ruhig an den Bauch.']]},
  {n:'Schenkel am Gurt',p:[652,560],r:[['So','Die Wade liegt am Gurt & treibt mit kurzem Druck.'],['Fehler','Bei jedem Schritt klopfen.'],['Das Pferd spürt','„Geh vorwärts.“ Klopfst du immer, hört es nicht mehr hin.']]},
  {n:'Schenkel dahinter',p:[602,590],r:[['So','Etwa eine Handbreit hinter dem Gurt: der verwahrende Schenkel.'],['Fehler','Zu weit zurück & den Absatz hochziehen.'],['Das Pferd spürt','„Bleib mit der Hinterhand hier.“']]},
  {n:'Absatz',p:[632,690],r:[['So','Er federt tief, der Fußballen ruht im Bügel.'],['Fehler','Hochgezogener Absatz.'],['Das Pferd spürt','Federt er, bleibt dein ganzes Bein ruhig.']]}]}]},
thBody:{t:[
 {k:'Ohren',bits:1,foto:1,v:'0 -25 1000 851',l:[
  {n:'Nach vorn',b:'ohren_vorn',m:'wach',s:'„Da vorn ist etwas Spannendes.“',r:[['Heißt','Es ist aufmerksam & schaut genau dorthin, wo die Ohren hinzeigen.'],['Du','Schau mit: Was hat es entdeckt?']]},
  {n:'Eines vorn, eines hinten',b:'ohren_geteilt',m:'hoert',s:'„Ich höre in zwei Richtungen.“',r:[['Heißt','Ein Ohr ist vorn, das andere bei dir oder bei etwas hinter ihm.'],['Du','Beim Reiten ein gutes Zeichen: Es hört dir zu.']]},
  {n:'Zur Seite, locker',b:'ohren_seitlich',m:'ruhig',s:'„Alles gut, ich bin entspannt.“',r:[['Heißt','Es ist ruhig, zufrieden oder müde.'],['Du','Sprich es an, bevor du näher kommst. Es döst vielleicht.']]},
  {n:'Nach hinten gedreht',b:'ohren_zurueck',m:'hoert',s:'„Ich höre nach hinten.“',r:[['Heißt','Die Ohren zeigen zurück, liegen aber nicht an. Es lauscht.'],['Du','Nicht verwechseln: Erst flach & fest angelegt ist eine Drohung.']]},
  {n:'Flach angelegt',b:'ohren_flach',m:'warn',s:'„Geh weg, sonst wehre ich mich.“',r:[['Heißt','Es droht. Ein Biss oder Tritt kann folgen.'],['Du','Ruhig Abstand nehmen & einen Erwachsenen holen.']]},
  {n:'Drehen schnell',b:'ohren_drehen',m:'sucht',s:'„Woher kommt das Geräusch?“',r:[['Heißt','Es sucht ein Geräusch & ist unsicher.'],['Du','Bleib ruhig stehen & sprich leise.']]}]},
 {k:'Augen',bits:1,foto:1,v:'0 -25 1000 851',l:[
  {n:'Halb oder ganz zu',b:'augen_zu',m:'ruhig',s:'„Ich bin müde & fühle mich sicher.“',r:[['Heißt','Es döst oder schläft, wie dieses Fohlen.'],['Du','Nicht erschrecken. Erst ansprechen, dann anfassen.']]},
  {n:'Weit offen, Weiß sichtbar',b:'augen_weit',m:'angst',s:'„Ich bin angespannt oder habe Angst.“',r:[['Heißt','Es ist erschrocken oder gestresst. Der Blick wirkt starr.'],['Du','Nicht bedrängen. Manche Pferde, etwa Appaloosas, zeigen immer etwas Weiß.']]}]},
 {k:'Maul',bits:1,foto:1,v:'0 -25 1000 851',l:[
  {n:'Unterlippe hängt',b:'maul_lippe',m:'ruhig',s:'„Ich bin ganz locker.“',r:[['Heißt','Die Muskeln am Maul sind weich, es döst.'],['Du','Lass es ruhen.']]},
  {n:'Zunge, Lecken & Kauen',b:'maul_zunge',m:'loest',s:'„Meine Anspannung lässt nach.“',r:[['Heißt','Oft löst sich gerade eine Spannung, zum Beispiel nach etwas Neuem.'],['Du','Gib ihm einen Moment Pause.']]},
  {n:'Weite Nüstern',b:'maul_nuestern',m:'angst',s:'„Ich bin aufgeregt oder außer Atem.“',r:[['Heißt','Es ist aufgeregt, ängstlich oder hat sich angestrengt.'],['Du','Bleibt es auch in Ruhe so: im Stall melden.']]},
  {n:'Flehmen',b:'maul_flehmen',m:'riecht',s:'„Diesen Geruch prüfe ich genau.“',r:[['Heißt','Es rollt die Oberlippe hoch & prüft einen Geruch. Es lacht nicht.'],['Du','Schau dich um: Was riecht hier neu oder stark?']]},
  {n:'Gähnen',b:'maul_gaehnen',m:'loest',s:'„Ich bin müde oder werde locker.“',r:[['Heißt','Es ist müde oder eine Spannung lässt nach.'],['Du','Gähnt es sehr oft hintereinander: im Stall melden.']]}]},
 {k:'Schweif',bits:1,foto:1,v:'0 -25 1000 851',l:[
  {n:'Hängt locker',b:'schweif_locker',m:'ruhig',s:'„Mir geht es gut.“',r:[['Heißt','Es ist ruhig. In der Bewegung pendelt der Schweif weich mit.'],['Du','So soll er beim Reiten aussehen.']]},
  {n:'Hoch getragen',b:'schweif_hoch',m:'wach',s:'„Ich bin voller Energie!“',r:[['Heißt','Es ist aufgeregt & bereit loszulaufen.'],['Du','Abstand halten, es kann plötzlich springen.']]},
  {n:'Schlägt',b:'schweif_schlag',m:'stoert',s:'„Etwas stört mich.“',r:[['Heißt','Am häufigsten Fliegen. Ohne Fliegen: Ärger, Druck oder Unbehagen.'],['Du','Beim Reiten: Hilfen prüfen, Sattel & Gurt ansehen lassen.']]},
  {n:'Eingeklemmt',b:'schweif_klemm',m:'angst',s:'„Mir ist kalt oder unwohl.“',r:[['Heißt','Es friert, hat Angst oder fühlt sich nicht wohl. Dieses Pony steht im Regen.'],['Du','Ist es warm & trocken & klemmt trotzdem: im Stall melden.']]}]},
 {k:'Haltung',bits:1,foto:1,v:'0 -25 1000 851',l:[
  {n:'Kopf tief, döst',b:'haltung_doesen',m:'ruhig',s:'„Ich ruhe mich aus.“',r:[['Heißt','Kopf & Hals sind tief. Oft steht ein Hinterhuf locker auf der Spitze.'],['Du','Von vorn-seitlich kommen & sprechen.']]},
  {n:'Kopf hoch, fest',b:'haltung_alarm',m:'angst',s:'„Achtung, da ist etwas!“',r:[['Heißt','Es ist alarmiert & könnte fliehen.'],['Du','Ruhig atmen, nicht festhalten wollen & Platz lassen.']]},
  {n:'Scharren',b:'haltung_scharren',m:'stoert',s:'„Ich habe keine Geduld mehr.“',r:[['Heißt','Ungeduld, Langeweile oder Ärger.'],['Du','Scharrt es lange, auch ohne Grund: im Stall melden.']]},
  {n:'Steigen',b:'haltung_steigen',m:'warn',s:'„Ich spiele, drohe oder kämpfe.“',r:[['Heißt','Unter Hengsten Spiel oder Kampf, sonst Angst oder Abwehr.'],['Du','Weit weg bleiben. Das ist kein Kunststück.']]},
  {n:'Ausschlagen',b:'haltung_ausschlagen',m:'warn',s:'„Komm mir hinten nicht zu nah!“',r:[['Heißt','Es wehrt ab oder springt vor Übermut.'],['Du','Nie direkt hinter ein Pferd stellen.']]}]}]}};
const NOTE={thEq:'Regeln: Österreichische Turnierordnung (ÖTO) 2026, § 102. Es gilt immer die aktuelle Fassung auf oeps.at. Ausrüstung: eigene Zeichnung; Sattel nach einem Foto von ThatPeskyCommoner (Wikimedia Commons, CC BY 3.0). Pferd: Hermann Dittrich, gemeinfrei.',
 thSz:'Der Sitz & die Hilfengebung stehen bei R1 bis R6 auf dem Richterblatt. Reiter: eigene Zeichnung nach einem <a href="https://commons.wikimedia.org/wiki/File:Julie_de_Deken_2_WDM_Vidauban_2014_GPF_(13060170784)_(2).jpg" target="_blank" rel="noopener">Foto von WDM – World Dressage Masters</a> (<a href="https://creativecommons.org/licenses/by/2.0/deed.de" target="_blank" rel="noopener">CC BY 2.0</a>), Haltung & Kleidung geändert. Sattel nach einem Foto von ThatPeskyCommoner (Wikimedia Commons, CC BY 3.0). Pferd: Hermann Dittrich, gemeinfrei.',
 thBody:'Lies immer mehrere Zeichen zusammen, nie nur die Ohren. Das ersetzt keinen Tierarzt: beobachten & melden. Eigene Zeichnungen nach freien Fotos, bearbeitet: <a href="https://doi.org/10.1371/journal.pone.0131738" target="_blank" rel="noopener">Wathan u. a. 2015, EquiFACS, PLoS ONE</a> (CC BY 4.0), <a href="https://commons.wikimedia.org/wiki/File:T%C3%AAte_cheval_bai_Narval_Alfort.jpg" target="_blank" rel="noopener">Jebulon</a> (CC0), <a href="https://commons.wikimedia.org/wiki/File:Marbach_Araberstute_2.jpg" target="_blank" rel="noopener">Xocolatl</a> (CC0), <a href="https://commons.wikimedia.org/wiki/File:Ausschlagende_Stute.jpg" target="_blank" rel="noopener">Xocolatl</a> (gemeinfrei), <a href="https://commons.wikimedia.org/wiki/File:I_..._just_..._can%27t_..._keep_..._my_..._head_..._up_..._-_Flickr_-_exfordy.jpg" target="_blank" rel="noopener">Brian Snelson</a> (CC BY 2.0), <a href="https://commons.wikimedia.org/wiki/File:Desatoya_Wild_Horse_Gather_Day_5_(7841711980).jpg" target="_blank" rel="noopener">BLM Nevada</a> (gemeinfrei), <a href="https://commons.wikimedia.org/wiki/File:Horse_muzzle.jpg" target="_blank" rel="noopener">michael warren</a> (CC BY 2.0), <a href="https://commons.wikimedia.org/wiki/File:Special_Ring_Flehmen.jpg" target="_blank" rel="noopener">Jean Ogden</a> (CC BY 2.0), <a href="https://commons.wikimedia.org/wiki/File:Yawning_horse,_Scotland.jpg" target="_blank" rel="noopener">Rachel C</a> (CC BY 2.0), <a href="https://commons.wikimedia.org/wiki/File:Napping_Bailey_(6929067612).jpg" target="_blank" rel="noopener">Heather Moreton 1</a> (CC BY 2.0), <a href="https://commons.wikimedia.org/wiki/File:Willowbank_Farm_(8082467537).jpg" target="_blank" rel="noopener">2</a> (CC BY 2.0), <a href="https://commons.wikimedia.org/wiki/File:Free_Horse_(95033973).jpeg" target="_blank" rel="noopener">Venturer3</a> (CC BY 3.0), <a href="https://commons.wikimedia.org/wiki/File:Chestnut_young_Turkmen_horse.jpg" target="_blank" rel="noopener">Kerri-Jo Stewart</a> (CC BY 2.0), <a href="https://commons.wikimedia.org/wiki/File:Ponies_(33626082992).jpg" target="_blank" rel="noopener">Rob Mitchell</a> (CC0), <a href="https://commons.wikimedia.org/wiki/File:Horse_-_panoramio_(3).jpg" target="_blank" rel="noopener">prakash dakhara</a> (CC BY 3.0), <a href="https://commons.wikimedia.org/wiki/File:Bonje_in_de_wei_(42158005995).jpg" target="_blank" rel="noopener">Leo Luijten</a> (CC BY 2.0). Ein Bild der geteilten Ohren ist aus zwei Fotos zusammengesetzt.'};
const S={thEq:{t:0,i:[0,0,0]},thSz:{t:0,i:[0,0,0]},thBody:{t:0,i:[0,0,0,0,0]}};
const SP=id=>TH[id].t.length; /* Nummer des Reiters „Spiel“ */
const KP=x=>'<image href="img/koerper_'+x.b+'.webp" x="0" y="0" width="1000" height="800"/>';
const bild=(t,x)=>t.foto?KP(x):GB[x.b]();
const $=id=>document.getElementById(id);
/* ---- Spiel (29.12.2026): vierter Reiter, 10 Fragen. Ausrüstung: Namen; Sitz: eigene Fragen. [Reiter, Punkt, Frage, richtig, falsch, falsch] ---- */
const SF=[
 [0,0,'Du schaust auf den Hals des Pferdes. Was passiert?','Dein Gewicht kippt nach vorn.','Dein Bein wird länger.','Deine Hand wird ruhiger.'],
 [0,1,'Du ziehst die Schultern hoch. Wo kommt die Spannung an?','Im Pferdemaul','An den Hinterbeinen','Nirgends, das Pferd merkt es nicht.'],
 [0,2,'Wie ist der untere Rücken richtig?','Gerade & beweglich','Hohl & fest','Rund & schlaff'],
 [0,3,'Du sitzt schief. Was tut das Pferd?','Es tritt dorthin, wo dein Gewicht sitzt.','Es läuft gerader.','Es merkt nichts davon.'],
 [0,4,'Welche Punkte liegen auf einer Linie?','Ohr, Schulter, Hüfte & Absatz','Kinn, Knie & Fußspitze','Ohr, Hand & Knie','So sitzt du im Gleichgewicht.'],
 [0,4,'Dein Fuß steht weit vorn. Wie heißt der Fehler?','Stuhlsitz','Spaltsitz','Leichter Sitz'],
 [2,3,'Was sagt der verwahrende Schenkel?','„Bleib mit der Hinterhand hier.“','„Geh schneller.“','„Geh rückwärts.“'],
 [1,1,'Woher kommt eine feine Zügelhilfe?','Aus dem Handgelenk','Aus dem ganzen Arm','Aus der Schulter'],
 [1,2,'Wie trägst du die Faust?','Aufrecht, der Daumen liegt oben','Flach, der Handrücken liegt oben','Am Sattel abgestützt'],
 [1,3,'Was bildet eine gerade Linie?','Ellbogen, Hand & Pferdemaul','Schulter, Hand & Knie','Hand, Mähne & Pferdeohren'],
 [2,1,'Wie liegt das Knie richtig?','Tief & flach, ohne Druck','Fest an den Sattel geklemmt','Hoch & weit vorn'],
 [2,2,'Was sagt der Schenkel am Gurt?','„Geh vorwärts.“','„Bleib stehen.“','„Geh rückwärts.“']];
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function runde(id){let l;
 if(id==='thBody'){const A=TH.thBody.t.flatMap((t,ti)=>t.l.map((x,i)=>({t:ti,i,x})));l=[3,1,2,2,2].flatMap((n,ti)=>mix(A.filter(z=>z.t===ti)).slice(0,n));
  l=mix(l).map(z=>{const f=[];mix(A.filter(y=>y.x.m!==z.x.m)).sort((a,b)=>(b.t===z.t)-(a.t===z.t)).forEach(y=>{if(f.length<2&&!f.some(k=>k.x.m===y.x.m))f.push(y);});return {t:z.t,i:z.i,q:'Was sagt dieses Pferd?',a:z.x.s,o:mix([z.x.s].concat(f.map(y=>y.x.s))),w:'<strong>'+z.x.n+':</strong> '+z.x.r[0][1]};});}
 else
 if(id==='thSz')l=mix(SF).slice(0,10).map(f=>({t:f[0],i:f[1],q:f[2],a:f[3],o:mix(f.slice(3,6)),w:f[6]}));
 else l=mix([3,3,4].flatMap((n,t)=>{const L=TH.thEq.t[t].l,N=L.map(y=>y.n);return mix(N.map((_,i)=>i)).slice(0,n).map(i=>({t,i,q:t===1?'Wie heißt dieses Gebiss?':'Wie heißt dieser Teil?',a:N[i],o:mix([N[i]].concat(mix(N.filter((_,k)=>k!==i)).slice(0,2)))}));}));
 S[id].g={l,n:0,ok:0,von:0,w:-1};}
const pfeil=(k,d)=>'<button type="button" class="sx-a sx-'+k+'"'+(k==='r'?' data-w="1" aria-label="Weiter"':' aria-label="Zurück"')+(d?' disabled':'')+'><svg viewBox="-12 -12 24 24" aria-hidden="true"><path'+(k==='l'?' transform="rotate(180)"':'')+' d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/></svg></button>';
const reiterLeiste=(id)=>'<div class="anaSeg blseg">'+TH[id].t.map((y,j)=>'<button type="button" data-t="'+j+'" aria-pressed="'+(j===S[id].t)+'">'+y.k+'</button>').join('')+'<button type="button" data-t="'+SP(id)+'" aria-pressed="'+(S[id].t===SP(id))+'">Spiel</button></div>';
const ortIn=(p,vb)=>'left:'+((p[0]-vb[0])/vb[2]*100).toFixed(2)+'%;top:'+((p[1]-vb[1])/vb[3]*100).toFixed(2)+'%';
function spiel(id){
 const R=$(id),G=S[id].g,n=G.l.length;let h=reiterLeiste(id)+spKasten(n,G.ok,G.von);
 if(G.n>=n){R.innerHTML=h+spErgebnis(G.ok,n,'data-neu="1"');return;}
 const f=G.l[G.n],t=TH[id].t[f.t],x=t.l[f.i],vb=t.v.split(' ').map(Number),da=G.w>=0,gut=da&&f.o[G.w]===f.a;
 const warum=f.w||x.r[id==='thSz'&&!/^Du|^Dein|sagt/.test(f.q)?2:0][1];
 h+='<div class="azBild azFest'+(da?'':' frage')+'"><svg viewBox="'+t.v+'" role="img" aria-label="'+(t.foto?'Pferd, Zeichnung':t.bits?'Gebiss von vorn':t.alt)+'">'+(t.bits?bild(t,x):t.b())+'</svg>'+(t.bits||(f.w&&!da)?'':'<span class="agd hier" style="'+ortIn(x.p,vb)+'"></span>')+'</div>'
  +'<div class="sx-q azF" aria-live="polite">'+(da?'<p class="azW"><strong>'+(gut?'Richtig.':'Leider falsch.')+'</strong> '+warum+'</p>':'<p>'+f.q+'</p>')+pfeil('l',true)+pfeil('r',!da)+'<span class="sx-n" data-n="'+(G.n+1)+' / '+n+'"></span></div>'
  +'<div class="azA sx-opts">'+f.o.map((o,j)=>{const ok=da&&o===f.a,bad=da&&j===G.w&&!ok;return '<button type="button" data-o="'+j+'"'+(ok?' class="ok"':bad?' class="bad"':'')+(da?' disabled':'')+'><span>'+o+'</span>'+(ok?'<b aria-label="richtig">✓</b>':bad?'<b aria-label="falsch">✕</b>':'')+'</button>';}).join('')+'</div>';
 R.innerHTML=h;}
const info=x=>'<p class="nm">'+x.n+'</p><dl>'+x.r.map(z=>'<dt>'+z[0]+'</dt><dd>'+z[1]+'</dd>').join('')+'</dl>';
function mal(id){
 if(S[id].t===SP(id)){if(!S[id].g)runde(id);spiel(id);return;}
 const R=$(id),s=S[id],T=TH[id].t,t=T[s.t],i=s.i[s.t],x=t.l[i],vb=t.v.split(' ').map(Number);
 const ort=y=>'left:'+((y.p[0]-vb[0])/vb[2]*100).toFixed(2)+'%;top:'+((y.p[1]-vb[1])/vb[3]*100).toFixed(2)+'%';
 const pkt=t.bits?'':t.l.map((y,j)=>'<span class="agd'+(j===i?' hier':'')+'" style="'+ort(y)+'"></span>').join('');
 R.innerHTML=reiterLeiste(id)
  +'<div class="azBild"><svg viewBox="'+t.v+'" role="img" aria-label="'+(t.bits?x.n:t.alt)+'">'+(t.bits?bild(t,x):t.b())+'</svg>'+pkt+'</div>'
  +'<div class="azInfo" aria-live="polite">'+info(x)+'</div>'
  +'<div class="azListe'+(t.bits?' bits':'')+'">'+t.l.map((y,j)=>'<button type="button" data-i="'+j+'" aria-pressed="'+(j===i)+'">'+(t.bits?'<svg viewBox="'+(t.foto?'0 0 1000 800':'16 70 398 232')+'" aria-hidden="true">'+bild(t,y)+'</svg>':'')+'<span>'+y.n+'</span></button>').join('')+'</div>'
  +'<p class="tline azNote">'+NOTE[id]+'</p>';
 const I=R.querySelector('.azInfo');if(R.offsetParent){let m=0;T.forEach(a=>a.l.forEach(y=>{I.innerHTML=info(y);m=Math.max(m,I.offsetHeight);}));I.innerHTML=info(x);I.style.minHeight=m+'px';}
}

window.azThema=function(id){const R=$(id);if(!R.dataset.on){R.dataset.on='1';R.addEventListener('click',e=>{const s=S[id],b=e.target.closest('button'),t=TH[id].t[s.t];
  if(s.t===SP(id)&&!(b&&b.dataset.t)){const G=s.g;if(!b||b.disabled)return;if(b.dataset.neu)runde(id);else if(b.dataset.w){G.n++;G.w=-1;}else if(b.dataset.o&&G.w<0){G.w=+b.dataset.o;G.von++;const f=G.l[G.n];if(f.o[G.w]===f.a)G.ok++;}else return;mal(id);return;}
  if(b){if(b.dataset.t){s.t=+b.dataset.t;if(s.t===SP(id)&&s.g&&s.g.n>=s.g.l.length)s.g=null;}else if(b.dataset.i)s.i[s.t]=+b.dataset.i;}
  else{const v=e.target.closest('.azBild');if(!v||t.bits)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(v.firstChild.getScreenCTM().inverse());let d=1e9,k=0;t.l.forEach((y,j)=>{const h=Math.hypot(y.p[0]-p.x,y.p[1]-p.y);if(h<d){d=h;k=j;}});s.i[s.t]=k;}
  mal(id);});}mal(id);};
})();
