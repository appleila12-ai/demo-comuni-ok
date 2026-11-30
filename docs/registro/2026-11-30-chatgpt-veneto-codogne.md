# Codognè (TV) — ricognizione istituzionale parziale

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423
- Classe (da `--classifica origin/main`): **A attesa di classificazione finale** (sono stati aggiunti soltanto file `docs/`; il comando di classificazione è stato eseguito dalla CI).

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| Anagrafica ISTAT | 026019 / codogne / Codognè | Verifica, nessuna modifica | https://github.com/appleila12-ai/demo-comuni-ok/blob/main/frontend/src/content/comuni-istat.json | 30/11/2026 | Presente, `ha_scheda=0`; file scheda assente |
| Documentazione | Codognè 026019 | Aggiunta proposta documentale | https://github.com/appleila12-ai/demo-comuni-ok/blob/dati/2026-11-29-chatgpt-veneto-misure-vittorio/docs/proposte/2026-11-30-chatgpt-veneto-codogne.md | 30/11/2026 | Ricognizione parziale |
| Documentazione | Codognè 026019 | Aggiunto registro | https://github.com/appleila12-ai/demo-comuni-ok/blob/dati/2026-11-29-chatgpt-veneto-misure-vittorio/docs/registro/2026-11-30-chatgpt-veneto-codogne.md | 30/11/2026 | Creato |
| Servizi sociali | Codognè | Verifica ufficio, recapiti e prestazioni | https://www.comune.codogne.tv.it/amministrazione/unita_organizzativa/servizi-sociali/ | 30/11/2026 | Ufficio e prestazioni documentati; alcune schede dettagliate risalgono al 2023 |
| Assistenza domiciliare | Codognè | Verifica destinatari, procedura e compartecipazione | https://www.comune.codogne.tv.it/servizio/assistenza-domiciliare/ | 30/11/2026 | Pagina attiva; ultimo aggiornamento 22/09/2023 |
| Pasti a domicilio | Codognè | Verifica destinatari, procedura e tariffa | https://www.comune.codogne.tv.it/servizio/pasti-a-domicilio/ | 30/11/2026 | Pagina attiva; tariffa annuale non acquisita |
| Centri di sollievo | Codognè | Verifica requisiti, sede e orari pubblicati | https://www.comune.codogne.tv.it/servizio/i-centri-di-sollievo/ | 30/11/2026 | Pagina attiva; ultimo aggiornamento 22/09/2023, orari da riconfermare |
| Contributo ICD | Codognè | Verifica domanda online e requisiti | https://www.comune.codogne.tv.it/servizio/presentare-domanda-per-un-contributo/ | 30/11/2026 | Pagina attiva; ultimo aggiornamento 17/03/2025, annualità/importi 2026 da verificare |
| Bonus idrico 2026 | Codognè | Verifica requisiti, documenti, scadenza e modalità | https://www.comune.codogne.tv.it/novita/agevolazioni-economiche-per-la-spesa-del-servizio-idrico-integrato-per-gli-utenti-domestici-in-disagio-economico-anno-2026/ | 30/11/2026 | Termine 30/11; pagina indica consegna personale; PDF principale non acquisito; delega solo per consegna tramite incaricato; uffici annunciati chiusi il 30/11 |
| Bonus rifiuti 2026 | Codognè | Verifica requisiti e scadenza | https://www.comune.codogne.tv.it/novita/agevolazioni-economiche-per-il-servizio-di-gestione-dei-rifiuti-anno-2026/ | 30/11/2026 | Procedura comunale scaduta il 15/11/2026 |
| Borse di studio comunali 2025/2026 | Codognè | Verifica importi, requisiti e scadenza | https://www.comune.codogne.tv.it/novita/borse-di-studio-comunali-per-merito-anno-scolastico-2025-2026/ | 30/11/2026 | 125/250 euro; pagina dettaglio 31/10, homepage 09/11; entrambe le date trascorse |
| Obiettivo istruzione 2026/2027 | Codognè | Rilevazione misura dall'indice notizie | https://www.comune.codogne.tv.it/novita/ | 30/11/2026 | Indice elenca il contributo per famiglie residenti con studenti in prima media; dettaglio, importo e scadenza non recuperati |
| Carta Dedicata a Te 2026–2027 | Nazionale / Codognè | Verifica misura nazionale e pubblicazione elenco comunale | https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.09.carta-dedicata-a-te-modalit-operative-per-il-2026-2027.html | 30/11/2026 | 500 euro per ciascuna annualità 2026 e 2027; elenco locale pubblicato 05/11; misura nazionale, nessuna domanda
| Misure regionali | ATS VEN_07 | Verifica quota DGR 1266 e perimetro DGR 1421 | https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=595534 | 30/11/2026 | Quota ATS documentata; avviso operativo locale 2026 non reperito |
| Ticket | ULSS 2 / Codognè | Verifica C01/C02, L01–L04 e Casa della Comunità | https://www.aulss2.veneto.it/Casa-della-Comunita-di-Codogne | 30/11/2026 | Pagine ULSS 2 con 403; non provato che PUA/CUP rilasci esenzioni |
| Associazioni | Codognè | Ricognizione elenco comunale | https://www.comune.codogne.tv.it/associazioni/ | 30/11/2026 | 34 voci elencate; attività/contatti individuali non verificati |
| Destinatario Comune | Codognè | Verifica email ordinaria e PEC | https://www.comune.codogne.tv.it/amministrazione/unita_organizzativa/demografici-sociale/ | 30/11/2026 | Email generale pubblicata; non inserita perché `destinatari.ts` è già modificato dalla PR #423 |

## Rimozioni

Nessuna.

## Controlli

- `controlla-dati.js --confronta origin/main`: eseguito in GitHub Actions #46493653553; job **success**.
- `controlla-dati.js --classifica origin/main`: eseguito nella stessa CI; job **success**. I soli file aggiunti da questa ricognizione sono in `docs/` (classe A attesa).
- `controlla-dati.js --max 25`: eseguito nella stessa CI; job **success**.
- Tentativi locali di `--confronta origin/main`, `--classifica origin/main` e senza opzioni: falliti con `MODULE_NOT_FOUND: /frontend/scripts/controlla-dati.js`; il container è in `/` e non contiene il checkout.
- PR #423: open/draft; ramo 117 ahead / 0 behind rispetto a `main`; 50 file complessivi.
- Anteprima Netlify applicativa precedente: deploy `6b0da092aa2403d764a2b7cc`, **ready**, commit `bf7d6eb0218dd16beb77da3f87dfcaebbe88a771`, https://deploy-preview-423--tutelappcomuni.netlify.app.
- Il deploy successivo sul commit documentale `1de8895` è stato annullato con «Canceled build due to no content change».
- Pagine e screenshot dell'anteprima non accessibili agli strumenti in questa esecuzione; controllo visivo dell'avviso UI #270 **non eseguito**.

## Cosa manca

1. **ATS VEN_07 / Codognè:** reperire l'avviso operativo 2026 collegato alla DGR 1266/2026 (criteri, destinatari, apertura, scadenze, modulistica) sul sito dell'Ambito o dei Comuni capofila.
2. **Agevolazione idrica 2026:** acquisire il PDF principale della domanda (web: «Cache miss»; download: fallito) e chiarire con fonte ufficiale se sia ammesso un canale diverso dalla consegna personale. La pagina generale del Protocollo comunale (aggiornata 14/10/2026) descrive la ricezione di corrispondenza via email/PEC/fax, ma non conferma che questa specifica domanda sia ammessa con tali canali. Il PDF di delega disciplina soltanto la consegna tramite incaricato; l'avviso del 18/11 annuncia la chiusura di tutti gli uffici il 30/11. Non affermare proroghe o canali remoti senza conferma.
3. **Tariffe:** acquisire il regolamento tariffario vigente per trasporto sociale, assistenza domiciliare e pasti a domicilio.
4. **Trasporto sociale:** riacquisire il testo completo della pagina comunale (timeout) e il regolamento per persone fragili.
5. **Telesoccorso/telecontrollo:** riacquisire la pagina di dettaglio (timeout) e verificare requisiti, costi e recapiti.
6. **ICD:** verificare la disponibilità e i criteri regionali 2026; la pagina comunale è aggiornata al 17/03/2025 e non specifica l'importo annuale.
7. **Esenzione ticket:** acquisire da ULSS 2 gli sportelli amministrativi competenti per C01/C02 e L01–L04 e verificare se la Casa della Comunità gestisce anche tali pratiche.
8. **Associazioni:** verificare contatti e attività delle realtà utili a persone con disabilità, anziani e caregiver; non dedurre servizi dalla sola categoria pubblicata.
9. **Archivio email/Drive:** Gmail e i due file Library consultati non restituiscono corrispondenze esatte per Codognè; la cartella Drive condivisa da Claude non è accessibile con i connettori presenti. Verificarla prima di inviare qualunque richiesta.
10. **UI #270:** verificare a vista in anteprima che ogni scheda non completa mostri l'avviso accessibile e ad alto contrasto.
11. **Istruzione 2026/2027:** recuperare la pagina di dettaglio del contributo «Obiettivo istruzione» e verificarne importo, requisiti, modalità e scadenza.
12. **Borse di studio 2025/2026:** chiarire la discordanza tra scadenza 31/10/2026 riportata nella pagina dettagliata e 09/11/2026 riportata nell'indice/homepage; la misura resta comunque scaduta al 30/11.

Codognè resta **solo anagrafica**: non esiste una scheda dedicata, non è stata eseguita `segna-scheda.js --scrivi`, e la ricerca documentale non vale come completamento.

## Mail da inviare (bozza non inviata)

**Oggetto:** Richiesta di chiarimenti su servizi sociali e misure 2026 – Comune di Codognè

Buongiorno,

grazie di cuore per le informazioni pubblicate sul sito comunale: sono molto utili per i cittadini e le stiamo verificando per inserirle in TutelApp con la vostra fonte.

Avremmo bisogno di alcuni chiarimenti per evitare di riportare indicazioni incomplete:

1. Per l'agevolazione idrica 2026, la pagina comunale indica la consegna personale e collega anche un modulo di delega; il PDF principale della domanda non è stato acquisito. Poiché il 30 novembre gli uffici risultano chiusi per la festa patronale, è stato previsto un canale alternativo o una proroga per le domande?
2. È già disponibile l'avviso operativo 2026 dell'ATS VEN_07 per le misure regionali a favore delle famiglie fragili? In caso affermativo, quali sono i requisiti, i destinatari, le modalità e le scadenze?
3. Potete confermare le tariffe aggiornate e le modalità di accesso per trasporto sociale, assistenza domiciliare e pasti a domicilio?
4. La Casa della Comunità di Codognè gestisce anche le pratiche di esenzione ticket per invalidità o tali pratiche fanno capo ad altri sportelli ULSS 2?
5. Sono confermati per il 2026 il servizio di telesoccorso/telecontrollo e i centri di sollievo negli orari pubblicati?

Le inseriremo in TutelApp indicando la vostra risposta come fonte. Se qualcosa cambia o notate un'imprecisione, ci scriva e correggiamo subito.

Trovi gli indirizzi nella firma.

Cordiali saluti

Dott.ssa Ilaria Baudone
Fondatrice di TutelApp

**Stato bozza:** non inviata. Prima di ogni invio consultare la cartella Drive condivisa da Claude per evitare duplicazioni e attendere autorizzazione specifica dell'utente.

## Conteggio reale del lotto PR #423 dopo questa ricognizione

| Stato | Comuni |
|---|---:|
| Schede complete | 0 |
| Schede parziali | 3 — Belluno, Conegliano, Vittorio Veneto |
| Solo anagrafica | 7 — Susegana, San Vendemiano, Pieve di Soligo, Godega di Sant'Urbano, Farra di Soligo, Santa Lucia di Piave, Codognè |
| Comuni integralmente chiusi in attesa di riscontro | 0 |

Le richieste ufficiali già inviate e senza risposta restano limitate a Belluno, Conegliano e Susegana; non si estendono all'intera scheda. Nessuna richiesta inviata per Codognè.

Comuni completati oggi: **0/20**. Una ricognizione e due documenti non costituiscono completamento di un Comune.
