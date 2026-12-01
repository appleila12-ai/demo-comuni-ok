# Confronto anagrafico ISTAT — sette Regioni assegnate

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: dati/2026-11-29-chatgpt-veneto-misure-vittorio / #423
- Classe (da `--classifica origin/main`): A prevista — soli documenti in `docs/`; da confermare nel controllo GitHub sul nuovo commit.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| docs/proposte | 37 codici ISTAT mancanti | aggiunta proposta documentale con elenco Piemonte e Trentino-Alto Adige | https://www.istat.it/classificazione/codici-dei-comuni-delle-province-e-delle-regioni/ | 01/12/2026 | confronto codice-per-codice verificato |
| docs/registro | confronto sette Regioni | aggiunta registro e conteggi | https://www.istat.it/notizia/confini-delle-unita-amministrative-a-fini-statistici-al-1-gennaio-2018-2/ | 01/12/2026 | 4.068 ISTAT / 4.031 app; 37 mancanti, 0 extra |

## Rimozioni

nessuna

## Controlli

- `controlla-dati.js --confronta origin/main`: non eseguito localmente. Tentativo reale con Node v22.16.0 dalla directory `/`: errore `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'` (exit 1), perché il checkout del repository non è montato.
- Controllo su GitHub: il precedente head `eb3992294fac98370a6776f373d0843e2cfe2bba` aveva workflow success; il nuovo commit documentale deve ancora completare il proprio workflow.
- Anteprima Netlify: ultimo deploy applicativo noto per la PR #423 `ready`, alias https://deploy-preview-423--tutelappcomuni.netlify.app. Nessuna pagina applicativa è stata modificata; nessuna nuova verifica visiva.

## Cosa manca

1. Recuperare le coordinate ufficiali dei 37 Comuni mancanti da shapefile ISTAT 2026 o altro archivio ufficiale equivalente.
2. Ottenere l'autorizzazione per aggiungere uno script di importazione in `frontend/scripts/`, percorso protetto, oppure ricevere un file di coordinate ufficiale già pronto.
3. Eseguire l'importazione deduplicata per codice ISTAT, conservando i record e i flag esistenti.
4. Completare il confronto codice-per-codice delle Regioni assegnate a Claude insieme a Claude; la parità numerica delle 13 Regioni non è una verifica dei singoli codici.

Nessun record applicativo è stato aggiunto. I 37 codici mancanti non sono conteggiati come Comuni completati.

Nessuna email, nessuna modifica a file protetti, nessun merge o deploy.


## Addendum 01/12/2026 — SITUAS e coordinate

- File SITUAS ufficiale già presente in Library: \`Elenco dei codici e delle denominazioni delle unità territoriali Data Indagine 18-11-2026 Stampa 18112026093513(1).json\`.
- Verifica programmatica: 7.894 righe, 7.894 codici \`PRO_COM_T\` univoci; tutti i 37 codici mancanti del registro sono presenti nell'export.
- Istat, confini amministrativi al 01/01/2026: https://www.istat.it/storage/cartografia/confini_amministrativi/non_generalizzati/2026/Limiti01012026.zip
- Apertura web: HTTP 400 \`Unsupported content-type: application/zip\`; \`container.download\`: \`download failed\`.
- Il file shapefile non è stato acquisito; nessuna coordinata è stata derivata e nessun record è stato importato.
