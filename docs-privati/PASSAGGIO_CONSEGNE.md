# Landing Daniele Celestino: passaggio di consegne (14/12/2026)

## 1. Obiettivo
Pagina personale su https://cd95-folio.github.io/ (GitHub Pages gratuito), livello studio di web design. Valorizza un profilo eclettico: non è un CV e non vende servizi.

## 2. Regole vincolanti
- Metodo prima della velocità. Nessuna funzione proposta viene tolta o sostituita senza autorizzazione.
- Italiano e inglese con selettore, una sola lingua a video.
- Testo professionale, prima le cose importanti. Niente slogan, diminutivi o segnaposto. Parole mai spezzate, nulla copre il nome.
- Ordine: apertura, Contattami, Competenze, Progetti. LinkedIn visibile subito. Pulsante Contattami sempre raggiungibile.
- Si resta dentro la pagina.
- Animazioni allo scroll e al clic, nessuno stacco netto tra sezioni, niente estetica generica.
- Loghi senza cerchi, contorni o effetti. Identità di ogni progetto dal suo brand book.
- Documenti di `docs-privati` e `private-docs` consultabili dalla pagina (repository pubbliche per scelta).
- Mai scrivere o pubblicare un CV. Niente telefono né social personali.
- Informativa: foto modificata con AI da scatti originali; sito realizzato con strumenti AI su informazioni reali.

## 3. Dati
- Email: daniele.celestino.1995@gmail.com. LinkedIn: https://www.linkedin.com/in/daniele-celestino-665a5a416
- Prenotazione Google: https://calendar.app.google/MXSQZmf9hXD7bAKeA
- Regole: lun-ven 9-18, 1 ora, margine 30 minuti, massimo 4 al giorno, preavviso 12 ore, 60 giorni, videocall.
- Colori: #151925, #3157D5, #C3D2EE, #A69D93, #E9E7E4. Carattere: Archivo variabile.
- Testi e link completi: `data.js`.

## 4. Stato attuale (HTML, CSS, JavaScript senza compilazione)
| File | Contenuto |
|---|---|
| index.html | struttura |
| style.css | stile (contiene regole aggiunte in coda, da riordinare) |
| data.js, extra.js | testi, link, endpoint; pagine dei brand book |
| app.js | lingua, contatti, calendario, documenti, animazioni |
| apps-script/Code.gs | messaggi e prenotazioni |
| assets/ | ritratto, font, loghi, librerie (GSAP, ScrollTrigger, Lenis, marked) |

Provato: caricamento nel browser senza errori; titoli interi da 320 a 1280 px in italiano; calendario e invio con server simulato; griglia orari dello script; esistenza dei 19 documenti; apertura della finestra Google di riserva.
Non provato: script con l'account Google; resa della pagina Google incorporata; lettura dei markdown nel browser; inglese alle varie larghezze; 1920 px; tastiera; contrasto; movimento ridotto; prestazioni; anteprima social.

## 5. Difetti noti
1. Su computer c'è uno stacco netto tra apertura e Contattami.
2. L'icona della landing è il logo di Mani in Pasta: errore, serve un'icona personale.
3. Gli elementi nella parte bassa dello schermo restano sfocati finché non salgono.
4. L'icona usata per Warframe (favicon.ico) è una chiave blu: da confermare.
5. Script: eventi di un giorno intero o segnati "libero" bloccano gli orari; il limite di 4 conta solo le prenotazioni dal sito; orari fissi 9:00, 10:30, 12:00, 13:30, 15:00, 16:30; regole duplicate rispetto a Google.
6. Script: indirizzo pubblico. Ci sono campo trappola e freno di circa 5 invii l'ora, che non fermano un abuso ostinato (inviti a email altrui). Valutare Cloudflare Turnstile, con relativa informativa.
7. Chi scrive un messaggio non riceve copia.

## 6. Lavoro pianificato e non fatto
### A. Vite e TypeScript
`package.json`, `tsconfig.json`, `vite.config.ts` (base "/"); codice in `src/` (main, dati tipizzati, moduli: lingua, contatti, calendario, documenti, animazioni); file statici in `public/`; librerie da npm a versione fissata. Accettazione: controllo dei tipi e build senza errori.
### B. GitHub Actions
`.github/workflows/deploy.yml`: checkout, Node, `npm ci`, build, upload e deploy di `dist/` su Pages; permessi pages e id-token in scrittura. In Settings > Pages scegliere "GitHub Actions". Accettazione: un push pubblica; i documenti non finiscono nel sito.
### C. WebGL (OGL) sul ritratto
Ritratto come texture con trasparenza; messa a fuoco all'ingresso e allo scroll; luce che segue puntatore o dito; profondità con mappa o livelli separati. Riserva: immagine normale. Ciclo fermo fuori schermo. Accettazione: fluido su telefono, nome sempre leggibile.
### D. PDF.js
`pdfjs-dist` caricato solo all'apertura del pannello; PDF letti da raw.githubusercontent.com (verificare CORS); sostituisce le immagini dei brand book e le versioni .md di Warframe. Accettazione: 19 documenti leggibili su telefono e computer.
### E. View Transitions
Oggi solo tra le due schede di contatto. Estendere a cambio lingua, pannello documenti e finestre, con riserva per browser senza supporto.
### F. Competenze a schermata fissa
ScrollTrigger con pin: aree e programmi si alternano. Su telefono flusso normale.
### G. Progetti a tutta scena
Mani in Pasta: lockup ufficiale, Lora, #B85D38 #6D8B5D #4A3226 #F6F4EE #E5A93B. Warframe: cornice Mod Card SVG a livelli con smussi a 45° (blueprint), Chakra Petch e Rajdhani, #080C12 #C5A059 #00E5FF. Oggi la cornice è semplificata.
### H. Attivazione invio
Passi in MAPPA_TECNICA_E_PIPELINE.md, poi un messaggio e una prenotazione reali.
### I. Qualità e documenti
Tavola visiva (saltata); prove elencate in "Non provato"; documenti di progetto oggi sintetici, da portare al livello di quelli degli altri progetti.

## 7. Ordine consigliato
1. A, B e difetti 1-3. 2. C ed E. 3. D e F. 4. G, H, I.
