# CHECKLIST QUALITA E RILASCIO

- [ ] Larghezze `375`, `390`, `960`, `1280`, `1440`, `1920` (incluso `1280×640` / scaling 150%): zero parole spezzate e zero overflow orizzontale
- [ ] Hero: il nome **Daniele Celestino** non tocca mai `<header>` né è coperto dal ritratto (inclusi `640×800`, `768×1024`, `900×540`); luce concentrata sul bordo e parallasse minima al mouse senza movimenti autonomi
- [ ] Precaricamento silenzioso & fluidità: font (`archivo.woff2`) e ritratto (`ritratto.webp`) in `<link rel="preload">`, warm-up WebGL + `document.fonts.ready` prima del primo fotogramma, `deviceProfile.ts` adattivo su hardware/touch, nav cache a zero reflow, ombra vettoriale `.journey-shadow` (al posto di `<feDropShadow>`) e stage `position: sticky` nativi (`.areas-track`/`.work-track`) senza salti allo sgancio con rotella o barra laterale
- [ ] Selettore `IT / EN` sempre visibile e cliccabile allo scroll senza toccare `.scroll-nav` su mobile; registro `ACTIVE_TONE` verificato su `'colloquial'`
- [ ] Competenze: vista affiancata centrata verticalmente, sfumatura pulita senza tagli verso Progetti Online
- [ ] Progetti Online (`Progetti Online` / `Online Projects`): stessa larghezza sinistra, stessa altezza di cornice e stessa posizione tasti per entrambi i progetti; icona+titolo `Warframe Arsenal` in scala con `Mani in Pasta`; card chiuse interamente dentro lo schermo
- [ ] Documenti: cassetto a tema per progetto e reindirizzamento a GitHub tramite modale centrata
- [ ] Avvisi uscita esterni: modale centrata a tema progetto su `Visita il sito`, `Repository` e documenti; modale a tema landing page su `LinkedIn` e calendario in nuova scheda
- [ ] Contatti e Privacy: Web3Forms con doppio honeypot + timer anti-fretta 4s + spunta Privacy mai salvata/pre-spuntata + avviso `<output>` sopra i pulsanti + copia email protetta da `emailGuard.ts` + calendario Google in modale + `#privacy-dlg` e accessibilità (`Escape`, backdrop, focus, `prefers-reduced-motion`)
- [ ] HTML statico (`dist/index.html`): tutte le sezioni principali presenti senza eseguire JavaScript (leggibile da motori di ricerca e AI) e **zero** email in chiaro in `index.html` e `dist/`
