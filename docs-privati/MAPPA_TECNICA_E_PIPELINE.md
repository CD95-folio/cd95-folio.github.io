# MAPPA TECNICA E PIPELINE

## Moduli
index.html struttura; style.css stile; data.js testi, link, endpoint; app.js logica e animazioni (GSAP, ScrollTrigger, Lenis, marked in assets/vendor).
## Script Google (una volta)
1. script.google.com, nuovo progetto, incolla apps-script/Code.gs.
2. Impostazioni: fuso Europe/Rome. Servizi: aggiungi Google Calendar API.
3. Distribuisci > App web: esegui come te, accesso Chiunque; autorizza.
4. Copia l’URL /exec in endpoint in data.js.
## Deploy
Carica i file nella radice di cd95-folio.github.io (Pages da ramo). _config.yml esclude documenti e script dal sito.
