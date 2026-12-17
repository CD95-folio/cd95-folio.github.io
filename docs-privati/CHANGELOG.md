# CHANGELOG

## 4.0 (17/12/2026)
- **Hero desktop e ritratto WebGL**: riequilibrate le proporzioni visive (`.me` al `73%`, copy laterale più compatto, `h1` fissato in alto così il nome non tocca mai la foto); luce al puntatore concentrata sui bordi e diminuita al centro, movimento parallasse ridotto al minimo percettibile e rimossa ogni oscillazione autonoma a riposo.
- **Competenze (`.areas`)**: riscritte e riorganizzate le 4 aree con controllo credibilità e nuovi dettagli tecnici (SAP FI-CO, B2/A2, Roboflow, AutoCAD/Inventor, Team Lead); centrato verticalmente il blocco a 2 colonne su desktop, ingrandito il corpo testo e i titoli, rimosse le chiazze radiali blu sostituite da una sfumatura lineare pulita verso `#E9E7E4` raccordata senza stacchi a Progetti Online.
- **Fix viewport Firefox / DPI**: introdotto il vincolo esplicito `(min-width: 900px) and (min-height: 500px)` per la modalità affiancata pinnata, risolvendo l'errato passaggio a vista mobile su finestra massimizzata con scaling OS al 150%; su vista stretta nascosti i titoli duplicati sotto l'indice e aggiunta pillola indice animata allo scroll.
- **Progetti Online (`.work`)**: rinominata la sezione in `Progetti Online` / `Online Projects`; introdotto stage affiancato e pinnato su desktop (`01 / 02`) con navigazione cliccabile sulle tab; uniformata la dimensione della cornice e delle 4 righe interne su entrambi i progetti (`align-self: stretch`); allineato il lockup orizzontale di `Warframe Arsenal` alla scala di `Mani in Pasta` e rimosso il titolo testuale ridondante sotto il logo di `Mani in Pasta`.
- **Pannello Documenti e conferma uscita**: rimosso il lettore interno (`pdfjs-dist`, `marked`, `dompurify` e la cartella `public/assets/bb/`) in favore dell'apertura diretta dei documenti su GitHub; `#drawer` ora assume il tema specifico del progetto (`mip` o `wf`); introdotta la finestra `<dialog id="doc-confirm">` centrata (`height: fit-content`) con pulsanti a pillola coerenti e tema dedicato (`mip`, `wf`, oppure `site` per LinkedIn e link esterni del calendario).
- **Selettore lingua persistente**: `.lang` (`IT` / `EN`) resta fisso in alto a destra allo scroll con capsula semitrasparente coordinata a `.scroll-nav`, separato correttamente su mobile (`<= 680px`).
- **Indicatore di scorrimento a mappa sul margine sinistro (`.journey-band`)**: doppia elica stretta e animata nella fascia laterale sinistra (zero sovrapposizioni coi testi), con sfumatura progressiva, ombra morbida, flusso luminoso continuo, punte illuminate (`getPointAtLength`) e 6 micro-tacche di tappa discrete da `Competenze` fino alla fine di `Progetti Online`.
- **Competenze — Voce dedicata `In corso`**: separata la formazione per **CAF e Patronato** in una voce esplicita (`In corso: formazione per CAF e Patronato` / `In progress: CAF and Patronato training`) dentro la prima area, distinta dalle competenze consolidate.
- **Prenota una call a schermo quasi intero (`#cal2` + `#dlg`)**: sostituito il riquadro inline stretto con i pulsanti tradotti `Prenota una call` (apre `<dialog id="dlg">` a schermo quasi intero e chiudibile) e `Apri in una nuova scheda` (protetto da conferma di uscita).
- **Protezione email anti-spam a costo zero (`emailGuard.ts`)**: rimosso l'indirizzo email in chiaro da JSON-LD, footer HTML, `<noscript>` e stringhe letterali del bundle JS; ricostruzione a runtime tramite array numerico con offset (`getContactEmail()` / `injectContactEmail()`) + copia negli appunti con fallback.
- **Modulo `Scrivimi` con Web3Forms senza captcha (`contact.ts`)**: integrato invio HTTPS diretto tramite API gratuita Web3Forms (`access_key`), doppio honeypot non autocompilabile (`hp_x9q_verify` + `botcheck`), controllo anti-fretta lato client (4 secondi) con autocompilazione attiva per i campi reali (`name`, `email`, `subject`, `message`), casella Privacy non persistente con link diretto all’informativa e alternativa LinkedIn, più feedback di conferma e ringraziamento.
- **Finestra Privacy strutturata (`#privacy-dlg`)**: sostituito il testo sparso nel footer con il pulsante pillola `Privacy e informativa` / `Privacy & Notice` (apribile anche dal modulo) che mostra 6 sezioni bilingui (inclusi hosting GitHub Pages su dominio gratuito `github.io`, Web3Forms e protezione email) e la nota finale su responsabilità, anti-abuso e conformità GDPR.
- **Copertina LinkedIn (`docs-privati/copertina-linkedin.png`)**: generata su misura a `1584 × 396 px` in tema landing (`#E9E7E4`), alone bianco diffuso in basso a sinistra compatibile con qualsiasi futuro ritratto, doppia elica e tipografia `Archivo`.

## 3.0 (14/12/2026)
- Migrazione completa a Vite + TypeScript (`src/`, `public/`) e workflow `.github/workflows/deploy.yml` per GitHub Pages.
- Monogramma personale `DC` in `favicon.svg` (`#151925` su `#A69D93`).
- Risolti stacco desktop apertura/Contattami e sfocatura persistente nella parte bassa dello schermo.
- Ritratto WebGL con `ogl` (messa a fuoco, luce al puntatore/dito, pausa fuori schermo, fallback `<img>`).
- View Transitions estese a lingua, schede contatto, pannello documenti e dialog.
- Scheda Mani in Pasta aggiornata con lockup ufficiale e font Lora.
- Contatti sicuri senza API personali (calendario Google ufficiale on-demand in pagina + `mailto:` / copia email).

## 2.0 (13/12/2026)
Contatti in pagina, competenze riscritte, animazioni allo scroll, documenti nel pannello.

## 1.0
Prima versione, respinta.
