# MAPPA FILE E CONFINI

## Pubblicati (`dist/` generata da Vite)
- `index.html`: struttura semantica, SEO JSON-LD (senza email in chiaro), `#drawer` laterale, `<dialog id="doc-confirm">` e `<dialog id="privacy-dlg">` condivisi.
- Bundle JS/CSS in `dist/assets/` (incluso `@fontsource-variable/lora`, GSAP/ScrollTrigger, Lenis, OGL; nessuna libreria PDF/Markdown o worker pesante).
- File copiati da `public/`: `favicon.svg`, `assets/` (`ritratto.webp`, `archivo.woff2`, `archivo-LICENSE.txt`, `og.jpg`, `mip.svg`, `mip-lockup.svg`, `wf.ico`). Nessun fallback JPEG in `assets/bb/` (rimosso).

## Moduli sorgente (`src/`)
- `src/main.ts`: orchestrazione lingua, binding modali uscita per `Visita il sito`, `Repository`, `Documenti` e `LinkedIn`, collegamento moduli.
- `src/data/site.ts`, `src/data/tone.ts`, `src/data/renderHtml.ts`, `src/data/prerender.ts` & `src/types.ts`: testi bilingui `it`/`en`, selettore unico `ACTIVE_TONE` (`'colloquial'` | `'formal'`), generatori HTML condivisi e pre-rendering statico in `vite.config.ts` (zero email in chiaro).
- `src/modules/confirm.ts`: controller unico della modale di conferma esterna centrata a temi (`site` | `mip` | `wf`).
- `src/modules/docs.ts`: cassetto laterale documenti a tema progetto con reindirizzamento confermato a GitHub.
- `src/modules/contact.ts`: invio Web3Forms, copia indirizzo email con fallback, calendario Google on-demand e conferma link esterni calendario.
- `src/modules/emailGuard.ts`: decodifica a runtime dell'indirizzo email con offset numerico (zero email in chiaro in HTML/JS statici).
- `src/modules/portrait.ts` & `src/modules/deviceProfile.ts`: profilo hardware adattivo (`tier`, `webglDpr` su CPU/RAM/touch) e WebGL (`ogl`) premoltiplicato per il ritratto (decodifica + warm-up shader anticipato, messa a fuoco iniziale/scroll, luce morbida ai bordi con dedup coordinate `--x`/`--y` e parallasse contenuta al puntatore).
- `src/modules/motion.ts` & `src/modules/journeyLut.ts`: Lenis, ScrollTrigger (Hero sincronizzato con font/WebGL, pin desktop su `.areas-stage` e `.work-stage`, rivelazioni mobile), scroll-spy con quote cache (`measureNavLayout()`) a zero reflow e tabella LUT `Float32Array` per `.journey-band` (inclusi tracciati ombra vettoriali).
- `src/modules/lang.ts` & `src/modules/transitions.ts`: persistenza lingua `localStorage` e View Transitions con fallback `prefers-reduced-motion`.

## Solo repository (esclusi da `dist/`)
- `src/`, `docs-privati/` (inclusa `copertina-linkedin.png` a `1584 × 396 px`), `.github/workflows/`, `server.js` (anteprima locale), `server-error-fixes` esclusi.
- Mai caricare CV, numeri di telefono o chiavi private.
