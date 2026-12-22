# MAPPA FILE E CONFINI

## Pubblicati (`dist/` generata da Vite)
- `index.html`: struttura semantica, SEO JSON-LD (senza email in chiaro), `#drawer` laterale, `<dialog id="doc-confirm">` e `<dialog id="privacy-dlg">` condivisi.
- Bundle JS/CSS in `dist/assets/` (incluso `@fontsource-variable/lora`, GSAP/ScrollTrigger, Lenis, OGL; nessuna libreria PDF/Markdown o worker pesante).
- File copiati da `public/`: `favicon.svg`, `assets/` (`ritratto.webp`, `archivo.woff2`, `archivo-LICENSE.txt`, `og.jpg`, `mip-lockup.svg`, `wf.ico`, `cv-ats-icon.svg`). Rimossi fallback `assets/bb/`, allegati temporanei `assets/aistudio/` e icona inutilizzata `mip.svg`.

## Moduli sorgente (`src/`)
- `src/main.ts`: orchestrazione lingua, binding modali uscita per `Visita il sito`, `Repository`, `Documenti` e `LinkedIn`, collegamento moduli e import dinamico su click di `#dino-open`.
- `src/data/site.ts`, `src/data/tone.ts`, `src/data/renderHtml.ts`, `src/data/prerender.ts` & `src/types.ts`: testi bilingui `it`/`en`, selettore unico `ACTIVE_TONE` (`'colloquial'` | `'formal'`), generatori HTML condivisi (inclusi link cliccabili sicuri in `#privacy-dlg`) e pre-rendering statico in `vite.config.ts` (zero email in chiaro).
- `src/modules/confirm.ts`: controller unico della modale di conferma esterna centrata a temi (`site` | `mip` | `wf` | `ats`).
- `src/modules/docs.ts`: cassetto laterale documenti a tema progetto con reindirizzamento confermato a GitHub.
- `src/modules/contact.ts`: invio Web3Forms, copia indirizzo email con fallback, calendario Google on-demand e conferma link esterni calendario.
- `src/modules/emailGuard.ts`: decodifica a runtime dell'indirizzo email con offset numerico (zero email in chiaro in HTML/JS statici).
- `src/modules/portrait.ts` & `src/modules/deviceProfile.ts`: profilo hardware adattivo (`tier`, `webglDpr` su CPU/RAM/touch) e WebGL (`ogl`) premoltiplicato per il ritratto (decodifica + warm-up shader anticipato, messa a fuoco iniziale/scroll, luce morbida ai bordi con dedup coordinate `--x`/`--y` e parallasse contenuta al puntatore).
- `src/modules/motion.ts` & `src/modules/journeyLut.ts`: Lenis, ScrollTrigger (Hero sincronizzato con font/WebGL, stage `position: sticky` nativi su `.areas-track` e `.work-track`, rivelazioni mobile), scroll-spy con quote cache (`measureNavLayout()`) a zero reflow e tabella LUT `Float32Array` per `.journey-band` (inclusi tracciati ombra vettoriali); espone `scrollToImmediate` per il trascinamento della barra.
- `src/modules/scrollbar.ts`: barra di scorrimento desktop glass fluttuante in sovrimpressione (sfumatura Notte/Cobalto/Azzurro, zero pista grigia, trascinamento diretto sincronizzato con Lenis).
- `src/modules/dinoGame.ts` & `src/modules/dinoEngine.ts`: chunk separato caricato solo al clic su `#dino-open` (Canvas 2D `<dialog id="dino-dlg">`, fisica pura con volanti, `triple` e ciclo Giorno/Notte testata in `dinoEngine.test.ts`, crop verticale mobile, salto immediato al tocco stile Chrome + tasti `↓`/`↑` + swipe-down nascosto, chiusura solo con `×`/`Esc`, nota bilingue origini/privacy e salvataggio `'dc-dino-best'` in `localStorage` solo dopo partita giocata con `score > 0`).
- `src/modules/lang.ts` & `src/modules/transitions.ts`: persistenza lingua `localStorage` e View Transitions con gestione promesse interrotte e fallback `prefers-reduced-motion`.

## Solo repository (esclusi da `dist/`)
- `README.md`, `.gitignore`, `src/`, `docs-privati/` (incluse `copertina-linkedin.png` e `copertina-linkedin-1x.png` a `3168 × 792 px` PNG), `.github/workflows/`, `server.js` (anteprima locale), escludendo `node_modules/`, `dist/`, `.playwright-cli/` e `.aistudio/`.
- Mai caricare CV, numeri di telefono o chiavi private.
