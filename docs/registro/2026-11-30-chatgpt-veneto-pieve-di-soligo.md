# Pieve di Soligo (TV) — verifica preliminare ATS VEN_07

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — documentazione e proposta, senza modifica applicativa.
- Codice ISTAT: 026057
- Stato: solo anagrafica; nessuna scheda comunale presente.
- Nessuna email inviata.

## 1. Stato anagrafico e repository

- `frontend/src/content/comuni-istat.json`: record 026057, Pieve di Soligo (TV), slug `pieve-di-soligo`, `ha_scheda=0`.
- `frontend/src/config/comuni/demo/pieve-di-soligo.ts`: assente (fetch GitHub su main ha restituito 404).
- `frontend/src/config/comuni/demo/index.ts`: nessun import/voce `pieve-di-soligo`.
- `frontend/src/config/comuni/destinatari.ts`: nessuna voce per `pieve-di-soligo`.
- ATS VEN_07: Comune compreso nell'elenco regionale di 28 Comuni con Comune di riferimento Conegliano.

## 2. Servizi Sociali

Pagina ufficiale aggiornata il 29/12/2025:
- competenze: servizi per adulti, minori e famiglie; assistenza domiciliare; trasporto anziani e disabili; pasti caldi; sostegni economici; orientamento alla rete sociale e sociosanitaria; alloggi; rapporti con terzo settore; doposcuola e Informalavoro;
- sede: Piazza Vittorio Emanuele Secondo, 1;
- telefono 0438-985342;
- email sociali@comunepievedisoligo.it;
- PEC segreteria@pec.comune.pievedisoligo.tv.it;
- orari su appuntamento: lunedì 15:00–17:30, mercoledì e venerdì 09:00–12:30.

Fonte:
https://www.comune.pievedisoligo.tv.it/amministrazione/unita_organizzativa/servizi-sociali/

## 3. Contributi comunali permanenti

La pagina «Presentare domanda per bonus economici», aggiornata il 23/04/2024 e marcata «Servizio attivo», elenca:
- assistenza economica straordinaria, temporanea o continuativa;
- assistenza domiciliare;
- pasti caldi a domicilio;
- trasporto;
- integrazione retta di istituto/casa di riposo;
- contributo economico per famiglie con figli minori;
- prestito d'onore.

Domanda gratuita online con SPID/CIE o appuntamento. Il Servizio Sociale valuta il bisogno e definisce importo e durata; la pagina non pubblica importi standard o un ISEE generale. Le richieste si presentano durante l'anno nei tempi dei singoli bandi attivi. Non si tratta di un bonus automatico.

Fonte:
https://www.comune.pievedisoligo.tv.it/servizio/presentare-domanda-per-bonus-economici/

## 4. Atti comunali 2026 che richiedono approfondimento

- Delibera di Giunta n. 114 del 27/07/2026: rinnovo del protocollo con Estenergy S.p.A. a sostegno delle famiglie in carico ai Servizi Sociali. L'atto è indicizzato ufficialmente, ma il lettore web non ha acquisito il testo integrale; condizioni e modalità non note.
  https://servizionline.comune.pievedisoligo.tv.it/c026057/zf/index.php/atti-amministrativi/delibere/dettaglio/table-delibere-public-page/3/atto/GTlRFeUE9UT0-H
- Determina n. 657 del 15/09/2026: impegno di spesa per contributo economico a una famiglia con minori, a.s. 2026/2027, DGR 1130/2025, RIA XII, povertà minorile. Atto riferito a un caso specifico, non prova un bando aperto.
  https://servizionline.comune.pievedisoligo.tv.it/c026057/zf/index.php/atti-amministrativi/determine/dettaglio/atto/GTlRFM0E5RT0-H

## 5. Misure regionali

### Buono Libri 2026/2027

La Regione, con DGR 888 del 19/08/2026, ha approvato l'avviso per studenti residenti in Veneto e frequentanti scuole secondarie di I o II grado, istituti formativi accreditati o istruzione parentale:
- ISEE 2026 fino a 10.632,94 euro: contributo massimo 200 euro;
- ISEE 2026 da 10.632,95 a 15.748,78 euro: contributo massimo 150 euro, soltanto se restano fondi dopo la prima fascia;
- importo effettivo proporzionato alle domande e alle risorse;
- domanda esclusivamente online 14/09/2026 ore 09:00 – 09/10/2026 ore 14:00.

La notizia comunale è marcata «Notizia scaduta»; non inserire come opportunità attiva il 30/11/2026. La ricerca nel file regionale `frontend/src/lib/bonus.ts` su main (SHA `91fcea95da89e4bf458aba0a344f9ea28b33aff7`, 204.312 caratteri) non trova alcuna voce «Buono Libri». Non si modifica il file grande con uno strumento che richiede la sostituzione integrale; la proposta resta documentale e utile per il prossimo aggiornamento annuale.

Fonti:
- https://www.comune.pievedisoligo.tv.it/novita/buono-libri-regionale-a-s-2026-2027/
- https://spazio-operatori.regione.veneto.it/istruzione/buonolibri
- https://spazio-operatori.regione.veneto.it/documents/365607/28772257/DGR_888_26_Avviso_Buono%2BLibri.pdf/4b2bc69a-87df-9ae4-dc19-d7d805f1a4f5?t=1787818309153&version=1.0
Consultate il 30/11/2026.

### ATS VEN_07 e famiglie fragili

Pieve di Soligo è uno dei 28 Comuni assegnati all'ATS VEN_07 dal Decreto regionale n. 20219 del 20/10/2026. DGR 1266/2026 assegna all'ATS una quota complessiva di 174.316,93 euro, non un importo individuale. Non è stato acquisito un avviso operativo locale che consenta di descrivere domanda, importo e scadenza per Pieve di Soligo. La sperimentazione separata da 500 euro della DGR 1421/2026 non include VEN_07.

Fonti già registrate nella PR #423:
- https://burv-be.regione.veneto.it/api/PublicAtti/594404/DownloadAttachmentAtto/ALLEGATO%20A.PDF
- https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=595534
- https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=597705

## 6. Ticket e associazioni

- Ticket: riuso della verifica ULSS 2 già registrata nella PR #423 (C01/C02 e L01–L04); le pagine ULSS 2 hanno restituito 403 in questa verifica. Non si aggiungono categorie non documentate.
- Associazioni: la pagina ufficiale elenca «Associazione La Nostra Famiglia», classificata come socio-sanitaria; non si assume che l'elenco sia esaustivo.
  https://www.comune.pievedisoligo.tv.it/associazioni/
- Pagina persona con disabilità: documenta tra i contenuti comunali il contrassegno invalidi e la stessa associazione, senza ulteriori bonus attivi verificati.
  https://www.comune.pievedisoligo.tv.it/argomento/persona-con-disabilita/

## 7. «Scrivi al tuo Comune»

Homepage comunale: `info@comunepievedisoligo.it`. Indirizzo ordinario generico distinto dall'email dei Servizi Sociali. Non ancora inserito in `destinatari.ts`.

Fonte: https://www.comune.pievedisoligo.tv.it/

## 8. Prossimi passi

1. Acquisire il testo integrale del protocollo Estenergy e i criteri di accesso.
2. Cercare l'eventuale avviso locale per DGR 1266/2026 nell'ATS VEN_07.
3. Verificare nuovamente ticket ULSS 2 e completezza dell'elenco associazioni.
4. Creare la scheda parziale solo dopo aver verificato l'avviso UI richiesto dalla issue #270; non dichiararla completa.
5. Inserire il destinatario ordinario `info@comunepievedisoligo.it` con fonte e data quando la voce sarà aggiunta in modo sicuro.

## Conteggio

- Comuni completati: 0.
- Comuni chiusi interamente in attesa di riscontro: 0.
- Pieve di Soligo: solo anagrafica, non parziale.


## Aggiornamento regionale R.I.A., So.A. e povertà minorile — 30/11/2026

La DGR Veneto n. 1130 del 22/09/2025 conferma per l'annualità 2026 tre misure regionali: Reddito di Inclusione Attiva (R.I.A.), Sostegno all'Abitare (So.A.) e interventi di contrasto alla povertà minorile. La pagina regionale consultata il 30/11/2026 chiarisce che:
- R.I.A. di sostegno: persone in disagio sociale/economico non immediatamente collocabili al lavoro; progetto di attivazione presso enti pubblici/privati, con contributo economico fino a 6 mesi, rinnovabile per ulteriori 6 mesi o più secondo valutazione sociale.
- R.I.A. di inserimento: progetto personalizzato formativo e/o occupazionale, contributo per massimo 12 mesi, corrispondente alla durata del progetto.
- So.A.: nuclei in precarietà abitativa sulla prima casa, compresi alloggi ERP; supporto a utenze, spese condominiali, manutenzione e locazione, anche per morosità documentata o in anticipo per prevenire situazioni più gravi.
- Povertà minorile: interventi prioritariamente per minori 3–17 anni e famiglie, tramite attività educative, culturali, sportive e di socializzazione; accesso subordinato alla presa in carico dei Servizi Sociali.

La DGR non indica importi individuali standard né una soglia ISEE unica per tutte le misure. L'accesso è tramite Servizi Sociali e progetto personalizzato; non presentare queste misure come bonus automatici o con importi certi.

Per Pieve di Soligo, le determine n. 657 del 15/09/2026 e n. 716 del 05/10/2026 (oltre alle n. 690 e 691 del 25/09/2026) documentano impegni per contributi a famiglie con minori nell'ambito RIA XII / povertà minorile 2026/2027. Sono atti relativi a singoli casi, non bandi aperti al pubblico. La delibera n. 114/2026 sul protocollo Estenergy resta distinta e non dettagliata.

Fonte regionale:
- https://www.regione.veneto.it/web/rete-degli-urp-del-veneto/nuove-misure-contrasto-poverta
- https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=565579
- https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDecreto.aspx?id=571773
Fonti comunali:
- https://servizionline.comune.pievedisoligo.tv.it/c026057/zf/index.php/atti-amministrativi/determine/dettaglio/atto/GTlRFM0E5RT0-H
- https://servizionline.comune.pievedisoligo.tv.it/c026057/zf/index.php/atti-amministrativi/determine/dettaglio/atto/GTlRFM0E5RT0-H

La misura regionale è ora documentata nella proposta condivisa `docs/proposte/2026-11-30-chatgpt-veneto-ria-soa-poverta-minorile-2026.md`. Il file applicativo condiviso `frontend/src/lib/bonus.ts` non viene modificato: è un archivio di circa 204 KB e il connettore non offre un'operazione di patch parziale; la proposta resta pronta per una modifica sicura in checkout.


## Correzione fonte determina 716 — 30/11/2026

Il collegamento individuale corretto alla Determina n. 716 del 05/10/2026 è:
https://servizionline.comune.pievedisoligo.tv.it/c026057/zf/index.php/atti-amministrativi/determine/dettaglio/atto/GTlRFNU61ST0-H

Il collegamento individuale della Determina n. 657 del 15/09/2026 resta:
https://servizionline.comune.pievedisoligo.tv.it/c026057/zf/index.php/atti-amministrativi/determine/dettaglio/atto/GTlRFM0E5RT0-H

Le determine nn. 690 e 691 sono individuate nell'elenco ufficiale:
https://servizionline.comune.pievedisoligo.tv.it/c026057/zf/index.php/atti-amministrativi/determine/index/table-determine-public-page/1


## Aggiornamento — conferma recente dei recapiti (30/11/2026)

Consultata la notizia istituzionale del Comune pubblicata il 20/11/2026 e aggiornata alle 09:36, relativa all'incontro del 27/11/2026 «Prendersi cura di se stessi e dei famigliari fragili». La pagina è gestita dai Servizi Sociali e riporta telefono **0438 985342** ed email **sociali@comunepievedisoligo.it**. Conferma quindi l'uso recente dei recapiti già presenti nella pagina organizzativa. Non riporta orari di sportello: gli orari della pagina aggiornata il 29/12/2025 restano da riconfermare.

Fonte: https://www.comune.pievedisoligo.tv.it/novita/prendersi-di-cura-di-se-stessi-e-dei-famigliari-fragili/ (consultata il 30/11/2026; ultimo aggiornamento indicato 20/11/2026, ore 09:36).

La notizia non costituisce un nuovo bonus o un avviso di contributo. Pieve di Soligo resta **solo anagrafica**; non sono stati inviati messaggi e non è stata modificata la scheda applicativa.
