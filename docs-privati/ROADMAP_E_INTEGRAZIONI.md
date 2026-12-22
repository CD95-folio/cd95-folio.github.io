# ROADMAP E INTEGRAZIONI

- **Completato**:
  - Migrazione a Vite e TypeScript (`src/`, `public/`) e deploy automatico con GitHub Actions su `https://cd95-folio.github.io/`.
  - Monogramma personale `DC`, ritratto WebGL (`ogl`) con luce sui bordi e parallasse minima senza movimento autonomo, View Transitions.
  - Ristrutturazione delle 4 aree `Competenze` (pin desktop con `min-height: 500px`, centramento verticale, sfumatura lineare pulita verso `#E9E7E4`, flusso mobile con pillola indice).
  - Riquadro `Progetti Online` / `Online Projects` con stage sticky su desktop (`01 / 03`), cornici uniformi e scala lockup allineata per `Mani in Pasta`, `Warframe Arsenal` e `CV Studio ATS`.
  - Rimozione del lettore PDF/Markdown interno e dei fallback in `public/assets/bb/`; apertura su GitHub con `#drawer` a tema progetto (`mip`, `wf`, `ats`).
  - Sistema centralizzato `#doc-confirm` (`src/modules/confirm.ts`) in tema `mip`, `wf`, `ats` e `site` su tutti i link esterni (documenti, siti progetto, repository, LinkedIn `https://www.linkedin.com/in/celestinodaniele`, calendario in nuova scheda).
  - Selettore lingua `IT / EN` persistente allo scroll e separato su mobile; scrollbar desktop glass fluttuante (`src/modules/scrollbar.ts`) senza rettangolo grigio laterale.
  - Indicatore di scorrimento a doppia linea intrecciata nello sfondo (`.journey-band`), da `Competenze` fino alla fine di `Progetti Online` (7 tacche milestone).
  - Voce `In corso: formazione per CAF e Patronato` isolata in `Competenze`; finestra calendario `<dialog id="dlg">` a schermo quasi intero.
  - Copertina LinkedIn HiDPI (`3168 × 792 px` in `docs-privati/copertina-linkedin*.png`), offuscamento email a costo zero (`emailGuard.ts`), finestra `<dialog id="privacy-dlg">` con link diretti alle informative terze (`GitHub Privacy`, `Web3Forms`, `Google Privacy`, `LinkedIn`) e verifica zero font/CDN esterni.
  - Invio diretto dal modulo `Scrivimi` tramite API gratuita **Web3Forms** senza captcha (doppio honeypot non autocompilabile, controllo anti-fretta 4s, presa visione Privacy non persistente e alternativa LinkedIn).
  - Minigioco opzionale Dino Runner nel footer (`#dino-open`, chunk on-demand con volanti, `triple`, ciclo Giorno/Notte, comandi Chrome touch + tasti `↓`/`↑`).

- **In valutazione / attesa di approvazione prima dell'implementazione**:
  - Nessuna voce pendente.

- **Escluso dallo scope**: traduzioni cinese e giapponese; lettore PDF incorporato in pagina.
