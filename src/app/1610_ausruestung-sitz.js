/* Ausrüstung & Sitz (29.12.2026): zwei Themen, ein Motor. Bild mit Punkten oben, Erklärung an festem Platz, darunter die Liste.
   Pferd: Goubaux & Barrier 1892, Fig. 11 (gemeinfrei). Ausrüstung & Reiter eigene Zeichnung in Bildkoordinaten der Tafel. */
(function(){
const K='#1a1a1a',W='#fff',G='#ebebeb';
const st=(d,w,c)=>'<path d="'+d+'" fill="none" stroke="'+(c||K)+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const riem=(d,w)=>st(d,w+4,W)+st(d,w);
const fl=(d,f,w)=>'<path d="'+d+'" fill="'+(f||W)+'" stroke="'+K+'" stroke-width="'+(w||3)+'" stroke-linejoin="round"/>';
const pferd=o=>'<image href="img/pferd_goubaux.webp" x="560" y="160" width="1160" height="750" opacity="'+o+'"/>';
const ring=(x,y,r,w)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+W+'" stroke-width="'+(w+4)+'"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+K+'" stroke-width="'+w+'"/>';
const schnalle=(x,y,a)=>'<rect x="-6" y="-5" width="12" height="10" transform="translate('+x+' '+y+') rotate('+a+')" fill="'+W+'" stroke="'+K+'" stroke-width="2"/>';

/* ---- Trense am Kopf ---- */
function trense(){return pferd(.62)
 +riem('M1604 452C1545 472 1440 474 1290 462',8)
 +riem('M1458 236C1450 285 1452 335 1446 385C1445 402 1448 412 1452 420',6)
 +riem('M1458 236C1476 262 1500 312 1552 398L1560 412',5)
 +riem('M1622 368C1608 378 1580 400 1562 412C1553 424 1546 438 1541 452',10)
 +riem('M1456 236C1478 262 1494 306 1532 352L1598 438',9)
 +riem('M1464 252C1490 262 1525 260 1556 252',9)
 +ring(1606,452,16,5)+'<path d="M1610 452L1630 457" stroke="'+K+'" stroke-width="8" stroke-linecap="round"/>'
 +schnalle(1505,322,52)+schnalle(1447,372,94)+schnalle(1588,425,52);}

/* ---- Sattel ---- */
function sattel(){return pferd(.5)
 +fl('M762 424C840 440 930 440 1064 384C1070 470 1072 600 1044 716C1000 742 850 742 806 716C776 620 760 520 762 424Z',W,3)
 +st('M772 434C850 452 940 450 1054 398M812 706C850 728 1000 728 1036 706',1.5,'#8a8a86')
 +fl('M968 690L1000 686L1022 787L990 783Z',K,2)
 +fl('M800 398C850 428 960 426 1022 384L1030 408C980 446 850 452 806 430Z',G,3)
 +fl('M872 424C868 500 872 590 896 676C916 706 980 708 1004 684C1024 612 1036 500 1012 396C970 420 920 428 872 424Z',K,2)
 +st('M884 436C882 510 888 590 908 668C926 690 974 692 992 674C1010 606 1020 500 1002 412',1.6,'#8a8a86')
 +st('M994 446C1008 510 1004 570 984 622',9,'#3a3c37')+st('M1001 446C1015 510 1011 572 990 626',1.6,'#b8b8b8')
 +fl('M796 356C784 366 784 386 798 400C850 428 960 424 1026 386C1034 372 1026 352 1012 350C1000 372 966 396 912 398C862 398 826 380 812 360C808 354 802 352 796 356Z',K,2)
 +st('M806 368C830 392 870 408 914 408C964 407 1000 392 1018 366',1.6,'#8a8a86')
 +riem('M960 428C954 520 940 620 932 716',10)
 +'<path d="M932 716C916 730 910 752 908 774L956 774C954 752 948 730 932 716Z" fill="'+W+'" stroke="'+W+'" stroke-width="12" stroke-linejoin="round"/><path d="M932 716C916 730 910 752 908 774L956 774C954 752 948 730 932 716Z" fill="'+W+'" stroke="'+K+'" stroke-width="5" stroke-linejoin="round"/><path d="M904 776H960" stroke="'+K+'" stroke-width="9" stroke-linecap="round"/>';}

/* ---- Reiter ---- */
const BEIN='<path d="M868 362C850 384 848 404 866 416C920 440 976 492 1022 552C1046 566 1084 546 1090 512C1088 480 1050 430 984 346Z" fill="'+W+'" stroke="'+K+'" stroke-width="4" stroke-linejoin="round"/>';
const STIEFEL='<path d="M1024 520C1046 512 1076 508 1090 510C1090 560 1050 610 1006 654C988 672 972 684 964 694C984 700 1012 702 1024 710C1028 720 1020 726 1008 726C970 728 930 740 900 742C888 740 886 726 892 710C896 690 904 676 914 658C944 604 990 556 1024 520Z" fill="'+K+'" stroke="'+W+'" stroke-width="3" stroke-linejoin="round"/>';
const BUEGEL='<path d="M972 640C956 676 952 700 954 734M972 640C988 676 996 700 996 726" fill="none" stroke="'+W+'" stroke-width="9"/><path d="M972 644C956 676 952 700 954 734M972 644C988 676 996 700 996 726" fill="none" stroke="'+K+'" stroke-width="4"/><path d="M950 738L1000 729" stroke="'+K+'" stroke-width="8" stroke-linecap="round"/>';
const RUMPF='<path d="M884 44C868 58 852 78 850 108C848 160 862 206 862 252C860 296 846 332 838 372C842 392 862 398 884 396C930 396 972 384 1000 362C996 326 972 300 968 262C970 218 984 176 976 130C972 92 948 62 926 48Z" fill="'+K+'" stroke="'+W+'" stroke-width="3" stroke-linejoin="round"/>';
const ARM='<path d="M880 96C862 110 862 140 872 172C882 210 894 246 914 274C924 286 940 286 954 282L1066 314L1072 288L964 246C950 214 942 160 930 116C922 92 898 84 880 96Z" fill="'+K+'" stroke="'+W+'" stroke-width="3.5" stroke-linejoin="round"/>';
const HAND='<path d="M1066 284C1080 280 1098 284 1106 294C1112 306 1110 322 1102 330C1088 336 1070 330 1062 318Z" fill="'+W+'" stroke="'+K+'" stroke-width="4" stroke-linejoin="round"/><path d="M1080 296L1106 302M1078 308L1108 313M1078 320L1102 325" stroke="'+K+'" stroke-width="2.4"/><path d="M1068 284C1078 274 1094 276 1100 287" fill="'+W+'" stroke="'+K+'" stroke-width="4" stroke-linecap="round"/>';
const KOPF='<path d="M886 20L884 54C900 66 920 64 932 54L936 26Z" fill="'+W+'" stroke="'+K+'" stroke-width="4"/><path d="M872 -66C864 -30 868 6 886 24C902 38 934 40 950 32C960 26 960 14 958 8L964 2L960 -6L966 -12L960 -18L974 -26L960 -48L960 -70Z" fill="'+W+'" stroke="'+K+'" stroke-width="4" stroke-linejoin="round"/><path d="M892 -34C886 -46 902 -54 908 -42C912 -32 904 -18 896 -20" fill="none" stroke="'+K+'" stroke-width="3.4" stroke-linecap="round"/><path d="M906 -64C912 -30 918 0 934 34" fill="none" stroke="'+K+'" stroke-width="4"/><path d="M858 -56C850 -112 888 -138 924 -134C960 -130 976 -100 974 -68L1006 -58C1002 -50 988 -50 974 -54L880 -58C872 -52 864 -52 858 -56Z" fill="'+K+'" stroke="'+W+'" stroke-width="2"/>';
const ZUEGEL=riem('M1100 312L1604 450',6);
function tr0(){return riem('M1456 236C1478 262 1494 306 1532 352L1598 438',7)+riem('M1464 252C1490 262 1525 260 1556 252',7)+riem('M1622 368C1608 378 1580 400 1562 412C1553 424 1546 438 1541 452',8)+ring(1606,452,14,5);}
const lin=(a,b,c,d)=>'<g class="azL"><path d="M'+a+' '+b+'L'+c+' '+d+'" stroke="'+W+'" stroke-width="9"/><path d="M'+a+' '+b+'L'+c+' '+d+'" stroke="#e30613" stroke-width="4" stroke-dasharray="14 10"/></g>';
function reiter(x){const s='<g transform="translate(0 0)">'+sattelK()+'</g>';
 return pferd(.42)+s+tr0()+(x==='bein'?'<g opacity=".3" transform="rotate(17 1050 520)">'+STIEFEL+'</g>':'')+BEIN+STIEFEL+BUEGEL+(x==='hand'?ZUEGEL:'')+RUMPF+KOPF+(x==='hand'?'':ZUEGEL)+HAND+ARM
 +(x==='ruecken'?lin(900,-150,900,760):'')+(x==='hand'?lin(934,262,1606,452):'');}
function sattelK(){return fl('M762 424C840 440 930 440 1064 384C1070 470 1072 600 1044 716C1000 742 850 742 806 716C776 620 760 520 762 424Z',W,3)+fl('M1000 690L1032 686L1040 789L1008 785Z',K,2)
 +fl('M872 424C868 500 872 590 896 676C916 706 980 708 1004 684C1024 612 1036 500 1012 396C970 420 920 428 872 424Z','#6e6e6a',2)
 +fl('M796 356C784 366 784 386 798 400C850 428 960 424 1026 386C1034 372 1026 352 1012 350C1000 372 966 396 912 398C862 398 826 380 812 360C808 354 802 352 796 356Z','#6e6e6a',2);}

/* ---- Gebisse, von vorn ---- */
const arm=s=>{const p='M100 176C130 164 176 170 206 178C214 181 214 189 206 192C176 200 130 206 100 194C94 190 94 180 100 176Z';return '<g transform="'+(s<0?'translate(430 0) scale(-1 1)':'')+'">'+fl(p,G,4)+st('M112 190C140 197 176 193 200 187',2,'#8a8a86')+'</g>';};
const gelenk='<circle cx="209" cy="185" r="9" fill="none" stroke="'+K+'" stroke-width="5"/><circle cx="222" cy="185" r="9" fill="none" stroke="'+K+'" stroke-width="5"/>';
const spiegel=f=>f+'<g transform="translate(430 0) scale(-1 1)">'+f+'</g>';
const stange='<path d="M92 176C150 160 280 160 338 176C344 182 344 190 338 196C280 184 150 184 92 196C86 190 86 182 92 176Z" fill="'+G+'" stroke="'+K+'" stroke-width="4"/>';
const GB={
 w:()=>spiegel('<circle cx="84" cy="185" r="52" fill="none" stroke="'+K+'" stroke-width="9"/><circle cx="84" cy="185" r="52" fill="none" stroke="'+W+'" stroke-width="3"/>')+arm(1)+arm(-1)+spiegel('<circle cx="108" cy="185" r="0"/><rect x="118" y="172" width="22" height="26" rx="8" fill="'+G+'" stroke="'+K+'" stroke-width="4"/>')+gelenk,
 o:()=>spiegel('<path d="M106 150C96 128 78 124 62 132C36 146 28 166 28 185C28 204 36 224 62 238C78 246 96 242 106 220" fill="none" stroke="'+K+'" stroke-width="10" stroke-linecap="round"/><path d="M104 146C118 156 122 170 122 185C122 200 118 214 104 224C96 212 96 158 104 146Z" fill="'+G+'" stroke="'+K+'" stroke-width="4"/>')+arm(1)+arm(-1)+gelenk,
 d:()=>spiegel('<path d="M106 132V238" stroke="'+K+'" stroke-width="13" stroke-linecap="round"/><path d="M106 136C46 126 30 160 30 185C30 210 46 244 106 234" fill="none" stroke="'+K+'" stroke-width="9"/>')+arm(1)+arm(-1)+gelenk,
 k:()=>spiegel('<circle cx="70" cy="185" r="38" fill="none" stroke="'+K+'" stroke-width="9"/><path d="M106 92C101 120 101 250 106 278C109 288 117 288 119 278C115 250 115 120 119 92C117 82 109 82 106 92Z" fill="'+G+'" stroke="'+K+'" stroke-width="4"/>')+arm(1)+arm(-1)+gelenk,
 u:()=>spiegel('<circle cx="80" cy="185" r="50" fill="none" stroke="'+K+'" stroke-width="9"/><circle cx="80" cy="185" r="50" fill="none" stroke="'+W+'" stroke-width="3"/>')+'<path d="M100 168C150 154 280 154 330 168C342 176 342 194 330 202C280 190 150 190 100 202C88 194 88 176 100 168Z" fill="#3a3c37" stroke="'+K+'" stroke-width="4"/>'+st('M112 176C160 164 270 164 318 176',2,'#b8b8b8'),
 c:()=>spiegel('<circle cx="52" cy="118" r="24" fill="none" stroke="'+K+'" stroke-width="6"/>'+fl('M70 114C120 104 170 108 208 114C213 116 213 122 208 124C170 122 120 124 70 124C66 121 66 117 70 114Z',W,3))+'<circle cx="215" cy="119" r="7" fill="'+W+'" stroke="'+K+'" stroke-width="4"/>'+'<path d="M96 104C140 236 290 236 334 104" fill="none" stroke="#6e6e6a" stroke-width="8" stroke-dasharray="3 8" stroke-linecap="round"/>'+'<path d="M92 142C140 134 176 136 188 132C194 104 236 104 242 132C254 136 290 134 338 142C344 148 344 156 338 162C290 156 250 158 236 152C228 132 202 132 194 152C180 158 140 156 92 162C86 156 86 148 92 142Z" fill="'+G+'" stroke="'+K+'" stroke-width="4"/>'
   +spiegel('<circle cx="92" cy="86" r="14" fill="'+W+'" stroke="'+K+'" stroke-width="7"/><path d="M92 102C88 130 90 160 88 190C82 214 82 232 88 256" fill="none" stroke="'+K+'" stroke-width="13" stroke-linecap="round"/><circle cx="88" cy="280" r="20" fill="none" stroke="'+K+'" stroke-width="7"/>')};
const OK='In Dressurprüfungen der Klassen A & L erlaubt.';

const V={kopf:'1290 170 430 366',sattel:'640 322 600 511',ganz:'600 -156 1122 955',hand:'862 -10 858 730',bein:'690 316 600 511'};
/* n = Name, p = Punkt im Bild, r = Zeilen [Etikett, Text] */
const TH={
thEq:{t:[
 {k:'Trense',v:V.kopf,b:trense,alt:'Pferdekopf mit angelegter Trense',l:[
  {n:'Genickstück',p:[1459,242],r:[['Wo','Hinter den Ohren, es trägt die ganze Trense.'],['Prüfen','Es liegt glatt & drückt nicht an den Ohren.']]},
  {n:'Stirnriemen',p:[1514,260],r:[['Wo','Unter den Ohren quer über die Stirn.'],['Prüfen','Er hält das Genickstück vorn & darf es nicht an die Ohren ziehen.']]},
  {n:'Backenstück',p:[1532,352],r:[['Wo','Vom Genick zum Gebissring, auf beiden Seiten.'],['Prüfen','Links & rechts gleich lang. Hier stellt man die Höhe des Gebisses ein.']]},
  {n:'Kehlriemen',p:[1449,340],r:[['Wo','Locker um die Kehle, damit die Trense nicht abrutscht.'],['Prüfen','Eine aufgestellte Faust passt dazwischen.']]},
  {n:'Nasenriemen',p:[1597,384],r:[['Wo','Rund um die Nase, hier ein englisches Reithalfter.'],['Prüfen','Zwei Finger passen auf dem Nasenrücken darunter. Das Pferd muss kauen können.']]},
  {n:'Gebissring',p:[1606,452],r:[['Wo','Am Maulwinkel. Hier treffen sich Backenstück, Gebiss & Zügel.'],['Prüfen','Das Gebiss liegt ruhig am Maulwinkel, es zieht ihn nicht hoch & klemmt nicht.']]},
  {n:'Zügel',p:[1400,471],r:[['Wo','Vom Gebissring zur Hand des Reiters.'],['Prüfen','Nicht verdreht, beide Seiten gleich lang.']]}]},
 {k:'Gebisse',bits:1,v:'0 0 430 366',l:[
  {n:'Wassertrense',b:'w',r:[['Form','Runde Ringe, die frei durch das Mundstück laufen.'],['Wirkung','Beweglich & weich. Das Pferd kann gut darauf kauen.'],['Regel',OK]]},
  {n:'Olivenkopftrense',b:'o',r:[['Form','Feste Ringe mit einem glatten, runden Übergang.'],['Wirkung','Liegt ruhig im Maul & klemmt den Maulwinkel nicht ein.'],['Regel',OK]]},
  {n:'D-Trense',b:'d',r:[['Form','Ringe wie ein D, die gerade Seite liegt am Maul.'],['Wirkung','Liegt ruhig & hilft seitlich beim Wenden.'],['Regel',OK]]},
  {n:'Knebeltrense',b:'k',r:[['Form','Lange Stege neben den Ringen, auch Schenkeltrense.'],['Wirkung','Die Stege wirken seitlich & das Gebiss rutscht nicht durch das Maul.'],['Regel',OK]]},
  {n:'Ungebrochen',b:'u',r:[['Form','Eine biegsame Stange aus Kunststoff, Gummi oder Leder.'],['Wirkung','Kein Gelenk, liegt sehr ruhig auf der Zunge.'],['Regel',OK]]},
  {n:'Kandare',b:'c',r:[['Form','Stange mit Hebeln & Kinnkette, darüber eine dünne Unterlegtrense.'],['Wirkung','Der Hebel verstärkt jede Bewegung der Hand. Nur für erfahrene Reiter.'],['Regel','In A & L nicht erlaubt, ab Klasse LM nach Wahl.']]}]},
 {k:'Sattel',v:V.sattel,b:sattel,alt:'Dressursattel auf dem Pferderücken',l:[
  {n:'Vorderzwiesel',p:[1014,366],r:[['Was','Der vordere Bogen über dem Widerrist.'],['Prüfen','Zwischen Sattel & Widerrist bleibt Luft, auch mit Reiter.']]},
  {n:'Sitzfläche',p:[912,404],r:[['Was','Hier sitzt der Reiter. Der tiefste Punkt liegt in der Mitte.'],['Prüfen','Der Sattel kippt nicht nach vorn oder hinten.']]},
  {n:'Hinterzwiesel',p:[800,372],r:[['Was','Der hintere, höhere Rand der Sitzfläche.'],['Prüfen','Hinter dem Gesäß bleibt etwa eine Handbreit Platz.']]},
  {n:'Sattelblatt',p:[930,560],r:[['Was','Liegt zwischen Bein & Pferd. Am Dressursattel ist es lang & gerade.'],['Prüfen','Es darf die Schulter des Pferdes nicht einengen.']]},
  {n:'Pausche',p:[1000,520],r:[['Was','Das Polster vor dem Knie.'],['Prüfen','Es stützt das Knie, klemmt es aber nicht fest.']]},
  {n:'Steigbügel',p:[932,748],r:[['Was','Er trägt den Fußballen, der Absatz federt tief.'],['Prüfen','Beide Riemen gleich lang. Beim Führen sind die Bügel hochgezogen.']]},
  {n:'Sattelgurt',p:[1003,748],r:[['Was','Er hält den Sattel, etwa eine Handbreit hinter dem Ellbogen.'],['Prüfen','Langsam gurten. Vor dem Aufsitzen & nach dem Anreiten nachgurten.']]},
  {n:'Schabracke',p:[808,640],r:[['Was','Die Decke unter dem Sattel nimmt den Schweiß auf.'],['Prüfen','Sauber, ohne Falten & am Widerrist hochgezogen.']]}]}]},
thSz:{t:[
 {k:'Rücken',v:V.ganz,b:()=>reiter('ruecken'),alt:'Reiter von der Seite: Ohr, Schulter, Hüfte & Absatz auf einer Linie',l:[
  {n:'Kopf',p:[900,-34],r:[['So','Aufrecht, der Blick geht über die Pferdeohren voraus.'],['Fehler','Auf den Hals des Pferdes schauen.'],['Das Pferd spürt','Schaust du hinunter, kippt dein Gewicht nach vorn.']]},
  {n:'Schulter',p:[900,112],r:[['So','Locker zurück & tief, beide gleich hoch.'],['Fehler','Hochgezogene Schultern.'],['Das Pferd spürt','Deine Spannung läuft über Arm & Zügel bis ins Maul.']]},
  {n:'Kreuz',p:[866,236],r:[['So','Gerade & beweglich, der untere Rücken schwingt mit.'],['Fehler','Hohlkreuz oder runder Rücken.'],['Das Pferd spürt','Schwingst du mit, kann auch sein Rücken schwingen.']]},
  {n:'Gesäß',p:[900,372],r:[['So','Beide Gesäßknochen sind gleich belastet, tief im Sattel.'],['Fehler','In der Hüfte einknicken & schief sitzen.'],['Das Pferd spürt','Es tritt dorthin, wo dein Gewicht sitzt.']]},
  {n:'Absatz',p:[900,722],r:[['So','Unter der Hüfte & der tiefste Punkt des Reiters.'],['Fehler','Fuß weit vorn (Stuhlsitz) oder weit hinten (Spaltsitz).'],['Das Pferd spürt','Nur mit ruhigem Bein versteht es deine Schenkelhilfe.']]}]},
 {k:'Hand',v:V.hand,b:()=>reiter('hand'),alt:'Gerade Linie vom Ellbogen über Hand & Zügel zum Pferdemaul',l:[
  {n:'Ellbogen',p:[930,262],r:[['So','Leicht gewinkelt, locker am Körper.'],['Fehler','Gestreckte Arme oder abstehende Ellbogen.'],['Das Pferd spürt','Der Ellbogen federt, so bleibt die Verbindung weich.']]},
  {n:'Handgelenk',p:[1064,300],r:[['So','Gerade & weich. Kleine Hilfen kommen von hier.'],['Fehler','Eingedrehte oder flache Hände.'],['Das Pferd spürt','Aus dem Handgelenk ist die Hilfe fein, aus dem Arm grob.']]},
  {n:'Faust',p:[1096,306],r:[['So','Aufrecht, geschlossen & getragen, der Daumen liegt oben wie ein Dach.'],['Fehler','Offene Finger oder Hände, die sich am Sattel abstützen.'],['Das Pferd spürt','Eine ruhige Faust hält die Verbindung gleichmäßig.']]},
  {n:'Zügel',p:[1350,380],r:[['So','Ellbogen, Hand & Pferdemaul bilden eine gerade Linie.'],['Fehler','Ziehen oder springende Zügel.'],['Das Pferd spürt','Jedes Nachgeben ist ein Lob, jedes Rucken tut weh.']]}]},
 {k:'Bein',v:V.bein,b:()=>reiter('bein'),alt:'Bein des Reiters am Gurt & verwahrend dahinter',l:[
  {n:'Oberschenkel',p:[968,432],r:[['So','Flach & lang am Sattel, aus der Hüfte locker.'],['Fehler','Klemmen.'],['Das Pferd spürt','Klemmst du, hebt es dich aus dem Sattel & es wird fest.']]},
  {n:'Knie',p:[1062,520],r:[['So','Tief & flach am Sattel, ohne Druck.'],['Fehler','Hochgezogenes oder abstehendes Knie.'],['Das Pferd spürt','Mit lockerem Knie kommt dein Unterschenkel ruhig an den Bauch.']]},
  {n:'Schenkel am Gurt',p:[968,640],r:[['So','Die Wade liegt am Gurt & treibt mit kurzem Druck.'],['Fehler','Bei jedem Schritt klopfen.'],['Das Pferd spürt','„Geh vorwärts.“ Klopfst du immer, hört es nicht mehr hin.']]},
  {n:'Schenkel dahinter',p:[886,628],r:[['So','Etwa eine Handbreit hinter dem Gurt: der verwahrende Schenkel.'],['Fehler','Zu weit zurück & den Absatz hochziehen.'],['Das Pferd spürt','„Bleib mit der Hinterhand hier.“']]},
  {n:'Absatz',p:[902,724],r:[['So','Er federt tief, der Fußballen ruht im Bügel.'],['Fehler','Hochgezogener Absatz.'],['Das Pferd spürt','Federt er, bleibt dein ganzes Bein ruhig.']]}]}]}};
const NOTE={thEq:'Regeln: Österreichische Turnierordnung (ÖTO) 2026, § 102. Es gilt immer die aktuelle Fassung auf oeps.at. Ausrüstung: eigene Zeichnung. Pferd: Goubaux & Barrier, 1892, gemeinfrei.',
 thSz:'Der Sitz & die Hilfengebung stehen bei R1 bis R6 auf dem Richterblatt. Reiter: eigene Zeichnung. Pferd: Goubaux & Barrier, 1892, gemeinfrei.'};
const S={thEq:{t:0,i:[0,0,0]},thSz:{t:0,i:[0,0,0]}};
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
 if(id==='thSz')l=mix(SF).slice(0,10).map(f=>({t:f[0],i:f[1],q:f[2],a:f[3],o:mix(f.slice(3,6)),w:f[6]}));
 else l=mix([3,3,4].flatMap((n,t)=>{const L=TH.thEq.t[t].l,N=L.map(y=>y.n);return mix(N.map((_,i)=>i)).slice(0,n).map(i=>({t,i,q:t===1?'Wie heißt dieses Gebiss?':'Wie heißt dieser Teil?',a:N[i],o:mix([N[i]].concat(mix(N.filter((_,k)=>k!==i)).slice(0,2)))}));}));
 S[id].g={l,n:0,ok:0,von:0,w:-1};}
const pfeil=(k,d)=>'<button type="button" class="sx-a sx-'+k+'"'+(k==='r'?' data-w="1" aria-label="Weiter"':' aria-label="Zurück"')+(d?' disabled':'')+'><svg viewBox="-12 -12 24 24" aria-hidden="true"><path'+(k==='l'?' transform="rotate(180)"':'')+' d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/></svg></button>';
const reiterLeiste=(id)=>'<div class="anaSeg blseg">'+TH[id].t.map((y,j)=>'<button type="button" data-t="'+j+'" aria-pressed="'+(j===S[id].t)+'">'+y.k+'</button>').join('')+'<button type="button" data-t="3" aria-pressed="'+(S[id].t===3)+'">Spiel</button></div>';
const ortIn=(p,vb)=>'left:'+((p[0]-vb[0])/vb[2]*100).toFixed(2)+'%;top:'+((p[1]-vb[1])/vb[3]*100).toFixed(2)+'%';
function spiel(id){
 const R=$(id),G=S[id].g,n=G.l.length;let h=reiterLeiste(id)+spKasten(n,G.ok,G.von);
 if(G.n>=n){R.innerHTML=h+spErgebnis(G.ok,n,'data-neu="1"');return;}
 const f=G.l[G.n],t=TH[id].t[f.t],x=t.l[f.i],vb=t.v.split(' ').map(Number),da=G.w>=0,gut=da&&f.o[G.w]===f.a;
 const warum=f.w||x.r[id==='thSz'&&!/^Du|^Dein|sagt/.test(f.q)?2:0][1];
 h+='<div class="azBild azFest'+(da?'':' frage')+'"><svg viewBox="'+t.v+'" role="img" aria-label="'+(t.bits?'Gebiss von vorn':t.alt)+'">'+(t.bits?GB[x.b]():t.b())+'</svg>'+(t.bits||(f.w&&!da)?'':'<span class="agd hier" style="'+ortIn(x.p,vb)+'"></span>')+'</div>'
  +'<div class="sx-q azF" aria-live="polite">'+(da?'<p class="azW"><strong>'+(gut?'Richtig.':'Leider falsch.')+'</strong> '+warum+'</p>':'<p>'+f.q+'</p>')+pfeil('l',true)+pfeil('r',!da)+'<span class="sx-n" data-n="'+(G.n+1)+' / '+n+'"></span></div>'
  +'<div class="azA sx-opts">'+f.o.map((o,j)=>{const ok=da&&o===f.a,bad=da&&j===G.w&&!ok;return '<button type="button" data-o="'+j+'"'+(ok?' class="ok"':bad?' class="bad"':'')+(da?' disabled':'')+'><span>'+o+'</span>'+(ok?'<b aria-label="richtig">✓</b>':bad?'<b aria-label="falsch">✕</b>':'')+'</button>';}).join('')+'</div>';
 R.innerHTML=h;}
const info=x=>'<p class="nm">'+x.n+'</p><dl>'+x.r.map(z=>'<dt>'+z[0]+'</dt><dd>'+z[1]+'</dd>').join('')+'</dl>';
function mal(id){
 if(S[id].t===3){if(!S[id].g)runde(id);spiel(id);return;}
 const R=$(id),s=S[id],T=TH[id].t,t=T[s.t],i=s.i[s.t],x=t.l[i],vb=t.v.split(' ').map(Number);
 const ort=y=>'left:'+((y.p[0]-vb[0])/vb[2]*100).toFixed(2)+'%;top:'+((y.p[1]-vb[1])/vb[3]*100).toFixed(2)+'%';
 const pkt=t.bits?'':t.l.map((y,j)=>'<span class="agd'+(j===i?' hier':'')+'" style="'+ort(y)+'"></span>').join('');
 R.innerHTML=reiterLeiste(id)
  +'<div class="azBild"><svg viewBox="'+t.v+'" role="img" aria-label="'+(t.bits?x.n:t.alt)+'">'+(t.bits?GB[x.b]():t.b())+'</svg>'+pkt+'</div>'
  +'<div class="azInfo" aria-live="polite">'+info(x)+'</div>'
  +'<div class="azListe'+(t.bits?' bits':'')+'">'+t.l.map((y,j)=>'<button type="button" data-i="'+j+'" aria-pressed="'+(j===i)+'">'+(t.bits?'<svg viewBox="16 70 398 232" aria-hidden="true">'+GB[y.b]()+'</svg>':'')+'<span>'+y.n+'</span></button>').join('')+'</div>'
  +'<p class="tline azNote">'+NOTE[id]+'</p>';
 const I=R.querySelector('.azInfo');if(R.offsetParent){let m=0;T.forEach(a=>a.l.forEach(y=>{I.innerHTML=info(y);m=Math.max(m,I.offsetHeight);}));I.innerHTML=info(x);I.style.minHeight=m+'px';}
}

window.azThema=function(id){const R=$(id);if(!R.dataset.on){R.dataset.on='1';R.addEventListener('click',e=>{const s=S[id],b=e.target.closest('button'),t=TH[id].t[s.t];
  if(s.t===3&&!(b&&b.dataset.t)){const G=s.g;if(!b||b.disabled)return;if(b.dataset.neu)runde(id);else if(b.dataset.w){G.n++;G.w=-1;}else if(b.dataset.o&&G.w<0){G.w=+b.dataset.o;G.von++;const f=G.l[G.n];if(f.o[G.w]===f.a)G.ok++;}else return;mal(id);return;}
  if(b){if(b.dataset.t){s.t=+b.dataset.t;if(s.t===3&&s.g&&s.g.n>=s.g.l.length)s.g=null;}else if(b.dataset.i)s.i[s.t]=+b.dataset.i;}
  else{const v=e.target.closest('.azBild');if(!v||t.bits)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(v.firstChild.getScreenCTM().inverse());let d=1e9,k=0;t.l.forEach((y,j)=>{const h=Math.hypot(y.p[0]-p.x,y.p[1]-p.y);if(h<d){d=h;k=j;}});s.i[s.t]=k;}
  mal(id);});}mal(id);};
})();
