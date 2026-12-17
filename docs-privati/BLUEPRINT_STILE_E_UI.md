# BLUEPRINT STILE E UI

## Token
- Palette landing: Notte `#151925`, cobalto `#3157D5`, azzurro `#C3D2EE`, grigio fondale `#A69D93`, grigio luce `#E9E7E4`.
- Tipografia: `Archivo` variabile locale (`assets/archivo.woff2`); `Lora Variable` (`@fontsource-variable/lora`) riservata al tema **Mani in Pasta** (`#F6F4EE`, `#4A3226`, `#644F42`, `#E5A93B`, `#B85D38`, `#6D8B5D`).
- Tema **Warframe Arsenal**: `#080C12`, `#12303a`, oro `#C5A059`, ciano `#00E5FF`, smussi a 45° con riga rombi inferiore.

## Layout & Componenti
- **Hero desktop**: ritratto centrato al `73%` dell'altezza del palco (`top: 7%` per `h1`), copy laterale compatto (`max 20.5rem`), distanza minima garantita sopra i capelli così il nome **Daniele Celestino** non viene mai coperto.
- **Navigazione fluttuante**: barra superiore `.scroll-nav` centrata (`Contatti`, `Competenze`, `Progetti`) + selettore lingua `.lang` (`IT` / `EN`) fisso in alto a destra nella sua posizione originale (capsula scura semitrasparente allo scroll, separato a destra su mobile `<= 680px` per evitare collisioni). Dock `.fab-dock` in basso a destra fuori dalla vista Contatti.
- **Competenze (`.areas`) & Progetti Online (`.work`) in `.journey-band`**: sfumatura lineare pulita dalla notte `#151925` al grigio luce `#E9E7E4` senza chiazze radiali né stacchi prima di Progetti Online. Nella fascia laterale sinistra libera scorre una mappa vettoriale sticky a **doppia elica intrecciata** (`.journey-bg`, con ombra morbida, sfumatura progressiva dal cobalto `#3157D5` / notte `#151925` verso `#B85D38` / `#00A6C4`, flusso luminoso animato continuo, punti luce sulle punte e 6 micro-tacche di tappa discrete in `<g class="journey-milestones">`) che accompagna lo scroll dall'inizio di `Competenze` fino alla fine di `Progetti Online` senza mai sovrapporsi ai testi.
- **Competenze desktop (`>= 900px` e `min-height: 500px`)**: griglia a 2 colonne centrata verticalmente con indice fisso `01 / 04` e `min-height` stabile; mobile/finestre strette: lista impilata con pillola indice allo scorrimento.
- **Progetti Online (`.work`)**: titolo `Progetti Online` / `Online Projects`. Desktop (`>= 900px` e `min-height: 500px`): vista affiancata fissata allo scroll con colonna sinistra di larghezza costante (tab a tema progetto) e contatore `01 / 02`. Card con logo/lockup sopra al testo su 4 righe (`header`, `badges`, `descrizione`, `actions`), dimensione cornice identica per entrambi i progetti (`align-self: stretch`), icona e titolo di `Warframe Arsenal` in scala ottica allineata a `Mani in Pasta`, titolo testuale omesso sotto il lockup di `Mani in Pasta`.
- **Contatti — Prenota una call (`#cal2` + `#dlg`)**: la scheda in pagina mostra informativa e due pulsanti pillola (`Prenota una call` per aprire il modale chiudibile `<dialog id="dlg">` a schermo quasi intero `min(76rem, calc(100vw - 2rem))`, e `Apri in una nuova scheda` con passaggio da `#doc-confirm`).
- **Pannello Documenti (`#drawer`)**: adotta il tema completo del progetto selezionato (`data-theme="mip" | "wf"`), con elenco diviso in documenti principali e archivio tecnico e reindirizzamento diretto su GitHub.
- **Modale di conferma uscita (`#doc-confirm`)**: `<dialog>` compatto centrato (`height: fit-content`) con pulsanti a pillola coerenti col sito (`Annulla` + CTA primaria), stilizzato in tema `mip`, `wf` oppure `site` (stile landing) per LinkedIn e link esterni del calendario.
- **Finestra Privacy (`#privacy-dlg`)**: aperta dal pulsante pillola nel footer (`Privacy e informativa` / `Privacy & Notice`), modale centrato in tema `site` con le 5 sezioni informative in italiano e inglese.

## Regole vincolanti
- Nessuna parola spezzata (`hyphens: none`); il nome non va mai coperto dal ritratto; loghi senza cerchi o cornici aggiunte; sezioni raccordate senza stacchi netti; ogni link verso l'esterno richiede conferma esplicita centrata; `prefers-reduced-motion` ripristina tutti i blocchi statici e leggibili.
