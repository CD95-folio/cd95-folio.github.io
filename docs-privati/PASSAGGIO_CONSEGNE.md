# Landing Daniele Celestino: passaggio di consegne (17/12/2026)

> **Stato corrente**: l'architettura descritta qui sostituisce integralmente la vecchia bozza statica pre-Vite (file `.js` sparsi, `apps-script/Code.gs`, lettore `pdfjs-dist` e fallback `public/assets/bb/` non sono più presenti). Per specifiche puntuali di stile, asset, pipeline e protocolli AI fare riferimento ai singoli file nella cartella `docs-privati/`.

## 1. Obiettivo e identità
Pagina personale su **https://cd95-folio.github.io/** (GitHub Pages da branch tramite `.github/workflows/deploy.yml`).
Valorizza un profilo eclettico tra amministrazione/processo, progettazione tecnica 2D/3D e strumenti digitali/AI: **non è un CV** e **non vende servizi**.

## 2. Regole vincolanti (riassunto operativo)
- **Metodo prima della velocità**: chiedere e ottenere conferma su dubbi o proposte visive prima di intervenire sul codice o generare asset.
- **Lingua e tono**: Italiano e Inglese con selettore `.lang` sempre accessibile in alto a destra (una sola lingua visibile alla volta), View Transitions su cambio lingua, tab contatti, pannello documenti e modali. Nessuna parola spezzata (`hyphens: none`), nessuna invenzione nei testi.
- **Ordine e visibilità**: Hero (`Daniele Celestino` mai coperto dalla foto) -> **Contattami** -> **Competenze** -> **Progetti Online**. LinkedIn visibile subito; barra di navigazione `.scroll-nav` + dock `.fab-dock` sempre raggiungibili.
- **Continuità visiva**: sfumature pulite senza chiazze o tagli netti tra sezioni; animazioni guidate dallo scroll tramite GSAP + ScrollTrigger + Lenis (`prefers-reduced-motion` rispettato).
- **Uscita controllata dal sito**: nessun link esterno porta fuori pagina senza preavviso. Ogni click verso documenti GitHub, repository, siti dei progetti, LinkedIn o Google Calendar in nuova scheda apre `<dialog id="doc-confirm">` al centro dello schermo con tema dedicato (`mip`, `wf` o `site`).
- **Informativa trasparente**: foto ritoccata con AI da scatti originali; sito sviluppato con strumenti AI sotto guida diretta su dati reali; zero cookie di tracciamento (solo preferenza lingua in `localStorage`).

## 3. Dati e riferimenti attivi
- **Email e modulo**: invio diretto via **Web3Forms** (piano gratuito, doppio honeypot + timer anti-fretta 4s, senza captcha) + copia indirizzo offuscato in `emailGuard.ts` + alternativa LinkedIn.
- **LinkedIn**: `https://www.linkedin.com/in/daniele-celestino-665a5a416`
- **Prenotazione Google**: `https://calendar.app.google/MXSQZmf9hXD7bAKeA` (calendario ufficiale incorporato on-demand dentro la scheda, regole lun–ven 9–18, 1 ora, videocall).
- **Palette landing**: `#151925` (notte), `#3157D5` (cobalto), `#C3D2EE` (azzurro), `#A69D93` (fondale Hero), `#E9E7E4` (luce).
- **Font**: `Archivo` variabile locale (`public/assets/archivo.woff2`); `Lora Variable` (`@fontsource-variable/lora`) esclusivamente per tema `Mani in Pasta`.

## 4. Architettura attuale (`Vite + TypeScript`)
| Percorso | Ruolo |
|---|---|
| `index.html` | Struttura semantica, meta SEO/OG (senza email in chiaro), `.journey-band`, `<dialog id="doc-confirm">`, `<dialog id="privacy-dlg">` |
| `src/main.ts` | Bootstrap modulare, binding eventi, lingua, schede, `#drawer`, `#doc-confirm` e `#privacy-dlg` |
| `src/data/site.ts`, `src/types.ts` | Testi bilingui tipizzati (`IT`/`EN`), 4 aree competenze (`CAF e Patronato` in voce `In corso`), 2 progetti online, 19 link ai documenti, 5 sezioni Privacy |
| `src/modules/portrait.ts` | Ritratto WebGL (`ogl`) con messa a fuoco allo scroll, luce morbida sui bordi e parallasse minima senza movimento autonomo |
| `src/modules/motion.ts` | Lenis + GSAP ScrollTrigger (stage pinnati desktop, flusso mobile con pillola indice, doppia elica `.journey-band` fino a fine Progetti) |
| `src/modules/confirm.ts` | Modale `<dialog>` compatta centrata per conferme di uscita (`site` \| `mip` \| `wf`) |
| `src/modules/contact.ts`, `emailGuard.ts`, `transitions.ts`, `lang.ts` | Contatti `mailto:`, offuscamento email a runtime (`emailGuard.ts`), calendario a schermo quasi intero (`#dlg`), View Transitions, lingua |
| `src/styles/main.css` | Stile unico completo (Hero, Contatti, Competenze, Progetti Online uniformati, `.journey-band`, `#drawer`, `#doc-confirm`, `#privacy-dlg`) |
| `docs-privati/copertina-linkedin.png` | Copertina LinkedIn dedicata (`1584 × 396 px`, sfondo `#E9E7E4`, bagliore bianco avatar, doppia elica e tipografia `Archivo`) |
| `public/assets/` | `ritratto.webp`, `archivo.woff2`, `favicon.svg` (`DC`), loghi ufficiali (`mip-lockup.svg`, `wf.ico`) |

## 5. Stato verifiche e punti aperti
- **Verificato**: `tsc --noEmit` (`lint_applet`) e build di produzione Vite (`compile_applet`) puliti; controllati desktop (`1280×800`), mobile (`375×812`), `.journey-band`, `#cal2` / `#dlg`, `#privacy-dlg` (IT/EN con nota GDPR/GitHub Pages), form `#msg` con Web3Forms + honeypot + timer anti-fretta + non persistenza consenso, assenza email statiche in `dist/` e `index.html`, e resa di `docs-privati/copertina-linkedin.png`.
- **Punti aperti**: nessuno al momento (tutte le funzionalità richieste sono integrate e pronte per il push).
