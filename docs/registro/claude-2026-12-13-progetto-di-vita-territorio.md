# Progetto di Vita: avviso per provincia

- Data: 13/12/2026
- Autore: Claude
- Ramo / PR: dati/2026-12-13-progetto-di-vita-territorio / bozza
- Classe (da `--classifica origin/main`): B (tocca il codice: serve il «pubblica»)

## Cosa è cambiato

File toccato: `frontend/src/components/AttivaProgettoSection.tsx` (pagina `/progetto`, sezione «Come attivare»).
Nuova scheda con tre testi, scelti in base alla data e al Comune:

| Caso | Testo | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|
| prima del 01/01/2027, provincia in sperimentazione | «chi ci risiede può presentare la richiesta con il servizio online dell'INPS» | https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.sisda-trasmissione-istanze-per-il-progetto-di-vita.html | 13/12/2026 | verificato |
| prima del 01/01/2027, provincia non presente nei nostri dati | «per ora nei nostri dati non risulta»; rimando alla scheda INPS e all'ATS | stessa scheda INPS | 13/12/2026 | verificato (non afferma che la provincia sia fuori) |
| dal 01/01/2027 | «la riforma vale in tutta Italia; le regole possono essere cambiate: controlla sul sito INPS» | scheda INPS Certificato medico introduttivo (già in `riformaDisabilita.ts`) | 17/11/2026 | verificato, con nota fissa |

Nessun dato nuovo sulle province: la scheda riusa i tre blocchi INPS già verificati in `percorso.ts` (prima, seconda e terza fase) e il passo 1 del percorso di ciascun Comune.

## Rimozioni

nessuna

## Controlli

- `controlla-dati.js --confronta origin/main`: archivi invariati (vedi PR)
- Controllo su GitHub e anteprima Netlify: da leggere sulla PR; aprire `/progetto` e `/sarzana` e controllare che la scheda compaia

## Cosa manca

1. L'avviso «provincia in sperimentazione» vale solo fino al 31/12/2026 (18 giorni dalla data di oggi). Da gennaio compare il testo con la nota «controlla sul sito INPS».
2. Cosa cambia da gennaio per chi presenta la richiesta di Progetto di Vita nelle province fuori sperimentazione: da leggere sui messaggi INPS di gennaio 2027.
3. I Comuni con scheda snella possono non avere il passo 1 con i blocchi INPS: per loro l'app dice «per ora nei nostri dati non risulta». Si risolve completando le schede (coda di `controlla-dati.js --coda`).
4. Discrepanza da verificare: `percorso.ts` dice 39 province nella terza fase (Bolzano esclusa per scelta); la tabella del messaggio INPS 637/2026 ne elenca 40.
