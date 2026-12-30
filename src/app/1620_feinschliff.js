/* Feinschliff (30.12.2026): ein Hauptbereich je Seite, auch auf den Aufgaben-, Themen- & Wunder-Seiten (die Startseite hat ihn schon) */
['panels','theo','gal'].forEach(id=>{const e=document.getElementById(id);if(e&&!e.hasAttribute('role'))e.setAttribute('role','main');});
