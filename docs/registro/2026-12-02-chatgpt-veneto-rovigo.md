# Rovigo: rimborso TARIP 2026 scaduto, richiesta bonus e destinatario

- Data: 02/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-12-02-chatgpt-veneto-rovigo` / nessuna PR (slot Veneto occupato da #423)
- Classe prevista: A (solo documentazione/proposta; nessun file applicativo modificato)

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| proposta | Rovigo / `rovigo` | nuova ricognizione documentale | https://github.com/appleila12-ai/demo-comuni-ok/blob/dati/2026-12-02-chatgpt-veneto-rovigo/docs/proposte/2026-12-02-chatgpt-veneto-rovigo.md | 02/12/2026 | parziale |
| bonus comunale storico | rimborso TARIP 2026 | individuato e classificato come scaduto; non inserito in app | https://www.comune.rovigo.it/myportal/C_H620/api/content/download?id=6ad1efc8f7ef77008bb499d1 | 02/12/2026 | fonte primaria; scadenza 15/11/2026 |
| richiesta bonus comunali | `rovigo.bonus-comunali` | prova di invio verificata; nessun duplicato | Gmail thread `1a222381cd52ba56` | 02/12/2026 | CHIUSO – IN ATTESA DI RISCONTRO, limitato alla domanda inviata |
| destinatario | `rovigo` | proposta di sostituzione del RTD con il recapito dei Servizi Sociali | https://www.comune.rovigo.it/myportal/C_H620/api/content/download?id=6ad1efc8f7ef77008bb499d1 | 02/12/2026 | recapito ufficiale pubblicato all'art. 11 |
| esenzione ticket | `rovigo.esenzione-ticket` | nessuna modifica; stato resta da chiedere | https://salute.regione.veneto.it/organizzazione-sssr/attivit%C3%A0--del-servizio-socio-sanitario-veneto/assistenza-distrettuale/visite-ed-esami-ambulatoriali/ticket-ed-esenzioni | 02/12/2026 | informazione regionale riutilizzabile; procedura ULSS 5 locale non verificata |

### Risultato sul contributo TARIP

L'avviso comunale, richiamando DGC 326/2026 del 24/09 e determinazione 3540 del 12/10, prevedeva un rimborso parziale delle spese TARIP 2026 pagate entro il 30/09/2026, con domanda online entro il 15/11/2026 ore 23:59. Una delle vie di accesso riguardava nuclei con persona con disabilità L. 104 art. 3 c. 1 o 3 oppure invalidità almeno 66%, ISEE 2026 non superiore a € 13.000. La misura è scaduta da oltre 10 giorni e non è stata inserita in app. L'avviso dichiara €95.000 complessivi, ma i due massimali di categoria (€65.000 e €35.000) sommano €100.000: incongruenza annotata, nessuna correzione per deduzione.

### Prova richiesta già inviata

Gmail thread `1a222381cd52ba56`: messaggio SENT del 28/11/2026 alle 12:53:52 UTC a `sportelloservizisociali@comune.rovigo.it`, oggetto «Una domanda per la scheda del Comune di Rovigo su TutelApp». Il thread contiene un solo messaggio e nessuna risposta al 02/12/2026. La domanda riguarda solo l'esistenza di bonus comunali per persone con disabilità e famiglie. Non duplicare. La voce `rovigo.bonus-comunali` su `in-validazione.json` risulta `chiesto`; `rovigo.esenzione-ticket` resta `da chiedere`.

### Destinatario «Scrivi al tuo Comune»

Su main `frontend/src/config/comuni/destinatari.ts` contiene ancora `rtd@comune.rovigo.it`, con fonte «elenco Excel dei Comuni». L'avviso comunale 2026 art. 11 pubblica `sportelloservizisociali@comune.rovigo.it` e 0425 206556 per informazioni. Proposta chirurgica: sostituire solo il valore email e la fonte con la casella ufficiale dei Servizi Sociali. Non applicata: l'azione disponibile per modificare contenuti sostituisce il file intero; CHATGPT_WORKFLOW.md vieta di riscrivere file grandi quando non è possibile una patch sicura.

## Rimozioni

nessuna. La misura TARIP non era presente in `bonus.ts`; non è stata rimossa alcuna voce.

## Controlli

- `node frontend/scripts/controlla-dati.js --confronta origin/main`: non eseguibile nell'ambiente; exit code 1, errore effettivo `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'`.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: non eseguibile; stesso errore ed exit code 1.
- `node frontend/scripts/controlla-dati.js`: non eseguibile; stesso errore ed exit code 1.
- Causa: directory di lavoro `/`; nessun checkout Git in `/workspace`, `/app` o `/mnt/data`.
- CI: nessun run per questo branch perché non è stata aperta una PR. Non si attribuisce al branch l'esito CI di altre PR.
- Netlify: nessuna Deploy Preview per questo branch; non verificabile la UI dell'avviso #270.
- PR #423 (Veneto, draft): GitHub Actions run 46831571294 success; Deploy Preview 6b0fd88b9c07fe2cbcddd51e in stato error, «Build script returned non-zero exit code: 2». Il ramo è 294 commit avanti / 1 indietro rispetto a main: non aggiungere commit finché non viene riallineato.
- PR #436 (Lombardia/Puglia, draft): Deploy Preview 6b0fcbedfbf0c328175a931d in stato error, «Canceled build due to no content change» (commit solo documentale). Nessuna preview utilizzabile.
- Produzione Netlify: deploy corrente 6b0fe904690c80ae2ffbb160 risulta ready; non equivale a preview del branch Rovigo.

## Cosa manca

1. Risposta dei Servizi Sociali alla richiesta del 28/11 sui bonus comunali; non inviare follow-up senza autorizzazione.
2. Verifica del recapito più adatto per «Scrivi al tuo Comune» e applicazione chirurgica della proposta a `destinatari.ts` quando disponibile un metodo sicuro.
3. Procedura AULSS 5 per esenzioni ticket: pagina operativa 2026, modalità online/sportello e recapito ufficiale; la voce resta `da chiedere`.
4. Mappatura ATS VEN_18 aggiornata al 2026: il documento ufficiale reperito è del 2023 e non basta da solo per certificare la situazione corrente.
5. Eventuale esito o riapertura dell'avviso TARIP: non individuati nella ricerca mirata del 02/12; non dichiarati inesistenti.
6. Archivio Drive classificato da Claude: non consultato perché nell'ambiente non è esposto un connettore Google Drive; la ricerca Gmail e il registro GitHub sono stati controllati. Non usare questa limitazione per inviare una nuova richiesta.

## Conteggio reale

- Comuni completati: **0**.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Comuni parziali aggiornati documentalmente: **1 (Rovigo)**.
- Obiettivo giornaliero: **0/20 Comuni completati**, non raggiunto.

Nessuna nuova email, nessuna modifica applicativa, nessuna nuova PR, nessun merge o deploy.


## Correzione checkpoint tecnico — 02/12/2026, ore 12:00

Riletti i riferimenti aggiornati dopo gli ultimi commit su main (head `c0d818e2f36a7b7fd1fdf17273bd671276dc86fd`):

- PR #423, draft Veneto: confronto aggiornato **295 commit avanti / 4 indietro**; GitHub Actions sul head `2685a8ee1526e29b75c4eef2ee708b7e61fdb1ff` **success**, run [46842854031](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46842854031). Netlify deploy-preview `6b0fd88b9c07fe2cbcddd51e` **error**: `Failed during stage 'building site': Build script returned non-zero exit code: 2`. Non aggiungere commit al ramo finché non viene riallineato.
- PR #436, draft Lombardia/Puglia: confronto aggiornato **8 commit avanti / 1 indietro**; GitHub Actions sul head `6a871b50e6d0b352b5867b643176b0a4b73c4e35` **success**, run [46834882646](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46834882646). Netlify deploy-preview `6b0fcbedfbf0c328175a931d` **error** con messaggio `Canceled build due to no content change` (commit solo documentale).
- Deploy di produzione `6b0fe904690c80ae2ffbb160`: **ready**; non è una preview del branch Rovigo.
- Il branch Rovigo resta **3 commit avanti / 0 indietro** dopo questa nota, solo documenti; non ha PR, CI o anteprima Netlify.

La correzione aggiorna i conteggi tecnici precedentemente registrati; non cambia lo stato del Comune, che resta PARZIALE, né il conteggio giornaliero: 0 Comuni completati, 0 chiusi integralmente in attesa, 1 parziale aggiornato, obiettivo 0/20.
