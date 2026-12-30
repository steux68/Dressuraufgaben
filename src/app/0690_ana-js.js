
/* Anatomie-Galerie: Bilder mit pulsierenden Punkten, Lernen + Quiz, Deutsch/Englisch, Popup mit W/E-Tasten */
(function(){
const PS=[
['sk','Schädel','Skull',77,184,'Schützt das Gehirn. Die Augen sitzen seitlich – darum sieht das Pferd fast rundum.','Protects the brain. The eyes sit at the sides, so the horse sees almost all around.'],
['uk','Unterkiefer','Lower jaw (mandible)',171,171,'Zwischen Schneide- und Backenzähnen liegt die zahnlose Lade – dort liegt das Gebiss (die Trense).','The gap between front and cheek teeth (the bars) is where the bit rests.'],
['at','Atlas','Atlas (C1)',211,100,'Erster Halswirbel. Er trägt den Schädel und erlaubt das „Ja“-Nicken.','First neck vertebra. It carries the skull and allows nodding “yes”.'],
['hw','Halswirbel','Neck vertebrae',331,218,'Sieben Halswirbel, wie beim Menschen. Ein lockerer Hals gehört zur Losgelassenheit.','Seven, as in humans. A supple neck is part of “Losgelassenheit” (suppleness).'],
['wi','Widerrist','Withers',616,241,'Die hohen Dornfortsätze der vorderen Brustwirbel. Hier misst man das Stockmaß, hier sitzt der Sattel vorne.','The tall spines of the front thoracic vertebrae. Height is measured here; the saddle sits just behind.'],
['bw','Brustwirbel','Thoracic vertebrae',713,278,'18 Brustwirbel, an jedem hängt ein Rippenpaar. Unter dem Sattel liegen sie nur wenig beweglich.','18 vertebrae, each carrying a pair of ribs. Little movement beneath the saddle.'],
['ri','Rippen','Ribs',700,452,'18 Rippenpaare. Sie schützen Herz und Lunge. Der Gurt liegt hinter den Ellbogen um den Brustkorb.','18 pairs. They protect heart and lungs. The girth lies behind the elbows around the rib cage.'],
['lw','Lendenwirbel','Lumbar vertebrae',913,278,'Sechs Wirbel. Sie verbinden Rücken und Hinterhand; der Rücken muss hier schwingen.','Six vertebrae linking back and hindquarters; the back must swing here.'],
['kb','Kreuzbein','Sacrum',1074,271,'Fünf verwachsene Wirbel, fest mit dem Becken verbunden. Sie leiten die Schubkraft der Hinterhand nach vorn.','Five fused vertebrae joined to the pelvis. They pass the thrust of the hindquarters forward.'],
['be','Becken','Pelvis',1057,321,'Ansatz der Hinterhand und Hüftgelenk. Beim Reiten wichtig: die Hanken beugen.','Attachment of the hind limb and hip joint. Important for “Hankenbeugung” (hind-leg flexion).'],
['sw','Schweifwirbel','Tail vertebrae',1281,316,'Die Fortsetzung der Wirbelsäule im Schweif. Ein schwingender Schweif zeigt einen losgelassenen Rücken.','The continuation of the spine in the tail. A swinging tail shows a relaxed back.'],
['sb','Schulterblatt','Scapula',539,305,'Hängt nur mit Muskeln am Rumpf, das Pferd hat kein Schlüsselbein. Das macht die Schulter beweglich.','Held to the trunk by muscle only – horses have no collarbone. That makes the shoulder mobile.'],
['oa','Oberarmbein','Humerus',443,516,'Kurz und kräftig. Es verbindet Schulter und Ellbogen.','Short and strong. It links shoulder and elbow.'],
['eb','Ellbogen','Elbow (olecranon)',534,587,'Der Ellbogenhöcker liegt direkt vor dem Gurt.','The point of the elbow lies just in front of the girth.'],
['ua','Unterarm (Speiche)','Forearm (radius)',475,714,'Langer Knochen über dem „Vorderknie“. Er trägt den Großteil des Gewichts.','Long bone above the “knee”. It carries most of the weight.'],
['vk','Vorderknie (Vorderfußwurzel)','Knee (carpus)',467,825,'Entspricht dem Handgelenk des Menschen, ein Paket aus mehreren kleinen Knochen.','The equivalent of the human wrist, a package of several small bones.'],
['rb','Röhrbein','Cannon bone',461,895,'Ein einziger kräftiger Knochen: Das Pferd geht auf der Spitze des Mittelfingers.','One strong bone: the horse stands on the tip of its middle finger.'],
['fb','Fesselbein','Long pastern bone',631,977,'Liegt zwischen Fessel- und Krongelenk.','Lies between the fetlock joint and the pastern joint.'],
['kr','Kronbein','Short pastern bone',1183,1026,'Der kurze Knochen zwischen Fesselbein und Hufbein.','The short bone between long pastern and coffin bone.'],
['hu','Hufbein','Coffin bone',408,1044,'Liegt im Huf, vom Horn umschlossen.','Lies inside the hoof, surrounded by horn.'],
['ob','Oberschenkelbein','Femur',1097,445,'Der kräftigste Knochen des Pferdes. Seine Muskeln erzeugen die Schubkraft.','The strongest bone of the horse. Its muscles create the thrust.'],
['ks','Kniescheibe','Patella (kneecap)',1010,551,'Sitzt im Kniegelenk (Stifle). Sie kann einrasten, so kann das Pferd im Stehen dösen.','Sits in the stifle joint. It can lock, so the horse can doze standing up.'],
['sc','Schienbein','Tibia',1124,678,'Verbindet Knie und Sprunggelenk. Das Pferd hat es lang und schräg nach hinten.','Connects stifle and hock. Long and angled backwards in the horse.'],
['sg','Sprunggelenk','Hock',1198,778,'Das große Gelenk der Hinterhand, entspricht der Ferse des Menschen. Beim Beugen der Hanken federt es mit.','The big joint of the hind limb, like the human heel. It springs with the hind-leg flexion.'],
['hr','Hinteres Röhrbein','Hind cannon bone',1208,868,'Wie vorne ein einziger langer Knochen unter dem Sprunggelenk.','As in front, one long bone below the hock.']
];
const PE=[
['au','Auge','Eye',349,122,'Seitlich am Kopf: Das Pferd sieht fast rundum, direkt vor der Nase und hinter dem Schweif aber nicht.','On the side of the head: the horse sees almost all around, but not right in front of its nose or behind its tail.'],
['oh','Ohr','Ear',434,50,'Die Ohren zeigen, worauf das Pferd achtet. Nach hinten gelegt: Warnung oder Ärger.','The ears show what the horse is paying attention to. Laid back: warning or annoyance.'],
['st','Stirn','Forehead',303,112,'Zwischen Ohren und Augen. Hier sitzt der Stirnriemen der Trense.','Between the ears and the eyes. The browband of the bridle sits here.'],
['ge','Genick','Poll',468,82,'Das Gelenk zwischen Kopf und Hals. Beim Reiten soll es der höchste Punkt sein und nachgeben.','The joint between head and neck. When riding it should be the highest point and yield.'],
['nr','Nasenrücken','Bridge of the nose',240,158,'Der Verlauf von der Stirn zu den Nüstern. Hier liegt der Nasenriemen.','The line from the forehead to the nostrils. The noseband lies here.'],
['nu','Nüstern','Nostrils',200,214,'Das Pferd atmet nur durch die Nase. Weite, weiche Nüstern zeigen Ruhe.','The horse breathes only through its nose. Wide, soft nostrils show calm.'],
['ma','Maul','Muzzle',214,262,'Lippen und Kinn. Sehr fein und empfindlich, das Pferd tastet damit.','Lips and chin. Very fine and sensitive: the horse feels with them.'],
['ba','Backe','Cheek',365,190,'Hier liegt das Backenstück der Trense. Darunter die Ganasche.','The cheekpiece of the bridle lies here. Below it is the jowl.'],
['ka','Kehlgang','Throatlatch',382,232,'Die Stelle zwischen Unterkiefer und Hals. Der Kehlriemen darf nicht zu eng sitzen.','The area between the lower jaw and the neck. The throatlatch must not be too tight.'],
['mk','Mähne (Kamm)','Crest',548,126,'Der obere Halsrand. Bei gut aufgerichtetem Hals ist der Kamm leicht gewölbt.','The top edge of the neck. With a well-carried neck the crest is slightly arched.'],
['ha','Hals','Neck',445,205,'Eine tragende Brücke vom Kopf zum Rumpf. Ein lockerer Hals gehört zur Losgelassenheit.','A load-bearing bridge from head to body. A supple neck is part of “Losgelassenheit” (suppleness).'],
['wi','Widerrist','Withers',700,316,'Höchster Punkt des Rückens vor dem Sattel. Hier misst man das Stockmaß.','The highest point of the back in front of the saddle. The horse\'s height is measured here.'],
['rü','Rücken','Back',790,362,'Der Teil unter dem Sattel. Er soll schwingen und das Reitergewicht tragen.','The part under the saddle. It should swing and carry the rider\'s weight.'],
['le','Lende','Loin',905,345,'Die Verbindung von Rücken und Hinterhand. Eine kurze, kräftige Lende ist wichtig für die Schubkraft.','The link between back and hindquarters. A short, strong loin matters for pushing power.'],
['kr','Kruppe','Croup',1040,345,'Der höchste Teil der Hinterhand bis zum Schweifansatz. Kräftige Muskeln erzeugen den Schub.','The top of the hindquarters down to the dock. Strong muscles create the thrust.'],
['sa','Schweifansatz','Dock',1150,366,'Hier beginnt der Schweif. Ein schwingender Schweif zeigt einen losgelassenen Rücken.','Where the tail begins. A swinging tail shows a relaxed back.'],
['sh','Schweif','Tail',1207,555,'Der Schweif hilft gegen Fliegen und zeigt die Stimmung des Pferdes.','The tail helps against flies and shows the horse\'s mood.'],
['sl','Schulter','Shoulder',600,435,'Eine freie, weit ausgreifende Schulter bringt Raumgriff in den Gängen.','A free, far-reaching shoulder gives ground cover in the gaits.'],
['bu','Buggelenk','Point of shoulder',530,540,'Das Gelenk von Schulter und Oberarm, vorne an der Brust.','The joint of shoulder and upper arm, at the front of the chest.'],
['br','Brust','Chest',428,520,'Vorne zwischen den Vorderbeinen. Sie soll breit genug sein, aber nicht zu schwer.','At the front between the forelegs. It should be wide enough but not too heavy.'],
['ell','Ellbogen','Elbow',628,622,'Direkt vor dem Gurt. Der Gurt darf den Ellbogen nicht drücken.','Just in front of the girth. The girth must not press on the elbow.'],
['rp','Rippen (Rumpf)','Barrel',790,495,'Der Brustkorb: Platz für Herz und Lunge. Hier liegt der Sattelgurt.','The rib cage: room for heart and lungs. The girth lies here.'],
['bc','Bauch','Belly',760,667,'Die Unterseite des Rumpfes. Ein gut aufgezogener Bauch gibt dem Pferd Leichtigkeit.','The underside of the body. A well-tucked belly makes the horse look light.'],
['fl','Flanke','Flank',925,500,'Die weiche Stelle vor dem Hinterbein. Hier sieht man die Atmung.','The soft area in front of the hind leg. You can see the breathing here.'],
['hü','Hüfte (Hüfthöcker)','Point of hip',965,400,'Der Knochenhöcker seitlich an der Hinterhand, auch „Hüfthöcker“ genannt.','The bony point on the side of the hindquarters, also called the point of hip.'],
['os','Oberschenkel','Thigh',1070,565,'Der große Muskel der Hinterhand: die Kraftquelle für Schub und Tragen.','The big muscle of the hindquarters: the source of power for pushing and carrying.'],
['kn','Knie (hinten)','Stifle',985,618,'Entspricht dem Knie des Menschen, vorne am Hinterbein.','Like the human knee, at the front of the hind leg.'],
['sp','Sprunggelenk','Hock',1120,830,'Das große Gelenk der Hinterhand. Beim Beugen der Hanken federt es mit.','The big joint of the hind leg. It flexes and springs when the haunches bend.'],
['hr','Röhrbein (hinten)','Hind cannon',1125,914,'Wie vorne der lange Knochen unter dem Sprunggelenk, mit den Sehnen dahinter.','Like in front, the long bone below the hock, with the tendons behind it.'],
['hh','Hinterhuf','Hind hoof',1115,1074,'Der Huf trägt das Gewicht. Hufpflege und Hufschmied sind wichtig.','The hoof carries the weight. Hoof care and the farrier are important.'],
['va','Vorarm','Forearm',568,724,'Der Teil zwischen Ellbogen und Vorderknie, mit kräftigen Muskeln.','The part between elbow and knee, with strong muscles.'],
['vn','Vorderknie','Knee',570,832,'Das „Handgelenk“ des Pferdes, ein Paket mehrerer kleiner Knochen.','The horse\'s “wrist”, a package of several small bones.'],
['rv','Röhrbein (vorne)','Cannon',572,904,'Unterhalb des Knies. Hier verlaufen die Beugesehnen – bei Pferden oft Problemzone.','Below the knee. The flexor tendons run here – often a problem area in horses.'],
['fe','Fesselgelenk','Fetlock',575,980,'Das Gelenk über der Fessel. Es federt jeden Tritt ab.','The joint above the pastern. It absorbs every step.'],
['hv','Vorderhuf','Front hoof',545,1054,'Rund und fest. Der Huf wächst ständig nach und muss regelmäßig gepflegt werden.','Round and firm. The hoof keeps growing and needs regular care.']
];
/* Rückenlinie (x, y im 1420×1108-Bild) für die Klammern */
const TOP=[[600,180],[630,231],[660,284],[690,303],[720,323],[750,339],[780,341],[810,340],[840,332],[870,325],[900,311],[930,304],[960,303],[990,306],[1020,311],[1050,320],[1080,327],[1110,340],[1140,356]];
const ZONES=[['Widerrist',655,742,748,246],['Rücken',742,868,808,306],['Lende',868,990,934,236],['Kruppe',990,1138,1074,288]];
/* Kopf von vorn (Bild 1080×1648) und Auge (Bild 1300×1200): [id, de, en, x, y, Hinweis de, Hinweis en] */
const PK=[
['oh','Ohr','Ear',400,140,'Die Ohren drehen sich einzeln und zeigen, worauf das Pferd achtet. Nach hinten gelegt heißt: Vorsicht!','The ears turn independently and show what the horse is attending to. Ears pinned back mean: careful!'],
['sc','Stirnschopf','Forelock',530,350,'Die Haare zwischen den Ohren. Der Stirnriemen der Trense liegt davor.','The hair between the ears. The browband of the bridle sits in front of it.'],
['st','Stirn','Forehead',530,610,'Die breite Fläche zwischen den Augen. Sie zeigt die Mitte des Kopfes.','The broad area between the eyes. It marks the middle of the head.'],
['ab','Augenbogen','Brow ridge',300,520,'Der Knochenrand über dem Auge schützt es von oben.','The bony rim above the eye protects it from above.'],
['au','Auge','Eye',250,630,'Seitlich am Kopf: Das Pferd sieht fast rundum, direkt vor der Nase aber nicht.','On the side of the head: the horse sees almost all around, but not right in front of its nose.'],
['wa','Backe (Kaumuskel)','Cheek (masseter)',720,1130,'Der kräftige Kaumuskel. Beim Reiten sollte das Pferd im Genick nachgeben und kauen, ohne die Backen zu verspannen.','The strong chewing muscle. Ridden well, the horse yields at the poll and chews without tensing the cheeks.'],
['nr','Nasenrücken','Bridge of the nose',524,950,'Der Verlauf von der Stirn zu den Nüstern. Hier liegt der Nasenriemen.','The line from forehead to nostrils. The noseband lies here.'],
['nu','Nüstern','Nostrils',450,1430,'Das Pferd atmet nur durch die Nase. Weite, weiche Nüstern zeigen Ruhe.','The horse breathes only through the nose. Wide, soft nostrils show calm.'],
['mu','Maul','Muzzle',550,1560,'Lippen und Kinn. Sehr fein und empfindlich, das Pferd tastet damit.','Lips and chin. Very fine and sensitive: the horse feels with them.']
];
const PA=[
['ol','Oberlid','Upper lid',700,240,'Das obere Augenlid schützt das Auge. Es hat Wimpern.','The upper eyelid protects the eye. It carries lashes.'],
['wi','Wimpern','Eyelashes',1100,335,'Nur das Oberlid hat lange Wimpern. Sie schützen vor Staub und Stroh.','Only the upper lid has long lashes. They protect from dust and straw.'],
['ul','Unterlid','Lower lid',600,900,'Das untere Augenlid, fast ohne Wimpern.','The lower eyelid, almost without lashes.'],
['aw','Äußerer Augenwinkel','Outer corner (lateral canthus)',1030,470,'Der Winkel zur Schläfe hin, bei diesem Auge rechts im Bild.','The corner towards the temple, on the right in this picture.'],
['iw','Innerer Augenwinkel','Inner corner (medial canthus)',205,815,'Der Winkel zur Nase hin. Dort sitzen Tränenkanal und drittes Augenlid.','The corner towards the nose. Tear duct and third eyelid sit here.'],
['dl','Drittes Augenlid','Third eyelid (nictitating membrane)',285,765,'Die Nickhaut im inneren Augenwinkel. Sie wischt das Auge sauber und schützt es.','The membrane in the inner corner. It wipes and protects the eye.'],
['ir','Iris','Iris',720,790,'Die farbige Regenbogenhaut. Sie öffnet und schließt die Pupille wie eine Blende.','The coloured part. It opens and closes the pupil like an aperture.'],
['pu','Pupille','Pupil',720,610,'Beim Pferd liegend-oval, wie ein Rechteck mit runden Ecken. So sieht es besonders gut zur Seite und nach hinten.','In horses a horizontal oval. It gives a wide view to the sides and behind.'],
['tk','Traubenkörner','Corpora nigra',740,470,'Die dunklen Knötchen am oberen Pupillenrand. Sie beschatten das Auge wie ein kleiner Sonnenschirm.','The dark knobs on the upper pupil edge. They shade the eye like a small parasol.'],
['li','Hornhautrand','Limbus',990,600,'Hier geht die klare Hornhaut in die weiße Lederhaut über.','Where the clear cornea meets the white of the eye (sclera).']
];
const PU=[
['kf','Kronenfortsatz','Coronoid process',995,153,'Der vordere Fortsatz am Kieferast. Hier setzt ein Kaumuskel (Schläfenmuskel) an.','The front process of the jaw branch. A chewing muscle (temporalis) attaches here.'],
['gf','Gelenkfortsatz','Condyle',1056,256,'Das runde Ende, das mit dem Schädel das Kiefergelenk bildet. Beim Kauen gleitet es hin und her.','The rounded end that forms the jaw joint with the skull. It glides back and forth when chewing.'],
['bz','Backenzähne','Molar teeth',581,468,'Sechs Backenzähne pro Seite mahlen das Futter. Das Gebiss braucht regelmäßig Kontrolle durch den Zahnarzt.','Six molars on each side grind the feed. The teeth need regular checks by the equine dentist.'],
['kl','Kinnloch','Mental foramen',348,612,'Eine kleine Öffnung, durch die ein Nerv austritt. Darüber liegt beim Pferd die Lade, auf der das Gebiss ruht.','A small opening where a nerve leaves the bone. Above it lies the bar on which the bit rests.'],
['sz','Schneidezähne','Incisor teeth',149,575,'Sechs Schneidezähne vorn. An ihnen erkennt man das Alter des Pferdes.','Six incisors at the front. They show the horse\'s age.'],
['km','Ansatz des Kaumuskels','Attachment of the masseter',927,525,'Die breite Fläche am Kieferast, an der der kräftige Kaumuskel (Masseter) ansetzt.','The broad surface of the jaw branch where the strong chewing muscle (masseter) attaches.']
];
const PH=[
['kr','Kronrand','Coronary band',225,320,'Der Übergang von der Haut zum Horn. Von hier wächst die Hufwand nach. Wärme, Schwellung oder eine Wunde hier gleich dem Reitlehrer zeigen.','The line where skin meets horn. The hoof wall grows down from here. Heat, swelling or a wound here: show your riding instructor straight away.'],
['hw','Hufwand','Hoof wall',165,358,'Das feste Horn außen am Huf. Nur hier sitzen die Nägel des Beschlags. Das Horn wächst ständig nach, darum kommt der Hufschmied alle 6 bis 8 Wochen.','The hard horn on the outside. Only here do the nails of a shoe go. The horn keeps growing, so the farrier comes every 6 to 8 weeks.'],
['st','Strahl','Frog',640,225,'Der weiche, V-förmige Keil in der Hufmitte. Er federt, gibt Halt und muss sauber und trocken bleiben. Ein übler Geruch kann Strahlfäule bedeuten.','The soft V-shaped wedge in the middle. It cushions and grips, and must stay clean and dry. A bad smell can mean thrush.'],
['so','Sohle','Sole',590,300,'Die leicht gewölbte Hornplatte zwischen Wand und Strahl. Beim Auskratzen von den Trachten zur Zehe arbeiten und nicht stochern.','The slightly arched horn plate between wall and frog. Clean from the heels towards the toe and do not poke.'],
['tr','Tragrand','Bearing edge',548,262,'Die untere Kante der Hufwand. Beim unbeschlagenen Huf trägt sie das Gewicht, beim Beschlag liegt das Eisen darauf.','The lower edge of the hoof wall. On a bare hoof it carries the weight; with a shoe, the shoe rests on it.'],
['ta','Trachten & Ballen','Heels & bulbs',590,95,'Der hintere Teil des Hufs. Hier sammeln sich Schmutz und Feuchtigkeit. Beim Hufe-Auskratzen immer mitkontrollieren.','The back of the hoof. Dirt and moisture collect here. Always check it when picking out the hooves.'],
['sk','Strahlkissen','Digital cushion',1230,335,'Das elastische Polster hinten im Huf, über dem Strahl. Es dämpft den Aufprall bei jedem Schritt.','The elastic pad at the back of the hoof, above the frog. It absorbs the impact of every step.'],
['he','Hufeisen','Horseshoe',652,715,'Aus Eisen oder Stahl und vom Hufschmied angepasst. Es schützt die Hufwand vor Abrieb. Nicht jedes Pferd braucht Eisen: viele gehen gut barhuf.','Made of iron or steel and fitted by the farrier. It protects the hoof wall from wear. Not every horse needs shoes; many go well barefoot.'],
['nl','Nagellöcher','Nail holes',745,603,'Die Nägel gehen nur durch die Hufwand. Ein loses Eisen klappert oder verrutscht: nicht mehr reiten und den Hufschmied rufen.','The nails go through the hoof wall only. A loose shoe clatters or shifts: stop riding and call the farrier.']
];
const PI=[
['ss','Strahlstütze','Frog stay (central ridge)',541,158,'Der kräftige Mittelgrat des Strahls. Der Strahl trägt mit und federt den Tritt ab.','The strong central ridge of the frog. The frog helps carry weight and cushions each step.'],
['sf','Strahlfurchen','Frog grooves (collateral grooves)',470,239,'Die Furchen links und rechts vom Strahl. Hier setzen sich Schmutz und Feuchtigkeit fest. Beim Auskratzen immer mitreinigen.','The grooves either side of the frog. Dirt and moisture settle here. Always clean them when picking out.'],
['es','Eckstreben','Bars',739,370,'Zwei Hornleisten, die von den Trachten nach vorn neben dem Strahl laufen. Sie stützen die Trachten, wenn das Pferd den Huf belastet.','Two ridges of horn that run forward from the heels beside the frog. They support the heels under load.'],
['tw','Trachtenwinkel','Angle of the heel (inflection)',803,327,'Hier knickt die Hufwand nach innen und geht in die Eckstrebe über.','Here the hoof wall turns inwards and becomes the bar.'],
['wl','Weiße Linie','White line (sole edge)',376,927,'Der helle Streifen, an dem Wand und Sohle zusammenwachsen. Der Hufschmied setzt die Nägel in dieser Nähe, darum darf nur er sie einschlagen.','The pale band where wall and sole join. The farrier places the nails close to it, so only the farrier should drive them.'],
['sw','Übergang Sohle – Wand','Sole–wall junction',303,831,'Die Rinne rundum, wo Sohle und Hufwand zusammentreffen. Steinchen können sich hier einklemmen.','The groove all round where sole meets wall. Small stones can wedge in here.']
];
const PR=[
['sb','Saumband','Periople',147,266,'Ein weicher Hornsaum am Übergang von der Haut zur Hufwand. Er schützt den Kronrand.','A soft rim of horn where the skin meets the hoof wall. It protects the coronary band.'],
['ba','Ballen','Bulb of the heel',202,236,'Die weichen, gepolsterten Hinterkanten des Hufs. Sie sollen sauber, trocken und ohne Risse sein.','The soft padded rear of the hoof. It should be clean, dry and free of cracks.'],
['st','Strahl','Frog',274,324,'Der weiche V-förmige Keil in der Hufmitte. Er federt und gibt Halt. Er soll fest, aber nicht hart sein und nicht stinken.','The soft V-shaped wedge in the middle. It cushions and grips. It should be firm, not hard, and not smell bad.'],
['mf','Mittlere Strahlfurche','Central groove',367,326,'Die Furche in der Mitte des Strahls. Tiefe, übel riechende Spalten sind ein Alarmzeichen für Strahlfäule.','The groove down the middle of the frog. Deep, foul-smelling cracks are a warning sign of thrush.'],
['sf','Seitliche Strahlfurchen','Collateral grooves',451,397,'Die Furchen links und rechts neben dem Strahl. Hier sammeln sich Schmutz und Feuchtigkeit. Beim Auskratzen gründlich, aber behutsam reinigen.','The grooves either side of the frog. Dirt and moisture collect here. Clean them thoroughly but gently.'],
['tr','Trachte','Heel',531,340,'Das hintere Ende der Hufwand. Zu niedrige oder untergeschobene Trachten kann der Hufschmied korrigieren.','The rear end of the hoof wall. Low or underrun heels can be corrected by the farrier.'],
['es','Eckstrebe','Bar',509,389,'Die Hornleiste, die von der Trachte nach vorn neben dem Strahl läuft. Sie stützt die Trachte, wenn das Pferd den Huf belastet.','The ridge of horn that runs forward from the heel beside the frog. It supports the heel under load.'],
['sg','Steingallenstelle','Seat of corn',523,430,'Die Stelle zwischen Eckstrebe und Wand. Hier entsteht die Steingalle, eine schmerzhafte Quetschung, bei der das Pferd plötzlich lahmen kann.','The spot between bar and wall. A corn, a painful bruise, forms here and can make the horse suddenly lame.'],
['aw','Äußere Wandschicht','Pigmented outer wall',573,465,'Die äußere, oft dunkle Hornschicht der Wand. Sie schützt den Huf vor Nässe und Austrocknen.','The outer, often dark horn layer of the wall. It protects the hoof from wet and from drying out.'],
['iw','Innere Wandschicht','Inner wall layer',543,568,'Die helle, nicht gefärbte Schicht innen an der Wand, direkt neben der Weißen Linie.','The pale, unpigmented layer on the inside of the wall, right next to the white line.'],
['wl','Weiße Linie','White line',510,609,'Der helle Streifen zwischen Wand und Sohle. Der Hufschmied setzt die Nägel in dieser Nähe. Darum darf nur er sie einschlagen.','The pale band between wall and sole. The farrier drives the nails close to it, so only the farrier should do it.'],
['ss','Strahlspitze','Apex of the frog',328,622,'Die vordere Spitze des V-förmigen Strahls. Sie zeigt zur Zehe.','The front tip of the V-shaped frog. It points towards the toe.'],
['so','Sohle','Sole',367,731,'Die Hornplatte zwischen Wand und Strahl. Sie ist leicht nach innen gewölbt, damit das Pferd nicht auf der Sohle steht.','The plate of horn between wall and frog. It is slightly arched so the horse does not stand on the sole.'],
['ze','Zehe','Toe',295,836,'Der vordere Teil des Hufs. Hier ist die Wand am dicksten. Beim Abfußen stößt das Pferd über die Zehe ab.','The front of the hoof. The wall is thickest here. The horse pushes off over the toe.'],
['sw','Seitenwand','Quarter',97,582,'Der seitliche Teil der Hufwand zwischen Zehe und Trachte.','The side of the hoof wall between toe and heel.']
];
const PG=[
['nv','Nervenstrang','Nerve',167,377,'Der helle, kräftige Strang an der Rückseite der Fessel ist ein Nerv. Er leitet das Gefühl aus dem Huf. Der Tierarzt kann ihn betäuben, um herauszufinden, ob die Lahmheit vom Huf kommt.','The pale, strong cord on the back of the pastern is a nerve. It carries feeling from the hoof. The vet can numb it to find out whether lameness comes from the hoof.'],
['vn','Vene','Vein',271,595,'Das dunkelblaue Gefäß neben dem Nerv. Venen führen das Blut aus dem Huf zurück.','The dark blue vessel beside the nerve. Veins carry blood back from the hoof.'],
['ae','Feine Äste','Fine branches',573,987,'Viele feine Äste von Gefäßen und Nerven laufen in den Huf. Darum ist der Huf gut durchblutet: Wärme und ein starker Puls an der Fessel sind ein Warnzeichen.','Many fine branches of vessels and nerves run into the hoof. That is why the hoof has a good blood supply: heat and a strong pulse at the fetlock are a warning sign.'],
['kr','Kronrand','Coronary band',731,940,'Hier treffen Haut und Horn zusammen. Die Gefäße enden dicht darunter und versorgen das nachwachsende Horn.','Here skin meets horn. The vessels end just below and feed the growing horn.'],
['ba','Ballen','Heel bulb',113,671,'Das weiche Polster hinten am Huf unter der Fessel. Gefäße und Nerven liegen hier gut geschützt.','The soft pad at the back of the hoof below the pastern. Vessels and nerves are well protected here.'],
['le','Empfindliche Schicht','Sensitive tissue',610,1130,'Die gut durchblutete, empfindliche Schicht unter dem Horn. Sie lässt das Horn wachsen. Wird sie zu stark belastet, entzündet sie sich, zum Beispiel bei Hufrehe.','The well-supplied, sensitive layer beneath the horn. It makes the horn grow. If overloaded, it becomes inflamed, for example in laminitis.'],
['hw','Hornwand im Schnitt','Hoof wall, cut',897,1176,'Die Wand an der Zehe, längs aufgeschnitten. Das Horn ist selbst unempfindlich, deshalb spürt das Pferd die Nägel nur, wenn sie zu tief sitzen.','The toe wall, cut lengthways. Horn itself has no feeling, so the horse feels the nails only if they go too deep.']
];
const PZ=[
['of','Oberschenkelknochen','Femur (E)',1036,343,'Der kräftigste Knochen des Pferdes. Er liegt so tief unter der Muskulatur, dass ihn viele Reiter kaum kennen.','The strongest bone of the horse. It lies so deep under the muscles that many riders hardly know it.'],
['ks','Kniescheibe & Kniegelenk','Stifle joint & patella (F)',1115,501,'Das Kniegelenk liegt beim Pferd weit vorn oben in der Flanke. Davor sitzt die Kniescheibe. Sie kann einrasten, damit das Pferd im Stehen ruht.','The stifle lies far forward and high in the flank. The kneecap sits in front of it. It can lock so the horse rests while standing.'],
['sc','Schienbein','Tibia (G)',998,707,'Der lange Knochen zwischen Kniegelenk und Sprunggelenk.','The long bone between stifle and hock.'],
['wb','Wadenbein','Fibula (H)',1018,572,'Beim Pferd nur ein dünner Rest neben dem Schienbein.','In the horse only a thin remnant beside the tibia.'],
['sp','Sprunggelenk','Hock (I)',939,848,'Die „Ferse“ des Pferdes, weit oben am Bein. Sie federt und schiebt kräftig ab. Viele Lahmheiten der Hinterhand kommen von hier.','The horse\'s heel, high up the leg. It springs and pushes strongly. Many hind-leg lamenesses start here.'],
['rb','Röhrbein','Cannon bone (K)',944,958,'Der lange, glatte Knochen unter dem Sprunggelenk.','The long smooth bone below the hock.'],
['gb','Griffelbein','Splint bone (L)',900,911,'Der schmale Knochen, der seitlich am Röhrbein anliegt. Eine Verdickung heißt „Überbein“.','The slim bone that lies against the cannon bone. A swelling there is called a splint.'],
['gl','Gleichbeine','Sesamoids (M)',924,1153,'Zwei kleine Knochen hinten am Fesselgelenk. Sie führen die Sehnen und fangen Druck ab.','Two small bones at the back of the fetlock. They guide the tendons and take pressure.'],
['fb','Fesselbein','Long pastern (O)',976,1148,'Der Knochen zwischen Fesselgelenk und Kronbein.','The bone between fetlock joint and short pastern.'],
['kb','Kronbein','Short pastern (Q)',987,1192,'Der kurze Knochen zwischen Fesselbein und Hufbein.','The short bone between long pastern and coffin bone.'],
['hb','Hufbein','Coffin bone (P)',1058,1211,'Der Knochen im Huf, ganz vom Horn umgeben. Er trägt das Gewicht des Pferdes mit.','The bone inside the hoof, completely enclosed by horn. It helps carry the horse\'s weight.']
];
const PF=[
['kn','Vorderfußwurzelgelenk','Knee (carpus)',462,247,'Das „Knie“ des Vorderbeins. Es ist eigentlich das Handgelenk des Pferdes und besteht aus mehreren kleinen Knochen.','The “knee” of the foreleg. It is really the horse\'s wrist and is made of several small bones.'],
['gr','Griffelbein','Splint bone',430,379,'Der schmale Knochen, der seitlich am Röhrbein anliegt. Eine Verdickung heißt „Überbein“.','The slim bone beside the cannon bone. A swelling there is called a splint.'],
['rb','Röhrbein','Cannon bone',484,484,'Der lange, glatte Knochen zwischen Knie und Fessel. Auf ihm liegen die Beugesehnen.','The long smooth bone between knee and fetlock. The flexor tendons run behind it.'],
['gb','Gleichbeine','Sesamoids',412,674,'Zwei kleine Knochen hinten am Fesselgelenk. Sie führen die Sehnen und fangen Druck ab.','Two small bones at the back of the fetlock. They guide the tendons and take pressure.'],
['fg','Fesselgelenk (normal)','Fetlock joint (normal)',462,656,'Hier steht das Gelenk gerade über der Fessel. Das Bein trägt gleichmäßig und die Sehnen werden nicht überdehnt.','The joint sits straight above the pastern. The leg carries evenly and the tendons are not overstretched.'],
['fb','Fesselbein','Long pastern bone',511,770,'Der Knochen zwischen Fesselgelenk und Kronbein. Seine Neigung entscheidet, wie weich der Tritt wird.','The bone between fetlock joint and short pastern. Its angle decides how soft the stride is.'],
['kb','Kronbein','Short pastern bone',544,823,'Der kurze Knochen zwischen Fesselbein und Hufbein.','The short bone between long pastern and coffin bone.'],
['hb','Hufbein','Coffin bone',577,894,'Der Knochen im Huf, ganz vom Horn umgeben.','The bone inside the hoof, entirely enclosed by horn.'],
['ue','Überköten','Over-shot fetlock',1228,669,'Das Fesselgelenk kippt nach vorn (überkötet), das Bein steht „über“ der Fessel. Das belastet Gelenk und Sehnen. Sag dem Reitlehrer Bescheid, wenn du so etwas siehst.','The fetlock joint is pushed forward, the leg stands “over” the pastern. This strains joint and tendons. Tell your riding instructor if you see this.']
];
const PX=[
['hh','Hornhaut','Cornea',746,54,'Die klare, gewölbte Vorderseite des Auges. Sie lässt das Licht herein und schützt das Auge. Kratzer und Trübungen hier sind schmerzhaft: sofort dem Reitlehrer zeigen.','The clear, curved front of the eye. It lets light in and protects the eye. Scratches and clouding here are painful: show your riding instructor at once.'],
['vk','Vordere Augenkammer','Anterior chamber',675,112,'Der Raum hinter der Hornhaut. Er ist mit klarem Kammerwasser gefüllt.','The space behind the cornea. It is filled with clear aqueous fluid.'],
['ir','Regenbogenhaut (Iris)','Iris',545,166,'Die Blende des Auges. Sie macht die Pupille weiter oder enger. Beim Menschen ist die Pupille rund, beim Pferd liegend-oval.','The aperture of the eye. It makes the pupil wider or narrower. In humans the pupil is round, in horses a horizontal oval.'],
['li','Linse','Lens',672,254,'Die klare Linse bündelt das Licht auf der Netzhaut, ähnlich wie bei einer Kamera.','The clear lens focuses light onto the retina, much like a camera.'],
['zk','Ziliarkörper','Ciliary body',340,257,'Ein Muskelring um die Linse. Er steuert die Linse und bildet das Kammerwasser.','A ring of muscle around the lens. It controls the lens and makes the aqueous fluid.'],
['gk','Glaskörper','Vitreous body',507,578,'Die klare Gelmasse im Augeninneren. Sie gibt dem Auge seine runde Form.','The clear gel inside the eye. It gives the eye its round shape.'],
['ld','Lederhaut','Sclera',90,537,'Die feste, weiße Außenhaut des Augapfels. Beim Pferd sieht man sie normalerweise kaum. Zeigt es viel Weiß, ist das Pferd oft erschrocken.','The tough white outer coat of the eyeball. In horses it is normally barely visible. If a horse shows a lot of white, it is often frightened.'],
['nh','Netzhaut & Aderhaut','Retina and choroid',1170,709,'Die Netzhaut fängt das Licht auf und gibt es als Signal weiter. Die Aderhaut darunter versorgt sie mit Blut.','The retina catches the light and passes it on as a signal. The choroid beneath supplies it with blood.'],
['bf','Blinder Fleck','Blind spot (optic disc)',627,1078,'Hier verlassen die Nervenfasern das Auge. An dieser Stelle gibt es keine Lichtsinneszellen, man sieht dort nichts.','Here the nerve fibres leave the eye. There are no light-sensing cells at this spot, so nothing is seen there.'],
['sn','Sehnerv','Optic nerve',373,1164,'Das Kabel zum Gehirn. Es leitet das Bild vom Auge weiter.','The cable to the brain. It carries the image from the eye.']
];
const PO=[
['sn','Sehnerv','Optic nerve',250,340,'Das Kabel zum Gehirn. Es trägt das Bild vom Auge ins Gehirn.','The cable to the brain. It carries the picture from the eye to the brain.'],
['ld','Lederhaut','Sclera',590,690,'Die feste, weiße Außenhaut des Augapfels. Sie hält das Auge in Form.','The tough white outer coat of the eyeball. It keeps the eye in shape.'],
['ah','Aderhaut','Choroid',634,690,'Die Schicht unter der Lederhaut. Sie ist voller Blutgefäße und versorgt die Netzhaut.','The layer beneath the sclera. It is full of blood vessels and feeds the retina.'],
['nh','Netzhaut','Retina',673,693,'Die innerste Schicht. Sie fängt das Licht auf und macht daraus Signale für das Gehirn.','The innermost layer. It catches the light and turns it into signals for the brain.'],
['hh','Hornhaut','Cornea',993,470,'Die klare, gewölbte Vorderseite des Auges. Kratzer und Trübungen hier sind schmerzhaft: sofort dem Reitlehrer zeigen.','The clear, curved front of the eye. Scratches and clouding here are painful: show your riding instructor at once.'],
['ir','Regenbogenhaut (Iris)','Iris',939,403,'Die Blende des Auges. Sie macht die Pupille weiter oder enger. Beim Pferd ist die Pupille ein liegendes Oval.','The aperture of the eye. It makes the pupil wider or narrower. In the horse the pupil is a horizontal oval.'],
['li','Linse','Crystalline lens',849,469,'Die klare Linse bündelt das Licht auf der Netzhaut, ähnlich wie bei einer Kamera.','The clear lens focuses light onto the retina, much like a camera.'],
['gk','Glaskörper','Vitreous body',665,435,'Die klare Gelmasse im Augeninneren. Sie füllt den größten Teil des Auges und gibt ihm seine runde Form.','The clear gel inside the eye. It fills most of the eye and gives it its round shape.'],
['vk','Augenkammern','Chambers of the eye',927,487,'Die Räume zwischen Hornhaut, Iris und Linse. Sie sind mit klarem Kammerwasser gefüllt.','The spaces between cornea, iris and lens. They are filled with clear aqueous fluid.'],
['zk','Ziliarkörper','Ciliary body',824,699,'Ein Ring um die Linse. Er hält die Linse und bildet das Kammerwasser.','A ring around the lens. It holds the lens and makes the aqueous fluid.'],
['lp','Lidplatte (Tarsus)','Tarsus (lid plate)',990,326,'Die feste Platte im Augenlid. Sie gibt dem Lid seine Form.','The firm plate inside the eyelid. It gives the lid its shape.'],
['lh','Lidhaut','Skin of the eyelid',925,122,'Die dünne Haut außen am Augenlid.','The thin skin on the outside of the eyelid.'],
['le','Lidheber','Elevator of the upper eyelid',374,246,'Der Muskel, der das obere Augenlid hebt.','The muscle that lifts the upper eyelid.'],
['om','Oberer gerader Augenmuskel','Superior rectus muscle',216,276,'Einer der Muskeln, die den Augapfel bewegen. Er dreht das Auge nach oben.','One of the muscles that move the eyeball. It turns the eye upward.'],
['um','Unterer gerader Augenmuskel','Inferior rectus muscle',362,533,'Ein Augenmuskel, der das Auge nach unten dreht.','An eye muscle that turns the eye downward.'],
['oh','Hülle der Augenhöhle','Fibrous sheath of the orbit',420,618,'Eine feste Bindegewebshülle. Sie polstert und hält den Augapfel in der Augenhöhle.','A firm sheath of connective tissue. It cushions and holds the eyeball in the orbit.'],
['lk','Linsenkapsel','Lens capsule',885,540,'Die dünne, klare Hülle um die Linse.','The thin, clear envelope around the lens.'],
['zf','Ansatz der Ziliarfortsätze','Ciliary processes',852,618,'Hier sitzen die feinen Fortsätze des Ziliarkörpers an der Linse an. Sie halten die Linse in ihrer Lage.','Here the fine processes of the ciliary body attach to the lens. They hold the lens in place.'],
['bh','Bindehaut','Conjunctiva',905,232,'Die dünne, feuchte Haut innen im Lid. Sie überzieht auch den vorderen Augapfel. Ist sie gerötet, ist das Auge gereizt oder entzündet.','The thin, moist lining inside the lid. It also covers the front of the eyeball. If it is red, the eye is irritated or inflamed.'],
['fl','Faserhaut des Lides','Fibrous layer of the eyelid',945,262,'Eine feste Bindegewebsschicht im Lid. Sie gibt dem Lid Halt.','A firm layer of connective tissue in the lid. It gives the lid support.'],
['rm','Ringmuskel des Lides','Orbicularis muscle',880,100,'Der Muskel, der das Auge schließt. Er läuft ringförmig um die Lidspalte.','The muscle that closes the eye. It runs in a ring around the eye opening.'],
['hm','Hinterer gerader Augenmuskel','Posterior rectus muscle',315,300,'Ein weiterer Muskel, der den Augapfel bewegt und ihn in der Augenhöhle führt.','Another muscle that moves the eyeball and guides it in the orbit.']
];
const SETS=[
 {k:'ab',g:'Das Auge im Längsschnitt. Du siehst, wie der Augapfel von innen gebaut ist, dazu die Lider und die Muskeln, die ihn bewegen.',gE:'The eye in section. You see how the eyeball is built inside, plus the eyelids and the muscles that move it.',src:'Ballou, A Compend of Equine Anatomy and Physiology, S. 164, Fig. 26 "Theoretical section of the horse\'s eye" (Biodiversity Heritage Library über Wikimedia Commons; gemeinfrei)',srcE:'Ballou, A Compend of Equine Anatomy and Physiology, p. 164, Fig. 26 "Theoretical section of the horse\'s eye" (Biodiversity Heritage Library via Wikimedia Commons; public domain)',de:'Auge im Längsschnitt',en:'Eye in section',img:'img/auge_ballou.jpg',W:1200,H:893,P:PO,pos:'center 50%',
  alt:'Längsschnitt durch das Pferdeauge mit Lidern und Augenmuskeln',altE:'Section through the horse eye with eyelids and eye muscles',cap:'Das Pferdeauge im Längsschnitt (Ballou, Fig. 26). Die Buchstaben der alten Tafel (a–z) sind hier in Punkte mit deutschen Namen übersetzt.',capE:'The horse eye in section (Ballou, Fig. 26). The old plate\'s lettered legend (a–z) is turned into points with names.'},
 {k:'sk',g:'Das Skelett trägt das ganze Pferd: Wirbelsäule, Rippenkorb, Schulter, Becken und vier lange Beine. Wer die Knochen kennt, versteht, warum ein Pferd sich so bewegt, wie es sich bewegt.',gE:'The skeleton carries the whole horse: spine, rib cage, shoulder, pelvis and four long legs. Knowing the bones explains how a horse moves.',src:'Moll & Gayot, La connaissance générale du cheval, 1861, Fig. 1 (Wikimedia Commons; gemeinfrei), bearbeitet',srcE:'Moll & Gayot, La connaissance générale du cheval, 1861, Fig. 1 (Wikimedia Commons; public domain), edited',de:'Skelett',en:'Skeleton',img:'img/skelett.jpg',W:1420,H:1108,P:PS,pos:'center 40%',
  alt:'Skelett des Pferdes, Seitenansicht',altE:'Horse skeleton, side view',cap:'Skelett des Pferdes, Seitenansicht.',capE:'Horse skeleton, side view.'},
 {k:'ex',g:'Die Außenansicht zeigt die Körperteile, die im Reitunterricht und in der Richtersprache benannt werden: Widerrist, Rücken, Lende, Kruppe und die Gliedmaßen.',gE:'The outside view shows the body parts named in lessons and by judges: withers, back, loin, croup and the limbs.',src:'Moll & Gayot, La connaissance générale du cheval, 1861, Fig. 7 (Wikimedia Commons; gemeinfrei), bearbeitet',srcE:'Moll & Gayot, La connaissance générale du cheval, 1861, Fig. 7 (Wikimedia Commons; public domain), edited',de:'Äußeres',en:'Exterior',img:'img/exterieur.jpg',W:1420,H:1108,P:PE,pos:'center 45%',br:true,
  alt:'Pferd von außen, Seitenansicht',altE:'Horse exterior, side view',cap:'Das Pferd von außen mit seinen Körperteilen.',capE:'The horse from the outside with its parts.'},
 {k:'hz',g:'Die Knochen des Hinterbeins als klare Zeichnung, von hinten und von der Seite. Die Buchstaben im Bild gehören zur Legende des Buches, in den Punkten stehen sie in Klammern.',gE:'The bones of the hind leg as a clear drawing, from behind and from the side. The letters in the picture belong to the book legend; in the points they are given in brackets.',src:'Meysey-Thompson, The Horse, its origin and development combined with stable practice, S. 155, Plate III (Biodiversity Heritage Library; gemeinfrei)',srcE:'Meysey-Thompson, The Horse, its origin and development combined with stable practice, p. 155, Plate III (Biodiversity Heritage Library; public domain)',de:'Hinterbein (Zeichnung)',en:'Hind leg (drawing)',img:'img/hinterbein_plate3.jpg',W:1200,H:1334,P:PZ,pos:'center 50%',
  alt:'Knochen des Hinterbeins, Zeichnung, von hinten und von der Seite',altE:'Bones of the hind leg, drawing, from behind and from the side',cap:'Die Knochen des Hinterbeins, Plate III aus Meysey-Thompson. Namen nach der Buchlegende, übersetzt. Punkte nur an der Seitenansicht (rechts).',capE:'The bones of the hind leg, Plate III from Meysey-Thompson. Names after the book legend, translated. Points only on the side view (right).'},
 {k:'ko',g:'Von vorn sieht man, wie weit die Augen seitlich sitzen. Darum sieht das Pferd fast rundherum, hat aber direkt vor der Nase einen toten Winkel.',gE:'From the front you see how far to the sides the eyes sit. A horse sees almost all round, but has a blind spot right in front of its nose.',src:'noch zu klären',srcE:'to be confirmed',de:'Kopf von vorn',en:'Head, front',img:'img/kopf.jpg',W:1080,H:1648,P:PK,pos:'center 22%',
  alt:'Pferdekopf von vorn',altE:'Horse head, front view',cap:'Der Kopf von vorn. Zeichnung aus einem alten Anatomiebuch (Quelle noch zu klären).',capE:'The head from the front. Drawing from an old anatomy book (source to be confirmed).'},
 {k:'uk',g:'Der Unterkiefer trägt die unteren Zähne und ist über das Kiefergelenk beweglich. Auf der zahnlosen Lade zwischen Schneide- und Backenzähnen liegt beim Reiten das Gebiss.',gE:'The lower jaw carries the lower teeth and moves at the jaw joint. The bit rests on the toothless bar between incisors and molars.',src:'Axe, The Horse, London: Gresham, 1906, Abb. 290 (Internet Archive / NCSU Libraries über Flickr Commons; No known copyright restrictions)',srcE:'Axe, The Horse, London: Gresham, 1906, Fig. 290 (Internet Archive / NCSU Libraries via Flickr Commons; no known copyright restrictions)',de:'Unterkiefer',en:'Lower jaw',img:'img/unterkiefer.jpg',W:1400,H:848,P:PU,pos:'center 50%',
  alt:'Unterkiefer des Pferdes von innen',altE:'Horse lower jaw, inner side',cap:'Unterkiefer von innen. Foto aus Axe, The Horse (1906), Abb. 290; Begriffe nach der Bildlegende, übersetzt.',capE:'Lower jaw, inner side. Photo from Axe, The Horse (1906), Fig. 290; terms after the figure legend, translated.'},
 {k:'hf',g:'Der Huf ist das Wichtigste am Pferd, das ein Reiter täglich pflegt: auskratzen, ansehen, fühlen. Wer Wand, Sohle und Strahl kennt, erkennt Probleme früh und versteht den Hufschmied.',gE:'The hoof is what a rider looks after every day: pick it out, look, feel. Knowing wall, sole and frog helps you spot problems early and understand the farrier.',src:'J. Barlow (Stecher), Farriery, Pl. 22, Bd. III, London: G. Kearsley, 1802; Wellcome Collection 570118i; Public Domain Mark',srcE:'J. Barlow (engraver), Farriery, Pl. 22, vol. III, London: G. Kearsley, 1802; Wellcome Collection 570118i; Public Domain Mark',de:'Huf & Beschlag',en:'Hoof & shoeing',img:'img/huf.jpg',W:1400,H:1102,P:PH,pos:'center 40%',
  alt:'Huf von der Seite und von unten, Hufeisen',altE:'Hoof from the side and below, horseshoes',cap:'Der Huf von der Seite und von unten, dazu Hufeisen. Kupferstich von 1802 (Barlow), die Eisenformen sind historisch; Begriffe übersetzt.',capE:'The hoof from the side and below, with horseshoes. Engraving of 1802 (Barlow); the shoe shapes are historical; terms translated.'},
 {k:'hr',g:'Ein echter Huf von unten, so wie ihn der Hufschmied beim Ausschneiden sieht. Wer Strahl, Sohle, Eckstreben und Weiße Linie erkennt, sieht beim täglichen Auskratzen sofort, wenn etwas nicht stimmt.',gE:'A real hoof from below, as the farrier sees it when trimming. Knowing frog, sole, bars and white line shows you straight away when something is wrong while picking out.',src:'Foto: Alex brollo, „Hoof quoted.jpg“, 2005, Wikimedia Commons, CC BY-SA 3.0 (auch GFDL), unverändert; Zahlen und Linien stammen vom Original',srcE:'Photo: Alex brollo, “Hoof quoted.jpg”, 2005, Wikimedia Commons, CC BY-SA 3.0 (also GFDL), unchanged; numbers and lines are from the original',de:'Huf von unten',en:'Hoof from below',img:'img/huf_unten.jpg',W:738,H:981,P:PR,pos:'center 45%',
  alt:'Huf von unten, Foto mit Beschriftungen',altE:'Hoof from below, photo with labels',cap:'Der Huf von unten (Foto: Alex brollo, Wikimedia Commons, CC BY-SA 3.0). Die Zahlen im Bild gehören zum Original, die gelben Punkte sind von uns.',capE:'The hoof from below (photo: Alex brollo, Wikimedia Commons, CC BY-SA 3.0). The numbers in the picture belong to the original; the yellow dots are ours.'},
 {k:'hg',g:'Der Huf von der Seite, aufgeschnitten, mit Nerven und Blutgefäßen. Wer weiß, wo sie liegen, versteht, warum ein heißer Huf oder ein starker Puls an der Fessel ein Warnzeichen ist.',gE:'The hoof from the side, cut open, with nerves and blood vessels. Knowing where they run explains why a hot hoof or a strong pulse at the fetlock is a warning sign. (Draft: labels still to be checked.)',src:'Rich, Artistic Horse-Shoeing, Akron: Commercial Printing Co., 1907 (Library of Congress / Sloan Foundation über Flickr Commons; No known copyright restrictions)',srcE:'Rich, Artistic Horse-Shoeing, Akron: Commercial Printing Co., 1907 (Library of Congress / Sloan Foundation via Flickr Commons; no known copyright restrictions)',de:'Nerven & Gefäße im Huf',en:'Nerves & vessels in the hoof',img:'img/huf_gefaesse.jpg',W:1000,H:1326,P:PG,pos:'center 50%',
  alt:'Fessel und Huf im Längsschnitt mit Nerven und Gefäßen',altE:'Pastern and hoof in section with nerves and vessels',cap:'Fessel und Huf aufgeschnitten. Stich aus Rich (1907). Die Buchstaben im Bild sind ohne die Legende des Buches nicht erklärt; die Punkte sind unsere Deutung nach dem Bild und müssen noch geprüft werden.',capE:'Pastern and hoof cut open. Plate from Rich (1907). The letters in the picture are not explained without the book legend; the dots are our reading of the picture and still need checking.'},
 {k:'fe',g:'Die Fessel von der Seite, normal (links) und überkötet (rechts), jeweils mit Haut und mit Knochen. So sieht man, wie sich die Stellung des Fesselgelenks auf Knochen und Sehnen auswirkt.',gE:'The fetlock from the side, normal (left) and over-shot (right), each with skin and with bones. It shows how the position of the fetlock joint affects bones and tendons.',src:'Richardson, The New Book of the Horse, 1911, Pl. 28, Zeichnung: Terzi (Biodiversity Heritage Library / Webster Family Library über Flickr; gemeinfrei)',srcE:'Richardson, The New Book of the Horse, 1911, Pl. 28, drawing: Terzi (Biodiversity Heritage Library / Webster Family Library via Flickr; public domain)',de:'Die Fessel',en:'The fetlock',img:'img/fessel.jpg',W:1400,H:1030,P:PF,pos:'center 50%',
  alt:'Fessel normal und überkötet, mit Knochen',altE:'Fetlock normal and over-shot, with bones',cap:'Die Fessel: links normal, rechts überkötet („over-shot“). Aus Richardson (1911), Pl. 28, Zeichnung von Terzi. Namen übersetzt.',capE:'The fetlock: normal on the left, over-shot on the right. From Richardson (1911), Pl. 28, drawing by Terzi. Names translated.'},
 {k:'hi',g:'So sieht der Huf von oben aus, wenn man die Wand an der Sohle abschneidet: die Hornsohle mit Strahl und Eckstreben. Wer das kennt, versteht, warum der Strahl sauber und die Trachten gesund bleiben müssen.',gE:'This is the hoof from above with the wall cut off at the sole: the horn sole with frog and bars. Knowing it explains why the frog must stay clean and the heels healthy.',src:'Magner, ABC Guide to Sensible Horseshoeing, New York: Werner, 1899, Plate XV (Internet Archive / Tufts University über Flickr Commons; No known copyright restrictions)',srcE:'Magner, ABC Guide to Sensible Horseshoeing, New York: Werner, 1899, Plate XV (Internet Archive / Tufts University via Flickr Commons; no known copyright restrictions)',de:'Huf von oben',en:'Hoof from above',img:'img/huf_innen.jpg',W:1000,H:1202,P:PI,pos:'center 40%',
  alt:'Hornsohle und Strahl von oben, Wand abgeschnitten',altE:'Horn sole and frog seen from above, wall cut off',cap:'Der Hornschuh von oben. Stich aus Magner (1899), Plate XV; Begriffe nach der Bildlegende, übersetzt. Die Farbe stammt vom Scan.',capE:'The hoof capsule seen from above. Engraving from Magner (1899), Plate XV; terms after the plate legend, translated. The colour comes from the scan.'},
 {k:'au',g:'Das Pferdeauge ist eines der größten unter den Landtieren. Die Pupille ist liegend-oval, und die Traubenkörner beschatten das Auge.',gE:'The horse eye is among the largest of any land animal. The pupil is a horizontal oval, and the corpora nigra shade the eye.',src:'Foto: Steuart Harrison; Begriffe nach Thal Enterprises',srcE:'Photo: Steuart Harrison; terms after Thal Enterprises',de:'Das Auge',en:'The eye',img:'img/auge.jpg',W:1300,H:1200,P:PA,pos:'center 52%',
  alt:'Pferdeauge, nah',altE:'Horse eye, close-up',cap:'Das Auge von außen (Foto: Steuart Harrison). Begriffe nach Thal Enterprises, übersetzt.',capE:'The eye from the outside (photo: Steuart Harrison). Terms after Thal Enterprises, translated.'},
 {k:'ap',g:'Der Augapfel im Längsschnitt. Achtung: Das ist ein menschliches Auge, so wie es ein altes Lehrbuch für das Pferd als Vergleich zeigt. Das Pferdeauge ist ähnlich aufgebaut, aber viel größer, mit liegender Pupille.',gE:'The eyeball in section. Note: this is a human eye, as an old textbook shows it for comparison. The horse eye is built similarly but is much larger, with a horizontal pupil.',src:'McFadyean, The Anatomy of the Horse: A Dissection Guide, New York: Jenkins, 1884, Fig. 32, nach A. Thomson (Internet Archive / NCSU Libraries über Flickr Commons; No known copyright restrictions)',srcE:'McFadyean, The Anatomy of the Horse: A Dissection Guide, New York: Jenkins, 1884, Fig. 32, after A. Thomson (Internet Archive / NCSU Libraries via Flickr Commons; no known copyright restrictions)',de:'Augapfel (menschlich)',en:'Eyeball (human)',img:'img/augapfel.jpg',W:1200,H:1388,P:PX,pos:'center 50%',
  alt:'Augapfel im Längsschnitt, menschliches Auge',altE:'Eyeball in section, human eye',cap:'Der Augapfel im Längsschnitt. Es ist ein menschliches Auge (Fig. 32 nach A. Thomson, aus McFadyean 1884). Die Teile sind beim Pferd gleich, nur die Größe und die Pupille unterscheiden sich.',capE:'The eyeball in section. It is a human eye (Fig. 32 after A. Thomson, from McFadyean 1884). The parts are the same in horses; only size and pupil shape differ.'},
 {k:'hl',g:'Knochen sind Hebel, und die Muskeln ziehen daran. Das Bild zeigt drei Beinstellungen für die drei Hebelarten. Die Buchstaben stehen unter dem Bild: F ist der Drehpunkt, P die Stelle, an der die Kraft angreift, W die Last und M der Muskel als Kraftquelle.',gE:'Bones are levers, and muscles pull on them. The picture shows three leg positions for the three kinds of lever. The letters are explained under the picture: F is the fulcrum, P the point where the power acts, W the weight and M the muscle as the source of power.',src:'The Horse: its treatment in health and disease (Gresham Publishing, London, 1905), Fig. 23–25 „The Bones as Levers“, Zeichner R. E. H.; Internet Archive Book Images über Wikimedia Commons (gemeinfrei)',srcE:'The Horse: its treatment in health and disease (Gresham Publishing, London, 1905), Figs. 23–25 "The Bones as Levers", artist R. E. H.; Internet Archive Book Images via Wikimedia Commons (public domain)',de:'Knochen als Hebel',en:'Bones as levers',img:'img/hebel_axe_1905.jpg',W:1500,H:979,P:[],pos:'center 45%',tbs:'cover',
  alt:'Drei Zeichnungen eines Hinterbeins mit Knochen und Muskel, Hebel erster, zweiter und dritter Ordnung',altE:'Three drawings of a hind leg with bones and muscle: levers of the first, second and third order',cap:'Die Knochen als Hebel: erste, zweite und dritte Ordnung (1905).',capE:'The bones as levers: first, second and third order (1905).'},
 {k:'pk',g:'Der Kopf mit seinen Muskeln (links) und der Schädel (rechts), dazu unten zwei Ausschnitte der Ohrregion. Die Zahlen und Buchstaben gehören zur Legende des Buches und sind hier nicht übersetzt.',gE:'The head with its muscles (left) and the skull (right), with two details of the ear region below. The numbers and letters belong to the legend of the book and are not translated here.',src:'Ellenberger, Baum, Dittrich: Handbuch der Anatomie der Tiere für Künstler, Band „Das Pferd“, Tafel 6 (Dieterich, Leipzig); University of Wisconsin Digital Collections über Wikimedia Commons (gemeinfrei)',srcE:'Ellenberger, Baum, Dittrich: Handbuch der Anatomie der Tiere für Künstler, volume "Das Pferd", plate 6 (Dieterich, Leipzig); University of Wisconsin Digital Collections via Wikimedia Commons (public domain)',de:'Kopf: Muskeln und Schädel',en:'Head: muscles and skull',img:'img/pferd_tafel6_kopf.jpg',W:1500,H:1170,P:[],pos:'53% 44%',tbs:'170%',
  alt:'Pferdekopf mit Muskeln, Schädel und Details der Ohrregion, Lithografie',altE:'Horse head with muscles, skull and ear-region details, lithograph',cap:'Kopf und Schädel, Tafel 6 aus Ellenberger, Baum und Dittrich.',capE:'Head and skull, plate 6 from Ellenberger, Baum and Dittrich.'},
 {k:'ph',g:'Fessel und Huf in sechs Ansichten: von der Seite, präpariert, im Längsschnitt, von vorn und von hinten (hinten auch präpariert). Die Zahlen gehören zur Legende des Buches und sind hier nicht übersetzt.',gE:'Pastern and hoof in six views: from the side, dissected, in section, from the front and from behind (the last one also dissected). The numbers belong to the legend of the book and are not translated here.',src:'Ellenberger, Baum, Dittrich: Handbuch der Anatomie der Tiere für Künstler, Band „Das Pferd“, Tafel 15 (Dieterich, Leipzig); University of Wisconsin Digital Collections (gemeinfrei)',srcE:'Ellenberger, Baum, Dittrich: Handbuch der Anatomie der Tiere für Künstler, volume "Das Pferd", plate 15 (Dieterich, Leipzig); University of Wisconsin Digital Collections (public domain)',de:'Fessel und Huf',en:'Pastern and hoof',img:'img/pferd_tafel15_huf.jpg',W:1170,H:1500,P:[],pos:'0% 33%',tbs:'190%',
  alt:'Fessel und Huf des Pferdes in sechs Ansichten, Lithografie',altE:'Horse pastern and hoof in six views, lithograph',cap:'Fessel und Huf, Tafel 15 aus Ellenberger, Baum und Dittrich.',capE:'Pastern and hoof, plate 15 from Ellenberger, Baum and Dittrich.'}
];
const UI={
 de:{lern:'Lernen',quiz:'Spiel',full:'⤢ Vollbild',close:'✕ Schließen',names:'Namen',tip:'Tippe auf einen pulsierenden Punkt.',prev:'← Zurück',next:'Weiter →',prevT:'Zurück',nextT:'Weiter',
  qn:'Wie heißt dieser Teil?',qw:n=>'Wo liegt: '+n+'?',qwt:'Tippe den Punkt an.',ok:'Richtig!',bad:'Leider nein.',nq:'Nächste Frage →',fin:'Fertig!',again:'Noch einmal',pts:'Punkte',of:'von',
  gal:'Tippe auf ein Bild, um die Punkte zu lernen.',more:'Weitere Bilder folgen.',xs:'Schließen'},
 en:{lern:'Learn',quiz:'Game',full:'⤢ Full screen',close:'✕ Close',names:'Names',tip:'Tap a pulsing dot.',prev:'← Back',next:'Next →',prevT:'Back',nextT:'Next',
  qn:'What is this part called?',qw:n=>'Where is the '+n+'?',qwt:'Tap the dot.',ok:'Correct!',bad:'Not quite.',nq:'Next question →',fin:'Done!',again:'Again',pts:'Points',of:'of',
  gal:'Tap a picture to learn its points.',more:'More pictures to come.',xs:'Close'}};
const WSVG='<svg class="ar" width="28" height="28" viewBox="-12 -12 24 24" aria-hidden="true"><circle class="tr" r="9.5"/><path class="rg" d="M-7.88 -5.31A9.5 9.5 0 1 1 -7.88 5.31"/><path class="dt" transform="rotate(180)" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/><text x="-9.50" y="0">W</text></svg>';
const ESVG='<svg class="ar" width="28" height="28" viewBox="-12 -12 24 24" aria-hidden="true"><circle class="tr" r="9.5"/><path class="rg" d="M7.88 5.31A9.5 9.5 0 1 1 7.88 -5.31"/><path class="dt" transform="rotate(0)" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/><text x="9.50" y="0">E</text></svg>';
const XSVG='<svg viewBox="-12 -12 24 24" aria-hidden="true"><circle class="rg" r="9.5"/><path class="xx" d="M-3.6 -3.6L3.6 3.6M3.6 -3.6L-3.6 3.6"/></svg>';
let si=0,P=PS,W=1420,H=1108,lang='de',mode='lern',sel=-1,full=false,zoom=1,all=false,built=false,open=false;
try{lang=localStorage.getItem('ana_lang')==='en'?'en':'de';}catch(e){}
let Q=[],qi=0,score=0,answered=false,qtype='name',pop,galBuilt=false;
const $=id=>document.getElementById(id);
const SET=()=>SETS[si],nm=p=>lang==='en'?p[2]:p[1],nt=p=>lang==='en'?(p[6]||p[5]):p[5],t=()=>UI[lang],sn=s=>lang==='en'?s.en:s.de;
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
function gallery(){const R=$('thAna');R.textContent='';
 const g=el('div','agal');
 SETS.forEach((s,i)=>{const b=el('button','agc');b.type='button';
  const im=el('span','agi');im.style.backgroundImage='url('+s.img.replace('img/','img/ana_k/')+')';im.style.backgroundPosition=s.pos;if(s.tbs)im.style.backgroundSize=s.tbs;
  const n=el('span','agn',sn(s));const c=el('span','agk',s.P.length?s.P.length+' '+(lang==='en'?'points':'Punkte'):(lang==='en'?'original page':'Originalseite'));
  const bd=el('span','agb');bd.append(n,c);b.append(im,bd);b.onclick=()=>openSet(i);g.appendChild(b);});
 const ip=el('p','tline intro');const iw=el('span','inter',lang==='en'?'interactive':'interaktiv');iw.prepend(el('i','idot'));ip.append(iw,' '+t().gal);
 const GR={sk:'Körper',ex:'Körper',hz:'Beine',fe:'Beine',hf:'Huf',hr:'Huf',hg:'Huf',hi:'Huf',ko:'Kopf & Auge',uk:'Kopf & Auge',au:'Kopf & Auge',ap:'Kopf & Auge',ab:'Kopf & Auge',hl:'Beine',pk:'Kopf & Auge',ph:'Huf'};
 const GN=['Alle','Körper','Beine','Huf','Kopf & Auge'],gs=el('div','anaChips');
 const apply=()=>{[...g.children].forEach((b,i)=>{b.hidden=!(window.galGrp==='Alle'||GR[SETS[i].k]===window.galGrp);});[...gs.children].forEach(c=>c.setAttribute('aria-pressed',c.textContent===window.galGrp));placeDots(g);};
 if(!window.galGrp)window.galGrp='Alle';
 GN.forEach(n=>{const x=el('button',null,lang==='en'?({'Alle':'All','Körper':'Body','Beine':'Legs','Huf':'Hoof','Kopf & Auge':'Head & eye'}[n]):n);x.type='button';x.textContent=lang==='en'?x.textContent:n;x.dataset.g=n;x.onclick=()=>{window.galGrp=n;apply();};gs.appendChild(x);});
 R.append(ip,gs,g,el('p','tline',t().more));
 [...gs.children].forEach(c=>c.setAttribute('aria-pressed',c.dataset.g===window.galGrp));
 const apply2=()=>{[...g.children].forEach((b,i)=>{b.hidden=!(window.galGrp==='Alle'||GR[SETS[i].k]===window.galGrp);});[...gs.children].forEach(c=>c.setAttribute('aria-pressed',c.dataset.g===window.galGrp));placeDots(g);};
 [...gs.children].forEach(c=>{c.onclick=()=>{window.galGrp=c.dataset.g;apply2();};});apply2();
 if(window.ResizeObserver){if(window._agRO)window._agRO.disconnect();window._agRO=new ResizeObserver(()=>placeDots(g));window._agRO.observe(g);}}
function placeDots(g){requestAnimationFrame(()=>{g.querySelectorAll('.agc').forEach((b,i)=>{const s=SETS[i],im=b.querySelector('.agi');if(!s||!im)return;
  im.querySelectorAll('.agd').forEach(d=>d.remove());const w=im.clientWidth,h=im.clientHeight;if(!w||!h)return;
  const sc=Math.max(w/s.W,h/s.H),tk=(s.pos||'center 50%').split(' '),fx=tk[0]==='center'?.5:parseFloat(tk[0])/100,fy=tk[1]?parseFloat(tk[1])/100:.5;
  const ox=(w-s.W*sc)*(isNaN(fx)?.5:fx),oy=(h-s.H*sc)*(isNaN(fy)?.5:fy),n=s.P.length,k=Math.min(5,n);
  for(let j=0;j<k;j++){const p=s.P[Math.floor(j*n/k)],x=ox+p[3]*sc,y=oy+p[4]*sc;if(x<5||y<5||x>w-5||y>h-5)continue;
   const d=el('span','agd');d.style.left=x+'px';d.style.top=y+'px';im.appendChild(d);}});});}
function buildPop(){if(built)return;built=true;
 pop=el('div','tlpop anapop');pop.id='aPop';pop.hidden=true;pop.setAttribute('role','dialog');pop.setAttribute('aria-modal','true');
 pop.innerHTML='<div class="tlcard"><div class="anaBar"><div class="anaSeg" id="aMode"><button id="aLern" type="button"></button><button id="aQuiz" type="button"></button></div><button id="aNames" type="button" class="abt"></button><div class="anaSeg" id="aLang"><button data-l="de" type="button" aria-label="Deutsch" title="Deutsch"><svg class="fl" viewBox="0 0 5 3" width="30" height="18" aria-hidden="true"><rect width="5" height="3" fill="#000"/><rect y="1" width="5" height="2" fill="#d00"/><rect y="2" width="5" height="1" fill="#ffce00"/></svg></button><button data-l="en" type="button" aria-label="English" title="English"><svg class="fl" viewBox="0 0 60 30" width="36" height="18" aria-hidden="true"><clipPath id="ukc"><path d="M0 0v30h60V0z"/></clipPath><clipPath id="ukt"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><g clip-path="url(#ukc)"><path d="M0 0v30h60V0z" fill="#012169"/><path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30m0-30L0 30" clip-path="url(#ukt)" stroke="#c8102e" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#c8102e" stroke-width="6"/></g></svg></button></div></div><div class="tltop"><span class="tlk" id="aTk"></span><button type="button" class="tlx" id="aX" aria-label="Schließen">'+XSVG+'</button></div>'+
 '<div class="tlbody anaBody" id="aBody">'+
 '<div class="anaStage" id="aStage"><div class="aOv" id="aOv" hidden><button id="aFull" type="button" hidden></button><span class="aHint" id="aHint"></span><button id="aXc" type="button" aria-label="Schließen">✕</button></div><button type="button" class="tlar pw" id="aPrev" aria-label="Zurück">'+WSVG+'</button><button type="button" class="tlar pe" id="aNext" aria-label="Weiter">'+ESVG+'</button><div class="anaScroll" id="aScroll"><div class="anaFig" id="aFig"><img id="aImg" alt="" draggable="false"><svg id="aBr" viewBox="0 0 1420 1108" preserveAspectRatio="none" hidden></svg><div id="aBl" hidden></div><div id="aDots"></div></div></div></div><p class="aTip" id="aTip"></p>'+
 '<div class="anaZoom" id="aZoom"><button id="aZm" type="button" aria-label="−">−</button><button id="aZp" type="button" aria-label="+">+</button></div>'+
 '<div class="anaPanel" id="aPanel" aria-live="polite"></div><p class="tline" id="aCap"></p></div>'+
 '</div>';
 document.body.appendChild(pop);
 $('aX').onclick=closeSet;$('aXc').onclick=closeSet;
 pop.addEventListener('click',e=>{if(e.target===pop&&!full)closeSet();});
 $('aPrev').onclick=()=>goSet(-1);$('aNext').onclick=()=>goSet(1);
 $('aLern').onclick=()=>setMode('lern');$('aQuiz').onclick=()=>setMode('quiz');
 $('aLang').querySelectorAll('button').forEach(b=>b.onclick=()=>{lang=b.dataset.l;try{localStorage.setItem('ana_lang',lang)}catch(e){}paint();});
 $('aNames').onclick=()=>{all=!all;if(all&&P.length>14&&!full)setFull(true);else paint();};
 $('aFull').onclick=()=>setFull(!full);
 $('aZm').onclick=()=>{zoom=Math.max(1,zoom/1.4);fit();};$('aZp').onclick=()=>{zoom=Math.min(5,zoom*1.4);fit();};
 let tx=0,ty=0;const sc=$('aScroll');
 sc.addEventListener('click',e=>{if(e.target.closest('.ad'))return;if(mode==='quiz'&&qtype==='where'&&!answered)return;setFull(!full);});
 sc.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;},{passive:true});
 sc.addEventListener('touchend',e=>{if(full)return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)goSet(dx<0?1:-1);},{passive:true});
 addEventListener('keydown',e=>{if(!open)return;if(e.key==='Escape'){full?setFull(false):closeSet();}else if(e.key==='ArrowLeft')goSet(-1);else if(e.key==='ArrowRight')goSet(1);});
 addEventListener('resize',()=>{if(open)fit();});}
function buildDots(){const D=$('aDots');D.textContent='';
 P.forEach((p,i)=>{const b=el('button','ad');b.type='button';b.style.left=(p[3]/W*100)+'%';b.style.top=(p[4]/H*100)+'%';b.style.setProperty('--d',(i%8)*.22+'s');
  b.dataset.i=i;b.onclick=()=>dot(i);const l=el('span','alab');l.hidden=true;b.appendChild(l);if(p[3]>W*.55)b.classList.add('lft');D.appendChild(b);});}
function topY(x){for(let i=1;i<TOP.length;i++)if(x<=TOP[i][0]){const a=TOP[i-1],b=TOP[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);}return TOP[TOP.length-1][1];}
function buildBr(){const sv=$('aBr'),L=$('aBl');let d='',h='';
 if(!SET().br){sv.toggleAttribute('hidden',true);L.hidden=true;return;}
 ZONES.forEach(z=>{const o=22,pts=[];for(let x=z[1];x<=z[2];x+=10)pts.push([x,topY(x)-o]);pts.push([z[2],topY(z[2])-o]);
  const a=pts[0],b=pts[pts.length-1];
  d+='<path d="M'+a[0]+','+(a[1]+16)+' L'+a[0]+','+a[1]+' '+pts.map(q=>'L'+q[0]+','+q[1]).join(' ')+' L'+b[0]+','+(b[1]+16)+'" />';
  const mx=z[3]||(z[1]+z[2])/2,my=z[4]||topY(mx)-o;h+='<span class="abl" style="left:'+(mx/1420*100)+'%;top:'+(my/1108*100)+'%">'+z[0]+'</span>';});
 sv.innerHTML=d;L.innerHTML=h;sv.toggleAttribute('hidden',false);L.hidden=false;}
function showSet(){const s=SET();P=s.P;W=s.W;H=s.H;sel=-1;Q=[];
 const f=$('aFig');f.style.setProperty('--ar',W+'/'+H);f.style.setProperty('--arn',(W/H).toFixed(4));
 $('aImg').src=s.img;if(!P.length)mode='lern';buildDots();buildBr();if(mode==='quiz')startQuiz();fit();paint();['aLern','aQuiz','aNames'].forEach(i=>{const e=$(i);if(e)e.style.display=P.length?'':'none';});}
function openSet(i){buildPop();si=i;open=true;pop.hidden=false;document.documentElement.classList.add('anaOpen');showSet();$('aBody').scrollTop=0;}
function closeSet(){if(!open)return;if(full)setFull(false);open=false;pop.hidden=true;document.documentElement.classList.remove('anaOpen');}
function goSet(d){si=(si+SETS.length+d)%SETS.length;showSet();}
function layoutLabels(){const f=$('aFig');if(!f||!open)return;const FW=f.offsetWidth,FH=f.offsetHeight;if(!FW)return;
 const ds=[...$('aDots').children],C=ds.map((b,i)=>[P[i][3]/W*FW,P[i][4]/H*FH]);
 const L=[];ds.forEach((b,i)=>{b.querySelectorAll('.ald').forEach(x=>x.remove());const l=b.firstChild;l.style.left=l.style.top=l.style.right=l.style.transform='';if(!l.hidden){L.push({i,l,w:l.offsetWidth,h:l.offsetHeight,r:null});}});
 if(!L.length)return;
 const R=9;
 const cands=(c,w,h,right)=>{const out=[];[9,26,48,76].forEach((g,ki)=>{const a=[[g,-h/2],[-g-w,-h/2],[-w/2,-g-h-2],[-w/2,g+2],[g-2,-h-g+2],[-w-g+2,-h-g+2],[g-2,g-2],[-w-g+2,g-2]];if(!right){[a[0],a[1]]=[a[1],a[0]];[a[4],a[5]]=[a[5],a[4]];[a[6],a[7]]=[a[7],a[6]];}a.forEach((v,k)=>out.push([c[0]+v[0],c[1]+v[1],ki*8+k]));});return out;};
 const ov=(a,b)=>{const x=Math.min(a[0]+a[2],b[0]+b[2])-Math.max(a[0],b[0]),y=Math.min(a[1]+a[3],b[1]+b[3])-Math.max(a[1],b[1]);return x>0&&y>0?x*y:0;};
 const cost=(e,pos)=>{const r=[pos[0],pos[1],e.w,e.h];let c=pos[2]*(1+Math.floor(pos[2]/8)*1.5);
  if(r[0]<2)c+=300+(2-r[0])*20;if(r[1]<2)c+=300+(2-r[1])*20;if(r[0]+r[2]>FW-2)c+=300+(r[0]+r[2]-FW+2)*20;if(r[1]+r[3]>FH-2)c+=300+(r[1]+r[3]-FH+2)*20;
  L.forEach(o=>{if(o!==e&&o.r)c+=ov(r,o.r)*8;});
  C.forEach((p,j)=>{if(j!==e.i){c+=ov(r,[p[0]-R,p[1]-R,2*R,2*R])>0?900:0;}});return c;};
 const order=L.slice().sort((a,b)=>C[a.i][1]-C[b.i][1]||C[a.i][0]-C[b.i][0]);
 for(let pass=0;pass<3;pass++)order.forEach(e=>{const cs=cands(C[e.i],e.w,e.h,C[e.i][0]<FW*.55);let best=0,bc=1e9;e.r=null;
  cs.forEach((p,k)=>{const c=cost(e,p);if(c<bc){bc=c;best=k;}});const p=cs[best];e.r=[p[0],p[1],e.w,e.h];});
 L.forEach(e=>{const l=e.l;const cx=C[e.i][0],cy=C[e.i][1],nx=Math.max(e.r[0],Math.min(cx,e.r[0]+e.w)),ny=Math.max(e.r[1],Math.min(cy,e.r[1]+e.h)),dd=Math.hypot(nx-cx,ny-cy);
  if(dd>13){const ld=document.createElement('i');ld.className='ald';ld.style.width=(dd-8)+'px';ld.style.transform='rotate('+Math.atan2(ny-cy,nx-cx)+'rad)';ds[e.i].appendChild(ld);}
  l.style.left=(e.r[0]-C[e.i][0]+14)+'px';l.style.top=(e.r[1]-C[e.i][1]+14)+'px';l.style.right='auto';l.style.transform='none';});}
function fit(){const f=$('aFig');if(!f)return;
 if(!full){const st=$('aStage'),bw=st.clientWidth-8,bh=st.clientHeight-8;f.style.maxWidth='none';f.style.width=Math.max(60,Math.round(Math.min(bw,bh*W/H)))+'px';layoutLabels();return;}
 f.style.maxWidth='none';const base=Math.min(innerWidth,innerHeight*W/H);f.style.width=Math.round(base*zoom)+'px';
 if(sel>=0&&mode==='lern')centre(sel);layoutLabels();}
function centre(i){const s=$('aScroll'),f=$('aFig');if(!full)return;requestAnimationFrame(()=>{const w=f.offsetWidth,h=f.offsetHeight;
 s.scrollTo({left:Math.max(0,P[i][3]/W*w-s.clientWidth/2),top:Math.max(0,P[i][4]/H*h-s.clientHeight/2),behavior:'smooth'});});}
function setFull(v){full=v;pop.classList.toggle('full',v);zoom=v&&innerWidth<innerHeight&&W/H>1.2?1.8:1;fit();paint();if(v)$('aScroll').scrollTo(0,0);}
function setMode(m){mode=m;sel=-1;if(m==='quiz')startQuiz();paint();}
function dot(i){
 if(mode==='lern'){sel=i;paint();centre(i);return;}
 if(qtype==='where'&&!answered){answered=true;const ok=i===Q[qi];if(ok)score++;result(ok,Q[qi],i);}
}
function paint(){if(!built||!open)return;
 const u=t(),s=SET(),pv=SETS[(si+SETS.length-1)%SETS.length],nx=SETS[(si+1)%SETS.length];
 $('aTk').innerHTML='<b></b> · '+(si+1)+' / '+SETS.length;$('aTk').firstChild.textContent=sn(s);
 $('aLern').textContent=u.lern;$('aQuiz').textContent=u.quiz;$('aFull').textContent='‹ '+u.prevT;$('aFull').hidden=!full;$('aNames').textContent=u.names;
 $('aLern').setAttribute('aria-pressed',mode==='lern');$('aQuiz').setAttribute('aria-pressed',mode==='quiz');
 $('aLang').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang));
 $('aNames').setAttribute('aria-pressed',all);$('aNames').hidden=mode!=='lern';$('aZoom').hidden=!full;
 $('aImg').alt=lang==='en'?s.altE:s.alt;$('aCap').textContent=lang==='en'?s.capE:s.cap;
 pop.classList.toggle('noSel',mode==='lern'&&sel<0);{const h=$('aHint'),o=$('aOv'),en=lang==='en',D=en?'Tap a dot: description':'Punkt tippen: Beschreibung',F=en?'tap picture: full screen':'Bild tippen: Vollbild';let x='';if(full)x=(mode==='lern'&&P.length?D+' · ':'')+(en?'tap picture: back':'Bild tippen: zurück');else if(mode==='lern')x=P.length?D+' · '+F:F;else if(qtype!=='where')x=F;h.textContent=x;o.hidden=!full;$('aTip').textContent=full?'':x;}$('aPrev').setAttribute('aria-label',sn(pv));$('aNext').setAttribute('aria-label',sn(nx));
 const dots=$('aDots').children;
 for(let i=0;i<dots.length;i++){const b=dots[i],p=P[i],l=b.firstChild;b.className='ad'+(p[3]>W*.55?' lft':'');b.setAttribute('aria-label',mode==='lern'||answered?nm(p):'?');
  l.hidden=true;
  if(mode==='lern'){if(i===sel)b.classList.add('on');if(all||i===sel){l.hidden=false;l.textContent=nm(p);}}
  else if(qi<Q.length&&Q.length){const tg=Q[qi];
   if(qtype==='name'){if(i!==tg)b.classList.add('hid');else{b.classList.add(answered?(lastOk?'ok':'bad'):'on');if(answered){l.hidden=false;l.textContent=nm(p);}}}
   else{b.classList.add('calm');if(answered){if(i===tg){b.classList.remove('calm');b.classList.add('ok');l.hidden=false;l.textContent=nm(p);}else if(i===pick){b.classList.remove('calm');b.classList.add('bad');}}}}
  else b.classList.add('hid');}
 panel();layoutLabels();}
function panel(){const B=$('aPanel'),u=t();B.textContent='';
 if(mode==='lern'){
  if(sel<0){const s=SET(),en=lang==='en';B.appendChild(el('p','nm',sn(s)));
   B.appendChild(el('p','ds',en?s.capE:s.cap));B.appendChild(el('p','ds',en?s.gE:s.g));
   const d=el('dl','anaDl');[...(P.length?[[en?'Points':'Punkte',P.length]]:[]),[en?'Picture':'Bild',en?s.altE:s.alt],[en?'Source':'Quelle',en?s.srcE:s.src],[en?'Set':'Satz',(si+1)+' / '+SETS.length]].forEach(r=>{d.appendChild(el('dt','',r[0]));d.appendChild(el('dd','',String(r[1])));});B.appendChild(d);return;}
  const p=P[sel];B.appendChild(el('p','nm',nm(p)));B.appendChild(el('p','alt',lang==='en'?p[1]:p[2]));B.appendChild(el('p','ds',nt(p)));
  {const d=el('dl','anaDl'),en=lang==='en';[[en?'Part':'Teil',(sel+1)+' / '+P.length],[en?'In':'In',sn(SET())]].forEach(r=>{d.appendChild(el('dt','',r[0]));d.appendChild(el('dd','',r[1]));});B.appendChild(d);}
  const r=el('div','anaNav'),a=el('button','aSw w'),b=el('button','aSw e');a.type=b.type='button';
  a.innerHTML=WSVG+'<span></span>';b.innerHTML='<span></span>'+ESVG;a.lastElementChild.textContent=u.prevT;b.firstElementChild.textContent=u.nextT;
  a.setAttribute('aria-label',u.prevT);b.setAttribute('aria-label',u.nextT);
  a.onclick=()=>{sel=(sel+P.length-1)%P.length;paint();centre(sel);};b.onclick=()=>{sel=(sel+1)%P.length;paint();centre(sel);};r.append(a,b);B.appendChild(r);return;}
 if(qi>=Q.length){B.appendChild(el('p','nm',u.fin+' '+score+' '+u.of+' '+Q.length));const b=el('button','primary',u.again);b.type='button';b.onclick=()=>{startQuiz();paint();};B.appendChild(b);return;}
 const tg=P[Q[qi]];
 B.appendChild(el('p','nm',qtype==='name'?u.qn:u.qw(nm(tg))));
 if(qtype==='where'&&!answered)B.appendChild(el('p','ds',u.qwt));
 if(qtype==='name'){const o=el('div','anaOpts');opts.forEach(i=>{const b=el('button','opt',nm(P[i]));b.type='button';b.disabled=answered;
   if(answered){if(i===Q[qi])b.classList.add('ok');else if(i===pick)b.classList.add('bad');}
   b.onclick=()=>{if(answered)return;answered=true;pick=i;const ok=i===Q[qi];if(ok)score++;result(ok,Q[qi],i);};o.appendChild(b);});B.appendChild(o);}
 if(answered){B.appendChild(el('p','srq',lastOk?u.ok:u.bad));B.appendChild(el('p','ds why',nm(tg)+': '+nt(tg)));}
 const bar=el('div','qbar');bar.appendChild(el('span','qnum',(qi+1)+' / '+Q.length));
 if(answered){const b=el('button','qnext',lang==='en'?'Next':'Weiter');b.type='button';b.onclick=()=>{qi++;next();paint();};bar.appendChild(b);}B.appendChild(bar);}
let opts=[],pick=-1,lastOk=false;
function result(ok,tg,pk){lastOk=ok;pick=pk;paint();}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function startQuiz(){Q=shuffle(P.map((_,i)=>i)).slice(0,10);qi=0;score=0;next();}
function next(){answered=false;pick=-1;lastOk=false;if(qi>=Q.length)return;qtype=Math.random()<.6?'name':'where';
 const tg=Q[qi];opts=shuffle([tg].concat(shuffle(P.map((_,i)=>i).filter(i=>i!==tg)).slice(0,3)));}
window.anaOpen=function(){gallery();};
window.anaClose=function(){closeSet();};
})();

