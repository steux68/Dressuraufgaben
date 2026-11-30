/* 30.11. „Meine Notizen“ & „Meine Woche“ entfernt (keine persönlichen Daten in der App). Alte Einträge auf dem Handy löschen. */
try{localStorage.removeItem('pass_nb');localStorage.removeItem('pass_woche')}catch(e){}
