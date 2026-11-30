# Anagrafica nazionale — confronto numerico ISTAT e archivio Comuni

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — verifica documentale; nessuna modifica all'anagrafica.
- Fonte ISTAT: https://www.istat.it/classificazione/codici-dei-comuni-delle-province-e-delle-regioni/
- File app controllato: `frontend/src/content/comuni-istat.json` su `main`, blob `a8f5a455605b6e641cd83c80b730d97a389e232f`.

## Totale nazionale

La pagina ISTAT «Codici delle unità amministrative» dichiara aggiornamento al 21/02/2026 e un totale di **7.894 Comuni** dal 21/02/2026, a seguito della fusione che ha istituito Castegnero Nanto. Consultazione: 30/11/2026.

Il JSON applicativo su `main` contiene:
- **7.857 record**;
- **7.857 codici ISTAT univoci**;
- **0 duplicati**;
- **424** record con `ha_scheda=1`;
- **7.433** record con `ha_scheda=0`.

Differenza numerica rispetto al totale ISTAT: **37 Comuni**. In questo passaggio non è stato riacquisito il file XLSX ISTAT né ripetuto il confronto codice-per-codice: non viene quindi dichiarato l'elenco dei 37 codici mancanti né la loro ripartizione territoriale.

## Regioni assegnate a ChatGPT

Conteggio dei record già presenti nel JSON applicativo su `main`, filtrati per le sette Regioni assegnate. Il conteggio misura ciò che è presente nell'archivio attuale, non il totale ISTAT regionale.

| Regione | Record presenti | `ha_scheda=1` | `ha_scheda=0` |
|---|---:|---:|---:|
| Lombardia | 1.501 | 56 | 1.445 |
| Piemonte | 1.168 | 22 | 1.146 |
| Veneto | 559 | 21 | 538 |
| Trentino-Alto Adige | 257 | 4 | 253 |
| Friuli-Venezia Giulia | 215 | 10 | 205 |
| Puglia | 257 | 29 | 228 |
| Valle d'Aosta | 74 | 1 | 73 |
| **Totale assegnato** | **4.031** | **143** | **3.888** |

## Interpretazione obbligatoria

- `ha_scheda=1` indica la presenza di una scheda, **non** che la scheda sia completa.
- `ha_scheda=0` indica che non è marcata una scheda, ma non dimostra l'assenza di diritti nazionali o regionali.
- Non è possibile ricavare dal JSON i totali nazionali di schede complete, parziali o chiuse in attesa di riscontro.
- La distinzione completa/parziale/informazioni richieste ma non fornite resta quella delle issue #262 e #270; l'avviso visibile in UI deve essere controllato, non basta il flag tecnico.

## Conteggio di questo lotto #423

- Comuni completi: **0**.
- Schede parziali: **4** — Belluno, Conegliano, Vittorio Veneto, Treviso.
- Solo anagrafica: **7** — Susegana, San Vendemiano, Pieve di Soligo, Godega di Sant'Urbano, Farra di Soligo, Santa Lucia di Piave, Codognè.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Quesiti specifici inviati con prova Gmail e senza risposta: **3 Comuni** (Belluno, Conegliano, Susegana); lo stato riguarda solo i quesiti documentati.
- Obiettivo giornaliero: **0/20 Comuni completati**.

## Prossimi passi

1. Recuperare un export ISTAT/SITUAS leggibile e ripetere il confronto codice-per-codice per identificare esattamente i 37 codici.
2. Verificare la copertura anagrafica per ciascuna delle sette Regioni rispetto ai totali ISTAT regionali, prima di preparare l'importazione.
3. Preparare lotti di soli codici mancanti, deduplicati per codice ISTAT; non modificare fusioni o soppressioni senza fonte ufficiale.
4. Separare presenza anagrafica, scheda parziale, completa e attesa limitata a richieste realmente inviate.
5. Verificare visivamente l'avviso UI #270 prima di certificare la completezza.

Nessuna modifica a `comuni-istat.json`, nessuna email, nessun merge o deploy.
