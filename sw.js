/* Service-Worker: macht die Seite als App installierbar und lässt sie offline laufen (Audit P3 & P16, 29.11.2026).
   Beim ersten Start wird alles gespeichert, was die App im Stall braucht: Seiten, Bilder, PDFs (Liste: src/offline_liste.py).
   Seiten & common.js: zuerst beim Server fragen, nach 3 Sekunden ohne Antwort die gespeicherte Fassung zeigen.
   Bilder & PDFs: zuerst aus dem Speicher (schnell, auch bei schwachem Netz), sonst laden und merken.
   Die Update-Taste leert den Speicher. */
const CACHE='offline-v2';
/*LISTE*/const SHELL=["./", "common.js", "wischen.js", "schieber.js", "einzelseite.js", "einzelseite.css", "manifest.webmanifest", "favicon.ico", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "index.html", "gangarten.html", "rassen.html", "reitsprache.html", "skala.html", "theorie.html"];
const REST=["img/ana_k/augapfel.jpg", "img/ana_k/auge.jpg", "img/ana_k/auge_ballou.jpg", "img/ana_k/exterieur.jpg", "img/ana_k/fessel.jpg", "img/ana_k/hebel_axe_1905.jpg", "img/ana_k/hinterbein_plate3.jpg", "img/ana_k/huf.jpg", "img/ana_k/huf_gefaesse.jpg", "img/ana_k/huf_innen.jpg", "img/ana_k/huf_unten.jpg", "img/ana_k/kopf.jpg", "img/ana_k/pferd_tafel15_huf.jpg", "img/ana_k/pferd_tafel6_kopf.jpg", "img/ana_k/skelett.jpg", "img/ana_k/unterkiefer.jpg", "img/anim_front.jpg", "img/anim_galopp_seite.jpg", "img/augapfel.jpg", "img/auge.jpg", "img/auge_ballou.jpg", "img/exterieur.jpg", "img/fessel.jpg", "img/galerie/alter_zaehne_k.jpg", "img/galerie/barlow_farriery_k.jpg", "img/galerie/bell_farriery_k.jpg", "img/galerie/bonheur_ecorche_k.jpg", "img/galerie/bonheur_vorderbeine_k.jpg", "img/galerie/china_weinwagen_k.jpg", "img/galerie/elgin_kopf_k.jpg", "img/galerie/fellfarben_k.png", "img/galerie/fessel_laengsschnitt_k.jpg", "img/galerie/fussfolge_k.png", "img/galerie/gatti_krankheiten_k.jpg", "img/galerie/hawkins_tafel4_k.jpg", "img/galerie/hawkins_tafel5_k.jpg", "img/galerie/indien_handschrift_1_k.jpg", "img/galerie/indien_handschrift_2_k.jpg", "img/galerie/kearsley_skelett_k.jpg", "img/galerie/kopf_hals_muskeln_skelett_k.jpg", "img/galerie/korea_gutes_pferd_k.jpg", "img/galerie/larousse_cheval_k.jpg", "img/galerie/markham_maisterpeece_k.jpg", "img/galerie/masse_studie_k.jpg", "img/galerie/meyer_skelett_kol.jpg", "img/galerie/meyer_tafel25_k.jpg", "img/galerie/muybridge_bogen.jpg", "img/galerie/muybridge_bogen_k.jpg", "img/galerie/muybridge_galopp_k.jpg", "img/galerie/muybridge_maultier_k.jpg", "img/galerie/muybridge_reiter_k.jpg", "img/galerie/pferd_arabische_verse_k.jpg", "img/galerie/pferd_von_oben_k.jpg", "img/galerie/pferdekoepfe_radierung_k.jpg", "img/galerie/regionen_profil_k.jpg", "img/galerie/seneca_gemaelde.jpg", "img/galerie/seton_proportionen_k.jpg", "img/galerie/seton_skelett_k.jpg", "img/galerie/skelett_mensch_vorn_k.jpg", "img/galerie/skelett_oben_wellcome_k.jpg", "img/galerie/skelett_plate3_k.jpg", "img/galerie/stubbs_tab11_k.jpg", "img/galerie/stubbs_tab1_k.jpg", "img/galerie/stubbs_tab4_k.jpg", "img/galerie/stubbs_tab5_k.jpg", "img/galerie/stubbs_tab8_k.jpg", "img/galerie/viereck_k.png", "img/galerie/vorderbein_knochen_muskeln_k.jpg", "img/galerie/warren_skelett_k.jpg", "img/groesse/araber.webp", "img/groesse/clydesdale.webp", "img/groesse/fjord.webp", "img/groesse/friese.webp", "img/groesse/haflinger.webp", "img/groesse/islaender.webp", "img/groesse/lipizzaner.webp", "img/groesse/noriker.webp", "img/groesse/percheron.webp", "img/groesse/shetland.webp", "img/groesse/shire.webp", "img/groesse/vollblut.webp", "img/groesse/warmblut.webp", "img/hebel_axe_1905.jpg", "img/hinterbein_plate3.jpg", "img/huf.jpg", "img/huf_gefaesse.jpg", "img/huf_innen.jpg", "img/huf_unten.jpg", "img/koerper_ohren_1.jpg", "img/koerper_ohren_2.jpg", "img/koerper_ohren_3.jpg", "img/kopf.jpg", "img/kreis_ausruestung.jpg", "img/kreis_hilfen.svg", "img/kreis_pferde.jpg", "img/kreis_sehen.jpg", "img/kreis_sitz.jpg", "img/muybridge_galopp.jpg", "img/parrocel_bahn.jpg", "img/pferd_goubaux.webp", "img/pferd_oben_voll.png", "img/pferd_tafel15_huf.jpg", "img/pferd_tafel6_kopf.jpg", "img/pferde/p1.jpg", "img/pferde/p2.jpg", "img/pferde/p3.jpg", "img/pferde/p6.jpg", "img/rassen/araber.webp", "img/rassen/haflinger.webp", "img/rassen/hannoveraner.webp", "img/rassen/islandpferd.webp", "img/rassen/lipizzaner.webp", "img/rassen/noriker.webp", "img/rassen/shetlandpony.webp", "img/rassen/titel_adam.webp", "img/rassen/titel_klein.webp", "img/rassen/vollblut.webp", "img/sehen_kopf.png", "img/sehen_oben.png", "img/sehen_real.svg", "img/situationen_icon.jpg", "img/skelett.jpg", "img/unterkiefer.jpg", "img/viereck_real.svg", "img/zeit/a_das_englische_vollblut_entst.jpg", "img/zeit/a_der_steigbugel.jpg", "img/zeit/a_die_fei_wird_gegrundet.jpg", "img/zeit/a_dressur_wird_olympisch.jpg", "img/zeit/a_gestut_lipica.jpg", "img/zeit/a_grisone_reitlehrbuch_aus_nea.jpg", "img/zeit/a_kikkulis_tontafeln.jpg", "img/zeit/a_la_gu_rini_re_schulen.jpg", "img/zeit/a_lis_hartel_olympia_silber.jpg", "img/zeit/a_pluvinel_geduld.jpg", "img/zeit/a_ritter_schlachtross.jpg", "img/zeit/a_spanische_hofreitschule_wien.jpg", "img/zeit/a_unesco_kulturerbe.jpg", "img/zeit/b_58_millionen_pferde.jpg", "img/zeit/b_alexander_bukephalos.jpg", "img/zeit/b_das_hauspferd_breitet_sich_a.jpg", "img/zeit/b_das_przewalski_pferd.jpg", "img/zeit/b_das_urpferd_eohippus.jpg", "img/zeit/b_die_gattung_equus.jpg", "img/zeit/b_pferde_bei_den_botai.jpg", "img/zeit/b_pferde_kehren_nach_amerika_z.jpg", "img/zeit/b_pferde_sterben_in_amerika_au.jpg", "img/zeit/b_pferdeeisenbahn_budweis_linz.jpg", "img/zeit/b_stubbs_anatomie.jpg", "img/zeit/b_vom_arbeitspferd_zum_partner.jpg", "img/zeit/s_versammlung.jpg", "img/zeit/therapie_star.jpg", "img/zitate/bodenstedt_kolb_q.jpg", "img/zitate/karl_v_tizian_q.jpg", "img/zitate/seneca_gemaelde.jpg", "img/zitate/shakespeare_cobbe_q.jpg", "img/zitate/xenophon_buste_q.jpg", "pdf/Aushang_Dressuraufgaben_v3.pdf", "pdf/R1_Lernkarten_v3.pdf", "pdf/R2_Lernkarten_v3.pdf", "pdf/R3_Lernkarten_v3.pdf", "pdf/R4_Lernkarten_v3.pdf", "pdf/R5_Lernkarten_v3.pdf", "pdf/R6_Lernkarten_v3.pdf"];/*ENDE*/

self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(k=>
  /* die Seiten müssen da sein; Bilder & PDFs einzeln, ein fehlendes Bild bricht nichts ab */
  k.addAll(SHELL).catch(()=>{}).then(()=>Promise.allSettled(REST.map(u=>k.match(u).then(m=>m||k.add(u)))))));});

/* alte Speicher (offline-v1) und alte Update-Kopien wegräumen */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(x=>x!==CACHE).map(x=>caches.delete(x))))
  .then(()=>self.clients.claim())));

const OFFLINE='<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PASSAGE · offline</title>'+
 '<body style="font-family:system-ui,sans-serif;font-size:16px;padding:24px;line-height:1.4"><p><b>Diese Seite ist offline noch nicht geladen.</b></p>'+
 '<p style="font-size:14px">Öffne PASSAGE einmal mit Netz, dann ist alles für den Stall gespeichert.</p><p><a href="./">Zur Startseite</a></p></body></html>';

function merke(req,r){if(r&&r.status===200&&r.type==='basic'){const c=r.clone();caches.open(CACHE).then(k=>k.put(req,c)).catch(()=>{});}return r;}
function ausSpeicher(req){return caches.match(req,{ignoreSearch:true}).then(m=>m||(req.mode==='navigate'&&new URL(req.url).pathname.endsWith('/')?caches.match('./',{ignoreSearch:true}):m));}
const offlineSeite=()=>new Response(OFFLINE,{headers:{'Content-Type':'text/html; charset=utf-8'}});

self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  const u=new URL(q.url);if(u.origin!==location.origin)return;
  if(u.pathname.endsWith('/version.txt'))return; /* Versions-Prüfung immer direkt beim Server, nie speichern */
  if(/\.(jpe?g|png|webp|svg|gif|pdf|ico|woff2?)$/i.test(u.pathname)){
    /* Bilder & PDFs: Speicher zuerst */
    e.respondWith(caches.match(q,{ignoreSearch:true}).then(m=>m||fetch(q).then(r=>merke(q,r))).catch(()=>Response.error()));
    return;
  }
  /* Seiten & Code: Netz mit 3 s Zeitlimit, dann Speicher; eine späte Netz-Antwort wird trotzdem gemerkt */
  const netz=fetch(q,{cache:'no-cache'}).then(r=>merke(q,r));
  e.respondWith(new Promise(ok=>{
    let fertig=false;const nimm=r=>{if(!fertig&&r){fertig=true;ok(r);}};
    const ersatz=()=>ausSpeicher(q).then(m=>{if(m)nimm(m);else netz.then(nimm,()=>nimm(q.mode==='navigate'?offlineSeite():Response.error()));});
    const t=setTimeout(ersatz,3000);
    netz.then(r=>{clearTimeout(t);nimm(r);},()=>{clearTimeout(t);ersatz();});
  }));
});
