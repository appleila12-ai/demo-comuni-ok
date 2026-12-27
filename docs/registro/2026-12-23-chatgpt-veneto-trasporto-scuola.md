# Veneto — contributi trasporto scolastico 2026

- Data: 23/12/2026
- Autore: ChatGPT
- Ramo: dati/2026-12-23-chatgpt-veneto-trasporto-scuola
- Classe: A (dati e documentazione; controlli locali superati il 27/12/2026)

| Archivio | Voce | Azione | Fonte | Data | Stato |
|---|---|---|---|---|---|
| bonus | spinea-trasporto-scolastico-disabilita-2026 | aggiunta | https://www.comune.spinea.ve.it/s3/7038/allegati/avviso-pubblico-contributo-disabili-trasporto-comune-di-spinea-anno-solare-2026.pdf | 23/12/2026 | CONFERMATO |
| bonus | conselve-terrassa-padovana-trasporto-scolastico-disabilita-2026 | aggiunta | https://www.comune.conselve.pd.it/it/news/2095271 | 23/12/2026 | CONFERMATO |

Proposta: docs/proposte/2026-12-23-chatgpt-veneto-trasporto-scuola.md. Prima dell'applicazione ricontrollare le PR aperte. Al momento del controllo nessuna delle 7 PR aperte tocca bonus.ts.

## Rimozioni
Nessuna. Nessuna voce applicativa modificata.

## Controlli
- Confronto testuale con main: nessuno dei tre slug presente in bonus.ts, slug anagrafici verificati.
- Shell senza checkout autenticato: impossibile modificare chirurgicamente il file remoto; connettore scrive file interi, vietato dal workflow. Controlli Node sul repository e anteprima Netlify non eseguiti. Non pubblicato.

## Cosa manca
Applicare la proposta, verificare i controlli, controllare visualizzazione sui tre Comuni e copertura delle due schede mancanti; nessun Comune dichiarato completo. Nessun invio email.

## Integrazione del 27/12/2026
Applicata con `git apply` la patch già tracciata; 43 righe aggiunte, nessuna rimossa. Fonti ufficiali ricontrollate il 27/12: https://www.comune.spinea.ve.it/it/news/119441/avviso-pubblico-contributo-per-il-trsporto-scolastico-disabili (16/02/2027, ora non indicata), https://www.comune.conselve.pd.it/it/news/2095271 e https://www.comune.terrassa.pd.it/it/news/contributo (15/01/2027 ore 12:00). Controlli locali: confronto 117→119 bonus (+2, −0), anagrafica e ricerca valide, 0 errori strutturali, classe A. La scadenza con ora è esplicitata nel campo `quando`; il badge automatico usa la sola data. Restano anteprima, CI e verifica dei tre Comuni in produzione; nessuna scheda dichiarata completa.
