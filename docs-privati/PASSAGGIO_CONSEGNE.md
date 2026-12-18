# Landing Daniele Celestino: passaggio di consegne (17/12/2026)

> **Stato corrente**: l'architettura descritta qui sostituisce integralmente la vecchia bozza statica pre-Vite (file `.js` sparsi, `apps-script/Code.gs`, lettore `pdfjs-dist` e fallback `public/assets/bb/` non sono più presenti). Per specifiche puntuali di stile, asset, pipeline e protocolli AI fare riferimento ai singoli file nella cartella `docs-privati/`.

## 1. Obiettivo e identità
Pagina personale su **https://cd95-folio.github.io/** (GitHub Pages da branch tramite `.github/workflows/deploy.yml`).
Valorizza un profilo eclettico tra amministrazione/processo, progettazione tecnica 2D/3D e strumenti digitali/AI: **non è un CV** e **non vende servizi**.

## 2. Regole vincolanti (riassunto operativo)
- **Metodo prima della velocità**: chiedere e ottenere conferma su dubbi o proposte visive prima di intervenire sul codice o generare asset.
- **Lingua e tono**: Italiano e Inglese con selettore `.lang` sempre accessibile in alto a destra (una sola lingua visibile alla volta), View Transitions su cambio lingua, tab contatti, pannello documenti e modali. Registro configurabile in un unico punto (`ACTIVE_TONE` in `src/data/tone.ts`: `'colloquial'` | `'formal'`, attualmente `'colloquial'`). Nessuna parola spezzata (`hyphens: none`), nessuna invenzione nei testi.
- **Ordine e visibilità**: Hero (`Daniele Celestino` mai coperto dalla foto né sovrapposto a `<header>`) -> **Contatti** -> **Competenze** -> **Progetti Online**. LinkedIn visibile subito; barra di navigazione `.scroll-nav` + dock `.fab-dock` sempre raggiungibili.
- **Continuità visiva**: sfumature pulite senza chiazze o tagli netti tra sezioni; animazioni guidate dallo scroll tramite GSAP + ScrollTrigger + Lenis (`prefers-reduced-motion` rispettato).
- **Uscita controllata dal sito**: nessun link esterno porta fuori pagina senza preavviso. Ogni click verso documenti GitHub, repository, siti dei progetti, LinkedIn o Google Calendar in nuova scheda apre `<dialog id="doc-confirm">` al centro dello schermo con tema dedicato (`mip`, `wf` o `site`).
- **Informativa trasparente**: foto ritoccata con AI da scatti originali; sito sviluppato con strumenti AI sotto guida diretta su dati reali; zero cookie di tracciamento (in `localStorage` resta solo la preferenza lingua e, esclusivamente se si gioca al minigioco Dino nel footer superando `0` punti, il miglior punteggio locale `'dc-dino-best'`).

## 3. Dati e riferimenti attivi
- **Email e modulo**: invio diretto via **Web3Forms** (piano gratuito, doppio honeypot + timer anti-fretta 4s, senza captcha, feedback `<output>` sopra `.msg-actions`) + copia indirizzo offuscato in `emailGuard.ts` + alternativa LinkedIn.
- **LinkedIn**: `https://www.linkedin.com/in/daniele-celestino-665a5a416`
- **Prenotazione Google**: `https://calendar.app.google/MXSQZmf9hXD7bAKeA` (calendario ufficiale incorporato on-demand dentro la scheda, regole lun–ven 9–18, 1 ora, videocall).
- **Palette landing**: `#151925` (notte), `#3157D5` (cobalto), `#C3D2EE` (azzurro), `#A69D93` (fondale Hero), `#E9E7E4` (luce).
- **Font**: `Archivo` variabile locale (`public/assets/archivo.woff2`); `Lora Variable` (`@fontsource-variable/lora`) esclusivamente per tema `Mani in Pasta`.

## 4. Architettura attuale (`Vite + TypeScript`)
| Percorso | Ruolo |
|---|---|
| `vite.config.ts`, `src/data/prerender.ts` | Build Vite + pre-rendering statico HTML in italiano (`transformIndexHtml`) per lettura immediata SEO/AI e zero email esposte |
| `src/main.ts` | Bootstrap modulare, binding eventi, lingua, schede, `#drawer`, `#doc-confirm` e `#privacy-dlg` |
| `src/data/site.ts`, `src/data/tone.ts`, `src/data/renderHtml.ts`, `src/types.ts` | Testi bilingui tipizzati (`IT`/`EN`), selettore unico registro `ACTIVE_TONE`, 4 aree competenze, 2 progetti online, 19 link ai documenti, 6 sezioni Privacy |
| `src/modules/portrait.ts`, `deviceProfile.ts` | Profilo hardware adattivo (`deviceProfile.ts`) e ritratto WebGL (`ogl`) con decodifica + warm-up shader anticipato, messa a fuoco allo scroll, luce ai bordi e parallasse minima |
| `src/modules/motion.ts`, `src/modules/journeyLut.ts` | Lenis (`html.lenis`), stage desktop `position: sticky` nativi (`.areas-track`/`.work-track`) + GSAP ScrollTrigger, cache quote scroll-spy (`measureNavLayout()`), ombra vettoriale + LUT `Float32Array` per `.journey-band` |
| `src/modules/confirm.ts` | Modale `<dialog>` compatta centrata per conferme di uscita (`site` \| `mip` \| `wf`) |
| `src/modules/contact.ts`, `emailGuard.ts`, `transitions.ts`, `lang.ts` | Invio Web3Forms / copia email offuscata a runtime (`emailGuard.ts`), calendario a schermo quasi intero (`#dlg`), View Transitions, lingua |
| `src/modules/dinoGame.ts`, `dinoEngine.ts` | Easter egg Dino Runner nel footer (`#dino-open`): chunk asincrono a caricamento zero al boot, Canvas 2D in `#dino-dlg`, fisica pura e record `'dc-dino-best'` salvato solo se giocato |
| `src/styles/main.css` | Stile unico completo (Hero, Contatti, Competenze, Progetti Online uniformati, `.journey-band`, `#drawer`, `#doc-confirm`, `#privacy-dlg`, `#dino-dlg`) |
| `docs-privati/copertina-linkedin*.png` | Copertine LinkedIn HiDPI (`3168 × 792 px` PNG, versione pre-zoomata e 1×) coordinate al sito |
| `public/assets/` | `ritratto.webp`, `archivo.woff2`, `favicon.svg` (`DC`), loghi ufficiali (`mip-lockup.svg`, `wf.ico`) |

## 5. Stato verifiche e punti aperti
- **Verificato**: `tsc --noEmit` (`lint_applet`), build di produzione Vite (`compile_applet` con chunk separato per `dinoGame`) e test unitari (`dinoEngine.test.ts`, `prerender.test.ts`, `journeyLut.test.ts`, `deviceProfile.test.ts`) puliti; HTML statico generato in `dist/index.html` verificato completo di tutte le sezioni senza email in chiaro; controllati desktop e mobile su browser reale (incluso avvio on-demand, punteggio e chiusura di `#dino-dlg` senza precaricamento né scritture `localStorage` a vuoto), precaricamento silenzioso + warm-up WebGL/LUT, ombra vettoriale, coerenza `#3157D5` + sottolineatura/hover tra `.scroll-nav` e `.lang`, dissolvenza graduale mobile di `.area-index`, nav scroll-spy con quote cache (`measureNavLayout`), form `#msg` con `<output>` sopra i pulsanti e selettore `src/data/tone.ts` (`'colloquial'` attivo).
- **Punti aperti**: nessuno al momento (tutte le funzionalità richieste sono integrate e pronte per il push).
