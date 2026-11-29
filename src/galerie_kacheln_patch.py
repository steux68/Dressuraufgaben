"""PASSAGE · Audit P8, P10, P19 (29.11.2026), Mock-up von Steuart bestätigt.

P8  Schalter "Wissen / Wunder" heißt "Wissen / Galerie". Der Puls-Ring läuft nur,
    bis die Galerie einmal geöffnet wurde (localStorage 'pa_gal').
P10 Gangarten, Skala, Reitsprache: Bilder statt grauer Buchstaben-Kacheln.
P19 [Impressum] nicht mehr im senkrechten Rand am Startbild; bleibt im waagrechten Footer unten.
Aufruf im Repo-Ordner: python3 src/galerie_kacheln_patch.py
"""
p = 'index.html'
s = open(p, encoding='utf8').read()

def rep(a, b):
    global s
    assert s.count(a) == 1, a[:60]
    s = s.replace(a, b)

# P8
rep('aria-label="Zwischen Wissen und Wunder (Galerie) wechseln"', 'aria-label="Zwischen Wissen und Galerie wechseln"')
rep('<span class="wo" id="mlR">Wunder</span>', '<span class="wo" id="mlR">Galerie</span>')

# P10: wie bei Rassen ein Bild in die .code-Fläche
a = "if(u==='rassen.html'){const cd=b.querySelector('.code');"
rep(a, "{const IMG={'gangarten.html':'img/muybridge_galopp.jpg) center 40%','skala.html':'img/zeit/s_versammlung.jpg) center 30%','reitsprache.html':'img/galerie/pferd_arabische_verse_k.jpg) center'}[u];"
       "if(IMG){const cd=b.querySelector('.code');cd.textContent='';cd.setAttribute('role','img');cd.setAttribute('aria-label',n);"
       "cd.style.setProperty('background','#fff url('+IMG+'/cover no-repeat','important');}}" + a)

# P8 Puls + P19 Impressum
CSS = ('<style id="galerie-p8-p19">/* 29.11. Audit P8: Puls nur bis zum ersten Öffnen der Galerie; P19: Impressum nur im waagrechten Footer */'
       'html.gseen .wsw .tg b::after,html.gseen #msw i::after{animation:none!important;opacity:0!important}'
       '.copy.cv .ilink{display:none!important}</style>'
       '<script>try{if(localStorage.getItem("pa_gal"))document.documentElement.classList.add("gseen")}catch(e){}'
       'document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("#wsw")){try{localStorage.setItem("pa_gal","1")}catch(x){}'
       'document.documentElement.classList.add("gseen")}},true);</script>')
rep('</head>', CSS + '</head>')
open(p, 'w', encoding='utf8').write(s)
print('ok')
