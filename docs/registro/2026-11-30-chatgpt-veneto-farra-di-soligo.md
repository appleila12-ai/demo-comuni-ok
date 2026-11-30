# Veneto — verifica documentale parziale di Farra di Soligo

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: dati/2026-11-29-chatgpt-veneto-misure-vittorio / #423
- Classe: A — sola documentazione in docs/; nessuna modifica applicativa.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| anagrafica ISTAT | 026026 / farra-di-soligo | verifica, nessuna modifica | frontend/src/content/comuni-istat.json (SHA a8f5a455605b6e641cd83c80b730d97a389e232f) | 30/11/2026 | presente, ha-scheda=0 |
| schede Comuni | farra-di-soligo | verifica, nessuna creazione | frontend/src/config/comuni/demo/farra-di-soligo.ts | 30/11/2026 | file assente su main |
| servizi sociali | Ufficio Servizi Sociali | verifica recapiti e competenze | https://www.comune.farradisoligo.tv.it/amministrazione/unita_organizzativa/servizi-sociali/ | 30/11/2026 | verificato |
| bonus comunale | centri estivi 2026 | acquisiti requisiti, fasce e scadenza | https://www.comune.farradisoligo.tv.it/wp-content/uploads/2026/05/Avviso-pubblico-centri-estivi-2026-signed.pdf | 30/11/2026 | verificato, scaduto il 30/09/2026 |
| bonus comunale | Bonus Savno 2026 | verificati soglie ISEE e canale CAF | https://www.comune.farradisoligo.tv.it/novita/raccolta-domande-per-agevolazioni-economiche-servizio-integrato-dei-rifiuti-urbani-bonus-savno-3/ | 30/11/2026 | verificato, scaduto il 15/11/2026; importo non indicato |
| bonus regionale | Buono Libri 2026/2027 | confronto fonte comunale/atto regionale | https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=590245 | 30/11/2026 | discordante: pagina locale indica ISEE 2025, DGR 888 indica ISEE 2026 |
| bonus regionale | famiglie numerose 2026 | verificata esclusione VEN_07 dalla sperimentazione €500 | https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=597705 | 30/11/2026 | verificato: VEN_07 escluso |
| ticket | ULSS 2, sportello Pieve di Soligo/Farra | riuso procedura C01/C02 e L01–L04; verifica sportello locale | https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo | 30/11/2026 | parziale: pagina ufficiale restituisce 403 al fetch diretto |
| associazioni | Associazione Fabrizio Viezzer ODV | verifica presenza e recapiti pubblicati | https://www.comune.farradisoligo.tv.it/vivere-il-comune/associazione/associazione-fabrizio-viezzer-odv/ | 30/11/2026 | dato storico: pagina aggiornata 17/09/2024, ricontrollare |
| destinatario | farra-di-soligo | verifica Protocollo, nessuna modifica | https://www.comune.farradisoligo.tv.it/punto_contatto/protocollo/ | 30/11/2026 | candidato protocollo@farra.it; non inserito |

## Esito della verifica comunale

- Farra di Soligo appartiene all'ATS VEN_07 – Conegliano (28 Comuni, secondo il Decreto regionale n. 20219/2026).
- Stato applicativo: solo anagrafica, non scheda parziale e non completa.
- Ricerca documentale in questa esecuzione: parziale; sono state raccolte fonti su Servizi Sociali, due misure comunali chiuse, Buono Libri, ATS, ULSS 2, associazioni e destinatario.
- Non è possibile dichiarare che non esistano altri bonus comunali: restano da consultare gli atti dell'Albo e l'avviso operativo ATS VEN_07.
- Nessuna richiesta istituzionale è stata inviata; non usare CHIUSO – IN ATTESA DI RISCONTRO.
- Nessuna email inviata; nessun dato applicativo modificato.

## Discordanze e limiti

1. Buono Libri 2026/2027: la pagina comunale dell'08/09/2026 indica ISEE 2025; la DGR 888/2026 indica ISEE 2026. Prevale l'atto regionale; segnalare la pagina locale da correggere, senza inviare comunicazioni.
2. Borse di studio comunali 2025/2026: la notizia del 07/09/2026 indica scadenza 16/10/2026, mentre la pagina del documento collegato riporta 16/10/2025. Non trasferire la scadenza in app finché non chiarita.
3. Le pagine ULSS 2 dello sportello e della Casa della Comunità restituiscono 403 al fetch diretto; i recapiti presenti nei risultati indicizzati non bastano per pubblicare un nuovo dettaglio applicativo.
4. La pagina dell'Associazione Fabrizio Viezzer ODV è aggiornata al 17/09/2024; ricontrollare i contatti prima dell'inserimento.

## Rimozioni

Nessuna.

## Controlli

- node frontend/scripts/controlla-dati.js --confronta origin/main: non eseguito; checkout assente in /. Errore effettivo: MODULE_NOT_FOUND: /frontend/scripts/controlla-dati.js.
- node frontend/scripts/controlla-dati.js --classifica origin/main: stesso errore.
- node frontend/scripts/controlla-dati.js: stesso errore.
- GitHub Actions: da controllare sul commit di questa integrazione.
- Anteprima Netlify: da controllare; non è autorizzata alcuna pubblicazione manuale.

## Cosa manca

1. Albo comunale: atti 2026 su assistenza economica, disabilità, anziani e sostegno abitativo.
2. ATS VEN_07: avviso operativo 2026 della DGR 1266/2026.
3. Comune: chiarimento documentale su ISEE Buono Libri e scadenza borse di studio.
4. ULSS 2: conferma diretta dello sportello Farra e del distretto competente.
5. Associazioni: ricontrollo contatti e selezione delle realtà con sede effettiva nel Comune.
6. Scheda applicativa: creare solo dopo il completamento dei campi obbligatori e la verifica dell'avviso visibile #270; allineare l'anagrafica esclusivamente con segna-scheda.js --scrivi.

## Prossimo passo

Completare la ricerca sugli atti dell'Albo e sull'avviso operativo ATS VEN_07, quindi verificare i Comuni successivi dell'Ambito in ordine di popolazione senza duplicare le fonti regionali già acquisite.


## Esito successivo — 30/11/2026, ore 10:48–10:55

- Commit più recente della PR: c8e771ae6da479f89d256af346be6bcbd89cc374.
- GitHub Actions run #623: **success**. Job «controlli» completato; i passaggi «Rapporto completo (errori, copertura, coda di lavoro)» e «Confronto con il ramo di destinazione (solo PR)» sono success. In questo run non compare un passaggio separato di classificazione.
- Netlify Deploy Preview sul commit c8e771ae: deploy 6b0d4a486bf28b337353c60f, stato error, messaggio «Canceled build due to no content change». Non è una preview valida del commit documentale.
- Esiste una preview precedente pronta per la stessa PR: deploy 6b0d12b89486b9c9e49f459d, stato ready, basata sul commit applicativo a9c945aa819baff066637225a70bde3e1f4c4690. I tentativi di apertura delle pagine /vittorio-veneto e /conegliano restituiscono «URL non accessibile via questo strumento»: l'avviso visibile #270 non è stato verificato a vista.
- PR #423 resta draft, mergeable, 71 commit ahead / 0 behind, 36 file modificati (34 documenti e 2 schede comunali). La base è main cf984306f1ba596cf744f149236ae9f8787a7dfa.
- Nessuna modifica applicativa, nessun invio email, nessuna richiesta inviata, nessun merge o deploy manuale.



## Aggiornamento — sportello amministrativo ULSS 2 di Farra di Soligo (30/11/2026)

Nuova fonte istituzionale individuata: la pagina ULSS 2 «Sportelli Amministrativi di Distretto — Pieve di Soligo», aggiornata il 20/03/2026, elenca lo sportello di Farra di Soligo presso la Casa della Comunità, Via dei Bert 44, 31010 Farra di Soligo (TV), segreteria **0438 664366**, email **amministrativo.pieve@aulss2.veneto.it**, lunedì–venerdì **08:00–12:30**, accesso **solo previo appuntamento**. Tra le attività elencate compare la registrazione delle esenzioni per patologia e reddito.

La pagina restituisce HTTP 403 all'apertura diretta; i dati sono stati letti dal contenuto indicizzato del dominio istituzionale. Il dato integra la ricerca precedente: non è più corretto considerare non individuato lo sportello Farra. Non è però una prova che lo sportello serva anche Susegana; la pagina non elenca quel Comune.

Fonte: https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo (consultata il 30/11/2026).

Stato Farra: solo anagrafica, non scheda completa. Nessuna email inviata; nessun dato applicativo modificato; 0 Comuni completati.
