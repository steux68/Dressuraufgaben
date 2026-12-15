/* 1411 «Hier anfangen · Was PASSAGE bietet» (15.12.2026), gleich gebaut wie in DOCH! (2411).
   1  Eingang oben im Kapitel Dressuraufgaben (vor „Jede Aufgabe …“).
   2  Öffnet eine Seite «Hier anfangen» mit dem Wissensbaum: 5 Kapitel als Äste, die Felder führen an die echte Stelle
      (dafür werden nur die vorhandenen Knöpfe der Startseite gedrückt; nichts doppelt).
   Symbol vorerst der Baum mit Gehirn wie in DOCH! (Vecteezy, Nachweis unter Bildnachweise), bis ein eigenes kommt. */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const BAUM="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 20 1866 2099\" aria-hidden=\"true\"> <g transform=\"translate(0.000000,2119.000000) scale(0.100000,-0.100000)\" fill=\"currentColor\" stroke=\"none\"> <path d=\"M7205 20974 c-356 -54 -649 -179 -900 -384 -146 -119 -311 -312 -394 -461 l-32 -57 116 -62 c617 -328 1077 -909 1205 -1523 40 -192 50 -445 24 -614 l-7 -43 -61 0 c-76 0 -129 24 -177 77 -51 57 -77 133 -105 318 -49 316 -135 544 -299 790 -277 414 -729 710 -1245 816 -101 21 -142 24 -340 24 -306 0 -434 -27 -725 -150 -257 -109 -383 -192 -542 -358 -446 -467 -577 -1216 -319 -1822 75 -176 229 -394 368 -520 189 -172 421 -290 698 -359 113 -27 294 -56 356 -56 l39 0 0 242 c0 148 5 278 13 332 40 273 126 479 285 681 224 286 458 385 606 258 44 -37 91 -103 90 -125 0 -7 -36 -42 -79 -76 -251 -204 -420 -418 -485 -612 -51 -154 -69 -414 -39 -570 44 -233 162 -441 349 -617 277 -261 632 -364 973 -283 116 28 317 94 441 146 371 156 672 403 826 679 56 99 100 235 140 427 54 257 83 359 107 385 57 61 175 51 255 -22 l48 -43 -3 -123 c-7 -357 -129 -725 -330 -999 -143 -195 -271 -303 -580 -489 -261 -156 -318 -198 -359 -260 -82 -123 -114 -252 -138 -556 -20 -242 -38 -355 -61 -372 -9 -6 -41 -15 -71 -19 -103 -13 -182 40 -219 148 -28 80 -24 339 9 558 13 91 24 166 23 166 0 1 -37 -4 -81 -12 -95 -15 -302 -18 -400 -4 -402 57 -800 298 -1086 656 -51 63 -93 114 -94 114 -1 0 -26 4 -56 10 -30 5 -168 23 -306 40 -394 46 -493 71 -708 175 -335 162 -571 384 -771 722 -166 280 -283 688 -284 986 0 42 -2 77 -5 77 -9 0 -263 -155 -360 -220 -221 -148 -386 -302 -495 -461 -69 -100 -184 -340 -223 -464 -233 -741 50 -1592 667 -1997 118 -78 167 -102 290 -144 55 -19 146 -57 201 -84 214 -103 265 -200 160 -305 -76 -76 -87 -79 -223 -56 -511 88 -972 442 -1287 989 l-48 83 -35 -33 c-108 -103 -264 -316 -355 -488 -105 -198 -191 -472 -222 -706 -29 -222 -14 -526 35 -729 53 -214 164 -472 295 -684 296 -479 808 -837 1395 -975 190 -45 311 -59 532 -60 l207 -1 11 -65 c49 -284 172 -595 328 -830 105 -159 285 -339 442 -443 208 -137 410 -220 645 -263 79 -15 150 -19 340 -19 253 0 351 10 567 59 l103 23 49 -81 c292 -486 845 -796 1421 -796 180 0 404 43 569 109 43 17 80 30 82 29 1 -2 5 -262 9 -578 8 -608 4 -719 -36 -959 -47 -284 -142 -510 -305 -726 -323 -430 -886 -740 -1489 -822 -218 -29 -844 -25 -1340 10 -1107 79 -1539 32 -2200 -238 -71 -29 -247 -105 -391 -168 -665 -294 -849 -356 -1119 -372 -129 -8 -296 4 -634 46 -134 17 -246 28 -248 25 -10 -9 121 -137 181 -178 171 -117 393 -181 724 -208 220 -18 423 6 747 90 162 42 319 92 775 250 249 86 473 155 593 184 25 6 18 -5 -54 -86 -106 -120 -238 -298 -429 -578 -210 -309 -251 -363 -339 -453 -104 -108 -197 -179 -476 -365 -132 -88 -262 -179 -289 -201 l-48 -41 53 0 c82 0 304 28 399 50 163 39 365 117 506 195 172 96 352 270 615 595 224 277 325 388 448 491 158 133 325 221 480 254 216 45 402 43 893 -10 175 -19 341 -35 370 -36 29 0 70 -3 92 -7 l38 -7 -83 -60 c-262 -187 -560 -464 -733 -680 -48 -60 -165 -225 -259 -365 -207 -309 -275 -405 -382 -535 -109 -133 -288 -304 -405 -387 -124 -88 -393 -222 -600 -298 -213 -79 -387 -165 -475 -235 -38 -31 -71 -60 -73 -64 -8 -24 294 -56 448 -47 285 15 532 83 825 226 241 117 499 293 726 494 l97 85 6 -42 c3 -23 9 -118 12 -212 15 -397 -59 -844 -235 -1414 -28 -90 -49 -166 -47 -168 11 -12 176 116 267 206 209 210 346 470 433 821 53 214 75 390 86 685 6 143 15 292 21 332 73 500 440 963 974 1230 151 76 271 128 710 310 450 186 674 286 860 382 271 140 513 296 685 442 46 38 85 68 87 65 2 -2 -23 -84 -55 -183 -223 -665 -606 -1155 -1082 -1382 -131 -62 -224 -93 -385 -126 -205 -42 -360 -106 -534 -222 -106 -71 -264 -222 -346 -332 -73 -96 -161 -261 -199 -371 -30 -88 -57 -200 -48 -200 4 0 81 55 172 122 333 244 559 379 753 447 162 57 397 92 384 58 -47 -122 -105 -355 -176 -709 -100 -493 -153 -673 -266 -903 -141 -287 -345 -535 -587 -712 -128 -95 -181 -126 -418 -242 -218 -107 -289 -156 -335 -235 -14 -24 -25 -45 -25 -48 0 -13 156 -17 275 -8 373 29 717 162 1040 400 248 184 480 439 644 709 28 47 53 86 55 88 2 3 17 -17 32 -44 16 -26 104 -169 197 -318 355 -566 446 -752 506 -1028 33 -152 50 -322 66 -676 8 -179 18 -343 21 -364 6 -38 6 -38 26 -20 37 34 134 189 166 266 73 174 108 368 118 652 16 437 -47 676 -351 1330 -221 476 -287 661 -330 925 -39 244 -1 475 118 704 77 150 235 348 376 472 l76 67 7 -29 c3 -16 14 -65 23 -109 34 -158 125 -343 249 -508 69 -92 190 -230 374 -427 162 -173 189 -209 242 -323 89 -193 108 -406 75 -852 -21 -281 -27 -261 51 -185 141 139 224 305 271 545 21 109 25 454 5 550 -38 188 -120 363 -309 660 -282 446 -339 587 -350 870 -9 249 18 344 221 765 73 151 143 301 156 333 l23 58 47 -113 c128 -308 307 -608 499 -837 35 -42 194 -204 354 -361 385 -379 491 -507 588 -714 171 -365 118 -659 -266 -1466 -301 -632 -375 -891 -375 -1304 0 -330 45 -580 140 -776 48 -99 129 -215 140 -203 5 4 14 100 20 213 23 436 31 558 45 650 30 202 91 382 205 610 81 163 163 298 360 600 91 140 181 279 199 308 l34 53 64 -109 c99 -168 214 -315 352 -452 309 -308 683 -511 1096 -595 150 -31 415 -51 505 -39 l64 9 -64 63 c-90 88 -219 171 -475 307 -295 157 -397 225 -519 349 -228 233 -348 419 -459 711 -70 187 -121 387 -208 819 -43 219 -93 452 -109 517 -17 65 -30 120 -30 122 0 11 166 -28 275 -64 244 -81 512 -242 839 -503 94 -75 172 -134 174 -131 7 7 -29 168 -55 245 -137 401 -501 747 -925 879 -298 93 -367 118 -470 170 -475 239 -871 699 -1092 1269 -42 107 -101 311 -92 319 3 3 31 -17 63 -44 332 -286 789 -534 1568 -852 735 -301 840 -348 990 -449 349 -235 588 -575 676 -961 15 -66 22 -149 29 -358 14 -394 44 -627 115 -872 124 -432 357 -764 666 -949 l36 -22 -83 248 c-124 367 -192 652 -224 937 -14 132 -12 423 5 550 8 61 15 111 15 113 0 1 55 -44 123 -100 303 -255 591 -433 892 -551 337 -133 725 -177 1028 -116 l58 12 -23 25 c-81 86 -242 171 -553 288 -215 81 -434 181 -529 242 -157 100 -360 297 -500 483 -43 57 -164 232 -269 389 -301 451 -415 595 -628 792 -114 106 -318 275 -447 371 l-83 62 128 7 c70 5 234 17 363 28 571 49 813 47 981 -10 199 -67 370 -181 555 -372 109 -112 162 -176 359 -428 197 -253 225 -285 319 -368 275 -243 652 -381 1111 -407 l110 -6 -34 30 c-18 16 -91 67 -162 113 -71 46 -197 127 -280 181 -327 212 -425 320 -795 878 -101 152 -222 329 -268 393 -47 64 -82 116 -77 116 30 0 361 -100 646 -195 557 -186 746 -239 995 -275 444 -65 861 -10 1123 147 78 47 227 175 227 195 0 11 -33 9 -322 -22 -97 -11 -250 -25 -339 -31 -391 -27 -643 37 -1254 316 -543 249 -707 316 -905 374 -135 39 -319 75 -495 98 -230 30 -847 25 -1350 -11 -920 -64 -1356 -41 -1745 93 -459 158 -841 455 -1082 843 -132 213 -209 444 -255 768 -16 111 -18 195 -16 744 2 341 5 621 7 623 2 3 48 -12 103 -32 580 -218 1263 -69 1705 371 106 106 195 223 265 351 24 46 47 83 49 83 3 0 52 -16 108 -35 516 -172 1086 -109 1496 167 206 138 348 278 475 468 164 246 267 524 329 891 l6 36 268 6 c440 10 657 53 927 182 585 281 1050 846 1215 1478 51 193 65 303 65 517 0 223 -16 343 -71 533 -82 287 -221 555 -430 834 l-87 115 -20 -33 c-223 -372 -479 -643 -777 -824 -158 -97 -329 -166 -505 -205 -231 -51 -330 1 -350 187 l-7 61 50 26 c28 14 137 60 244 102 352 139 491 225 677 419 199 210 344 470 421 757 140 528 62 1050 -221 1488 -147 226 -317 372 -674 577 -104 59 -162 87 -166 80 -3 -7 -11 -68 -18 -137 -24 -246 -80 -489 -156 -684 -98 -251 -292 -521 -498 -693 -352 -293 -820 -453 -1327 -453 l-141 0 -17 -31 c-36 -67 -137 -201 -207 -276 -312 -337 -765 -520 -1230 -499 -77 3 -159 10 -182 15 -42 8 -43 8 -43 -19 0 -16 11 -111 25 -212 49 -351 29 -510 -77 -632 l-35 -40 -57 13 c-69 15 -121 57 -150 121 -17 39 -21 75 -27 270 -11 350 -48 484 -171 615 -77 83 -162 145 -326 239 -202 115 -276 169 -402 296 -244 243 -399 547 -466 911 -8 46 -18 155 -21 242 -7 182 -7 183 84 217 90 34 169 24 215 -27 12 -13 30 -83 53 -202 77 -393 179 -635 353 -838 181 -211 689 -481 1052 -560 66 -14 127 -18 275 -18 175 0 198 2 286 27 207 58 367 146 493 273 169 169 280 396 317 645 18 124 7 322 -25 444 -50 193 -111 290 -311 496 -72 74 -154 161 -182 193 -48 56 -50 60 -40 92 15 50 77 126 121 149 87 44 181 13 338 -113 340 -271 519 -720 506 -1264 l-5 -177 51 6 c124 15 349 56 435 80 240 65 439 189 642 401 408 426 555 1098 368 1676 -41 127 -144 334 -220 441 -203 286 -522 503 -894 611 -174 50 -254 60 -485 60 -204 -1 -223 -2 -370 -33 -356 -75 -639 -209 -895 -424 -412 -346 -662 -836 -689 -1350 -5 -97 -19 -131 -70 -176 -93 -82 -221 -59 -276 49 -17 32 -20 59 -20 161 1 541 251 1081 699 1511 178 169 364 303 603 432 l88 47 -17 31 c-8 18 -43 71 -76 120 -348 510 -933 799 -1517 749 -248 -22 -402 -62 -590 -157 -440 -222 -748 -621 -878 -1135 l-27 -105 -3 -3300 c-2 -1815 0 -3445 3 -3622 l7 -322 92 82 c539 486 1171 730 1759 679 78 -7 153 -15 167 -18 23 -5 29 2 69 83 161 327 368 581 594 730 220 146 336 188 731 269 149 30 309 66 356 80 79 24 89 30 155 97 91 93 122 152 201 394 66 199 126 332 169 373 23 21 24 22 78 6 63 -18 131 -66 164 -115 95 -140 32 -381 -205 -784 l-81 -137 77 -39 c42 -21 165 -91 272 -156 373 -224 541 -294 755 -311 92 -7 279 15 414 48 123 31 263 31 312 1 74 -46 84 -130 26 -217 -46 -69 -106 -107 -235 -150 -147 -48 -253 -66 -394 -66 -345 0 -687 122 -1125 402 -143 91 -192 116 -290 152 -371 133 -798 75 -1148 -155 -109 -72 -269 -233 -339 -341 -55 -84 -104 -181 -132 -260 l-13 -37 101 -62 c312 -191 590 -456 753 -714 181 -288 275 -646 219 -836 -12 -40 -28 -66 -64 -101 -64 -62 -106 -71 -156 -33 -79 61 -118 141 -164 346 -30 131 -83 276 -149 407 -170 336 -516 598 -927 702 -153 39 -256 52 -419 51 -328 0 -593 -82 -870 -268 -298 -201 -495 -430 -660 -768 -187 -383 -287 -787 -392 -1586 -16 -121 -30 -203 -35 -192 -3 10 -25 146 -48 303 -108 738 -216 1146 -402 1512 -72 143 -194 327 -283 430 -331 381 -892 607 -1394 560 -291 -28 -501 -107 -760 -288 -203 -141 -332 -293 -447 -529 -66 -136 -150 -374 -179 -510 -23 -107 -39 -138 -87 -165 -50 -28 -143 -25 -185 6 -63 47 -68 64 -66 207 4 384 176 764 492 1090 149 154 360 315 551 420 40 22 38 33 -31 172 -261 529 -895 828 -1452 686 -119 -31 -208 -73 -407 -191 -507 -303 -801 -410 -1123 -410 -327 0 -586 92 -658 232 -32 62 -26 189 9 203 9 4 62 9 117 12 83 4 131 0 285 -27 226 -39 346 -42 472 -12 179 44 343 120 658 307 91 54 207 120 258 147 50 28 92 51 92 53 0 1 -39 60 -86 131 -159 238 -241 439 -259 635 -6 62 -4 83 10 113 37 77 139 136 242 139 l47 2 28 -55 c15 -30 57 -144 93 -253 76 -234 106 -300 184 -405 97 -130 206 -185 431 -217 204 -28 253 -37 385 -71 203 -51 349 -119 502 -233 225 -166 420 -407 564 -695 33 -66 61 -122 62 -122 1 -1 43 5 92 12 124 18 390 17 530 -1 466 -61 914 -281 1316 -647 l97 -87 7 1532 c3 843 5 2457 3 3587 -4 1854 -6 2063 -21 2133 -81 385 -220 656 -471 916 -223 229 -470 367 -791 442 -70 16 -132 21 -280 24 -104 2 -203 1 -220 -1z\"/> </g> </svg> ";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const txt=e=>e?e.textContent.replace(/\s+/g," ").trim():"";
const ZIEL=[];

/* Äste aus dem, was auf der Startseite steht (Zahlen stimmen so immer) */
function AESTE(){
 const A=[...document.querySelectorAll("#home .tile[data-ak]")];
 const W=[...document.querySelectorAll("#p-w .tile.wrow")];
 const G=[...document.querySelectorAll("#theo2 .tlcd")];
 const Z=[...document.querySelectorAll("#theo3 .zq")];
 const wahl=(L,woerter)=>woerter.map(w=>L.find(e=>txt(e).includes(w))).filter(Boolean);
 const gb=wahl(G,["Xenophon","Steigbügel","Spanische Hofreitschule","Lipica","La Guérinière","olympisch","Eohippus","Przewalski"]);
 return [
 {k:"a",n:"01",t:"Dressuraufgaben",m:A.length+" Aufgaben · lernen oder als Spiel üben",go:{tab:"a"},b:A.map(e=>{const c=txt(e.querySelector(".code")),nm=txt(e.querySelector(".nm"));
   return [c+" "+nm,nm+": "+txt(e.querySelector(".ds"))+". Lektion für Lektion lernen, dann als Spiel üben.","Aufgabe "+c,{tab:"a",sel:"#home .tile[data-ak]",txt:c,klick:1}];})},
 {k:"w",n:"02",t:"Pferdewissen",m:W.length+" Themen · interaktiv",go:{tab:"w"},b:W.map(e=>{const nm=txt(e.querySelector(".nm"));
   return [nm,txt(e.querySelector(".ds")),"Pferdewissen",{tab:"w",sel:"#p-w .tile.wrow",txt:nm,klick:1}];})},
 {k:"g",n:"03",t:"Geschichte",m:G.length+" Stationen · vom Urpferd bis heute",go:{tab:"g"},b:[
   ["Zeitleiste","Die Geschichte von Pferd und Reitkunst, Bild für Bild.","Zeitleiste",{tab:"g"}],
   ...gb.map(e=>{const d=txt(e.querySelector("b,strong,.tt"))||txt(e);const k=d.split(":")[0].trim();
     return [k.length>26?k.slice(0,24)+"…":k,txt(e),"Zeitleiste",{tab:"g",sel:"#theo2 .tlcd",txt:d,klick:1}];})]},
 {k:"z",n:"04",t:"Zitate",m:Z.length+" Stimmen über Pferd & Reiten",go:{tab:"z"},b:Z.map(e=>{const nm=txt(e.querySelector("b,strong,.nm"))||txt(e).split(" ").slice(0,2).join(" ");
   return [nm,"Was "+nm+" über Pferde gesagt hat – mit Quelle.","Zitat",{tab:"z",sel:"#theo3 .zq",txt:nm}];}).filter((x,i,L)=>!/^Unbekannt/.test(x[0])&&L.findIndex(y=>y[0]===x[0])===i).slice(0,8)},
 {k:"m",n:"05",t:"Material & Links",m:"Zum Ausdrucken & Weiterlesen",go:{tab:"m"},b:[
   ["Aushang mit QR-Code","A4 für die Stalltafel: so kommen alle zur App.","Material",{tab:"m",sel:"#mat .tile",txt:"QR"}],
   ["OEPS-Aufgabenblätter","Die offiziellen Aufgabenblätter, immer aktuell.","Link",{tab:"m",sel:"#mat .tile",txt:"OEPS"}],
   ["Links","Reitschule, FN, FEI, Hofreitschule, Lipica & mehr.","Links",{tab:"m",sel:"#p-m .lk"}],
   ["Was heißt PASSAGE?","Der Name, die Linie von A nach X – und „Pax“.","Erklärung",{tab:"m",sel:"#pwhatG",klick:1}]]}];
}
function symbol(k){const b=[...document.querySelectorAll('nav.tabA button[data-k="'+k+'"] svg')][0];if(!b)return "";const s=b.cloneNode(true);s.removeAttribute("class");s.setAttribute("aria-hidden","true");return s.outerHTML;}
function baum(){ZIEL.length=0;const AE=AESTE();
 let h='<p class="pzi">Alles, was PASSAGE bietet. <b>Tippe ein Feld</b>: du siehst kurz, was es ist.</p><div class="pztr"><div class="pzroot"><span class="pzbaum">'+BAUM+'</span><b>PASSAGE</b><span><i>ein Wissensbaum</i><small>'+AE.length+' Kapitel · von A bis X</small></span></div><ol class="pzast">';
 AE.forEach(a=>{const ai=ZIEL.push(Object.assign({t:a.t,s:a.m,m:"Kapitel",p:"var(--pzp-"+a.k+")"},a.go))-1;
  h+='<li style="--c:var(--pzb-'+a.k+');--p:var(--pzp-'+a.k+')"><b class="pzpin" aria-hidden="true">'+a.n+'</b><div class="pzbox"><button type="button" class="pzkn" data-i="'+ai+'"><span class="pzic">'+symbol(a.k)+'</span><span class="pzkt"><b>'+esc(a.t)+'</b><small>'+esc(a.m)+'</small></span></button><div class="pzbl">';
  a.b.forEach(x=>{const i=ZIEL.push(Object.assign({t:x[0],s:x[1],m:x[2],p:"var(--pzp-"+a.k+")"},x[3]))-1;h+='<button type="button" class="pzbt" data-i="'+i+'">'+esc(x[0])+'</button>';});
  h+='</div></div></li>';});
 return h+'</ol></div>';}
function stamm(pop){const ol=pop.querySelector(".pzast");if(!ol||!ol.getClientRects().length)return;const L=ol.querySelectorAll(":scope>li");const last=L[L.length-1];if(!last)return;
 const pin=last.querySelector(".pzpin");const O=ol.getBoundingClientRect(),P=pin.getBoundingClientRect();
 ol.style.setProperty("--tb",Math.max(0,Math.round(O.bottom-(P.top+P.height/2)))+"px");}
function karte(pop,kn){const i=+kn.dataset.i,z=ZIEL[i],K=pop.querySelector(".pzkarte");
 pop.querySelectorAll(".pzbt.on,.pzkn.on,li.on").forEach(x=>x.classList.remove("on"));kn.classList.add("on");if(kn.classList.contains("pzkn"))kn.closest("li").classList.add("on");
 K.dataset.i=i;K.querySelector(".pzkh").style.background=z.p;K.querySelector(".pzkh span").textContent=z.t;K.setAttribute("aria-label",z.t);
 K.querySelector(".pzks").textContent=z.s;K.querySelector(".pzkm").textContent=z.m;K.hidden=false;K.dataset.y=pop.querySelector(".pzpb").scrollTop;}
function kartezu(pop){const K=pop.querySelector(".pzkarte");if(K)K.hidden=true;pop.querySelectorAll(".pzbt.on,.pzkn.on,li.on").forEach(x=>x.classList.remove("on"));}
/* Hingehen: Kapitel über die untere Leiste, dann das Feld drücken oder hinscrollen */
function geh(z){if(!z)return;
 const t=[...document.querySelectorAll('nav.tabA button[data-k="'+z.tab+'"]')].find(b=>b.getClientRects().length)||document.querySelector('nav.tabA button[data-k="'+z.tab+'"]');
 if(t)t.click();
 if(!z.sel)return;
 setTimeout(()=>{const e=[...document.querySelectorAll(z.sel)].find(x=>!z.txt||txt(x).toUpperCase().includes(z.txt.toUpperCase()));if(!e)return;
  if(!e.getClientRects().length){const m=document.querySelector("#theo3 .pzmehr");if(m&&m.getAttribute("aria-expanded")!=="true")m.click();}
  if(z.klick){e.click();return;}
  e.scrollIntoView({block:"center",behavior:"smooth"});},700);}

function seite(){
 const pop=document.createElement("div");pop.id="pzPop";pop.hidden=true;pop.setAttribute("role","dialog");pop.setAttribute("aria-modal","true");pop.setAttribute("aria-label","Hier anfangen");
 pop.innerHTML='<div class="pzph"><button type="button" id="pzX" aria-label="Zurück">←</button><span>Hier anfangen</span></div><div class="pzpb"></div>'+
 '<div class="pzkarte" hidden role="dialog"><div class="pzkh"><button type="button" aria-label="Schließen">×</button><span></span></div><div class="pzkb"><p class="pzks"></p><p class="pzkm"></p><button type="button" class="pzauf">Öffnen →</button></div></div>';
 document.body.appendChild(pop);
 const zu=()=>{pop.hidden=true;kartezu(pop);};
 $("pzX").onclick=zu;
 pop.addEventListener("click",e=>{const kn=e.target.closest(".pzkn,.pzbt");if(kn)karte(pop,kn);});
 const K=pop.querySelector(".pzkarte");K.querySelector(".pzkh button").onclick=()=>kartezu(pop);
 pop.querySelector(".pzpb").addEventListener("scroll",e=>{if(!K.hidden&&Math.abs(e.target.scrollTop-(+K.dataset.y||0))>12)kartezu(pop);},{passive:true});
 addEventListener("resize",()=>{if(!pop.hidden)stamm(pop);});
 K.querySelector(".pzauf").onclick=()=>{const i=K.dataset.i;zu();geh(ZIEL[i]);};
 addEventListener("keydown",e=>{if(e.key==="Escape"&&!pop.hidden)zu();});
 return pop;
}
/* Farben nicht neu festlegen, sondern übernehmen: Bandfarben der Kapiteltitel (--b), blass gemischt für das Titelband; Gelb vom X */
function farben(pop){
 ["a","w","g","z","m"].forEach(k=>{const h=document.querySelector('h2.secH[data-k="'+k+'"]');const v=(h&&getComputedStyle(h).getPropertyValue("--b").trim())||"#b8b8b8";
  pop.style.setProperty("--pzb-"+k,v);pop.style.setProperty("--pzp-"+k,"color-mix(in srgb,"+v+" 45%,#fff)");});
 const x=[...document.querySelectorAll("#intro circle, #intro [class*=x]")].map(e=>getComputedStyle(e).fill||getComputedStyle(e).backgroundColor).find(c=>/rgb\(2[45]\d, 2[01]\d, 0\)/.test(c));
 if(x)pop.style.setProperty("--gelb",x);
}
function eingang(pop){
 const H=$("home");if(!H||$("pzC"))return;
 const w=document.createElement("div");w.id="pzC";
 w.innerHTML='<button type="button" class="pzgo" aria-label="Hier anfangen: Was PASSAGE bietet – ein Wissensbaum"><span class="pzbaum">'+BAUM+'</span><span class="pzt"><small>Hier anfangen</small><b>Was PASSAGE bietet</b><i>ein Wissensbaum</i></span>'+
  '<span class="pzlicht" aria-hidden="true"><svg viewBox="-12 -12 24 24"><path d="M-2.2 -5.2L3 0L-2.2 5.2"></path></svg></span></button>';
 H.prepend(w);
 /* Weiterlernen (1180) steht darunter, als schmale Zeile */
 const wl=document.querySelector("#p-a .weiter");if(wl)w.after(wl);
 w.querySelector("button").onclick=()=>{farben(pop);const B=pop.querySelector(".pzpb");B.innerHTML=baum();kartezu(pop);pop.hidden=false;B.scrollTop=0;requestAnimationFrame(()=>stamm(pop));};
}
function los(){
 if(!$("home")||!$("p-w")||!document.querySelector("nav.tabA")){setTimeout(los,200);return;}
 eingang(seite());
}
if(document.readyState==="loading")addEventListener("DOMContentLoaded",()=>setTimeout(los,300));else setTimeout(los,300);
})();
