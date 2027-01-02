
/* Anatomie-Galerie: Bilder mit pulsierenden Punkten, Lernen + Quiz, Deutsch/Englisch, Popup mit W/E-Tasten */
(function(){
const PS=[
['sk','Schädel','Skull',120,190,'Schützt das Gehirn. Die Augen sitzen seitlich – darum sieht das Pferd fast rundum.','Protects the brain. The eyes sit at the sides, so the horse sees almost all around.'],
['uk','Unterkiefer','Lower jaw (mandible)',235,215,'Zwischen Schneide- und Backenzähnen liegt die zahnlose Lade – dort liegt das Gebiss (die Trense).','The gap between front and cheek teeth (the bars) is where the bit rests.'],
['at','Atlas','Atlas (C1)',282,130,'Erster Halswirbel. Er trägt den Schädel und erlaubt das „Ja“-Nicken.','First neck vertebra. It carries the skull and allows nodding “yes”.'],
['hw','Halswirbel','Neck vertebrae',362,245,'Sieben Halswirbel, wie beim Menschen. Ein lockerer Hals gehört zur Losgelassenheit.','Seven, as in humans. A supple neck is part of “Losgelassenheit” (suppleness).'],
['wi','Widerrist','Withers',626,342,'Die hohen Dornfortsätze der vorderen Brustwirbel. Hier misst man das Stockmaß, hier sitzt der Sattel vorne.','The tall spines of the front thoracic vertebrae. Height is measured here; the saddle sits just behind.'],
['bw','Brustwirbel','Thoracic vertebrae',722,408,'18 Brustwirbel, an jedem hängt ein Rippenpaar. Unter dem Sattel liegen sie nur wenig beweglich.','18 vertebrae, each carrying a pair of ribs. Little movement beneath the saddle.'],
['ri','Rippen','Ribs',700,560,'18 Rippenpaare. Sie schützen Herz und Lunge. Der Gurt liegt hinter den Ellbogen um den Brustkorb.','18 pairs. They protect heart and lungs. The girth lies behind the elbows around the rib cage.'],
['lw','Lendenwirbel','Lumbar vertebrae',945,412,'Sechs Wirbel. Sie verbinden Rücken und Hinterhand; der Rücken muss hier schwingen.','Six vertebrae linking back and hindquarters; the back must swing here.'],
['kb','Kreuzbein','Sacrum',1120,372,'Fünf verwachsene Wirbel, fest mit dem Becken verbunden. Sie leiten die Schubkraft der Hinterhand nach vorn.','Five fused vertebrae joined to the pelvis. They pass the thrust of the hindquarters forward.'],
['be','Becken','Pelvis',1112,470,'Ansatz der Hinterhand und Hüftgelenk. Beim Reiten wichtig: die Hanken beugen.','Attachment of the hind limb and hip joint. Important for “Hankenbeugung” (hind-leg flexion).'],
['sw','Schweifwirbel','Tail vertebrae',1300,440,'Die Fortsetzung der Wirbelsäule im Schweif. Ein schwingender Schweif zeigt einen losgelassenen Rücken.','The continuation of the spine in the tail. A swinging tail shows a relaxed back.'],
['sb','Schulterblatt','Scapula',560,400,'Hängt nur mit Muskeln am Rumpf, das Pferd hat kein Schlüsselbein. Das macht die Schulter beweglich.','Held to the trunk by muscle only – horses have no collarbone. That makes the shoulder mobile.'],
['oa','Oberarmbein','Humerus',462,622,'Kurz und kräftig. Es verbindet Schulter und Ellbogen.','Short and strong. It links shoulder and elbow.'],
['eb','Ellbogen','Elbow (olecranon)',568,684,'Der Ellbogenhöcker liegt direkt vor dem Gurt.','The point of the elbow lies just in front of the girth.'],
['ua','Unterarm (Speiche)','Forearm (radius)',512,800,'Langer Knochen über dem „Vorderknie“. Er trägt den Großteil des Gewichts.','Long bone above the “knee”. It carries most of the weight.'],
['vk','Vorderknie (Vorderfußwurzel)','Knee (carpus)',508,950,'Entspricht dem Handgelenk des Menschen, ein Paket aus mehreren kleinen Knochen.','The equivalent of the human wrist, a package of several small bones.'],
['rb','Röhrbein','Cannon bone',508,1040,'Ein einziger kräftiger Knochen: Das Pferd geht auf der Spitze des Mittelfingers.','One strong bone: the horse stands on the tip of its middle finger.'],
['fb','Fesselbein','Long pastern bone',500,1127,'Liegt zwischen Fessel- und Krongelenk.','Lies between the fetlock joint and the pastern joint.'],
['kr','Kronbein','Short pastern bone',1300,1190,'Der kurze Knochen zwischen Fesselbein und Hufbein.','The short bone between long pastern and coffin bone.'],
['hu','Hufbein','Coffin bone',448,1182,'Liegt im Huf, vom Horn umschlossen.','Lies inside the hoof, surrounded by horn.'],
['ob','Oberschenkelbein','Femur',1168,612,'Der kräftigste Knochen des Pferdes. Seine Muskeln erzeugen die Schubkraft.','The strongest bone of the horse. Its muscles create the thrust.'],
['ks','Kniescheibe','Patella (kneecap)',1092,682,'Sitzt im Kniegelenk (Stifle). Sie kann einrasten, so kann das Pferd im Stehen dösen.','Sits in the stifle joint. It can lock, so the horse can doze standing up.'],
['sc','Schienbein','Tibia',1192,788,'Verbindet Knie und Sprunggelenk. Das Pferd hat es lang und schräg nach hinten.','Connects stifle and hock. Long and angled backwards in the horse.'],
['sg','Sprunggelenk','Hock',1290,930,'Das große Gelenk der Hinterhand, entspricht der Ferse des Menschen. Beim Beugen der Hanken federt es mit.','The big joint of the hind limb, like the human heel. It springs with the hind-leg flexion.'],
['hr','Hinteres Röhrbein','Hind cannon bone',1294,1030,'Wie vorne ein einziger langer Knochen unter dem Sprunggelenk.','As in front, one long bone below the hock.']
];
const PE=[
['au','Auge','Eye',176,158,'Seitlich am Kopf: Das Pferd sieht fast rundum, direkt vor der Nase und hinter dem Schweif aber nicht.','On the side of the head: the horse sees almost all around, but not right in front of its nose or behind its tail.'],
['oh','Ohr','Ear',198,60,'Die Ohren zeigen, worauf das Pferd achtet. Nach hinten gelegt: Warnung oder Ärger.','The ears show what the horse is paying attention to. Laid back: warning or annoyance.'],
['st','Stirn','Forehead',132,128,'Zwischen Ohren und Augen. Hier sitzt der Stirnriemen der Trense.','Between the ears and the eyes. The browband of the bridle sits here.'],
['ge','Genick','Poll',236,92,'Das Gelenk zwischen Kopf und Hals. Beim Reiten soll es der höchste Punkt sein und nachgeben.','The joint between head and neck. When riding it should be the highest point and yield.'],
['nr','Nasenrücken','Bridge of the nose',76,212,'Der Verlauf von der Stirn zu den Nüstern. Hier liegt der Nasenriemen.','The line from the forehead to the nostrils. The noseband lies here.'],
['nu','Nüstern','Nostrils',48,284,'Das Pferd atmet nur durch die Nase. Weite, weiche Nüstern zeigen Ruhe.','The horse breathes only through its nose. Wide, soft nostrils show calm.'],
['ma','Maul','Muzzle',74,322,'Lippen und Kinn. Sehr fein und empfindlich, das Pferd tastet damit.','Lips and chin. Very fine and sensitive: the horse feels with them.'],
['ba','Backe','Cheek',214,214,'Hier liegt das Backenstück der Trense. Darunter die Ganasche.','The cheekpiece of the bridle lies here. Below it is the jowl.'],
['ka','Kehlgang','Throatlatch',256,264,'Die Stelle zwischen Unterkiefer und Hals. Der Kehlriemen darf nicht zu eng sitzen.','The area between the lower jaw and the neck. The throatlatch must not be too tight.'],
['mk','Mähne (Kamm)','Crest',420,186,'Der obere Halsrand. Bei gut aufgerichtetem Hals ist der Kamm leicht gewölbt.','The top edge of the neck. With a well-carried neck the crest is slightly arched.'],
['ha','Hals','Neck',372,250,'Eine tragende Brücke vom Kopf zum Rumpf. Ein lockerer Hals gehört zur Losgelassenheit.','A load-bearing bridge from head to body. A supple neck is part of “Losgelassenheit” (suppleness).'],
['wi','Widerrist','Withers',628,336,'Höchster Punkt des Rückens vor dem Sattel. Hier misst man das Stockmaß.','The highest point of the back in front of the saddle. The horse\'s height is measured here.'],
['rü','Rücken','Back',785,396,'Der Teil unter dem Sattel. Er soll schwingen und das Reitergewicht tragen.','The part under the saddle. It should swing and carry the rider\'s weight.'],
['le','Lende','Loin',925,374,'Die Verbindung von Rücken und Hinterhand. Eine kurze, kräftige Lende ist wichtig für die Schubkraft.','The link between back and hindquarters. A short, strong loin matters for pushing power.'],
['kr','Kruppe','Croup',1090,372,'Der höchste Teil der Hinterhand bis zum Schweifansatz. Kräftige Muskeln erzeugen den Schub.','The top of the hindquarters down to the dock. Strong muscles create the thrust.'],
['sa','Schweifansatz','Dock',1236,396,'Hier beginnt der Schweif. Ein schwingender Schweif zeigt einen losgelassenen Rücken.','Where the tail begins. A swinging tail shows a relaxed back.'],
['sh','Schweif','Tail',1338,480,'Der Schweif hilft gegen Fliegen und zeigt die Stimmung des Pferdes.','The tail helps against flies and shows the horse\'s mood.'],
['sl','Schulter','Shoulder',530,430,'Eine freie, weit ausgreifende Schulter bringt Raumgriff in den Gängen.','A free, far-reaching shoulder gives ground cover in the gaits.'],
['bu','Buggelenk','Point of shoulder',410,562,'Das Gelenk von Schulter und Oberarm, vorne an der Brust.','The joint of shoulder and upper arm, at the front of the chest.'],
['br','Brust','Chest',412,650,'Vorne zwischen den Vorderbeinen. Sie soll breit genug sein, aber nicht zu schwer.','At the front between the forelegs. It should be wide enough but not too heavy.'],
['ell','Ellbogen','Elbow',570,688,'Direkt vor dem Gurt. Der Gurt darf den Ellbogen nicht drücken.','Just in front of the girth. The girth must not press on the elbow.'],
['rp','Rippen (Rumpf)','Barrel',720,540,'Der Brustkorb: Platz für Herz und Lunge. Hier liegt der Sattelgurt.','The rib cage: room for heart and lungs. The girth lies here.'],
['bc','Bauch','Belly',765,690,'Die Unterseite des Rumpfes. Ein gut aufgezogener Bauch gibt dem Pferd Leichtigkeit.','The underside of the body. A well-tucked belly makes the horse look light.'],
['fl','Flanke','Flank',925,570,'Die weiche Stelle vor dem Hinterbein. Hier sieht man die Atmung.','The soft area in front of the hind leg. You can see the breathing here.'],
['hü','Hüfte (Hüfthöcker)','Point of hip',958,402,'Der Knochenhöcker seitlich an der Hinterhand, auch „Hüfthöcker“ genannt.','The bony point on the side of the hindquarters, also called the point of hip.'],
['os','Oberschenkel','Thigh',1130,590,'Der große Muskel der Hinterhand: die Kraftquelle für Schub und Tragen.','The big muscle of the hindquarters: the source of power for pushing and carrying.'],
['kn','Knie (hinten)','Stifle',1086,684,'Entspricht dem Knie des Menschen, vorne am Hinterbein.','Like the human knee, at the front of the hind leg.'],
['sp','Sprunggelenk','Hock',1280,884,'Das große Gelenk der Hinterhand. Beim Beugen der Hanken federt es mit.','The big joint of the hind leg. It flexes and springs when the haunches bend.'],
['hr','Röhrbein (hinten)','Hind cannon',1290,1010,'Wie vorne der lange Knochen unter dem Sprunggelenk, mit den Sehnen dahinter.','Like in front, the long bone below the hock, with the tendons behind it.'],
['hh','Hinterhuf','Hind hoof',1282,1210,'Der Huf trägt das Gewicht. Hufpflege und Hufschmied sind wichtig.','The hoof carries the weight. Hoof care and the farrier are important.'],
['va','Vorarm','Forearm',492,790,'Der Teil zwischen Ellbogen und Vorderknie, mit kräftigen Muskeln.','The part between elbow and knee, with strong muscles.'],
['vn','Vorderknie','Knee',510,918,'Das „Handgelenk“ des Pferdes, ein Paket mehrerer kleiner Knochen.','The horse\'s “wrist”, a package of several small bones.'],
['rv','Röhrbein (vorne)','Cannon',514,1015,'Unterhalb des Knies. Hier verlaufen die Beugesehnen – bei Pferden oft Problemzone.','Below the knee. The flexor tendons run here – often a problem area in horses.'],
['fe','Fesselgelenk','Fetlock',516,1096,'Das Gelenk über der Fessel. Es federt jeden Tritt ab.','The joint above the pastern. It absorbs every step.'],
['hv','Vorderhuf','Front hoof',455,1176,'Rund und fest. Der Huf wächst ständig nach und muss regelmäßig gepflegt werden.','Round and firm. The hoof keeps growing and needs regular care.']
];
/* Rückenlinie (x, y im 1420×1247-Bild) für die Klammern */
const TOP=[[540,275],[580,297],[610,310],[650,330],[700,358],[750,371],[800,373],[850,369],[900,360],[950,350],[1000,342],[1040,339],[1080,342],[1120,349],[1160,359],[1200,371],[1250,388]];
const ZONES=[['Widerrist',566,690,668,268],['Rücken',690,880,758,338],['Lende',880,990,942,318],['Kruppe',990,1230,1130,312]];
/* Auge (Bild 1300×1200): [id, de, en, x, y, Hinweis de, Hinweis en] */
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
['kf','Kronenfortsatz','Coronoid process',913,118,'Der vordere Fortsatz am Kieferast. Hier setzt ein Kaumuskel (Schläfenmuskel) an.','The front process of the jaw branch. A chewing muscle (temporalis) attaches here.'],
['gf','Gelenkfortsatz','Condyle',972,220,'Das runde Ende, das mit dem Schädel das Kiefergelenk bildet. Beim Kauen gleitet es hin und her.','The rounded end that forms the jaw joint with the skull. It glides back and forth when chewing.'],
['bz','Backenzähne','Molar teeth',507,452,'Sechs Backenzähne pro Seite mahlen das Futter. Das Gebiss braucht regelmäßig Kontrolle durch den Zahnarzt.','Six molars on each side grind the feed. The teeth need regular checks by the equine dentist.'],
['kl','Kinnloch','Mental foramen',271,558,'Eine kleine Öffnung, durch die ein Nerv austritt. Darüber liegt beim Pferd die Lade, auf der das Gebiss ruht.','A small opening where a nerve leaves the bone. Above it lies the bar on which the bit rests.'],
['sz','Schneidezähne','Incisor teeth',92,532,'Sechs Schneidezähne vorn. An ihnen erkennt man das Alter des Pferdes.','Six incisors at the front. They show the horse\'s age.'],
['km','Ansatz des Kaumuskels','Attachment of the masseter',846,482,'Die breite Fläche am Kieferast, an der der kräftige Kaumuskel (Masseter) ansetzt.','The broad surface of the jaw branch where the strong chewing muscle (masseter) attaches.'],
['la','Lade','Bar (interdental space)',232,512,'Die zahnlose Stelle zwischen Schneide- & Backenzähnen. Hier liegt das Gebiss. Der Knochen hat nur eine dünne Schleimhaut darüber, darum ist die Stelle sehr empfindlich.','The toothless gap between incisors & cheek teeth. The bit lies here. Only a thin lining covers the bone, so the spot is very sensitive.'],
['kw','Kieferwinkel','Angle of the jaw',905,628,'Hier biegt der Kiefer nach oben zum Gelenk. Du kannst diese Kante am Pferdekopf fühlen: Sie ist der hintere Rand der Ganasche.','Here the jaw turns upwards to the joint. You can feel this edge on the horse’s head: it is the rear border of the cheek.']
];
const PGL=[
['gb','Mundstück','Mouthpiece',262,226,'Es liegt quer im Maul, auf der Zunge & auf den beiden Laden. Die Hand des Reiters wirkt über den Zügel genau hier.','It lies across the mouth, on the tongue & on both bars. The rider’s hand acts right here through the rein.'],
['ge','Gelenk des Gebisses','Joint of the bit',273,350,'Dieses Gebiss ist einfach gebrochen: zwei Teile & ein Gelenk in der Mitte.','This bit is single-jointed: two parts & one joint in the middle.'],
['ri','Gebissring','Bit ring',372,142,'Er liegt außen am Maulwinkel. Hier sind Backenstück & Zügel festgemacht. Von oben siehst du ihn fast nur als Strich.','It lies outside at the corner of the mouth. Cheekpiece & rein are attached here. From above it looks almost like a line.'],
['la','Lade','Bar (interdental space)',226,390,'Die zahnlose Stelle zwischen Haken- & Backenzahn, links & rechts. Über dem Knochen liegt nur eine dünne Schleimhaut von 1 bis 2 Millimetern. Darum braucht es eine ruhige, weiche Hand.','The toothless gap between canine & cheek tooth, left & right. Only a thin lining of 1 to 2 millimetres covers the bone. That is why a quiet, soft hand matters.'],
['zr','Platz der Zunge','Space for the tongue',500,352,'Zwischen den beiden Kieferästen liegt die Zunge. Sie füllt das Maul fast ganz aus & trägt einen Teil vom Druck des Gebisses. Hier ist sie weggelassen, damit du die Laden siehst.','The tongue lies between the two halves of the jaw. It almost fills the mouth & carries part of the bit’s pressure. It is left out here so you can see the bars.'],
['sz','Schneidezähne','Incisor teeth',101,279,'Sechs Zähne vorn zum Abbeißen. Die dunkle Vertiefung heißt Kunde. Sie wird mit den Jahren kleiner & hilft, das Alter zu schätzen.','Six front teeth for biting off grass. The dark hollow is called the cup. It shrinks over the years & helps to estimate the age.'],
['hz','Hakenzahn','Canine tooth',192,284,'Ihn haben meist nur Hengste & Wallache. Stuten haben ihn selten.','Usually only stallions & geldings have it. Mares rarely do.'],
['vb','Erster Backenzahn','First cheek tooth',340,290,'Liegt das Gebiss zu hoch oder rutscht es zurück, stößt es hier an.','If the bit sits too high or slides back, it knocks here.'],
['bz','Backenzähne','Cheek teeth',610,262,'Sechs auf jeder Seite. Die harten Schmelzfalten mahlen das Futter wie eine Reibe.','Six on each side. The hard enamel folds grind the feed like a grater.'],
['ks','Kieferast','Branch of the jaw',930,178,'Der hintere Teil des Unterkiefers. Er führt nach oben zum Kiefergelenk.','The rear part of the lower jaw. It leads up to the jaw joint.'],
['gf','Gelenkfortsatz','Condyle',1134,128,'Er bildet mit dem Schädel das Kiefergelenk. Kaut das Pferd am Gebiss, bewegt es sich hier.','It forms the jaw joint with the skull. When the horse chews the bit, it moves here.']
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
['sf','Hahnenkamm','Frog stay',723,260,'Der Mittelgrat des Strahls auf der Innenseite. Außen, auf der anderen Seite, liegt die mittlere Strahlfurche.','The central ridge of the frog on the inside. On the outside, opposite, lies the central groove.'],
['kl','Leiste Strahl – Eckstrebe','Frog–bar ridge',572,364,'Hier sind Strahl & Eckstrebe zusammengewachsen. Außen liegt an dieser Stelle die seitliche Strahlfurche.','Frog & bar have grown together here. On the outside the collateral groove lies at this spot.'],
['be','Blättchen der Eckstrebe','Laminae of the bar',488,372,'Auch die Eckstrebe trägt innen feine Hornblättchen, denn sie ist ein Stück umgebogene Hufwand.','The bar has fine horny leaves inside too, because it is a piece of folded hoof wall.'],
['fs','Furche der Strahlspitze','Furrow over the frog apex',709,729,'Die Vertiefung innen über der Strahlspitze.','The hollow on the inside above the apex of the frog.'],
['bw','Hornblättchen der Wand','Laminae of the wall',460,946,'Sie greifen wie ein Reißverschluss in die Blättchen der Lederhaut. So hängt das Hufbein in der Hornkapsel.','They lock into the leaves of the corium like a zip. This is how the coffin bone hangs inside the hoof capsule.'],
['so','Sohle','Sole',716,1010,'Die Hornsohle von innen. Die kleinen Punkte sind Öffnungen für die feinen Zotten der Lederhaut, die das Horn bilden.','The horny sole from the inside. The small dots are openings for the fine papillae of the corium, which form the horn.'],
['hw','Hufwand','Hoof wall',693,1177,'Die Wand ist hier waagrecht durchgeschnitten. Man sieht, wie dick sie vorn an der Zehe ist.','The wall is cut through horizontally here. You can see how thick it is at the toe.']
];
const PR=[
['ba','Ballen','Bulb of the heel',531,172,'Die weichen, gepolsterten Hinterkanten des Hufs. Sie sollen sauber, trocken & ohne Risse sein.','The soft padded rear of the hoof. It should be clean, dry & free of cracks.'],
['st','Strahl','Frog',855,413,'Der weiche V-förmige Keil in der Hufmitte. Er federt & gibt Halt. Er soll fest, aber nicht hart sein & nicht stinken.','The soft V-shaped wedge in the middle. It cushions & grips. It should be firm, not hard, & not smell bad.'],
['mf','Mittlere Strahlfurche','Central groove',737,283,'Die Vertiefung in der Mitte des Strahls. Tiefe, übel riechende Spalten sind ein Alarmzeichen für Strahlfäule.','The hollow in the middle of the frog. Deep, foul-smelling cracks are a warning sign of thrush.'],
['sf','Seitliche Strahlfurche','Collateral groove',574,463,'Die Furchen links & rechts neben dem Strahl. Hier sammeln sich Schmutz & Feuchtigkeit. Beim Auskratzen gründlich, aber behutsam reinigen.','The grooves either side of the frog. Dirt & moisture collect here. Clean them thoroughly but gently.'],
['ss','Strahlspitze','Apex of the frog',734,838,'Die vordere Spitze des Strahls. Sie zeigt zur Zehe.','The front tip of the frog. It points towards the toe.'],
['tr','Trachte','Heel',1088,429,'Das hintere Ende der Hufwand. Hier knickt die Wand nach innen & wird zur Eckstrebe.','The rear end of the hoof wall. Here the wall turns inwards & becomes the bar.'],
['es','Eckstrebe','Bar',981,582,'Die Hornleiste, die von der Trachte nach vorn neben dem Strahl läuft. Sie stützt die Trachte, wenn das Pferd den Huf belastet.','The ridge of horn that runs forward from the heel beside the frog. It supports the heel under load.'],
['sg','Sohlenwinkel','Seat of corn',1101,546,'Die Ecke zwischen Eckstrebe & Wand. Hier entsteht die Steingalle, eine schmerzhafte Quetschung, bei der das Pferd plötzlich lahmen kann.','The corner between bar & wall. A corn, a painful bruise, forms here & can make the horse suddenly lame.'],
['so','Sohle','Sole',734,1000,'Die Hornplatte zwischen Wand & Strahl. Sie ist leicht nach innen gewölbt, damit das Pferd nicht auf der Sohle steht.','The plate of horn between wall & frog. It is slightly arched so the horse does not stand on the sole.'],
['wl','Weiße Linie','White line',725,1169,'Hier wachsen Sohle & Wand zusammen. Am echten Huf ist sie hell, die Zeichnung zeigt sie dunkel. Der Hufschmied richtet sich beim Nageln nach ihr.','Sole & wall grow together here. On a real hoof it is pale; the drawing shows it dark. The farrier uses it as a guide when nailing.'],
['bl','Hornblättchen','Horny laminae',298,789,'Feine Blättchen an der Innenseite der Wand. Sie greifen in die Lederhaut & halten die Wand fest.','Fine leaves on the inside of the wall. They lock into the corium & hold the wall in place.'],
['ze','Zehe','Toe',725,1270,'Der vordere Teil der Hufwand. Hier ist die Wand am dicksten. Beim Abfußen rollt der Huf über die Zehe ab.','The front part of the hoof wall. The wall is thickest here. The hoof rolls over the toe as it leaves the ground.'],
['sw','Seitenwand','Quarter',234,774,'Der seitliche Teil der Hufwand zwischen Zehe & Trachte. Auf dem unteren Rand der Wand, dem Tragrand, liegt das Hufeisen auf.','The side of the hoof wall between toe & heel. The shoe rests on the lower edge of the wall, the bearing edge.']
];
const PHE=[
['he','Hufeisen','Horseshoe',710,1259,'Es schützt die Hufwand vor Abrieb. Es liegt nur auf dem Tragrand, nicht auf der Sohle.','It protects the hoof wall from wear. It rests only on the bearing edge, not on the sole.'],
['fz','Falz','Fuller',1192,600,'Die Rinne im Eisen. In ihr sitzen die Nagelköpfe geschützt.','The groove in the shoe. The nail heads sit protected in it.'],
['hn','Hufnagel','Horseshoe nail',1123,1070,'Die Nägel gehen nur durch das Horn der Wand, das hat kein Gefühl. Fehlt ein Nagel oder steht er vor, sag es dem Stall.','The nails go only through the horn of the wall, which has no feeling. If a nail is missing or sticks out, tell the yard.'],
['ln','Letzter Nagel','Last nail',250,757,'Am Vorderhuf reichen die Nägel nur bis zur Mitte. So kann sich der Huf hinten beim Auftreten weiten.','On the front hoof the nails go only as far as the middle. This lets the back of the hoof widen at each step.'],
['se','Schenkelende','Heel of the shoe',1049,280,'Das hintere Ende des Eisens. Es stützt die Trachte & die Eckstrebe.','The rear end of the shoe. It supports the heel & the bar.'],
['ba','Ballen','Bulb of the heel',855,155,'Die weichen Hinterkanten des Hufs. Sie liegen hinter dem Eisen frei.','The soft rear of the hoof. It lies free behind the shoe.'],
['mf','Mittlere Strahlfurche','Central groove',676,406,'Auch mit Eisen gehört sie beim Auskratzen dazu. Sie soll trocken sein & nicht stinken.','With a shoe on it still needs picking out. It should be dry & not smell.'],
['sf','Seitliche Strahlfurche','Collateral groove',507,368,'Hier klemmen sich Steinchen gern zwischen Strahl & Eisen ein. Vor & nach dem Reiten nachsehen.','Small stones like to wedge in here between frog & shoe. Check before & after riding.'],
['st','Strahlschenkel','Branch of the frog',812,435,'Der Strahl hat zwei Schenkel, die vorn in der Strahlspitze zusammenlaufen. Er bleibt auch beim beschlagenen Huf frei.','The frog has two branches that meet at the apex. It stays free on a shod hoof too.'],
['es','Eckstrebe','Bar',991,445,'Die Hornleiste zwischen Trachte & Strahl. Hier liegt sie zum Teil unter dem Eisen.','The ridge of horn between heel & frog. Here the shoe covers part of it.'],
['so','Sohle','Sole',991,833,'Die gewölbte Hornplatte. Zwischen ihr & dem Eisen setzt sich Schmutz fest: dort zuerst auskratzen.','The arched plate of horn. Dirt packs in between it & the shoe: pick out there first.']
];
const PG=[
['nh','Hinterer Zehennerv','Palmar digital nerve',850,514,'Der gelbe Strang hinter der Arterie. Er leitet das Gefühl aus dem hinteren Teil des Hufes. Der Tierarzt kann ihn betäuben, um herauszufinden, ob die Lahmheit vom Huf kommt.','The yellow cord behind the artery. It carries feeling from the back part of the hoof. The vet can numb it to find out whether lameness comes from the hoof.'],
['nv','Vorderer Zehennerv','Dorsal digital nerve',687,908,'Der dünnere gelbe Ast. Er zieht schräg über die Arterie nach vorn zur Fessel & Krone.','The thinner yellow branch. It runs obliquely across the artery to the front of the pastern & coronet.'],
['za','Zehenarterie','Digital artery',812,627,'Das rote Gefäß bringt frisches Blut in den Huf. An der Fessel kannst du hier den Puls fühlen. Ist er stark & der Huf heiß, sag sofort dem Reitlehrer Bescheid.','The red vessel brings fresh blood to the hoof. You can feel the pulse here at the fetlock. If it is strong & the hoof is hot, tell your riding instructor at once.'],
['zv','Zehenvene','Digital vein',733,746,'Das blaue Gefäß führt das Blut aus dem Huf zurück. Es liegt vor der Arterie.','The blue vessel carries the blood back from the hoof. It lies in front of the artery.'],
['kg','Kronvenengeflecht','Coronary plexus',650,1200,'Ein dichtes Netz aus Venen rund um den Kronrand. Hier sammelt sich das Blut aus dem Huf. Jeder Tritt hilft, es nach oben zu drücken.','A dense net of veins around the coronet. Blood from the hoof collects here. Every step helps to push it upward.'],
['fa','Arterie des Fesselbeins','Pastern artery',690,802,'Ein Ast der Zehenarterie. Er versorgt die Vorderseite der Fessel.','A branch of the digital artery. It supplies the front of the pastern.'],
['ft','Fesselträger','Suspensory ligament',738,170,'Das starke Band hinter dem Röhrbein. Es trägt das Fesselgelenk, damit es nicht durchsackt.','The strong ligament behind the cannon bone. It carries the fetlock joint so that it does not sink.'],
['tb','Tiefe Beugesehne','Deep flexor tendon',783,965,'Sie läuft hinten am Bein hinunter bis zum Hufbein. Sie beugt den Huf.','It runs down the back of the leg to the coffin bone. It bends the hoof.'],
['sb','Spornband','Ligament of the ergot',808,856,'Ein schmales Band vom Sporn, der kleinen Hornwarze im Kötenzopf, schräg hinunter zum Huf. Es kreuzt Nerven & Gefäße.','A narrow band from the ergot, the small horny growth in the fetlock tuft, obliquely down to the hoof. It crosses nerves & vessels.'],
['hk','Hufknorpel','Lateral cartilage',775,1135,'Eine Knorpelplatte an jeder Seite des Hufbeins. Ihr oberer Rand ragt aus dem Huf & ist unter der Haut zu fühlen.','A plate of cartilage on each side of the coffin bone. Its upper edge stands above the hoof & can be felt under the skin.'],
['kl','Kronlederhaut','Coronary corium',420,1335,'Der gut durchblutete Wulst unter dem Kronrand. Von hier wächst die Hornwand nach unten.','The well-supplied ridge beneath the coronet. The hoof wall grows down from here.'],
['wl','Wandlederhaut','Laminar corium',520,1440,'Die empfindliche Schicht unter der Hornwand, hier freigelegt. Ihre feinen Blättchen halten die Wand am Hufbein fest. Entzündet sie sich, heißt das Hufrehe.','The sensitive layer beneath the hoof wall, laid bare here. Its fine leaves hold the wall to the coffin bone. When it is inflamed, this is called laminitis.']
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
const PFH=[
['gr','Griffelbein','Splint bone',818,241,'Der schmale Knochen seitlich am Röhrbein. Sein unteres Ende ist wie ein kleiner Knopf & lässt sich gut ertasten.','The slim bone beside the cannon bone. Its lower end is like a small button & easy to feel.'],
['ft','Fesselträger','Suspensory ligament',867,195,'Das starke Band hinter dem Röhrbein. Es trägt das Fesselgelenk, damit es nicht durchsackt.','The strong ligament behind the cannon bone. It carries the fetlock joint so that it does not sink.'],
['bs','Beugesehnen','Flexor tendons',943,116,'Hinter dem Röhrbein liegen die Sehnen, die das untere Bein beugen. Sie sollen klar, kühl & trocken sein.','The tendons that bend the lower leg lie behind the cannon bone. They should be clear, cool & dry.'],
['fg','Fesselgelenk','Fetlock joint',772,525,'Hier treffen Röhrbein, Fesselbein & Gleichbeine zusammen. Das Gelenk federt bei jedem Tritt.','Cannon bone, long pastern bone & sesamoids meet here. The joint gives like a spring at every step.'],
['ve','Seitliche Zehenvene','Lateral digital vein',958,508,'Das Blutgefäß liegt dicht unter der Haut & verzweigt sich zum Huf hin.','The blood vessel lies just under the skin & branches towards the hoof.'],
['bh','Kötenzopf','Fetlock tuft',997,683,'Das lange Haar hinten am Fesselgelenk, auch Fesselbehang genannt.','The long hair at the back of the fetlock joint, also called feather.'],
['ss','Schenkel des Fesselträgers','Suspensory branch',708,686,'Dieser Zweig zieht schräg nach vorn zur Strecksehne.','This branch runs obliquely forward to the extensor tendon.'],
['kg','Krongelenk','Pastern joint',597,930,'Das Gelenk zwischen Fesselbein & Kronbein. Von außen sieht man es kaum.','The joint between long & short pastern bone. You can hardly see it from outside.'],
['hk','Hufknorpel','Lateral cartilage',750,1041,'Eine Knorpelplatte an jeder Seite des Hufbeins. Ihr oberer Rand ragt aus dem Huf & ist unter der Haut zu fühlen.','A plate of cartilage on each side of the coffin bone. Its upper edge stands above the hoof & can be felt under the skin.'],
['kr','Kronrand','Coronet',583,1070,'Der Wulst am oberen Rand des Hufes. Von hier wächst das Horn nach unten.','The ridge at the top edge of the hoof. The horn grows down from here.'],
['hw','Hornwand','Hoof wall',472,1216,'Das harte Horn außen. Zehenwand & Fessel sollen von der Seite dieselbe Richtung haben.','The hard horn on the outside. Seen from the side, toe wall & pastern should have the same direction.'],
['hn','Hufnägel','Nail ends',450,1346,'Die umgebogenen Enden der Hufnägel. Sie halten das Eisen & dürfen nicht abstehen.','The bent-over ends of the nails. They hold the shoe & must not stick out.'],
['ka','Zehenkappe','Toe clip',193,1355,'Der hochgezogene Lappen vorn am Hufeisen. Er verhindert, dass das Eisen verrutscht.','The drawn-up tab at the front of the shoe. It keeps the shoe from slipping.']
];
const PFS=[
['sl','Seitliche Strecksehne','Lateral extensor tendon',692,158,'Die schmalere Strecksehne an der Außenseite.','The narrower extensor tendon on the outside.'],
['st','Gemeinsame Strecksehne','Common extensor tendon',657,278,'Sie läuft vorn über Fessel & Huf hinunter & streckt das untere Bein.','It runs down the front over pastern & hoof & straightens the lower leg.'],
['rb','Röhrbein','Cannon bone',746,300,'Der lange, gerade Knochen über dem Fesselgelenk.','The long, straight bone above the fetlock joint.'],
['gr','Griffelbein','Splint bone',804,235,'Der schmale Knochen seitlich am Röhrbein. Sein unteres Ende ist wie ein kleiner Knopf & lässt sich gut ertasten.','The slim bone beside the cannon bone. Its lower end is like a small button & easy to feel.'],
['ft','Fesselträger','Suspensory ligament',849,193,'Das starke Band hinter dem Röhrbein. Es trägt das Fesselgelenk, damit es nicht durchsackt.','The strong ligament behind the cannon bone. It carries the fetlock joint so that it does not sink.'],
['tb','Tiefe Beugesehne','Deep flexor tendon',926,173,'Sie läuft hinten am Bein hinunter, über das Strahlbein & bis zum Hufbein. Sie beugt den Huf.','It runs down the back of the leg, over the navicular bone & to the coffin bone. It bends the hoof.'],
['ob','Oberflächliche Beugesehne','Superficial flexor tendon',961,250,'Sie liegt ganz hinten, direkt unter der Haut. Darum tastet man dort nach Wärme & Schwellung.','It lies furthest back, just under the skin. That is where you feel for heat & swelling.'],
['fg','Fesselgelenk','Fetlock joint',742,531,'Hier treffen Röhrbein, Fesselbein & Gleichbeine zusammen. Das Gelenk federt bei jedem Tritt.','Cannon bone, long pastern bone & sesamoids meet here. The joint gives like a spring at every step.'],
['ve','Seitliche Zehenvene','Lateral digital vein',946,500,'Das Blutgefäß liegt dicht unter der Haut & verzweigt sich zum Huf hin.','The blood vessel lies just under the skin & branches towards the hoof.'],
['rg','Ringband','Annular ligament',999,465,'Ein festes Band, das die Beugesehnen hinten am Fesselgelenk hält.','A firm band that holds the flexor tendons at the back of the fetlock joint.'],
['fp','Fesselplatte','Digital annular ligament',907,693,'Eine Bindegewebsplatte, die die Beugesehnen am Fesselbein festhält.','A plate of connective tissue that holds the flexor tendons against the long pastern bone.'],
['ss','Schenkel des Fesselträgers','Suspensory branch',717,675,'Dieser Zweig zieht schräg nach vorn zur Strecksehne.','This branch runs obliquely forward to the extensor tendon.'],
['fb','Fesselbein','Long pastern bone',662,805,'Der Knochen zwischen Fesselgelenk & Kronbein.','The bone between fetlock joint & short pastern bone.'],
['kg','Krongelenk','Pastern joint',589,941,'Das Gelenk zwischen Fesselbein & Kronbein. Von außen sieht man es kaum.','The joint between long & short pastern bone. You can hardly see it from outside.'],
['hk','Hufknorpel','Lateral cartilage',671,1106,'Eine Knorpelplatte an jeder Seite des Hufbeins. Ihr oberer Rand ragt aus dem Huf & ist unter der Haut zu fühlen.','A plate of cartilage on each side of the coffin bone. Its upper edge stands above the hoof & can be felt under the skin.'],
['sb','Seitenband des Hufgelenks','Collateral ligament of the coffin joint',506,1151,'Es hält das Hufgelenk seitlich stabil.','It keeps the coffin joint stable at the side.'],
['hb','Hufbein','Coffin bone',392,1211,'Der unterste Knochen. Er liegt ganz in der Hufkapsel.','The lowest bone. It lies entirely inside the hoof capsule.']
];
const PFQ=[
['st','Gemeinsame Strecksehne','Common extensor tendon',662,206,'Sie läuft vorn über Fessel & Huf hinunter & streckt das untere Bein.','It runs down the front over pastern & hoof & straightens the lower leg.'],
['rb','Röhrbein','Cannon bone',702,341,'Der lange, gerade Knochen über dem Fesselgelenk.','The long, straight bone above the fetlock joint.'],
['ft','Fesselträger','Suspensory ligament',835,93,'Das starke Band hinter dem Röhrbein. Es trägt das Fesselgelenk, damit es nicht durchsackt.','The strong ligament behind the cannon bone. It carries the fetlock joint so that it does not sink.'],
['tb','Tiefe Beugesehne','Deep flexor tendon',900,178,'Sie läuft hinten am Bein hinunter, über das Strahlbein & bis zum Hufbein. Sie beugt den Huf.','It runs down the back of the leg, over the navicular bone & to the coffin bone. It bends the hoof.'],
['ob','Oberflächliche Beugesehne','Superficial flexor tendon',955,275,'Sie liegt ganz hinten, direkt unter der Haut. Darum tastet man dort nach Wärme & Schwellung.','It lies furthest back, just under the skin. That is where you feel for heat & swelling.'],
['gb','Gleichbein','Sesamoid bone',875,563,'Zwei kleine Knochen hinten am Fesselgelenk, im Schnitt sieht man einen. Sie führen die Beugesehnen.','Two small bones at the back of the fetlock joint, one shows in the section. They guide the flexor tendons.'],
['fg','Fesselgelenk','Fetlock joint',745,641,'Hier treffen Röhrbein, Fesselbein & Gleichbeine zusammen. Das Gelenk federt bei jedem Tritt.','Cannon bone, long pastern bone & sesamoids meet here. The joint gives like a spring at every step.'],
['fb','Fesselbein','Long pastern bone',650,791,'Der Knochen zwischen Fesselgelenk & Kronbein.','The bone between fetlock joint & short pastern bone.'],
['gl','Unteres Gleichbeinband','Distal sesamoidean ligament',737,896,'Es führt von den Gleichbeinen nach unten & setzt den Zug des Fesselträgers fort.','It runs down from the sesamoids & carries on the pull of the suspensory ligament.'],
['kg','Krongelenk','Pastern joint',609,1015,'Das Gelenk zwischen Fesselbein & Kronbein. Von außen sieht man es kaum.','The joint between long & short pastern bone. You can hardly see it from outside.'],
['kb','Kronbein','Short pastern bone',542,1068,'Der kurze Knochen zwischen Fesselbein & Hufbein. Er steckt zur Hälfte im Huf.','The short bone between long pastern & coffin bone. Half of it sits inside the hoof.'],
['kr','Kronrand','Coronet',409,1071,'Der Wulst am oberen Rand des Hufes. Von hier wächst das Horn nach unten.','The ridge at the top edge of the hoof. The horn grows down from here.'],
['hg','Hufgelenk','Coffin joint',497,1180,'Das unterste Gelenk, ganz im Huf verborgen. Es lässt viel Bewegung zu.','The lowest joint, hidden inside the hoof. It allows a lot of movement.'],
['sr','Strahlbein','Navicular bone',589,1205,'Der kleine Knochen hinter dem Hufgelenk. Über ihn läuft die tiefe Beugesehne.','The small bone behind the coffin joint. The deep flexor tendon runs over it.'],
['sp','Strahlpolster','Digital cushion',729,1205,'Ein weiches, elastisches Kissen über Strahl & Ballen. Es dämpft jeden Tritt.','A soft, elastic cushion above frog & heels. It softens every step.'],
['hb','Hufbein','Coffin bone',422,1238,'Der unterste Knochen. Er liegt ganz in der Hufkapsel.','The lowest bone. It lies entirely inside the hoof capsule.'],
['hw','Hornwand','Hoof wall',309,1266,'Das harte Horn außen. Zehenwand & Fessel sollen von der Seite dieselbe Richtung haben.','The hard horn on the outside. Seen from the side, toe wall & pastern should have the same direction.'],
['hs','Hornsohle','Sole',459,1365,'Der Boden der Hufkapsel aus Horn. Er schützt das Hufbein von unten.','The horn floor of the hoof capsule. It protects the coffin bone from below.']
];
const PF=[
['sg','Sprunggelenk','Hock',462,247,'Das große Gelenk des Hinterbeins. Es besteht aus mehreren kleinen Knochen.','The large joint of the hind leg. It is made of several small bones.'],
['gr','Griffelbein','Splint bone',430,379,'Der schmale Knochen, der seitlich am Röhrbein anliegt. Eine Verdickung heißt „Überbein“.','The slim bone beside the cannon bone. A swelling there is called a splint.'],
['rb','Röhrbein','Cannon bone',484,484,'Der lange, glatte Knochen zwischen Sprunggelenk & Fessel. Hinter ihm liegen die Beugesehnen.','The long smooth bone between hock & fetlock. The flexor tendons run behind it.'],
['gb','Gleichbeine','Sesamoids',412,674,'Zwei kleine Knochen hinten am Fesselgelenk. Sie führen die Sehnen und fangen Druck ab.','Two small bones at the back of the fetlock. They guide the tendons and take pressure.'],
['fg','Fesselgelenk (normal)','Fetlock joint (normal)',462,656,'Hier steht das Gelenk gerade über der Fessel. Das Bein trägt gleichmäßig und die Sehnen werden nicht überdehnt.','The joint sits straight above the pastern. The leg carries evenly and the tendons are not overstretched.'],
['fb','Fesselbein','Long pastern bone',511,770,'Der Knochen zwischen Fesselgelenk und Kronbein. Seine Neigung entscheidet, wie weich der Tritt wird.','The bone between fetlock joint and short pastern. Its angle decides how soft the stride is.'],
['kb','Kronbein','Short pastern bone',544,823,'Der kurze Knochen zwischen Fesselbein und Hufbein.','The short bone between long pastern and coffin bone.'],
['hb','Hufbein','Coffin bone',577,894,'Der Knochen im Huf, ganz vom Horn umgeben.','The bone inside the hoof, entirely enclosed by horn.'],
['ue','Überköten','Over-shot fetlock',1228,669,'Das Fesselgelenk kippt nach vorn (überkötet), das Bein steht „über“ der Fessel. Das belastet Gelenk und Sehnen. Sag dem Reitlehrer Bescheid, wenn du so etwas siehst.','The fetlock joint is pushed forward, the leg stands “over” the pastern. This strains joint and tendons. Tell your riding instructor if you see this.']
];
const PO=[
['hh','Hornhaut','Cornea',1385,560,'Die klare, gewölbte Vorderseite des Auges. Kratzer und Trübungen hier sind schmerzhaft: sofort dem Reitlehrer zeigen.','The clear, curved front of the eye. Scratches and clouding here are painful: show your riding instructor at once.'],
['vk','Vordere Augenkammer','Anterior chamber',1250,948,'Der Raum zwischen Hornhaut & Iris. Er ist mit klarem Kammerwasser gefüllt.','The space between cornea & iris. It is filled with clear aqueous fluid.'],
['ir','Regenbogenhaut (Iris)','Iris',1168,410,'Die Blende des Auges. Sie macht die Pupille weiter oder enger. Beim Pferd ist die Pupille ein liegendes Oval.','The aperture of the eye. It makes the pupil wider or narrower. In the horse the pupil is a horizontal oval.'],
['tk','Traubenkörner','Corpora nigra',1198,570,'Dunkle Knötchen am Pupillenrand, oben größer als unten. Sie beschatten das Auge wie ein kleiner Sonnenschirm. Der Mensch hat sie nicht.','Dark knobs on the pupil edge, larger above than below. They shade the eye like a small parasol. Humans do not have them.'],
['li','Linse','Crystalline lens',1020,730,'Die klare Linse bündelt das Licht auf der Netzhaut. Im Bild ist sie herausgenommen, die gestrichelte Linie zeigt ihren Umriss.','The clear lens focuses light onto the retina. In the picture it is taken out, the dashed line shows its outline.'],
['zk','Strahlenkörper','Ciliary body',1010,1080,'Ein Ring aus feinen Falten rund um die Linse, auch Ziliarkörper genannt. Er hält die Linse & bildet das Kammerwasser.','A ring of fine folds around the lens. It holds the lens & makes the aqueous fluid.'],
['gk','Glaskörper','Vitreous body',660,600,'Im Bild ist dieser Raum leer. Im lebenden Auge füllt ihn eine klare Gelmasse & gibt dem Auge seine runde Form.','In the picture this space is empty. In the living eye a clear gel fills it & gives the eye its round shape.'],
['ah','Aderhaut','Choroid',1000,1271,'Die dunkle Schicht unter der Lederhaut, voller Blutgefäße. Hinten oben glänzt sie beim Pferd wie ein Spiegel. Darum leuchten Pferdeaugen im Lampenlicht.','The dark layer beneath the sclera, full of blood vessels. At the upper back it shines like a mirror in the horse. That is why horse eyes glow in lamplight.'],
['ld','Lederhaut','Sclera',405,930,'Die feste, weiße Außenhaut des Augapfels. Sie hält das Auge in Form.','The tough white outer coat of the eyeball. It keeps the eye in shape.'],
['bh','Bindehaut','Conjunctiva',1110,218,'Die dünne, feuchte Haut innen im Lid. Sie überzieht auch den vorderen Augapfel. Ist sie gerötet, ist das Auge gereizt oder entzündet.','The thin, moist lining inside the lid. It also covers the front of the eyeball. If it is red, the eye is irritated or inflamed.'],
['sn','Sehnerv','Optic nerve',250,752,'Das Kabel zum Gehirn. Es trägt das Bild vom Auge ins Gehirn.','The cable to the brain. It carries the picture from the eye to the brain.'],
['bf','Blinder Fleck','Blind spot (optic disc)',434,792,'Hier verlassen die Nervenfasern das Auge. An dieser Stelle gibt es keine Lichtsinneszellen, das Pferd sieht dort nichts.','Here the nerve fibres leave the eye. There are no light-sensing cells at this spot, so the horse sees nothing there.'],
['ft','Fettpolster','Fat behind the eye',295,985,'Weiches Fett hinter dem Auge. Es polstert den Augapfel & lässt ihm Platz zum Bewegen.','Soft fat behind the eye. It cushions the eyeball & leaves it room to move.'],
['um','Unterer gerader Augenmuskel','Inferior rectus muscle',390,1165,'Ein Augenmuskel, der das Auge nach unten dreht.','An eye muscle that turns the eye downward.']
];
const PAV=[
['ol','Oberlid','Upper lid',946,152,'Das obere Augenlid, hier durchgeschnitten. Es schützt das Auge.','The upper eyelid, cut through here. It protects the eye.'],
['ul','Unterlid','Lower lid',1255,392,'Das untere Augenlid, hier durchgeschnitten.','The lower eyelid, cut through here.'],
['hh','Hornhaut','Cornea',1096,257,'Die klare, gewölbte Vorderseite des Auges. Kratzer und Trübungen hier sind schmerzhaft: sofort dem Reitlehrer zeigen.','The clear, curved front of the eye. Scratches and clouding here are painful: show your riding instructor at once.'],
['bh','Bindehaut','Conjunctiva',1187,412,'Die dünne, feuchte Haut zwischen Lid & Auge. Ist sie gerötet, ist das Auge gereizt oder entzündet.','The thin, moist lining between lid & eye. If it is red, the eye is irritated or inflamed.'],
['li','Linse','Crystalline lens',1022,330,'Die klare Linse bündelt das Licht auf der Netzhaut, ähnlich wie bei einer Kamera.','The clear lens focuses light onto the retina, much like a camera.'],
['gk','Glaskörper','Vitreous body',898,457,'Die klare Gelmasse im Augeninneren. Sie füllt den größten Teil des Auges und gibt ihm seine runde Form.','The clear gel inside the eye. It fills most of the eye and gives it its round shape.'],
['ld','Lederhaut','Sclera',694,460,'Die feste, weiße Außenhaut des Augapfels. Sie hält das Auge in Form.','The tough white outer coat of the eyeball. It keeps the eye in shape.'],
['nh','Netzhaut','Retina',1045,630,'Die innerste Schicht. Sie fängt das Licht auf und macht daraus Signale für das Gehirn.','The innermost layer. It catches the light and turns it into signals for the brain.'],
['bf','Blinder Fleck','Blind spot (optic disc)',958,640,'Hier verlassen die Nervenfasern das Auge. An dieser Stelle gibt es keine Lichtsinneszellen, das Pferd sieht dort nichts.','Here the nerve fibres leave the eye. There are no light-sensing cells at this spot, so the horse sees nothing there.'],
['sn','Sehnerv','Optic nerve',760,735,'Das Kabel zum Gehirn. Es trägt das Bild vom Auge ins Gehirn.','The cable to the brain. It carries the picture from the eye to the brain.'],
['rb','Rückziehmuskel','Retractor bulbi muscle',820,805,'Er zieht das ganze Auge ein Stück in die Augenhöhle zurück, wenn etwas zu nahe kommt. Dann schiebt sich das dritte Augenlid davor. Der Mensch hat ihn nicht.','It pulls the whole eye back into the socket when something comes too close. The third eyelid then slides across. Humans do not have it.'],
['om','Oberer gerader Augenmuskel','Superior rectus muscle',587,620,'Einer der Muskeln, die den Augapfel bewegen. Er dreht das Auge nach oben.','One of the muscles that move the eyeball. It turns the eye upward.'],
['um','Unterer gerader Augenmuskel','Inferior rectus muscle',797,980,'Ein Augenmuskel, der das Auge nach unten dreht.','An eye muscle that turns the eye downward.'],
['us','Unterer schräger Augenmuskel','Inferior oblique muscle',1178,560,'Er läuft quer unter dem Auge & dreht es. Im Bild ist er quer durchgeschnitten.','It runs across below the eye & rotates it. In the picture it is cut across.'],
['le','Lidheber','Elevator of the upper eyelid',553,510,'Der Muskel, der das obere Augenlid hebt.','The muscle that lifts the upper eyelid.'],
['td','Tränendrüse','Lacrimal gland',664,185,'Sie liegt oben unter dem Knochen & bildet die Tränen. Die halten das Auge feucht & sauber.','It lies at the top under the bone & makes the tears. They keep the eye moist & clean.'],
['kn','Knochen über dem Auge','Bone above the eye',596,230,'Der Knochenbogen über dem Auge, hier durchgeschnitten. Du kannst ihn beim Pferd gut ertasten.','The arch of bone above the eye, cut through here. You can feel it easily on a horse.'],
['ft','Fettpolster','Fat behind the eye',771,644,'Weiches Fett hinter dem Auge. Es polstert den Augapfel & lässt ihm Platz zum Bewegen.','Soft fat behind the eye. It cushions the eyeball & leaves it room to move.'],
['sm','Schläfenmuskel','Temporal muscle',280,610,'Ein Kaumuskel hinter dem Auge. Er hilft, den Unterkiefer zu schließen.','A chewing muscle behind the eye. It helps to close the lower jaw.'],
['sw','Schädelwand','Wall of the skull',305,792,'Der Knochen zwischen Auge & Gehirn.','The bone between eye & brain.']
];
const PM=[
['km','Kaumuskel','Masseter',226,228,'Der kräftigste Muskel am Kopf. Er schließt den Kiefer & mahlt das Futter. Ein zu enger Nasenriemen hindert ihn beim Kauen.','The strongest muscle of the head. It closes the jaw & grinds the feed. A tight noseband stops it from working.'],
['rm','Riemenmuskel','Splenius',366,222,'Liegt oben am Hals. Er streckt & hebt Hals & Kopf.','Lies along the top of the neck. It extends & raises neck & head.'],
['kh','Kopf-Hals-Arm-Muskel','Brachiocephalicus',372,332,'Zieht vom Kopf bis zum Oberarm. Er führt das Vorderbein nach vorn. Darum braucht ein weiter Schritt einen freien Hals.','Runs from the head to the upper arm. It brings the foreleg forward, so a long stride needs a free neck.'],
['dr','Drosselrinne','Jugular groove',362,470,'Die Rinne zwischen zwei Halsmuskeln. Darin läuft die große Halsvene, an der der Tierarzt Blut abnimmt.','The groove between two neck muscles. It holds the large neck vein, where the vet takes blood.'],
['bk','Brustkiefermuskel','Sternomandibularis',322,396,'Läuft unten am Hals zum Unterkiefer. Er beugt Kopf & Hals. Wird er sehr dick, geht das Pferd oft gegen die Hand.','Runs along the underside of the neck to the lower jaw. It flexes head & neck. If it gets very thick, the horse often leans against the hand.'],
['kz','Kapuzenmuskel','Trapezius',488,335,'Hält das Schulterblatt am Widerrist & hebt das Bein. Hier drückt ein zu enger Sattel zuerst.','Holds the shoulder blade at the withers & lifts the leg. A saddle that is too narrow presses here first.'],
['dm','Deltamuskel','Deltoid',492,560,'Liegt außen auf der Schulter. Er beugt das Schultergelenk.','Lies on the outside of the shoulder. It flexes the shoulder joint.'],
['tz','Dreiköpfiger Armmuskel','Triceps',545,572,'Der große Muskel über dem Ellbogen. Er streckt den Ellbogen & hält das Pferd im Stehen aufrecht.','The big muscle above the elbow. It extends the elbow & keeps the standing horse upright.'],
['bm','Brustmuskel','Pectoral',642,690,'Trägt den Rumpf mit & führt das Vorderbein zurück. Der Sattelgurt liegt auf ihm.','Helps carry the trunk & draws the foreleg back. The girth lies on it.'],
['sm','Sägemuskel','Serratus',645,590,'Links & rechts je einer. Zwischen ihnen hängt der Brustkorb wie in einem Tragegurt, denn das Pferd hat kein Schlüsselbein.','One on each side. The rib cage hangs between them as in a sling, because the horse has no collarbone.'],
['rü','Breiter Rückenmuskel','Latissimus dorsi',674,464,'Der Fächer hinter der Schulter. Er zieht das Vorderbein zurück. Er liegt direkt unter dem Sattel.','The fan behind the shoulder. It draws the foreleg back. It lies right under the saddle.'],
['rb','Rücken-Lendenbinde','Thoracolumbar fascia',856,388,'Die helle, feste Sehnenplatte. Darunter liegt der lange Rückenmuskel. Er soll schwingen, nicht tragen wie ein Brett.','The pale, firm sheet of tendon. The long back muscle lies beneath it. It should swing, not stiffen like a board.'],
['bs','Schiefer Bauchmuskel','Oblique abdominal',850,576,'Hilft beim Ausatmen & trägt die Eingeweide. Arbeitet der Bauch, kann sich der Rücken heben.','Helps the horse breathe out & carries the gut. When the belly works, the back can lift.'],
['ss','Spanner der Schenkelbinde','Tensor fasciae latae',1060,522,'Hebt das Hinterbein & führt es nach vorn unter den Körper.','Lifts the hind leg & brings it forward under the body.'],
['gm','Gesäßmuskel','Gluteal',1140,480,'Macht die Kruppe rund & kräftig. Er arbeitet beim Antreten, Springen & Versammeln.','Makes the croup round & strong. It works when the horse sets off, jumps & collects.'],
['zs','Zweiköpfiger Schenkelmuskel','Biceps femoris',1195,560,'Der große Schubmuskel. Er streckt Knie & Sprunggelenk & schiebt den Rumpf nach vorn.','The great pushing muscle. It extends stifle & hock & drives the body forward.'],
['hs','Halbsehniger Muskel','Semitendinosus',1248,480,'Formt die hintere Kante des Schenkels. Er beugt das Knie & schiebt mit.','Shapes the back edge of the thigh. It flexes the stifle & helps push.'],
['bh','Beugesehnen','Flexor tendons',528,1035,'Unter dem Vorderknie & dem Sprunggelenk gibt es fast keine Muskeln mehr, nur Sehnen. Taste sie täglich ab: warm oder dick heißt Pause & Reitlehrer holen.','Below knee & hock there is almost no muscle, only tendon. Feel them every day: warm or swollen means stop & fetch your instructor.']
];
const PVH=[
['ma','Mähne','Mane',490,170,'Fällt meist auf eine Seite. Von hinten siehst du, ob der Hals gerade vor dem Rumpf steht.','Usually falls to one side. From behind you can see whether the neck is straight in front of the body.'],
['kr','Kruppe','Croup',300,300,'Sieh von hinten nach: Beide Seiten sollen gleich hoch & gleich voll sein.','Look from behind: both sides should be equally high & equally full.'],
['sr','Schweifrübe','Dock',368,345,'Der feste Teil des Schweifs mit den Schweifwirbeln. Getragen & pendelnd heißt: Der Rücken ist locker.','The firm part of the tail with the tail bones. Carried & swinging means the back is loose.'],
['os','Oberschenkel','Thigh',275,560,'Die Kraft der Hinterhand. Zu wenig Muskeln siehst du von hinten zuerst.','The power of the hindquarters. Too little muscle shows from behind first.'],
['us','Unterschenkel','Gaskin',285,740,'Vom Knie zum Sprunggelenk. Außen & innen soll er gleich kräftig sein.','From stifle to hock. It should be equally strong inside & outside.'],
['sp','Sprunggelenk','Hock',302,890,'Von hinten sollen beide gerade unter dem Körper stehen, nicht zueinander & nicht nach außen.','From behind both should stand straight under the body, neither in nor out.'],
['rb','Röhrbein','Hind cannon',305,1010,'Senkrecht unter dem Sprunggelenk. Hinten laufen die Beugesehnen.','Vertical below the hock. The flexor tendons run down the back.'],
['fe','Fesselgelenk','Fetlock',306,1125,'Federt jeden Tritt ab. Hinten hängt der Kötenbehang.','Absorbs every step. The feather grows at the back.'],
['ba','Ballen','Heel bulbs',308,1190,'Das weiche Polster hinten am Huf. Beim Auskratzen immer mit ansehen.','The soft pad at the back of the hoof. Always look at it when picking out.'],
['vh','Vorderhuf','Front hoof',508,1075,'Auf gerader Linie sollen die Hinterhufe den Vorderhufen folgen. Reiter nennen das Geraderichten.','On a straight line the hind hooves should follow the front hooves. Riders call it straightness.']
];
const PVS=[
['hh','Hüfthöcker','Point of hip',278,342,'Die breiteste Stelle des Pferdes. Am Boxentor & in der Stallgasse stößt es sich hier.','The widest part of the horse. It knocks itself here on doors & in the aisle.'],
['kb','Kreuzbein','Sacrum',398,275,'Verbindet die Wirbelsäule mit dem Becken. Hier geht der Schub in den Rücken über.','Links the spine to the pelvis. The push passes into the back here.'],
['sw','Schweifwirbel','Tail vertebrae',378,400,'Rund 18 kleine Wirbel. Sie werden nach unten immer dünner.','About 18 small vertebrae, getting thinner towards the tip.'],
['si','Sitzbeinhöcker','Point of buttock',310,398,'Der hinterste Punkt des Beckens. Hier setzen die Schenkelmuskeln an.','The rearmost point of the pelvis. The thigh muscles attach here.'],
['gu','Großer Umdreher','Greater trochanter',262,430,'Der Höcker oben am Oberschenkelbein. Hier zieht der Gesäßmuskel.','The bump at the top of the femur. The gluteal muscle pulls here.'],
['ob','Oberschenkelbein','Femur',300,520,'Der kräftigste Knochen des Pferdes, tief in den Muskeln.','The strongest bone of the horse, deep inside the muscles.'],
['kg','Kniegelenk','Stifle joint',300,658,'Zwei runde Gelenkköpfe stehen auf dem Schienbein. Es entspricht deinem Knie.','Two round joint heads rest on the tibia. It matches your own knee.'],
['sc','Schienbein','Tibia',310,770,'Verbindet Knie & Sprunggelenk.','Connects stifle & hock.'],
['fb','Fersenbein','Point of hock',298,880,'Entspricht deiner Ferse. Hier endet die Achillessehne.','Matches your heel. The Achilles tendon ends here.'],
['sg','Sprunggelenk','Hock',312,925,'Ein Paket aus mehreren Knochen. Es beugt sich & federt.','A package of several bones. It flexes & springs.'],
['gb','Griffelbeine','Splint bones',299,1025,'Zwei dünne Knochen links & rechts am Röhrbein: Reste früherer Zehen.','Two thin bones on either side of the cannon: remains of earlier toes.'],
['gl','Gleichbeine','Sesamoid bones',312,1140,'Zwei kleine Knochen hinten am Fesselgelenk. Über sie laufen die Beugesehnen.','Two small bones at the back of the fetlock. The flexor tendons run over them.'],
['fs','Fesselbein','Long pastern bone',310,1166,'Der erste Zehenknochen unter dem Fesselgelenk.','The first toe bone below the fetlock.'],
['hu','Hufbein','Coffin bone',310,1217,'Der letzte Zehenknochen, ganz im Huf.','The last toe bone, fully inside the hoof.']
];
const POH=[
['oh','Ohr','Ear',403,72,'Von oben siehst du, wohin jedes Ohr zeigt: dorthin hört das Pferd.','From the saddle you see where each ear points: that is where the horse is listening.'],
['ge','Genick','Poll',463,150,'Der Punkt gleich hinter den Ohren. Er soll beim Reiten der höchste sein.','The spot just behind the ears. When riding it should be the highest point.'],
['mk','Mähnenkamm','Crest',451,330,'Er soll gerade vor dem Widerrist liegen. Kippt er zur Seite, ist das Pferd schief.','It should lie straight in front of the withers. If it tips to one side, the horse is crooked.'],
['sl','Schulter','Shoulder',538,500,'Schmaler als die Hüfte. Darum soll die Schulter vor die Hinterhand gerichtet werden, nicht umgekehrt.','Narrower than the hips. That is why the shoulders are placed in front of the quarters, not the other way round.'],
['wi','Widerrist','Withers',465,632,'Hier beginnt der Sattel. Der Wirbelkanal des Sattels darf nirgends aufliegen.','The saddle starts here. Its gullet must not touch the spine anywhere.'],
['sa','Sattellage','Saddle area',523,765,'Links & rechts der Wirbelsäule liegt der Sattel auf den Rückenmuskeln.','Left & right of the spine the saddle rests on the back muscles.'],
['rü','Rücken','Back',459,800,'Die Wirbelsäule liegt genau in der Mitte. Sitze gerade darüber.','The spine lies exactly in the middle. Sit straight above it.'],
['le','Lende','Loin',459,970,'Hier sind keine Rippen mehr. Der Sattel darf nicht so weit nach hinten reichen.','There are no ribs here. The saddle must not reach this far back.'],
['hü','Hüfte','Point of hip',601,1090,'Die breiteste Stelle. In der Stallgasse & an Türen genug Platz lassen.','The widest part. Leave enough room in the aisle & at doors.'],
['kr','Kruppe','Croup',463,1200,'Von oben rund wie ein Apfel. Hier sitzt der Motor.','Round as an apple from above. This is the engine.'],
['sr','Schweifansatz','Dock',467,1312,'Pendelt er gleichmäßig nach links & rechts, ist der Rücken locker.','If it swings evenly left & right, the back is loose.']
];
const POM=[
['oh','Ohrmuskeln','Ear muscles',473,92,'Viele kleine Muskeln drehen jedes Ohr einzeln.','Many small muscles turn each ear on its own.'],
['ha','Halsmuskeln','Neck muscles',501,300,'Von oben sollen beide Seiten gleich dick sein. Eine dicke Seite zeigt: Das Pferd geht schief.','From above both sides should be equally thick. One thick side shows that the horse goes crooked.'],
['kz','Kapuzenmuskel','Trapezius',523,638,'Das Dreieck am Widerrist. Hier drückt ein zu enger Sattel zuerst.','The triangle at the withers. A saddle that is too narrow presses here first.'],
['br','Breiter Rückenmuskel','Latissimus dorsi',395,700,'Der Fächer hinter der Schulter. Er zieht das Vorderbein zurück.','The fan behind the shoulder. It draws the foreleg back.'],
['rb','Rücken-Lendenbinde','Thoracolumbar fascia',405,930,'Die helle Sehnenplatte. Auf der anderen Seite ist sie abgenommen, damit du die Muskeln darunter siehst.','The pale sheet of tendon. On the other side it is removed so you can see the muscles beneath.'],
['lr','Langer Rückenmuskel','Longissimus',528,880,'Liegt unter der Binde links & rechts der Wirbelsäule. Auf ihm sitzt du. Er soll schwingen.','Lies beneath the fascia, left & right of the spine. You sit on it. It should swing.'],
['gm','Gesäßmuskel','Gluteal',551,1080,'Reicht weit nach vorn auf den Rücken. So kommt der Schub der Hinterhand in den Rücken.','Reaches far forward onto the back. This is how the push of the quarters reaches the back.'],
['zs','Zweiköpfiger Schenkelmuskel','Biceps femoris',568,1232,'Der große Schubmuskel hinten an der Kruppe.','The great pushing muscle at the back of the croup.'],
['sh','Schweifmuskeln','Tail muscles',475,1330,'Heben, senken & drehen den Schweif.','They lift, lower & turn the tail.']
];
const POS=[
['sk','Schädel','Skull',481,85,'Hier von hinten oben gesehen, weil der Kopf nach unten hängt.','Seen from above & behind, because the head hangs down.'],
['at','Atlas','Atlas (C1)',487,206,'Der erste Halswirbel mit breiten Flügeln. Er trägt den Kopf.','The first neck vertebra with broad wings. It carries the head.'],
['hw','Halswirbel','Neck vertebrae',467,362,'Sieben Stück. Der Hals ist der beweglichste Teil der Wirbelsäule.','Seven of them. The neck is the most mobile part of the spine.'],
['sb','Schulterblatt','Scapula',535,560,'Hängt nur an Muskeln neben den Rippen. Der Sattel darf nicht darauf liegen.','Hangs beside the ribs on muscle only. The saddle must not lie on it.'],
['bw','Brustwirbel','Thoracic vertebrae',473,720,'18 Wirbel. Auf den Dornfortsätzen in der Mitte darf nie ein Sattel aufliegen.','18 vertebrae. A saddle must never rest on the spines in the middle.'],
['ri','Rippen','Ribs',378,800,'18 auf jeder Seite. Sie tragen den Sattel. Vorne sind sie eng, hinten weit.','18 on each side. They carry the saddle. Narrow in front, wide behind.'],
['qf','Querfortsätze','Transverse processes',523,1014,'Die breiten Fortsätze der Lendenwirbel. Hier gibt es keine Rippen, darum trägt die Lende keinen Sattel.','The broad side processes of the lumbar vertebrae. There are no ribs here, so the loin carries no saddle.'],
['hh','Hüfthöcker','Point of hip',591,1074,'Die breiteste Stelle des Pferdes.','The widest part of the horse.'],
['kb','Kreuzbein','Sacrum',473,1168,'Fünf verwachsene Wirbel, fest mit dem Becken verbunden.','Five fused vertebrae joined firmly to the pelvis.'],
['ob','Oberschenkelbein','Femur',571,1155,'Von oben kurz, weil es schräg nach unten vorn steht.','Looks short from above because it slopes down & forward.'],
['gu','Großer Umdreher','Greater trochanter',585,1212,'Der Höcker oben am Oberschenkelbein. Hier zieht der Gesäßmuskel.','The bump at the top of the femur. The gluteal muscle pulls here.'],
['si','Sitzbeinhöcker','Point of buttock',533,1282,'Der hinterste Punkt des Beckens.','The rearmost point of the pelvis.'],
['sw','Schweifwirbel','Tail vertebrae',475,1330,'Die Fortsetzung der Wirbelsäule im Schweif.','The continuation of the spine in the tail.']
];
const PKM=[
['oh','Ohr','Ear',320,190,'Die Ohren drehen sich einzeln & zeigen, worauf das Pferd achtet. Nach hinten gelegt heißt: Vorsicht!','The ears turn on their own & show what the horse is attending to. Pinned back means: careful!'],
['om','Ohrmuskeln','Ear muscles',620,455,'Der flache Fächer zieht das Ohr nach innen & vorn. Der Stirnriemen darf hier nicht drücken.','The flat fan pulls the ear inwards & forwards. The browband must not press here.'],
['st','Stirn','Forehead',540,660,'Die breite Fläche zwischen den Augen. Hier liegt fast nur Haut auf dem Knochen.','The broad area between the eyes. Here there is little more than skin over bone.'],
['au','Auge','Eye',342,700,'Weit außen am Kopf: Das Pferd sieht fast rundum, direkt vor der Nase aber nicht.','Far out on the side of the head: the horse sees almost all around, but not right in front of its nose.'],
['nl','Nasen-Lippenheber','Levator nasolabialis',425,950,'Hebt die Oberlippe & weitet die Nüster.','Raises the upper lip & widens the nostril.'],
['nr','Nasenrücken','Bridge of the nose',540,1000,'Hier liegt der Nasenriemen. Unten wird der Knochen dünn: Der Riemen gehört auf den festen Teil.','The noseband lies here. Lower down the bone gets thin: the strap belongs on the firm part.'],
['os','Sehne der Oberlippe','Tendon of the upper lip',540,1420,'Zwei Muskeln treffen sich hier in einer Sehne. Damit hebt das Pferd die Oberlippe, zum Beispiel beim Flehmen.','Two muscles meet here in one tendon. With it the horse lifts its upper lip, for example in the flehmen response.'],
['nu','Nüstern','Nostrils',655,1445,'Das Pferd atmet nur durch die Nase. Weite, weiche Nüstern zeigen Ruhe.','The horse breathes only through the nose. Wide, soft nostrils show calm.'],
['mu','Maul','Muzzle',540,1580,'Lippen & Kinn. Sehr fein & empfindlich, das Pferd tastet damit.','Lips & chin. Very fine & sensitive: the horse feels with them.']
];
const PKS=[
['hb','Hinterhaupt','Occiput',500,350,'Der hinterste Teil des Schädels. Dahinter beginnt das Genick.','The rearmost part of the skull. The poll begins behind it.'],
['sb','Scheitelbein','Parietal bone',500,480,'Deckt das Gehirn von oben.','Covers the brain from above.'],
['uk','Unterkiefer','Lower jaw',408,600,'Nur seine Spitze ist zu sehen. Hier zieht der Schläfenmuskel beim Kauen.','Only its tip is visible. The temporal muscle pulls here when chewing.'],
['sn','Stirnbein','Frontal bone',650,690,'Breit & flach zwischen den Augen.','Broad & flat between the eyes.'],
['ah','Augenhöhle','Eye socket',318,730,'Ein geschlossener Knochenring schützt das Auge.','A closed ring of bone protects the eye.'],
['tb','Tränenbein','Lacrimal bone',380,840,'Der kleine Knochen am inneren Augenwinkel. Hier beginnt der Tränenkanal.','The small bone at the inner corner of the eye. The tear duct begins here.'],
['nb','Nasenbein','Nasal bone',480,1000,'Lang & nach unten immer dünner, vorn ganz ohne Stütze. Ein tiefer, enger Nasenriemen kann hier schaden.','Long & ever thinner towards the tip, with no support at the end. A low, tight noseband can do harm here.'],
['ok','Oberkiefer','Upper jaw',385,960,'Trägt die oberen Backenzähne. Ihre Wurzeln reichen tief in den Knochen.','Carries the upper cheek teeth. Their roots reach deep into the bone.'],
['un','Unteraugenloch','Infraorbital foramen',435,1048,'Hier tritt der Nerv aus, der Nüstern & Oberlippe fühlen lässt.','The nerve that gives feeling to nostrils & upper lip comes out here.'],
['nh','Nasenhöhle','Nasal cavity',505,1330,'Der große Luftweg. Am lebenden Pferd liegen Knorpel & weiche Nüstern darüber.','The large airway. In the living horse cartilage & soft nostrils cover it.'],
['zk','Zwischenkieferbein','Incisive bone',470,1400,'Trägt die oberen Schneidezähne.','Carries the upper incisors.'],
['sz','Schneidezähne','Incisors',540,1590,'Sechs oben, sechs unten. An ihnen schätzt man das Alter.','Six above, six below. They are used to estimate age.']
];
const SETS=[
 {k:'ab',v:'auge',lay:'Augapfel',layE:'Eyeball',g:'Der Augapfel des Pferdes, senkrecht durchgeschnitten: rechts ist vorn, links geht der Sehnerv zum Gehirn. Er ist gut vier Zentimeter lang & eines der größten Augen unter den Landtieren.',gE:'The eyeball of the horse, cut vertically: front is on the right, on the left the optic nerve runs to the brain. It is a good four centimetres long & among the largest eyes of any land animal.',src:'Sisson, The Anatomy of the Domestic Animals, 2. Aufl., Philadelphia: Saunders, 1914, Fig. 694 (NCSU Libraries über Internet Archive; gemeinfrei), Beschriftung entfernt',srcE:'Sisson, The Anatomy of the Domestic Animals, 2nd ed., Philadelphia: Saunders, 1914, Fig. 694 (NCSU Libraries via Internet Archive; public domain), lettering removed',de:'Auge im Schnitt',en:'Eye in section',img:'img/auge_augapfel.jpg',W:1530,H:1410,P:PO,pos:'center 50%',
  alt:'Der Augapfel des Pferdes im Schnitt.',altE:'The eyeball of the horse in section.',cap:'Der Augapfel des Pferdes im Schnitt. Namen nach der Buchlegende, „Glaskörper“ ergänzt.',capE:'The eyeball of the horse in section. Names after the book legend, “vitreous body” added.'},
 {k:'av',v:'auge',lay:'Augenhöhle',layE:'Eye socket',hid:true,g:'So sitzt das Auge im Kopf: geschützt von Knochen, gepolstert mit Fett & bewegt von Muskeln. Im Bild schaut das Auge nach rechts oben.',gE:'This is how the eye sits in the head: protected by bone, cushioned with fat & moved by muscles. In the picture the eye looks to the upper right.',src:'Sisson, The Anatomy of the Domestic Animals, 2. Aufl., Philadelphia: Saunders, 1914, Fig. 692, nach Ellenberger in Leiserings Atlas (NCSU Libraries über Internet Archive; gemeinfrei), Beschriftung entfernt',srcE:'Sisson, The Anatomy of the Domestic Animals, 2nd ed., Philadelphia: Saunders, 1914, Fig. 692, after Ellenberger in Leisering’s Atlas (NCSU Libraries via Internet Archive; public domain), lettering removed',de:'Auge im Schnitt',en:'Eye in section',img:'img/auge_hoehle.jpg',W:1575,H:1400,P:PAV,pos:'center 50%',
  alt:'Das Auge in der Augenhöhle, im Schnitt.',altE:'The eye in its socket, in section.',cap:'Das Auge in der Augenhöhle, im Schnitt. Namen nach der Buchlegende.',capE:'The eye in its socket, in section. Names after the book legend.'},
 {k:'ex',v:'seite',lay:'Haut',layE:'Skin',g:'Die Außenansicht zeigt die Körperteile, die im Reitunterricht & in der Richtersprache benannt werden. Tippe auf Muskeln oder Skelett: Es ist dasselbe Pferd in derselben Haltung.',gE:'The outside view shows the body parts named in lessons & by judges. Tap muscles or skeleton: it is the same horse in the same position.',src:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, Bd. 1: Das Pferd, 3. Aufl., Leipzig, Tafel 1, Fig. 1; Zeichnung: Hermann Dittrich (Accademia Albertina, Turin, über Internet Archive; Public Domain Mark 1.0), Beschriftung entfernt',srcE:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, vol. 1: Das Pferd, 3rd ed., Leipzig, plate 1, Fig. 1; drawing: Hermann Dittrich (Accademia Albertina, Turin, via Internet Archive; Public Domain Mark 1.0), lettering removed',de:'Äußeres',en:'Exterior',img:'img/pferd_seite_haut.jpg',W:1420,H:1247,P:PE,pos:'center 45%',br:true,
  alt:'Das Pferd von der Seite.',altE:'The horse from the side.',cap:'Das Pferd von der Seite.',capE:'The horse from the side.'},
 {k:'mu',v:'seite',lay:'Muskeln',layE:'Muscles',g:'Dasselbe Pferd ohne Haut. Muskeln ziehen, Sehnen übertragen den Zug auf die Knochen. Wer sie kennt, versteht, wo der Sattel liegt, wo der Schub entsteht & was Lösen bedeutet.',gE:'The same horse without its skin. Muscles pull, tendons pass the pull to the bones. Knowing them explains where the saddle lies, where the push comes from & why warming up matters.',src:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, Bd. 1: Das Pferd, 3. Aufl., Leipzig, Tafel 2, Fig. 2; Zeichnung: Hermann Dittrich (Accademia Albertina, Turin, über Internet Archive; Public Domain Mark 1.0), Beschriftung entfernt',srcE:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, vol. 1: Das Pferd, 3rd ed., Leipzig, plate 2, Fig. 2; drawing: Hermann Dittrich (Accademia Albertina, Turin, via Internet Archive; Public Domain Mark 1.0), lettering removed',de:'Muskeln',en:'Muscles',img:'img/pferd_seite_muskeln.jpg',W:1420,H:1247,P:PM,pos:'center 45%',
  alt:'Die Muskeln des Pferdes von der Seite.',altE:'The muscles of the horse from the side.',cap:'Die Muskeln des Pferdes von der Seite.',capE:'The muscles of the horse from the side.'},
 {k:'sk',v:'seite',lay:'Skelett',layE:'Skeleton',g:'Das Skelett trägt das ganze Pferd: Wirbelsäule, Rippenkorb, Schulter, Becken & vier lange Beine. Die feine Linie zeigt den Umriss mit Haut.',gE:'The skeleton carries the whole horse: spine, rib cage, shoulder, pelvis & four long legs. The fine line shows the outline with skin.',src:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, Bd. 1: Das Pferd, 3. Aufl., Leipzig, Tafel 3, Fig. 3; Zeichnung: Hermann Dittrich (Accademia Albertina, Turin, über Internet Archive; Public Domain Mark 1.0), Beschriftung entfernt',srcE:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, vol. 1: Das Pferd, 3rd ed., Leipzig, plate 3, Fig. 3; drawing: Hermann Dittrich (Accademia Albertina, Turin, via Internet Archive; Public Domain Mark 1.0), lettering removed',de:'Skelett',en:'Skeleton',img:'img/pferd_seite_skelett.jpg',W:1420,H:1247,P:PS,pos:'center 45%',
  alt:'Das Skelett des Pferdes von der Seite.',altE:'The skeleton of the horse from the side.',cap:'Das Skelett des Pferdes von der Seite.',capE:'The skeleton of the horse from the side.'},
 {k:'vh',v:'hinten',lay:'Haut',layE:'Skin',g:'So sieht der Richter das Pferd, wenn es von ihm weg geht: Steht es gerade? Folgen die Hinterbeine den Vorderbeinen?',gE:'This is what the judge sees when the horse moves away: is it straight? Do the hind legs follow the forelegs?',src:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, Bd. 1: Das Pferd, 3. Aufl., Leipzig, Tafel 5, Fig. 7; Zeichnung: Hermann Dittrich (Accademia Albertina, Turin, über Internet Archive; Public Domain Mark 1.0), Beschriftung entfernt',srcE:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, vol. 1: Das Pferd, 3rd ed., Leipzig, plate 5, Fig. 7; drawing: Hermann Dittrich (Accademia Albertina, Turin, via Internet Archive; Public Domain Mark 1.0), lettering removed',de:'Von hinten',en:'From behind',img:'img/pferd_hinten_haut.jpg',W:818,H:1246,P:PVH,pos:'center 6%',
  alt:'Das Pferd von hinten.',altE:'The horse from behind.',cap:'Das Pferd von hinten.',capE:'The horse from behind.'},
 {k:'vs',v:'hinten',lay:'Skelett',layE:'Skeleton',hid:true,g:'Becken & Hinterbeine tragen den Schub. Von hinten sieht man, wie die Knochen übereinander stehen.',gE:'Pelvis & hind legs carry the push. From behind you see how the bones stand one above the other.',src:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, Bd. 1: Das Pferd, 3. Aufl., Leipzig, Tafel 5, Fig. 9; Zeichnung: Hermann Dittrich (Accademia Albertina, Turin, über Internet Archive; Public Domain Mark 1.0), Beschriftung entfernt',srcE:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, vol. 1: Das Pferd, 3rd ed., Leipzig, plate 5, Fig. 9; drawing: Hermann Dittrich (Accademia Albertina, Turin, via Internet Archive; Public Domain Mark 1.0), lettering removed',de:'Von hinten',en:'From behind',img:'img/pferd_hinten_skelett.jpg',W:818,H:1246,P:PVS,pos:'center 6%',
  alt:'Das Skelett von hinten.',altE:'The skeleton from behind.',cap:'Das Skelett von hinten.',capE:'The skeleton from behind.'},
 {k:'oh',v:'oben',lay:'Haut',layE:'Skin',g:'Fast so siehst du dein Pferd vom Sattel aus. Vorn schmal, hinten breit: Darum fällt das Geraderichten so schwer.',gE:'Almost what you see from the saddle. Narrow in front, wide behind: that is why straightness is so hard.',src:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, Bd. 1: Das Pferd, 3. Aufl., Leipzig, Tafel 6, Fig. 10; Zeichnung: Hermann Dittrich (Accademia Albertina, Turin, über Internet Archive; Public Domain Mark 1.0), Beschriftung entfernt',srcE:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, vol. 1: Das Pferd, 3rd ed., Leipzig, plate 6, Fig. 10; drawing: Hermann Dittrich (Accademia Albertina, Turin, via Internet Archive; Public Domain Mark 1.0), lettering removed',de:'Von oben',en:'From above',img:'img/pferd_oben_haut.jpg',W:932,H:1420,P:POH,pos:'center 50%',
  alt:'Das Pferd von oben.',altE:'The horse from above.',cap:'Das Pferd von oben.',capE:'The horse from above.'},
 {k:'om',v:'oben',lay:'Muskeln',layE:'Muscles',hid:true,g:'Auf diesen Muskeln liegt der Sattel. Rechts ist die helle Sehnenplatte abgenommen, links nicht.',gE:'The saddle rests on these muscles. On the right the pale sheet of tendon is removed, on the left it is not.',src:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, Bd. 1: Das Pferd, 3. Aufl., Leipzig, Tafel 6, Fig. 11; Zeichnung: Hermann Dittrich (Accademia Albertina, Turin, über Internet Archive; Public Domain Mark 1.0), Beschriftung entfernt',srcE:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, vol. 1: Das Pferd, 3rd ed., Leipzig, plate 6, Fig. 11; drawing: Hermann Dittrich (Accademia Albertina, Turin, via Internet Archive; Public Domain Mark 1.0), lettering removed',de:'Von oben',en:'From above',img:'img/pferd_oben_muskeln.jpg',W:932,H:1420,P:POM,pos:'center 50%',
  alt:'Die Rückenmuskeln von oben.',altE:'The back muscles from above.',cap:'Die Rückenmuskeln von oben.',capE:'The back muscles from above.'},
 {k:'os',v:'oben',lay:'Skelett',layE:'Skeleton',hid:true,g:'Von oben sieht man die Wirbelsäule als gerade Achse, dazu die Rippen, die den Sattel tragen.',gE:'From above you see the spine as a straight axis, with the ribs that carry the saddle.',src:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, Bd. 1: Das Pferd, 3. Aufl., Leipzig, Tafel 6, Fig. 12; Zeichnung: Hermann Dittrich (Accademia Albertina, Turin, über Internet Archive; Public Domain Mark 1.0), Beschriftung entfernt',srcE:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, vol. 1: Das Pferd, 3rd ed., Leipzig, plate 6, Fig. 12; drawing: Hermann Dittrich (Accademia Albertina, Turin, via Internet Archive; Public Domain Mark 1.0), lettering removed',de:'Von oben',en:'From above',img:'img/pferd_oben_skelett.jpg',W:932,H:1420,P:POS,pos:'center 50%',
  alt:'Das Skelett von oben.',altE:'The skeleton from above.',cap:'Das Skelett von oben.',capE:'The skeleton from above.'},
 {k:'hz',g:'Die Knochen des Hinterbeins als klare Zeichnung, von hinten und von der Seite. Die Buchstaben im Bild gehören zur Legende des Buches, in den Punkten stehen sie in Klammern.',gE:'The bones of the hind leg as a clear drawing, from behind and from the side. The letters in the picture belong to the book legend; in the points they are given in brackets.',src:'Meysey-Thompson, The Horse, its origin and development combined with stable practice, S. 155, Plate III (Biodiversity Heritage Library; gemeinfrei)',srcE:'Meysey-Thompson, The Horse, its origin and development combined with stable practice, p. 155, Plate III (Biodiversity Heritage Library; public domain)',de:'Hinterbein (Zeichnung)',en:'Hind leg (drawing)',img:'img/hinterbein_plate3.jpg',W:1200,H:1334,P:PZ,pos:'center 50%',
  alt:'Knochen des Hinterbeins, Zeichnung, von hinten und von der Seite',altE:'Bones of the hind leg, drawing, from behind and from the side',cap:'Die Knochen des Hinterbeins, Plate III aus Meysey-Thompson. Namen nach der Buchlegende, übersetzt. Punkte nur an der Seitenansicht (rechts).',capE:'The bones of the hind leg, Plate III from Meysey-Thompson. Names after the book legend, translated. Points only on the side view (right).'},
 {k:'ko',v:'kopf',lay:'Muskeln',layE:'Muscles',g:'Von vorn sieht man, wie weit die Augen seitlich sitzen. Darum sieht das Pferd fast rundherum, hat aber direkt vor der Nase einen toten Winkel.',gE:'From the front you see how far to the sides the eyes sit. A horse sees almost all round, but has a blind spot right in front of its nose.',src:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, Bd. 1: Das Pferd, 3. Aufl., Leipzig, Tafel 10, Kopf; Zeichnung: Hermann Dittrich (Accademia Albertina, Turin, über Internet Archive; Public Domain Mark 1.0), Beschriftung entfernt',srcE:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, vol. 1: Das Pferd, 3rd ed., Leipzig, plate 10, head; drawing: Hermann Dittrich (Accademia Albertina, Turin, via Internet Archive; Public Domain Mark 1.0), lettering removed',de:'Kopf von vorn',en:'Head, front',img:'img/pferd_kopf_muskeln.jpg',W:1080,H:1648,P:PKM,pos:'center 22%',
  alt:'Der Kopf von vorn, ohne Haut.',altE:'The head from the front, without skin.',cap:'Der Kopf von vorn, ohne Haut.',capE:'The head from the front, without skin.'},
 {k:'ks',v:'kopf',lay:'Schädel',layE:'Skull',hid:true,g:'Der Schädel zeigt, wo Nasenriemen & Trense auf Knochen liegen & wie dünn das Nasenbein vorn wird.',gE:'The skull shows where noseband & bridle lie on bone & how thin the nasal bone gets at the front.',src:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, Bd. 1: Das Pferd, 3. Aufl., Leipzig, Tafel 10, Schädel; Zeichnung: Hermann Dittrich (Accademia Albertina, Turin, über Internet Archive; Public Domain Mark 1.0), Beschriftung entfernt',srcE:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, vol. 1: Das Pferd, 3rd ed., Leipzig, plate 10, skull; drawing: Hermann Dittrich (Accademia Albertina, Turin, via Internet Archive; Public Domain Mark 1.0), lettering removed',de:'Kopf von vorn',en:'Head, front',img:'img/pferd_kopf_schaedel.jpg',W:1080,H:1648,P:PKS,pos:'center 40%',
  alt:'Der Schädel von vorn.',altE:'The skull from the front.',cap:'Der Schädel von vorn.',capE:'The skull from the front.'},
 {k:'uk',g:'Der Unterkiefer trägt die unteren Zähne & ist am Kiefergelenk beweglich. Auf der zahnlosen Lade zwischen Schneide- & Backenzähnen liegt beim Reiten das Gebiss.',gE:'The lower jaw carries the lower teeth & moves at the jaw joint. The bit rests on the toothless bar between incisors & cheek teeth.',src:'Neu gezeichnet nach dem Foto in Axe, The Horse, London: Gresham, 1906, Abb. 290 (gemeinfrei; Internet Archive / NCSU Libraries über Flickr Commons).',srcE:'Redrawn after the photo in Axe, The Horse, London: Gresham, 1906, Fig. 290 (public domain; Internet Archive / NCSU Libraries via Flickr Commons).',de:'Unterkiefer',en:'Lower jaw',img:'img/unterkiefer_seite.jpg',W:1200,H:780,P:PU,pos:'center 50%',
  alt:'Unterkiefer des Pferdes von der Seite',altE:'Horse lower jaw from the side',cap:'Der Unterkiefer von der Seite.',capE:'The lower jaw from the side.'},
 {k:'gl',g:'Du schaust von oben auf den Unterkiefer, links ist vorn. So liegt das Gebiss im Maul: quer über den beiden Laden, hinter dem Hakenzahn & vor dem ersten Backenzahn. Zunge & Lippen sind weggelassen.',gE:'You look down on the lower jaw, front is on the left. This is how the bit lies in the mouth: across both bars, behind the canine & in front of the first cheek tooth. Tongue & lips are left out.',src:'Neu gezeichnet nach „Roman Horse Mandible (FindID 858682)“, The Portable Antiquities Scheme / Frank Basford, CC BY 2.0 (creativecommons.org/licenses/by/2.0), Wikimedia Commons. Fehlende Teile, Schneidezähne & Gebiss ergänzt. Dicke der Schleimhaut: Frontiers in Veterinary Science 2022, doi 10.3389/fvets.2022.879048.',srcE:'Redrawn after “Roman Horse Mandible (FindID 858682)”, The Portable Antiquities Scheme / Frank Basford, CC BY 2.0 (creativecommons.org/licenses/by/2.0), Wikimedia Commons. Missing parts, incisors & bit added. Thickness of the lining: Frontiers in Veterinary Science 2022, doi 10.3389/fvets.2022.879048.',de:'Gebiss auf der Lade',en:'Bit on the bars',img:'img/gebiss_lade.jpg',W:1200,H:700,P:PGL,pos:'3% 50%',
  alt:'Unterkiefer des Pferdes von oben mit Gebiss',altE:'Horse lower jaw from above with a bit',cap:'So liegt das Gebiss auf der Lade.',capE:'How the bit lies on the bars.'},
 {k:'hf',g:'Der Huf ist das Wichtigste am Pferd, das ein Reiter täglich pflegt: auskratzen, ansehen, fühlen. Wer Wand, Sohle und Strahl kennt, erkennt Probleme früh und versteht den Hufschmied.',gE:'The hoof is what a rider looks after every day: pick it out, look, feel. Knowing wall, sole and frog helps you spot problems early and understand the farrier.',src:'J. Barlow (Stecher), Farriery, Pl. 22, Bd. III, London: G. Kearsley, 1802; Wellcome Collection 570118i; Public Domain Mark',srcE:'J. Barlow (engraver), Farriery, Pl. 22, vol. III, London: G. Kearsley, 1802; Wellcome Collection 570118i; Public Domain Mark',de:'Huf & Beschlag',en:'Hoof & shoeing',img:'img/huf.jpg',W:1400,H:1102,P:PH,pos:'center 40%',
  alt:'Huf von der Seite und von unten, Hufeisen',altE:'Hoof from the side and below, horseshoes',cap:'Der Huf von der Seite und von unten, dazu Hufeisen. Kupferstich von 1802 (Barlow), die Eisenformen sind historisch; Begriffe übersetzt.',capE:'The hoof from the side and below, with horseshoes. Engraving of 1802 (Barlow); the shoe shapes are historical; terms translated.'},
 {k:'hr',v:'hufunten',lay:'Barhuf',layE:'Barefoot',g:'Der rechte Vorderhuf von unten, so wie du ihn beim Auskratzen siehst. Wer Strahl, Sohle, Eckstreben & Weiße Linie kennt, sieht sofort, wenn etwas nicht stimmt.',gE:'The right front hoof from below, as you see it when picking out. Knowing frog, sole, bars & white line shows you straight away when something is wrong.',src:'Sisson, The Anatomy of the Domestic Animals, 2. Aufl., Philadelphia: Saunders, 1914, Fig. 713 (NCSU Libraries über Internet Archive; gemeinfrei), Ausschnitt, Beschriftung entfernt',srcE:'Sisson, The Anatomy of the Domestic Animals, 2nd ed., Philadelphia: Saunders, 1914, Fig. 713 (NCSU Libraries via Internet Archive; public domain), detail, lettering removed',de:'Huf von unten',en:'Hoof from below',img:'img/huf_barhuf.jpg',W:1460,H:1420,P:PR,pos:'center 45%',
  alt:'Huf von unten, ohne Hufeisen.',altE:'Hoof from below, without a shoe.',cap:'Der Huf von unten. Namen nach der Buchlegende.',capE:'The hoof from below. Names after the book legend.'},
 {k:'he',v:'hufunten',lay:'Mit Eisen',layE:'Shod',hid:true,g:'Ein beschlagener Vorderhuf von unten. Das Eisen liegt nur auf dem Rand der Wand, Strahl & Sohle bleiben frei.',gE:'A shod front hoof from below. The shoe rests only on the edge of the wall; frog & sole stay free.',src:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, Bd. 1: Das Pferd, 3. Aufl., Leipzig, Tafel 13, Fig. 47; Zeichnung: Hermann Dittrich (Accademia Albertina, Turin, über Internet Archive; Public Domain Mark 1.0), Ausschnitt',srcE:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, vol. 1: Das Pferd, 3rd ed., Leipzig, plate 13, Fig. 47; drawing: Hermann Dittrich (Accademia Albertina, Turin, via Internet Archive; Public Domain Mark 1.0), detail',de:'Huf von unten',en:'Hoof from below',img:'img/huf_eisen.jpg',W:1460,H:1420,P:PHE,pos:'center 45%',
  alt:'Huf von unten, mit Hufeisen.',altE:'Hoof from below, with a shoe.',cap:'Der beschlagene Vorderhuf von unten.',capE:'The shod front hoof from below.'},
 {k:'hg',g:'Der rechte Vorderfuß von innen, ohne Haut & Hornkapsel: Arterie rot, Vene blau, Nerven gelb. Wer weiß, wo sie liegen, versteht, warum ein heißer Huf oder ein starker Puls an der Fessel ein Warnzeichen ist.',gE:'The right forefoot from the inside, without skin & hoof capsule: artery red, vein blue, nerves yellow. Knowing where they run explains why a hot hoof or a strong pulse at the fetlock is a warning sign.',src:'Sisson, The Anatomy of the Domestic Animals, 2. Aufl., Philadelphia: Saunders, 1914, Fig. 572, nach Schmaltz, Atlas der Anatomie des Pferdes (NCSU Libraries über Internet Archive; gemeinfrei), Ausschnitt, Beschriftung entfernt',srcE:'Sisson, The Anatomy of the Domestic Animals, 2nd ed., Philadelphia: Saunders, 1914, Fig. 572, after Schmaltz, Atlas der Anatomie des Pferdes (NCSU Libraries via Internet Archive; public domain), detail, lettering removed',de:'Nerven & Gefäße am Huf',en:'Nerves & vessels of the hoof',img:'img/huf_nerven.jpg',W:1260,H:1640,P:PG,pos:'center 72%',
  alt:'Fessel & Huf von innen mit Nerven, Arterie & Vene',altE:'Pastern & hoof from the inside with nerves, artery & vein',cap:'Nerven & Gefäße an Fessel & Huf. Namen nach der Buchlegende.',capE:'Nerves & vessels of pastern & hoof. Names after the book legend.'},
 {k:'fh',v:'fessel',lay:'Haut',layE:'Skin',g:'Fessel & Huf des Vorderbeins von außen. Tippe auf Sehnen oder Schnitt: Es ist dieselbe Stelle, nur tiefer.',gE:'Pastern & hoof of the foreleg from the outside. Tap tendons or section: it is the same place, only deeper.',src:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, Bd. 1: Das Pferd, 3. Aufl., Leipzig, Tafel 17, Fig. 68; Zeichnung: Hermann Dittrich (Accademia Albertina, Turin, über Internet Archive; Public Domain Mark 1.0), Beschriftung entfernt',srcE:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, vol. 1: Das Pferd, 3rd ed., Leipzig, plate 17, Fig. 68; drawing: Hermann Dittrich (Accademia Albertina, Turin, via Internet Archive; Public Domain Mark 1.0), lettering removed',de:'Fessel & Huf',en:'Pastern & hoof',img:'img/fessel_haut.jpg',W:1260,H:1520,P:PFH,pos:'center 45%',
  alt:'Fessel & Huf von außen.',altE:'Pastern & hoof from the outside.',cap:'Fessel & Huf von außen. Namen nach der Buchlegende.',capE:'Pastern & hoof from the outside. Names after the book legend.'},
 {k:'fs',v:'fessel',lay:'Sehnen',layE:'Tendons',hid:true,g:'Ohne Haut & Hufkapsel sieht man die Sehnen & Bänder. Sie tragen & bewegen das untere Bein, denn unten am Bein gibt es keine dicken Muskeln.',gE:'Without skin & hoof capsule you see the tendons & ligaments. They carry & move the lower leg, as there are no thick muscles down here.',src:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, Bd. 1: Das Pferd, 3. Aufl., Leipzig, Tafel 17, Fig. 69; Zeichnung: Hermann Dittrich (Accademia Albertina, Turin, über Internet Archive; Public Domain Mark 1.0), Beschriftung entfernt',srcE:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, vol. 1: Das Pferd, 3rd ed., Leipzig, plate 17, Fig. 69; drawing: Hermann Dittrich (Accademia Albertina, Turin, via Internet Archive; Public Domain Mark 1.0), lettering removed',de:'Fessel & Huf',en:'Pastern & hoof',img:'img/fessel_sehnen.jpg',W:1260,H:1520,P:PFS,pos:'center 45%',
  alt:'Fessel & Huf ohne Haut, mit Sehnen & Gefäßen.',altE:'Pastern & hoof without skin, with tendons & vessels.',cap:'Fessel & Huf ohne Haut, mit Sehnen & Gefäßen. Namen nach der Buchlegende.',capE:'Pastern & hoof without skin, with tendons & vessels. Names after the book legend.'},
 {k:'fq',v:'fessel',lay:'Schnitt',layE:'Section',hid:true,g:'Der Schnitt genau durch die Mitte zeigt, wie die Knochen übereinander stehen & wo die tiefe Beugesehne am Hufbein endet.',gE:'The section through the middle shows how the bones stand on each other & where the deep flexor tendon ends at the coffin bone.',src:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, Bd. 1: Das Pferd, 3. Aufl., Leipzig, Tafel 17, Fig. 70; Zeichnung: Hermann Dittrich (Accademia Albertina, Turin, über Internet Archive; Public Domain Mark 1.0), Beschriftung entfernt',srcE:'Ellenberger, Baum & Dittrich, Handbuch der Anatomie der Tiere für Künstler, vol. 1: Das Pferd, 3rd ed., Leipzig, plate 17, Fig. 70; drawing: Hermann Dittrich (Accademia Albertina, Turin, via Internet Archive; Public Domain Mark 1.0), lettering removed',de:'Fessel & Huf',en:'Pastern & hoof',img:'img/fessel_schnitt.jpg',W:1260,H:1520,P:PFQ,pos:'center 45%',
  alt:'Längsschnitt durch Fessel & Huf.',altE:'Lengthwise section through pastern & hoof.',cap:'Längsschnitt durch Fessel & Huf. Namen nach der Buchlegende.',capE:'Lengthwise section through pastern & hoof. Names after the book legend.'},
 {k:'fe',g:'Die Fessel des Hinterbeins von der Seite, normal (links) und überkötet (rechts), jeweils mit Haut und mit Knochen. So sieht man, wie sich die Stellung des Fesselgelenks auf Knochen und Sehnen auswirkt.',gE:'The fetlock of the hind leg from the side, normal (left) and over-shot (right), each with skin and with bones. It shows how the position of the fetlock joint affects bones and tendons.',src:'Richardson, The New Book of the Horse, 1911, Pl. 28, Zeichnung: Terzi (Biodiversity Heritage Library / Webster Family Library über Flickr; gemeinfrei)',srcE:'Richardson, The New Book of the Horse, 1911, Pl. 28, drawing: Terzi (Biodiversity Heritage Library / Webster Family Library via Flickr; public domain)',de:'Fessel normal & überkötet',en:'Fetlock normal & over-shot',img:'img/fessel.jpg',W:1400,H:1030,P:PF,pos:'center 50%',
  alt:'Fessel normal und überkötet, mit Knochen',altE:'Fetlock normal and over-shot, with bones',cap:'Die Fessel: links normal, rechts überkötet („over-shot“). Aus Richardson (1911), Pl. 28, Zeichnung von Terzi. Namen übersetzt.',capE:'The fetlock: normal on the left, over-shot on the right. From Richardson (1911), Pl. 28, drawing by Terzi. Names translated.'},
 {k:'hi',g:'Die leere Hornkapsel, quer durchgeschnitten, von oben. Hier sitzt sonst das Hufbein. Alles, was außen eine Furche ist, ist innen eine Leiste.',gE:'The empty hoof capsule, cut across & seen from above. The coffin bone normally sits here. Whatever is a groove on the outside is a ridge on the inside.',src:'Sisson, The Anatomy of the Domestic Animals, 2. Aufl., Philadelphia: Saunders, 1914, Fig. 714 (NCSU Libraries über Internet Archive; gemeinfrei), Ausschnitt, Beschriftung entfernt',srcE:'Sisson, The Anatomy of the Domestic Animals, 2nd ed., Philadelphia: Saunders, 1914, Fig. 714 (NCSU Libraries via Internet Archive; public domain), detail, lettering removed',de:'Huf von oben',en:'Hoof from above',img:'img/huf_oben.jpg',W:1460,H:1420,P:PI,pos:'center 45%',
  alt:'Hornkapsel des Hufs von oben, quer durchgeschnitten',altE:'Hoof capsule from above, cut across',cap:'Die Hornkapsel von oben. Namen nach der Buchlegende.',capE:'The hoof capsule from above. Names after the book legend.'},
 {k:'au',g:'Das Pferdeauge ist eines der größten unter den Landtieren. Die Pupille ist liegend-oval, und die Traubenkörner beschatten das Auge.',gE:'The horse eye is among the largest of any land animal. The pupil is a horizontal oval, and the corpora nigra shade the eye.',src:'Foto: Steuart Harrison; Begriffe nach Thal Enterprises',srcE:'Photo: Steuart Harrison; terms after Thal Enterprises',de:'Das Auge',en:'The eye',img:'img/auge.jpg',W:1300,H:1200,P:PA,pos:'center 52%',
  alt:'Pferdeauge, nah',altE:'Horse eye, close-up',cap:'Das Auge von außen (Foto: Steuart Harrison). Begriffe nach Thal Enterprises, übersetzt.',capE:'The eye from the outside (photo: Steuart Harrison). Terms after Thal Enterprises, translated.'},
 {k:'hl',g:'Knochen sind Hebel, und die Muskeln ziehen daran. Das Bild zeigt drei Beinstellungen für die drei Hebelarten. Die Buchstaben stehen unter dem Bild: F ist der Drehpunkt, P die Stelle, an der die Kraft angreift, W die Last und M der Muskel als Kraftquelle.',gE:'Bones are levers, and muscles pull on them. The picture shows three leg positions for the three kinds of lever. The letters are explained under the picture: F is the fulcrum, P the point where the power acts, W the weight and M the muscle as the source of power.',src:'The Horse: its treatment in health and disease (Gresham Publishing, London, 1905), Fig. 23–25 „The Bones as Levers“, Zeichner R. E. H.; Internet Archive Book Images über Wikimedia Commons (gemeinfrei)',srcE:'The Horse: its treatment in health and disease (Gresham Publishing, London, 1905), Figs. 23–25 "The Bones as Levers", artist R. E. H.; Internet Archive Book Images via Wikimedia Commons (public domain)',de:'Knochen als Hebel',en:'Bones as levers',img:'img/hebel_axe_1905.jpg',W:1500,H:979,P:[],pos:'center 45%',tbs:'cover',
  alt:'Drei Zeichnungen eines Hinterbeins mit Knochen und Muskel, Hebel erster, zweiter und dritter Ordnung',altE:'Three drawings of a hind leg with bones and muscle: levers of the first, second and third order',cap:'Die Knochen als Hebel: erste, zweite und dritte Ordnung (1905).',capE:'The bones as levers: first, second and third order (1905).'}
];
const UI={
 de:{lern:'Lernen',quiz:'Spiel',full:'⤢ Vollbild',close:'✕ Schließen',names:'Namen',tip:'Tippe auf einen pulsierenden Punkt.',prev:'← Zurück',next:'Weiter →',prevT:'Zurück',nextT:'Weiter',
  qn:'Wie heißt dieser Teil?',qw:n=>'Wo liegt: '+n+'?',qwt:'Tippe den Punkt an.',ok:'Richtig!',bad:'Leider nein.',nq:'Nächste Frage →',fin:'Fertig!',again:'Noch einmal',pts:'Punkte',of:'von',
  gal:'Tippe auf ein Bild, um die Punkte zu lernen.',xs:'Schließen'},
 en:{lern:'Learn',quiz:'Game',full:'⤢ Full screen',close:'✕ Close',names:'Names',tip:'Tap a pulsing dot.',prev:'← Back',next:'Next →',prevT:'Back',nextT:'Next',
  qn:'What is this part called?',qw:n=>'Where is the '+n+'?',qwt:'Tap the dot.',ok:'Correct!',bad:'Not quite.',nq:'Next question →',fin:'Done!',again:'Again',pts:'Points',of:'of',
  gal:'Tap a picture to learn its points.',xs:'Close'}};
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
 SETS.forEach((s,i)=>{const b=el('button','agc');b.type='button';b.dataset.i=i;
  const im=el('span','agi');im.style.backgroundImage='url('+s.img.replace('img/','img/ana_k/')+')';im.style.backgroundPosition=s.pos;if(s.tbs)im.style.backgroundSize=s.tbs;
  const n=el('span','agn',sn(s));const c=el('span','agk',s.P.length?s.P.length+' '+(lang==='en'?'points':'Punkte'):(lang==='en'?'original page':'Originalseite'));
  const bd=el('span','agb');bd.append(n,c);b.append(im,bd);b.onclick=()=>openSet(i);if(!s.hid)g.appendChild(b);});
 const ip=el('p','tline intro');const iw=el('span','inter',lang==='en'?'interactive':'interaktiv');iw.prepend(el('i','idot'));ip.append(iw,' '+t().gal);
 const GR={ex:'Körper',mu:'Körper',sk:'Körper',vh:'Körper',oh:'Körper',hz:'Beine',fh:'Beine',fs:'Beine',fq:'Beine',fe:'Beine',hf:'Huf',hr:'Huf',he:'Huf',hg:'Huf',hi:'Huf',ko:'Kopf & Auge',uk:'Kopf & Auge',gl:'Kopf & Auge',au:'Kopf & Auge',ab:'Kopf & Auge',av:'Kopf & Auge',hl:'Beine'};
 const GN=['Alle','Körper','Beine','Huf','Kopf & Auge'],gs=el('div','anaChips');
 const apply=()=>{[...g.children].forEach((b,i)=>{b.hidden=!(window.galGrp==='Alle'||GR[SETS[b.dataset.i].k]===window.galGrp);});[...gs.children].forEach(c=>c.setAttribute('aria-pressed',c.textContent===window.galGrp));placeDots(g);};
 if(!window.galGrp)window.galGrp='Alle';
 GN.forEach(n=>{const x=el('button',null,lang==='en'?({'Alle':'All','Körper':'Body','Beine':'Legs','Huf':'Hoof','Kopf & Auge':'Head & eye'}[n]):n);x.type='button';x.textContent=lang==='en'?x.textContent:n;x.dataset.g=n;x.onclick=()=>{window.galGrp=n;apply();};gs.appendChild(x);});
 R.append(ip,gs,g);
 [...gs.children].forEach(c=>c.setAttribute('aria-pressed',c.dataset.g===window.galGrp));
 const apply2=()=>{[...g.children].forEach((b,i)=>{b.hidden=!(window.galGrp==='Alle'||GR[SETS[b.dataset.i].k]===window.galGrp);});[...gs.children].forEach(c=>c.setAttribute('aria-pressed',c.dataset.g===window.galGrp));placeDots(g);};
 [...gs.children].forEach(c=>{c.onclick=()=>{window.galGrp=c.dataset.g;apply2();};});apply2();
 if(window.ResizeObserver){if(window._agRO)window._agRO.disconnect();window._agRO=new ResizeObserver(()=>placeDots(g));window._agRO.observe(g);}}
function placeDots(g){requestAnimationFrame(()=>{g.querySelectorAll('.agc').forEach(b=>{const s=SETS[b.dataset.i],im=b.querySelector('.agi');if(!s||!im)return;
  im.querySelectorAll('.agd').forEach(d=>d.remove());const w=im.clientWidth,h=im.clientHeight;if(!w||!h)return;
  const sc=Math.max(w/s.W,h/s.H),tk=(s.pos||'center 50%').split(' '),fx=tk[0]==='center'?.5:parseFloat(tk[0])/100,fy=tk[1]?parseFloat(tk[1])/100:.5;
  const ox=(w-s.W*sc)*(isNaN(fx)?.5:fx),oy=(h-s.H*sc)*(isNaN(fy)?.5:fy),n=s.P.length,k=Math.min(5,n);
  for(let j=0;j<k;j++){const p=s.P[Math.floor(j*n/k)],x=ox+p[3]*sc,y=oy+p[4]*sc;if(x<5||y<5||x>w-5||y>h-5)continue;
   const d=el('span','agd');d.style.left=x+'px';d.style.top=y+'px';im.appendChild(d);}});});}
function buildPop(){if(built)return;built=true;
 pop=el('div','tlpop anapop');pop.id='aPop';pop.hidden=true;pop.setAttribute('role','dialog');pop.setAttribute('aria-modal','true');
 pop.innerHTML='<div class="tlcard"><div class="anaBar"><div class="anaSeg" id="aMode"><button id="aLern" type="button"></button><button id="aQuiz" type="button"></button></div><button id="aNames" type="button" class="abt"></button><div class="anaSeg" id="aLang" role="group" aria-label="Sprache · language"><button data-l="de" type="button" aria-label="DE – Deutsch">DE</button><button data-l="en" type="button" aria-label="EN – English">EN</button></div></div><div class="tltop"><span class="tlk" id="aTk"></span><button type="button" class="tlx" id="aX" aria-label="Schließen">'+XSVG+'</button></div>'+
 '<div class="tlbody anaBody" id="aBody">'+
 '<div class="anaStage" id="aStage"><div class="aOv" id="aOv" hidden><button id="aFull" type="button" hidden></button><span class="aHint" id="aHint"></span><button id="aXc" type="button" aria-label="Schließen">✕</button></div><button type="button" class="tlar pw" id="aPrev" aria-label="Zurück">'+WSVG+'</button><button type="button" class="tlar pe" id="aNext" aria-label="Weiter">'+ESVG+'</button><div class="anaScroll" id="aScroll"><div class="anaFig" id="aFig"><img id="aImg" alt="" draggable="false"><svg id="aBr" viewBox="0 0 1420 1108" preserveAspectRatio="none" hidden></svg><div id="aBl" hidden></div><div id="aDots"></div></div></div></div><p class="aTip" id="aTip"></p><div class="anaChips aLay" id="aLay" role="group" hidden></div>'+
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
  const mx=z[3]||(z[1]+z[2])/2,my=z[4]||topY(mx)-o;h+='<span class="abl" style="left:'+(mx/W*100)+'%;top:'+(my/H*100)+'%">'+z[0]+'</span>';});
 sv.innerHTML=d;L.innerHTML=h;sv.toggleAttribute('hidden',false);L.hidden=false;}
function showSet(){const s=SET();P=s.P;W=s.W;H=s.H;sel=-1;Q=[];
 const f=$('aFig');f.style.setProperty('--ar',W+'/'+H);f.style.setProperty('--arn',(W/H).toFixed(4));
 $('aImg').src=s.img;if(!P.length)mode='lern';buildDots();buildBr();if(mode==='quiz')startQuiz();fit();paint();['aLern','aQuiz','aNames'].forEach(i=>{const e=$(i);if(e)e.style.display=P.length?'':'none';});}
function openSet(i){buildPop();si=i;open=true;pop.hidden=false;document.documentElement.classList.add('anaOpen');showSet();$('aBody').scrollTop=0;}
function closeSet(){if(!open)return;if(full)setFull(false);open=false;pop.hidden=true;document.documentElement.classList.remove('anaOpen');}
const VIS=()=>SETS.map((s,i)=>i).filter(i=>!SETS[i].hid);
const base=()=>{let i=si;while(SETS[i].hid)i--;return i;};
const nah=d=>{const v=VIS();return v[(v.indexOf(base())+v.length+d)%v.length];};
function goSet(d){si=nah(d);showSet();}
/* Ebenen: dasselbe Pferd als Haut, Muskeln, Skelett; der gewählte Teil bleibt gewählt, wenn es ihn dort auch gibt */
function goLay(i){const n=sel>=0&&mode==='lern'?P[sel][1]:null;si=i;showSet();if(n){const j=P.findIndex(p=>p[1]===n);if(j>=0){sel=j;paint();}}}
function layers(){const L=$('aLay'),s=SET();L.textContent='';L.hidden=!s.v;if(!s.v)return;L.setAttribute('aria-label',lang==='en'?'Layer':'Ebene');
 SETS.forEach((x,i)=>{if(x.v!==s.v)return;const b=el('button',null,lang==='en'?x.layE:x.lay);b.type='button';b.setAttribute('aria-pressed',i===si);b.onclick=()=>goLay(i);L.appendChild(b);});}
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
 const u=t(),s=SET(),pv=SETS[nah(-1)],nx=SETS[nah(1)],vs=VIS(),nr=(vs.indexOf(base())+1)+' / '+vs.length;
 $('aTk').innerHTML='<b></b> · '+nr;$('aTk').firstChild.textContent=sn(s);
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
 layers();panel();layoutLabels();}
function panel(){const B=$('aPanel'),u=t();B.textContent='';
 if(mode==='lern'){
  if(sel<0){const s=SET(),en=lang==='en';B.appendChild(el('p','nm',sn(s)));
   B.appendChild(el('p','ds',en?s.capE:s.cap));B.appendChild(el('p','ds',en?s.gE:s.g));
   const d=el('dl','anaDl');[...(P.length?[[en?'Points':'Punkte',P.length]]:[]),...(s.v?[]:[[en?'Picture':'Bild',en?s.altE:s.alt]]),[en?'Source':'Quelle',en?s.srcE:s.src],[en?'Set':'Satz',(VIS().indexOf(base())+1)+' / '+VIS().length]].forEach(r=>{d.appendChild(el('dt','',r[0]));d.appendChild(el('dd','',String(r[1])));});B.appendChild(d);return;}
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

