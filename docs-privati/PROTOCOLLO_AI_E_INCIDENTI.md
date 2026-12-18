# PROTOCOLLO AI E INCIDENTI

## Invarianti operativi
1. **Chiedere e concordare prima di agire**: leggere i documenti di `docs-privati/` prima di ogni intervento; se c'è un dubbio grafico, di testo o di flusso, chiedere conferma prima di scrivere codice o generare asset.
2. **Una lingua per volta e zero testi inventati**: niente stile CV, niente slogan commerciali, nessuna parola spezzata (`hyphens: none`).
3. **Pulizia del repository**: non lasciare mai librerie inutilizzate, file fallback morti o residui di esperimenti non approvati nel bundle o in `public/`.
4. **Coerenza visiva dei componenti**: ogni modale, dialog o controllo secondario (`#doc-confirm`, `#drawer`, `.lang`) deve rispettare i raggi pillola, i token cromatici e le proporzioni dell'identità landing o di progetto.
5. **Conferma prima dell'uscita**: qualsiasi link o bottone che apre un dominio esterno o nuova scheda richiede passaggio tramite `#doc-confirm` centrato (`site` | `mip` | `wf`).
6. **Verifica a più risoluzioni**: prima di dichiarare conclusa una modifica UI, controllare sempre desktop (`1280×720` / `1440×900` / `1920×1080`), portatili bassi / scaling DPI (`960×600`, `1280×640`) e mobile (`375×812`).

## Incidenti noti e risolti (da non ripetere)
- **Nome coperto dal ritratto o sproporzioni Hero**: risolto bloccando `h1` in alto e ridimensionando `.me` al `73%` con copy laterale compatto.
- **Scrittura di codice non richiesta durante analisi/screenshot**: mai anticipare fix mentre l'utente sta ancora mostrando uno screenshot per confronto diagnostico.
- **Oscillazione autonoma o parallasse eccessiva sul ritratto**: la foto non deve mai muoversi da sola a riposo e lo spostamento al mouse deve rimanere quasi impercettibile; luce concentrata sul bordo.
- **Firefox / Windows 150% DPI in `Competenze` (`1 di 4` sparito)**: una media query priva di soglia in altezza (`min-height: 500px`) o con altezza utile ridotta faceva scattare il layout mobile su finestre massimizzate; inoltre la sfumatura a chiazze radiali blu risultava "ammuffita" e con taglio netto prima di Progetti Online -> sostituita con sfumatura lineare pulita.
- **`#doc-confirm` allungato a tutto schermo e tasti sproporzionati**: i `<dialog>` top-layer senza `height: fit-content; max-height: calc(100dvh - 2rem)` e senza regole esplicite per bottoni pillola si deformavano verticalmente; centralizzato in `src/modules/confirm.ts` con styling condiviso.
- **Card di `Mani in Pasta` schiacciata di lato e `Warframe Arsenal` sbilanciato**: posizionare il logo a lato del testo comprimeva le righe su schermi bassi (`min-width: 0`); risolto impilando lockup/icona sopra in 4 righe identiche con `align-self: stretch`.
- **Residuo non approvato (`pdfjs-dist` / `public/assets/bb/`)**: mai mantenere lettori o file statici pesanti se si è optato per l'apertura esterna su GitHub.
- **Salto/stacco "magnetico" allo sgancio di `Competenze` e `Progetti Online` (Chrome/Firefox, barra laterale)**: evitare `pin: true` + `anticipatePin` di ScrollTrigger su blocchi grandi (`position: fixed` JS si desincronizza col thread compositore del browser); usare tracciati CSS `position: sticky; top: 0` (`.areas-track`/`.work-track` con `overflow-anchor: none`) ampliando il contenitore con **`min-height`** (mai `padding-bottom`, che non allarga il content-box utile allo sticky) e abbinando `ScrollTrigger` solo per la progressione delle schede. Non reintrodurre layer GPU extra (`will-change` permanenti o filtri `<feDropShadow>`) su elementi estesi per non penalizzare tablet e smartphone.
