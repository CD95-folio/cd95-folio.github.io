# MAPPA FILE E CONFINI

## Pubblicati (`dist/` generata da Vite)
- `index.html`: struttura semantica, SEO JSON-LD (senza email in chiaro), `#drawer` laterale, `<dialog id="doc-confirm">` e `<dialog id="privacy-dlg">` condivisi.
- Bundle JS/CSS in `dist/assets/` (incluso `@fontsource-variable/lora`, GSAP/ScrollTrigger, Lenis, OGL; nessuna libreria PDF/Markdown o worker pesante).
- File copiati da `public/`: `favicon.svg`, `assets/` (`ritratto.webp`, `archivo.woff2`, `archivo-LICENSE.txt`, `og.jpg`, `mip.svg`, `mip-lockup.svg`, `wf.ico`). Nessun fallback JPEG in `assets/bb/` (rimosso).

## Moduli sorgente (`src/`)
- `src/main.ts`: orchestrazione lingua, rendering `Competenze` e `Progetti Online`, binding modali uscita per `Visita il sito`, `Repository`, `Documenti` e `LinkedIn`.
- `src/data/site.ts` & `src/types.ts`: testi bilingui `it`/`en`, 4 aree competenze, schede progetti e metadati dei 19 documenti su GitHub.
- `src/modules/confirm.ts`: controller unico della modale di conferma esterna centrata a temi (`site` | `mip` | `wf`).
- `src/modules/docs.ts`: cassetto laterale documenti a tema progetto con reindirizzamento confermato a GitHub.
- `src/modules/contact.ts`: modulo `mailto:`, copia indirizzo email con fallback, calendario Google on-demand e conferma link esterni calendario.
- `src/modules/emailGuard.ts`: decodifica a runtime dell'indirizzo email con offset numerico (zero email in chiaro in HTML/JS statici).
- `src/modules/portrait.ts`: WebGL (`ogl`) premoltiplicato per il ritratto (messa a fuoco iniziale/scroll, luce morbida ai bordi e parallasse contenuta al puntatore, nessuna oscillazione autonoma).
- `src/modules/motion.ts`: Lenis, ScrollTrigger (Hero, pin desktop su `.areas-stage` e `.work-stage`, rivelazioni mobile) e stato `.is-scrolled` su `.scroll-nav` e `.lang`.
- `src/modules/lang.ts` & `src/modules/transitions.ts`: persistenza lingua `localStorage` e View Transitions con fallback `prefers-reduced-motion`.

## Solo repository (esclusi da `dist/`)
- `src/`, `docs-privati/` (inclusa `copertina-linkedin.png` a `1584 × 396 px`), `.github/workflows/`, `server.js` (anteprima locale), `server-error-fixes` esclusi.
- Mai caricare CV, numeri di telefono o chiavi private.
