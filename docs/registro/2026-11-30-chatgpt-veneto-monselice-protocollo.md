# Monselice (PD): riscontro del Segretariato Sociale sul canale Protocollo

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — sola documentazione; nessuna modifica applicativa.
- Regione assegnata: Veneto
- Ambito indicato nella corrispondenza: VEN_17 – Este
- Codice ISTAT: 028055
- Slug: `monselice`
- Stato su `main`: presente in `comuni-istat.json` con `ha_scheda=0`; file `frontend/src/config/comuni/demo/monselice.ts` assente (lettura GitHub: 404).
- Nessuna scheda creata o modificata; nessuna richiesta informativa inviata da questa esecuzione.

## Riscontro ricevuto

Il 30/11/2026 il Segretariato Sociale del Comune di Monselice ha risposto a una comunicazione generale di presentazione di TutelApp. Il messaggio, proveniente dalla casella istituzionale `segretariatosociale@comune.monselice.padova.it`, indica che le richieste ufficiali devono essere inoltrate al Protocollo comunale all'indirizzo `posta@pec.comune.monselice.padova.it`, specificando che la casella riceve anche messaggi da email ordinarie. La risposta riporta inoltre il recapito telefonico dell'ufficio: 0429 786915.

Nel medesimo thread risulta poi un inoltro della presentazione TutelApp alla casella indicata dal Segretariato Sociale, con richiesta di protocollazione e inoltro ai Servizi Sociali. Alla data di questa verifica non risulta una conferma di protocollazione né un numero di protocollo.

**Limite importante:** la comunicazione iniziale e il successivo inoltro riguardano la presentazione del progetto e una richiesta di colloquio, non una domanda puntuale sui bonus, sui servizi o sui recapiti mancanti. Non costituiscono quindi una richiesta informativa ai fini della issue #262 e non autorizzano lo stato «CHIUSO – IN ATTESA DI RISCONTRO».

## Confronto con il sito istituzionale

La pagina attuale del Comune «Protocollo – URP», aggiornata l'11/03/2026, pubblica:
- email URP: `urp@comune.monselice.padova.it`;
- PEC: `monselice.pd@cert.ip-veneto.net`;
- telefono: 0429 786 964 / 927;
- sede: Piazza San Marco 1, Monselice.

La pagina non riporta l'indirizzo `posta@pec.comune.monselice.padova.it) comunicato nella risposta del Segretariato Sociale. La stessa casella compare in documenti comunali relativi a procedure scolastiche del 2025, ma ciò non basta a dimostrare che sia oggi il recapito generale da mostrare nell'app.

L'Area Servizi alla Persona del Comune elenca tra le proprie competenze Segretariato Sociale, servizi sociali per affidi, famiglia, tutela minori, anziani e disabili, progetti di inclusione e politiche abitative. La pagina consultata non fornisce però un recapito specifico del servizio Politiche Sociali.

**Decisione:** non inserire ancora `posta@pec.comune.monselice.padova.it) come destinatario «Scrivi al tuo Comune». La pagina Protocollo–URP costituisce una fonte pubblica più aggiornata per il recapito generale; la differenza tra la pagina e il riscontro email va mantenuta nel registro, senza scegliere per deduzione un indirizzo alternativo.

## Applicazione delle regole condivise

- **Issue #262:** nessuna richiesta informativa sui dati comunali risulta inviata. Non usare «CHIUSO – IN ATTESA DI RISCONTRO». Non duplicare la comunicazione già presente nel thread.
- **Issue #270:** Monselice è solo anagrafica; non è una scheda completa né parziale nell'app. Il flag `ha_scheda=0`) non dice nulla sull'esistenza dei servizi o dei diritti.
- **Issue #267:** riscontro e prossimo passo sono registrati qui per evitare che un'altra sessione ripeta la stessa comunicazione.
- Nessuna email inviata da ChatGPT; nessun dato applicativo modificato; nessun merge o deploy.

## Fonti e prova

| Fonte | URL / riferimento | Data |
|---|---|---|
| Comune di Monselice, Protocollo – URP (pagina aggiornata 11/03/2026) | https://www.comune.monselice.padova.it/amministrazione/unita_organizzativa/servizio-protocollo-urp/ | consultata 30/11/2026 |
| Comune di Monselice, Area Servizi alla Persona | https://www.comune.monselice.padova.it/amministrazione/unita_organizzativa/area-servizi-alla-persona/ | consultata 30/11/2026 |
| Comune di Monselice, Iscrizioni ai servizi scolastici 2025/2026 (riporta il recapito `posta@pec...` per quella procedura) | https://www.comune.monselice.padova.it/novita/iscrizioni-ai-servizi-scolastici-a-s-2025-2026/ | pagina aggiornata 16/06/2025; consultata 30/11/2026 |
| Comune di Monselice, risposta del Segretariato Sociale | Corrispondenza istituzionale ricevuta il 30/11/2026; casella mittente `segretariatosociale@comune.monselice.padova.it` | 30/11/2026 |

## Cosa manca

1. Verificare su fonti comunali e dell'ATS VEN_17 i servizi sociali effettivamente disponibili e i recapiti aggiornati.
2. Ricercare le misure comunali e d'Ambito attive, distinguendo gli avvisi aperti da quelli scaduti.
3. Verificare la procedura ULSS competente per le esenzioni ticket, senza dedurre codici o condizioni.
4. Verificare le associazioni locali tramite fonti istituzionali.
5. Se sarà autorizzata una richiesta informativa formale, usare il canale confermato dal Protocollo e conservare la prova dell'invio; prima controllare l'archivio Drive classificato da Claude.
6. Prima di creare la scheda, acquisire i cinque elementi obbligatori e verificare l'avviso visibile previsto dalla issue #270.


## Aggiornamento tecnico e conteggi — 30/11/2026, ore 23:10 CET

- GitHub Actions run [#46523625180](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46523625180), job `controlli`: **success** sul commit documentale iniziale `df2cd631`. I log mostrano `node frontend/scripts/controlla-dati.js --max 25`, `--confronta origin/main` e `--classifica origin/main`. Il run successivo [#46524018205](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46524018205), sempre con job `controlli` **success**, verifica il commit `9a273672`; i log confermano nuovamente rapporto completo, confronto e classificazione senza errori.
- I comandi Node non sono eseguibili nel container di questa sessione: il checkout non è presente e `frontend/scripts/controlla-dati.js` non è stato trovato nella directory corrente.
- Netlify ha annullato il deploy documentale `6b0df354ca88c4ebedae2545` sul commit `df2cd631`) con «Canceled build due to no content change». Non è una build applicativa fallita.
- L'ultima anteprima applicativa pronta resta il deploy `6b0dd8612b3c9b342a369183`, stato **ready**, sul commit applicativo `c5fa51da`, alias https://deploy-preview-423--tutelappcomuni.netlify.app. Questo registro non modifica il codice dell'app; la verifica visiva non è stata ripetuta e l'avviso UI #270 resta non verificato a vista.
- Conteggio reale del lotto documentato nella PR #423, includendo Monselice come Comune in sola anagrafica: **0 completi; 4 parziali** (Belluno, Conegliano, Vittorio Veneto, Treviso); **8 solo anagrafica** (Susegana, San Vendemiano, Pieve di Soligo, Godega di Sant'Urbano, Farra di Soligo, Santa Lucia di Piave, Codognè, Monselice); **0 Comuni interamente chiusi in attesa di riscontro**. I quesiti specifici con invio verificato restano limitati a Belluno, Conegliano e Susegana; Monselice non ha ricevuto una richiesta informativa.
- Obiettivo giornaliero: **0/20 Comuni completati**. La risposta di Monselice è un riscontro procedurale, non un completamento comunale.
- Nessuna email inviata da ChatGPT; nessun merge, pubblicazione o deploy manuale.
