# MAPPA TECNICA E PIPELINE

## Stack e dipendenze runtime
- Build: Vite + TypeScript (`package.json`, `tsconfig.json`, `vite.config.ts` con `base: '/'`).
- Dipendenze runtime: `gsap` (+ `ScrollTrigger`), `lenis`, `ogl`, `@fontsource-variable/lora`. Rimosse `pdfjs-dist`, `marked`, `dompurify` e relative `@types`.
- Comandi: `npm run lint` (`tsc --noEmit`) e `npm run build` (`tsc --noEmit && vite build`).

## Architettura funzionale
- **Ritratto WebGL (`portrait.ts`)**: shader GLSL con campionamento premoltiplicato 9-tap, luce neutra all'interno e accentuata sul bordo della silhouette, parallasse minima (`0.007`) al puntatore/tocco, sfocatura progressiva allo scroll, pausa automatica fuori schermo e fallback `<img>`.
- **Navigazione e stato persistente (`motion.ts`, `lang.ts`)**: selettore lingua `IT / EN` sempre flottante in alto a destra (`.lang.is-scrolled`), barra di avanzamento superiore e `.scroll-nav` centrata (spostata a sinistra sotto `680px` per evitare collisioni col selettore lingua). Pin ScrollTrigger attivo solo con `(min-width: 900px) and (min-height: 500px)` per supportare anche portatili 1080p al 150% DPI su Firefox.
- **Documenti e link esterni (`docs.ts`, `confirm.ts`)**: nessun visualizzatore PDF/Markdown integrato nel sito. Il pannello `#drawer` mostra i documenti di `Mani in Pasta` (10) e `Warframe Arsenal` (9) nello stile del progetto; il clic su qualsiasi documento, su `Visita il sito`, `Repository`, `LinkedIn` o apertura calendario in nuova scheda apre `#doc-confirm` centrato con blocco scroll sicuro e link nativo `target="_blank" rel="noopener noreferrer"`.
- **Contatti e privacy (`contact.ts`, `emailGuard.ts`)**: invio HTTPS diretto tramite API gratuita **Web3Forms** (senza captcha), doppio honeypot non autocompilabile (`hp_x9q_verify` + `botcheck`), attesa minima anti-fretta di 4 secondi con autocompilazione attiva sui campi reali, casella presa visione Privacy non persistente (`autocomplete="off"` + reset su `pageshow`/invio), protezione anti-spam a runtime dell'indirizzo nel footer (`emailGuard.ts`) + copia rapida negli appunti + Google Appointment Schedule on-demand + `<dialog id="privacy-dlg">` apribile sia dal footer che dal modulo.

## Deploy
GitHub Actions (`.github/workflows/deploy.yml`): esegue `npm ci` e `npm run build`, poi pubblica esclusivamente `dist/` su GitHub Pages (`https://cd95-folio.github.io/`). `docs-privati/` resta solo nel repository.
