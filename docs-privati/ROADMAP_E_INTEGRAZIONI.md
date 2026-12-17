# ROADMAP E INTEGRAZIONI

- **Completato**:
  - Migrazione a Vite e TypeScript (`src/`, `public/`) e deploy automatico con GitHub Actions su `https://cd95-folio.github.io/`.
  - Monogramma personale `DC`, ritratto WebGL (`ogl`) con luce sui bordi e parallasse minima senza movimento autonomo, View Transitions.
  - Ristrutturazione delle 4 aree `Competenze` (pin desktop con `min-height: 500px`, centramento verticale, sfumatura lineare pulita verso `#E9E7E4`, flusso mobile con pillola indice).
  - Riquadro `Progetti Online` / `Online Projects` con stage affiancato pinnato su desktop (`01 / 02`), cornici uniformi e scala lockup allineata per `Mani in Pasta` e `Warframe Arsenal`.
  - Rimozione del lettore PDF/Markdown interno e dei fallback in `public/assets/bb/`; apertura su GitHub con `#drawer` a tema progetto.
  - Sistema centralizzato `#doc-confirm` (`src/modules/confirm.ts`) in tema `mip`, `wf` e `site` su tutti i link esterni (documenti, siti progetto, repository, LinkedIn, calendario in nuova scheda).
  - Selettore lingua `IT / EN` persistente allo scroll e separato su mobile.
  - Indicatore di scorrimento a doppia linea intrecciata nello sfondo (`.journey-band`), da `Competenze` fino alla fine di `Progetti Online`.
  - Voce `In corso: formazione per CAF e Patronato` isolata in `Competenze`; finestra calendario `<dialog id="dlg">` a schermo quasi intero.
  - Copertina LinkedIn (`1584 × 396 px` in `docs-privati/copertina-linkedin.png`), offuscamento email a costo zero (`emailGuard.ts`) e finestra `<dialog id="privacy-dlg">` (con hosting GitHub Pages, Web3Forms e nota GDPR/anti-abuso).
  - Invio diretto dal modulo `Scrivimi` tramite API gratuita **Web3Forms** senza captcha (doppio honeypot non autocompilabile, controllo anti-fretta 4s, presa visione Privacy non persistente e alternativa LinkedIn).

- **In valutazione / attesa di approvazione prima dell'implementazione**:
  - Nessuna voce pendente.

- **Escluso dallo scope**: traduzioni cinese e giapponese; lettore PDF incorporato in pagina.
