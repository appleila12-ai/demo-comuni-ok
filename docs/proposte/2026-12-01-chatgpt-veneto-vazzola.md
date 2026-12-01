# Vazzola (TV) — ricognizione documentale per nuova scheda

- Data verifica: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: \`dati/2026-11-29-chatgpt-veneto-misure-vittorio\` / #423 (draft)
- Comune: Vazzola (TV)
- Codice ISTAT: 026088
- Slug anagrafico: \`vazzola\`
- ATS: VEN_07 — Conegliano; Distretto ULSS 2 Pieve di Soligo.
- Stato su \`main\`: presente in anagrafica con \`ha_scheda=0\`; file demo assente; nessun import in \`demo/index.ts\`; nessuna voce in \`destinatari.ts\`; nessun record comunale in \`bonus.ts\`.
- Esito: **PARZIALE — ricognizione documentale, non scheda completa**.
- Nessuna modifica applicativa, nessuna email inviata, nessuna richiesta dichiarata in attesa di risposta.

## 1. Appartenenza territoriale e anagrafica

Vazzola è incluso nell'elenco ULSS 2 dei 28 Comuni dell'ATS di Conegliano (VEN_07). La riga letta su \`main\` è:

\`["026088","Vazzola","TV","Veneto",45.8378,12.3841,"vazzola",0]\`

Fonti:
- ULSS 2, progetto «Da 0 a 1000», elenco dei 28 Comuni ATS Conegliano: https://www.aulss2.veneto.it/Al-via-il-progetto-Da-0-a-1000-un-villaggio-a-sostegno-della-genitorialit-In-programma-oltre-300-interventi-per-le-famiglie-e-per-chi-si-prende-cura-dellinfanzia-0-3-anni-nellarea-del-Coneglianese
- Anagrafica app: \`frontend/src/content/comuni-istat.json\`, \`main\`.
- Consultazione: 01/12/2026.

## 2. Servizi Sociali: fonte comunale non sufficiente per una scheda attuale

Il sito istituzionale espone una pagina denominata «Ufficio Servizi Sociali», ma l'apertura restituisce soltanto il testo generico della piattaforma MyPortal, senza recapiti o descrizione dell'ufficio. Anche la pagina del Municipio Virtuale e l'elenco degli atti online hanno restituito timeout durante la verifica.

È disponibile un regolamento comunale ufficiale per gli interventi di assistenza sociale e di servizio sociale. Il documento descrive, tra le altre cose:
- sostegni economici continuativi, temporanei e straordinari;
- assistenza domiciliare e prestazioni collegate, inclusi pasti, accompagnamento e lavanderia;
- telesoccorso e telecontrollo;
- interventi di inclusione sociale, servizi diurni e residenziali;
- integrazione delle rette di ricovero per anziani, persone con disabilità e minori.

Il regolamento è un documento datato e non è stata trovata una versione aggiornata. Le sue disposizioni dimostrano che il Comune ha disciplinato tali tipologie di intervento, ma **non bastano a confermare che ogni prestazione sia oggi attiva, con gli stessi criteri e recapiti**. Non copiare le vecchie soglie economiche o gli allegati senza verifica attuale.

Fonti:
- Comune di Vazzola, pagina Ufficio Servizi Sociali: https://www.comune.vazzola.tv.it/home/dettaglio/amministrazione-info/ufficio-servizi-sociali
- Comune di Vazzola, Regolamento per gli interventi di assistenza sociale e di servizio sociale: https://www.comune.vazzola.tv.it/myportal/C_L700/api/content/download?id=67ee31789d93a4008b74cc3d
- Comune di Vazzola, elenco atti online: https://servizi.comune.vazzola.tv.it/ServiziOnLine/Atti/ElencoAtti
- Consultati il 01/12/2026; pagina ufficio generica e portale atti non leggibile in questa sessione.

## 3. Misura idrica Piave Servizi 2026–2028 — annualità 2026 scaduta

Vazzola è incluso nell'elenco ufficiale dei 39 Comuni serviti da Piave Servizi. La liberalità 2026–2028 è rivolta a nuclei residenti in un Comune servito, con fornitura idrica attiva e ISEE valido non superiore a 16.000 euro. L'importo annuo è graduato per numero dei componenti. La domanda va presentata ai Servizi Sociali comunali entro il 30 novembre di ciascuna annualità 2026, 2027 e 2028; il termine 2026 è trascorso.

Riutilizzare la proposta condivisa nella PR #423 e non creare una misura duplicata per ogni Comune. Per Vazzola resta da verificare la modalità concreta di raccolta della domanda presso l'ufficio comunale.

Fonti:
- Piave Servizi, liberalità: https://www.piaveservizi.eu/home/Servizi/agevolazioni/liberalitaPS.html
- Piave Servizi, regolamento 2026–2028: https://www.piaveservizi.eu/dam/jcr%3A443fb888-bfad-43ae-a07e-fc10eddebc05/0_Regolamento_Liberalit%C3%A0PS_2026-2028.pdf
- Piave Servizi, Comuni serviti: https://www.piaveservizi.eu/home/Acqua/Qualita.html
- Consultati il 01/12/2026.

## 4. Misure regionali comuni al VEN_07

- **DGR 1266/2026 — famiglie fragili:** ATS VEN_07 incluso nel riparto; 174.316,93 euro sono una quota complessiva dell'Ambito, non un importo individuale. Non è stato recuperato un avviso operativo aggiornato specifico per Vazzola.
- **DGR 830/2026 — voucher Fattore Famiglia prima infanzia 2026/2027:** annualità educativa 01/09/2026–31/08/2027 approvata; non sono documentati in questa verifica importi individuali, ISEE, piattaforma e scadenze locali.
- **DGR 1421/2026 — contributo 500 euro per nuclei con parti trigemellari o almeno quattro figli:** ATS VEN_07 escluso; non attribuire la misura a Vazzola.
- **Buono Libri 2026/2027:** misura regionale comune ai residenti del Veneto; riutilizzare la fonte regionale condivisa e non duplicare una voce comunale.

Fonti:
- DGR 1266/2026: https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=595534
- DGR 830/2026: https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=589548
- DGR 1421/2026: https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=597705
- ULSS 2, elenco ATS VEN_07: https://www.aulss2.veneto.it/Al-via-il-progetto-Da-0-a-1000-un-villaggio-a-sostegno-della-genitorialit-In-programma-oltre-300-interventi-per-le-famiglie-e-per-chi-si-prende-cura-dellinfanzia-0-3-anni-nellarea-del-Coneglianese
- Consultate il 01/12/2026.

## 5. Esenzione ticket

Il riferimento sanitario è ULSS 2, Distretto Pieve di Soligo. Le procedure aziendali per patologia, invalidità civile e invalidità/infortunio sul lavoro sono distinte. La pagina degli sportelli amministrativi del Distretto Pieve, aggiornata al 20/03/2026, è stata individuata ma l'apertura diretta ha restituito HTTP 403. Non è documentato uno sportello amministrativo ULSS 2 nel Comune di Vazzola.

Fonti:
- ULSS 2, esenzione per patologia: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-patologia
- ULSS 2, invalidità civile: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-civile
- ULSS 2, invalidità/infortunio sul lavoro: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-e-infortunio-sul-lavoro
- ULSS 2, Sportelli Amministrativi Distretto Pieve: https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo
- Consultati il 01/12/2026.

## 6. Destinatario «Scrivi al tuo Comune» e associazioni

Il portale istituzionale pubblica la sede municipale in Piazza Vittorio Emanuele 103, 31028 Vazzola, e la PEC generale **comune.vazzola.tv@pecveneto.it**. La pagina ufficiale non ha restituito un recapito ordinario o un contatto diretto dei Servizi Sociali leggibile. La voce destinatario non è presente in \`destinatari.ts\` sul ramo; il file è già modificato dalla PR #423 e non viene toccato.

La ricerca della directory delle associazioni locali non è stata completata. Non aggiungere associazioni per analogia con i Comuni vicini.

Fonte:
- Portale ufficiale Comune di Vazzola: https://servizi.comune.vazzola.tv.it/AreaTematica/AreaTematica?idArea=112
- Consultato il 01/12/2026; apertura diretta in timeout.

## 7. Dati mancanti e prossimi passi

1. Recuperare la pagina attuale dell'Ufficio Servizi Sociali e verificare nome dell'ufficio, recapiti, orari e modalità di accesso.
2. Acquisire il testo vigente del regolamento sociale e i moduli correnti; non usare le vecchie soglie economiche.
3. Verificare gli atti e gli avvisi 2026 su assistenza economica, integrazione rette, trasporto sociale e contributi comunali.
4. Verificare la procedura locale per la liberalità Piave Servizi 2027, senza riaprire la finestra 2026.
5. Ricostruire la directory delle associazioni comunali.
6. Verificare la sede ULSS 2 più appropriata per le pratiche ticket dei residenti.
7. Consultare l'archivio Drive classificato prima di qualsiasi eventuale richiesta all'ente. Nessuna richiesta è stata inviata.

## 8. Stato

- Presenza anagrafica: **sì**, flag 0.
- Scheda demo: **assente**.
- Ricognizione: **parziale**.
- Comune completo: **no**.
- Comune chiuso in attesa di riscontro: **no**.
- Richiesta ufficiale inviata: **no**.
- Modifiche applicative: **nessuna**.
