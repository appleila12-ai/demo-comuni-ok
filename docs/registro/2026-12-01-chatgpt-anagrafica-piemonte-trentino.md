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

## Addendum 01/12/2026 — coordinate dei 37 codici mancanti

- File ufficiale ISTAT `Limiti01012026.zip` trovato nella Library, materializzato e letto. Pagina fonte: https://www.istat.it/notizia/confini-delle-unita-amministrative-a-fini-statistici-al-1-gennaio-2018-2/ (aggiornata 02/03/2026).
- Shapefile comunale `Com01012026_WGS84.shp`, CRS EPSG:32632; convertito in coordinate geografiche EPSG:4326.
- Tutti i 37 codici mancanti sono presenti nello shapefile e nell'export SITUAS del 18/11/2026. Coordinate derivate per 37/37: 33 centroidi interni e 4 punti interni sostitutivi (Carisolo, Spiazzo, Comano Terme, Tre Ville).
- Manifesto: `docs/proposte/2026-12-01-chatgpt-anagrafica-37-coordinate-derivate.csv`.
- Verificati 37 slug univoci e senza collisioni con i 7.857 record già presenti. I record proposti hanno tutti `ha_scheda=0`.
- Nota cronologica: lo shapefile al 01/01/2026 contiene 7.896 poligoni; l'export SITUAS al 18/11/2026 contiene 7.894 codici dopo le variazioni 2026 di Lirio e Castegnero/Nanto. I 37 codici importabili sono stati presi dall'export SITUAS corrente, non dall'elenco storico dello shapefile.
- Il precedente impedimento «coordinate non disponibili» è risolto. Resta il blocco autorizzativo: non modificare a mano `comuni-istat.json` né `frontend/scripts/` senza autorizzazione. Nessun record importato.
- Controllo main: 7.857 righe, 7.857 codici e slug univoci; 424 con `ha_scheda=1`, 7.433 con `ha_scheda=0`. L'INDICE-ARCHIVI conserva una fotografia del 10/11/2026 pari a 7.867, da riallineare in una futura revisione autorizzata.

## Addendum controlli GitHub e Netlify — 01/12/2026

- GitHub Actions run **46644913973** sul commit `8432689572bd48392b52991e43caa39afa565f43`: **success**. Job `controlli` completato; eseguiti `controlla-dati.js --max 25`, `--confronta origin/main` e `--classifica origin/main`, tutti con esito success. Il comando senza opzioni non è incluso nel workflow.
- Tentativi locali di `--confronta origin/main`, `--classifica origin/main` e senza opzioni: tutti falliti con Node.js v22.16.0, `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'`; il container parte da `/` e non contiene il checkout.
- Netlify deploy preview `6b0ebb334fec55a44716d2db`: stato `error` per «Canceled build due to no content change». Non è una nuova preview pronta.
- La preview precedente `6b0dd8612b3c9b342a369183` resta `ready`, ma i tentativi di apertura via browser della home e della pagina comunale restituiscono URL non accessibile; nessuna verifica visiva UI #270 dichiarata.
- PR #423 resta draft e mergeable; confronto ramo/main: 249 commit ahead e 2 behind, 117 file modificati. Nessun rebase, merge o deploy manuale.

## Addendum ultimo commit PR #423 — 01/12/2026

- Head PR aggiornato a `65248a8c11d4678bc45abf8aca3ea3c623b068d9`; ramo 251 commit ahead e 2 behind da main; PR draft e mergeable, 117 file.
- Sul commit `65248a8` non è ancora restituito un workflow run. L'ultimo controllo GitHub Actions disponibile resta il run 46644913973, concluso success con `--max 25`, `--confronta origin/main` e `--classifica origin/main`.
- Netlify deploy preview `6b0ebbb13febad69bb2e9e3d`: stato error, build annullata per «Canceled build due to no content change». Nessuna nuova preview; UI #270 non verificata.
- Nessun file applicativo modificato; nessun rebase, merge o deploy.


## Ricontrollo nazionale — 01/12/2026

- ISTAT: 7.894 Comuni (aggiornamento 21/02/2026; pagina aggiornata 26/02/2026).
- Export SITUAS Data Indagine 18/11/2026, letto dal file JSON conservato in Library: 7.894 record e 7.894 codici `PRO_COM_T` univoci.
- JSON applicativo `main`: 7.857 record, 7.857 codici univoci, 7.857 slug univoci; 424 flag `ha_scheda=1`, 7.433 flag 0.
- Manifesto 37 coordinate: 37 righe/codici/slug univoci; tutti i 37 codici sono presenti in SITUAS e assenti dal JSON main. Ripartizione confermata: 12 Piemonte e 25 Trentino-Alto Adige.
- Schede complete: non deducibili dai flag; nessuna delle 37 anagrafiche è stata importata.

Fonte ISTAT: https://www.istat.it/classificazione/codici-dei-comuni-delle-province-e-delle-regioni/ (consultata 01/12/2026). Export SITUAS Data Indagine 18/11/2026 nella Library TutelApp. JSON app: blob `a8f5a455605b6e641cd83c80b730d97a389e232f`.

Limite: non è stata verificata codice-per-codice la quota assegnata a Claude; non dichiarare completata la copertura nazionale. Il blocco d'importazione resta: JSON anagrafica non modificabile a mano e `frontend/scripts/` protetto. Nessuna modifica applicativa, nessun merge o deploy.
