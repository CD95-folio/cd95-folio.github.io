# cd95-folio.github.io

Landing page personale e vetrina progetti di **Daniele Celestino**, pubblicata su **[cd95-folio.github.io](https://cd95-folio.github.io/)**.

## Caratteristiche principali

- **Bilingue (`IT` / `EN`)** con selettore persistente, **View Transitions** e pre-rendering statico dell'HTML in fase di build (`vite.config.ts`) per lettura immediata lato SEO.
- **Hero con ritratto WebGL (`ogl`)**, luce radiale ai bordi, parallasse contenuta al puntatore e profilo hardware adattivo (`deviceProfile.ts`).
- **Sezione Contatti**: modulo diretto **Web3Forms** senza captcha (con doppio honeypot e controllo anti-fretta), copia indirizzo offuscato a runtime (`emailGuard.ts`), calendario Google su richiesta in modale dedicata, LinkedIn e finestra **Informativa Privacy**.
- **Competenze & Progetti Online** (*Mani in Pasta* e *Warframe Arsenal*): vista sticky nativa su desktop, layout fluido su mobile, indicatore laterale a doppia elica (`.journey-band`), pannello documenti verso GitHub e modale di conferma uscita sui collegamenti esterni.

## Stack tecnico

- **Vite 8** + **TypeScript**
- **GSAP + ScrollTrigger** & **Lenis** per le animazioni allo scroll
- **OGL** per il rendering WebGL del ritratto
- **CSS nativo** con font locale `Archivo` (e `Lora Variable` per il tema *Mani in Pasta*)

## Sviluppo locale

```bash
npm install
npm run dev      # avvia il server di sviluppo su http://localhost:3000
npm run lint     # controllo TypeScript (tsc --noEmit)
npm run build    # typecheck + build di produzione in dist/
```

## Struttura del repository

- `index.html` — struttura semantica della pagina e metadati
- `src/` — moduli TypeScript, dati bilingui (`src/data/`) e foglio di stile unico (`src/styles/main.css`)
- `public/` — asset statici pubblici (font, ritratto WebP, favicon, loghi e anteprima OpenGraph)
- `.github/workflows/deploy.yml` — build automatica e deploy su **GitHub Pages** ad ogni push su `main`
- `docs-privati/` — note operative e documentazione interna di progetto
