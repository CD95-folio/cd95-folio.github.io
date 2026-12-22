# GUIDA BRAND E ASSET

## Voce
Professionale e concreta: scrittura compatta, esaustiva e non ripetitiva. Prima i fatti, i ruoli reali e gli strumenti; niente slogan, diminutivi o segnaposto. Mai scrivere o pubblicare un CV; nessun telefono o social personale oltre LinkedIn e GitHub.

## Asset statici (`public/`)
- `favicon.svg`: monogramma personale `DC` (`#151925` su `#A69D93`).
- `assets/ritratto.webp`: ritratto 1024×1024 modificato con AI a partire da scatti originali (dichiarato nel footer).
- `assets/archivo.woff2` + `archivo-LICENSE.txt`: font variabile principale.
- `assets/og.jpg`: immagine anteprima social OpenGraph / Twitter.
- `assets/mip-lockup.svg`: marchio ufficiale **Mani in Pasta** (usato il lockup nelle card e nel drawer, senza ripetere il titolo testuale sotto il logo).
- `assets/wf.ico`: icona **Warframe Arsenal** (affiancata al titolo in lockup orizzontale equivalente come scala a Mani in Pasta).
- `assets/cv-ats-icon.svg`: icona SVG ufficiale **CV Studio ATS** (affiancata al titolo in lockup orizzontale equivalente a Warframe Arsenal).

## Servizi esterni e uscita dal sito
- Prenotazioni: Google Calendar Appointment Schedule ufficiale incorporato on-demand nella scheda e nella modale calendario.
- Documenti e codice progetti: ospitati sui repository pubblici GitHub (`CD95-folio/mani-in-pasta`, `CD95-folio/Warframe-Arsenal` e `CD95-folio/cv-studio-ats`); ogni apertura documento, repository, sito progetto, profilo LinkedIn o calendario in nuova scheda passa da finestra di conferma esterna dedicata.

## Creare una Copertina LinkedIn in tema col sito
Riferimento attuale in repository: `docs-privati/copertina-linkedin.png` (pre-zoomata, pronta al 100%) e `docs-privati/copertina-linkedin-1x.png` (inquadratura ampia). Per eventuali future varianti rispettare queste regole:
- **Colori dal sito**: base neutra calda `#E9E7E4` / `#EBEAE6` (`--light`), bagliori cobalto sfumati negli angoli superiori (`#3157D5` / `#4A60B5`), bagliore bianco diffuso in basso a sinistra e sul bordo inferiore per integrarsi con qualsiasi futuro ritratto/avatar; titolo notte `#151925` (`--night`), riga strumenti `#525664` e link `cd95-folio.github.io` in cobalto `#3157D5`.
- **Forme che richiamano il sito**: doppia elica verticale di `.journey-band` (filamento blu `#3157D5` e notte `#151925` sfumati alle punte) accompagnata dalle micro-tacche laterali con pallino di tappa, più riga orizzontale sottile in gradiente cobalto sotto al titolo principale.
- **Spazio, dimensioni e zone sicure**: rapporto esatto **4:1** esportato in **PNG lossless a `3168 × 792 px`** (doppia densità rispetto allo standard LinkedIn `1584 × 396 px`, così da evitare la sgranatura JPEG di LinkedIn e qualsiasi zoom nell'editor). Lasciare libero almeno il **25% in basso a sinistra** (coperto dalla foto profilo su desktop e mobile) e mantenere margini laterali e verticali generosi; evitare di ripetere il nome già presente sotto l'avatar, privilegiando il titolo professionale (`Professionista amministrativo orientato a informatica e processo`), le competenze chiave e l'URL del sito.
- **Leggibilità e tipografia**: usare **`Archivo`** (`public/assets/archivo.woff2`, peso leggero `260`–`300` o regolare per un tratto arioso sul titolo, `450` sugli strumenti e `700` sull'URL) con contrasto pieno su sfondo chiaro uniforme, evitando salvataggi JPEG e ritocchi a chiazza sotto le lettere.
