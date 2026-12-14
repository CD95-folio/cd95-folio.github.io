# MAPPA TECNICA E PIPELINE

## Stack e moduli
- Build: Vite + TypeScript (`package.json`, `tsconfig.json`, `vite.config.ts` con `base: '/'`).
- Sorgenti: `src/main.ts`, `src/types.ts`, `src/data/site.ts`, `src/styles/main.css`, `src/modules/` (`lang.ts`, `contact.ts`, `docs.ts`, `portrait.ts`, `motion.ts`, `transitions.ts`).
- Asset statici pubblici: `public/favicon.svg`, `public/assets/` (`ritratto.webp`, `archivo.woff2`, `og.jpg`, `mip.svg`, `mip-lockup.svg`, `wf.ico`).

## Funzioni principali
- Ritratto: WebGL (`ogl`) con trasparenza premoltiplicata, luce interattiva e messa a fuoco, con fallback `<img>` e pausa fuori schermo.
- Documenti: `pdfjs-dist` caricato solo all'apertura del pannello per leggere i PDF da `raw.githubusercontent.com`; `marked` + `DOMPurify` per i `.md`.
- Contatti: composizione email locale (`mailto:` + copia indirizzo, zero API personali) e calendario ufficiale Google Appointment Schedule caricato solo all'apertura della scheda dedicata.

## Deploy
GitHub Actions (`.github/workflows/deploy.yml`): esegue `npm ci` e `npm run build`, poi pubblica esclusivamente `dist/` su GitHub Pages. `docs-privati/` non entra in `dist/`.
