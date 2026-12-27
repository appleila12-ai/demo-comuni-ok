# Cordignano — ricognizione documentale VEN_07

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — documentazione in `docs/proposte/`; nessuna modifica applicativa.
- Comune: Cordignano (TV), ISTAT 026022, slug `cordignano`.
- Stato: solo anagrafica su `main`, `ha_scheda=0`; ricognizione parziale.
- Nessuna email inviata; nessuna richiesta pendente documentata.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| documentazione | cordignano | nuova proposta di ricognizione, non applicata | https://www.comune.cordignano.tv.it/amministrazione/unita_organizzativa/servizi-sociali/ | 01/12/2026 | recapiti e orari pubblicati; pagina da riconfermare perché aggiornata nel 2024 |
| bonus comunale | cordignano-trasporto-disabili-2026 (id non assegnato) | avviso individuato, dettagli non acquisiti | https://www.comune.cordignano.tv.it/novita/contributo-per-trasporto-scolastico-di-studenti-con-disabilita-2/ | 01/12/2026 | allegati DOC/DOCX non leggibili dagli strumenti disponibili |
| bonus comunale | cordignano-contributo-prima-media-2026 (id non assegnato) | ricognizione di misura scaduta | https://www.comune.cordignano.tv.it/novita/assegnazione-contributo-economico-alle-famiglie-degli-studenti-residenti-a-cordignano-ed-iscritti-alla-classe-1-della-scuola-secondaria-di-primo-grado-i-nievo-a-s-2025-26-copy/ | 01/12/2026 | importo e termine pubblicati; scaduto |
| bonus comunale | cordignano-centri-estivi-2026 (id non assegnato) | ricognizione di misura scaduta | https://www.comune.cordignano.tv.it/novita/contributo-economico-per-favorire-e-promuovere-la-frequenza-dei-centri-estivi-2025-per-bambini-e-ragazzi-dai-3-ai-14-anni-copy/ | 01/12/2026 | importi e termine pubblicati; scaduto |
| ATS | VEN_07 | riuso di fonte regionale già verificata | https://burv-be.regione.veneto.it/api/PublicAtti/594404/DownloadAttachmentAtto/ALLEGATO%20A.PDF | 01/12/2026 | appartenenza territoriale verificata |

## Rimozioni

Nessuna.

## Controlli

- `node frontend/scripts/controlla-dati.js --confronta origin/main`: non eseguito localmente; il checkout non è montato nel container.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: non eseguito localmente.
- `node frontend/scripts/controlla-dati.js`: non eseguito localmente.
- Non sono stati modificati file applicativi o protetti.
- Gli allegati del contributo trasporto disabili sono stati aperti con il lettore web: entrambi hanno restituito HTTP 400 «Unsupported content-type». Il download del DOC nel container è fallito.
- GitHub Actions e anteprima Netlify da ricontrollare dopo il commit documentale; nessuna pagina applicativa è stata modificata o verificata visivamente.

## Cosa manca

1. Acquisire e leggere i due allegati DOC/DOCX del contributo trasporto studenti con disabilità; fino ad allora non inserire importi, scadenza, documenti o canali.
2. Riconfermare recapiti e orari dei Servizi Sociali su una pagina comunale aggiornata.
3. Verificare associazioni e servizi effettivamente erogati.
4. Verificare lo sportello amministrativo ULSS 2 competente per Cordignano.
5. Verificare la casella generica del Protocollo/URP; la casella `posta@` individuata nella pagina del Consiglio non è stata ancora confermata come recapito generale.
6. Verificare l'avviso operativo locale della DGR 1266/2026.
7. Controllare l'archivio Drive delle richieste e risposte classificate prima di qualsiasi contatto futuro.
8. Integrare una scheda soltanto dopo aver verificato tutti e cinque i campi della issue #270 e l'avviso visibile in UI.

## Conteggio reale

- Comuni completati: 0.
- Comuni chiusi integralmente in attesa di riscontro: 0.
- Comuni con ricognizione documentale parziale aggiunta in questa esecuzione: 1 (Cordignano).
- Comuni solo anagrafica nel lotto #423: +1 (Cordignano); non è stata creata una scheda.
- Obiettivo giornaliero: 0/20 Comuni completi.
- Nessuna email, nessuna modifica applicativa, nessun merge o deploy.
