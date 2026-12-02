# Veneto — ricognizione documentale di Mogliano Veneto

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-12-01-chatgpt-veneto-mogliano` / nessuna PR aperta
- Classe (da `--classifica origin/main`): A prevista (soli documenti); **classificazione non eseguita**
- Stato del Comune: solo anagrafica su main; dossier parziale, non completo

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| anagrafica ISTAT (sola lettura) | 026043 / mogliano-veneto | verifica record; nessuna modifica | repository `frontend/src/content/comuni-istat.json` su main | 01/12/2026 | presente, `ha_scheda=0` |
| proposta documentale | Mogliano Veneto | creazione dossier | vedi fonti elencate nella proposta | 01/12/2026 | parziale |
| servizi sociali | Servizio Sociale di Base | verifica descrizione, elenco servizi e recapiti ATS | https://www.sportellofamiglia.tv.it/servizio/servizi-sociali-comune-di-mogliano-veneto/ | 01/12/2026 | portale ATS; data ultimo aggiornamento non indicata |
| misure nazionali | Carta Dedicata a Te 2026–2027 | verifica regole INPS e lista locale; nessun identificativo copiato | https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.09.carta-dedicata-a-te-modalit-operative-per-il-2026-2027.html | 01/12/2026 | verificata |
| misure regionali | DGR 1266/2026 | verifica riparto ATS VEN_09 | https://burv-be.regione.veneto.it/api/PublicAtti/595534/DownloadAttachmentAtto/Dgr_1266_26_AllegatoB.pdf#page=1 | 01/12/2026 | 350.247,89 euro all'ATS; nessun importo individuale |
| misure regionali | DGR 1421/2026 | verifica ambito, criteri e quote | https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=597705 | 01/12/2026 | criteri regionali approvati; avviso locale non individuato |
| misure regionali | DGR 830/2026 | verifica annualità Fattore Famiglia 2026/27 | https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=589548 | 01/12/2026 | annualità approvata; procedura locale non individuata |
| misure comunali | trasporto scolastico | verifica agevolazioni per disabilità | https://serviziscolastici.comune.moglianoveneto.tv.it/servizi/dettaglio/Trasporto-scolastico-00001/ | 01/12/2026 | verificato; finestra annuale 1–30 giugno |
| misure comunali | rimborso nidi convenzionati | verifica importo e finestra | https://serviziscolastici.comune.moglianoveneto.tv.it/servizi/dettaglio/Nidi-dinfanzia-convenzionati/ | 01/12/2026 | verificato; finestra 2026 trascorsa |
| misure comunali | diritto allo studio / borsa maturandi | verifica requisiti e scadenze 2026 | https://serviziscolastici.comune.moglianoveneto.tv.it/servizi/dettaglio/Sostegno-economico-alle-famiglie/ | 01/12/2026 | finestra 2026 chiusa |
| misure comunali | Sport per tutti | verifica edizione 2025/26 | https://serviziscolastici.comune.moglianoveneto.tv.it/servizi/dettaglio/Sport-per-tutti/ | 01/12/2026 | chiusa il 27/10/2025 |
| misure comunali | TARI | verifica ultimo atto reperito | https://www.comune.moglianoveneto.tv.it/myportal/C_F269/api/content/download?id=67221d17154e98008d8c5b26#page=5 | 01/12/2026 | atto 2024, non attivo nel 2026 |
| esenzione ticket | sportello amministrativo ULSS 2 Treviso Sud | verifica sede locale e orari | https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Treviso-Sud | 01/12/2026 | pagina aggiornata 27/05/2026 |
| associazioni | Associazioni di Quartiere e Frazione | verifica numero e nomi | https://www.comune.moglianoveneto.tv.it/myportal/C_F269/api/content/download?id=69ba8dda112889008d0d245f#page=1 | 01/12/2026 | 9 associazioni citate; recapiti non pubblicati nel comunicato |
| destinatario | protocollo@comunemoglianoveneto.it | verifica recapito generico | https://serviziscolastici.comune.moglianoveneto.tv.it/home/ | 01/12/2026 | verificato |

## Rimozioni

Nessuna.

## Controlli

- `node frontend/scripts/controlla-dati.js --confronta origin/main`: non eseguito con successo; exit 1, `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'`.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: non eseguito con successo; stesso errore, exit 1.
- `node frontend/scripts/controlla-dati.js`: non eseguito con successo; stesso errore, exit 1.
- Node disponibile: v22.16.0. Il container parte da `/` e non contiene il checkout né il percorso `frontend/scripts/`.
- Tentativo di clone: `git clone --depth 1 https://github.com/appleila12-ai/demo-comuni-ok.git /tmp/demo-comuni-ok` fallito con exit 128: `Could not resolve host: github.com`.
- GitHub Actions sul ramo di questa proposta: nessun run, perché non è stata aperta una PR. L'ultimo run disponibile sul head della PR Veneto #423 (`b72f19543b7bf1cfc3d5602c0797729d86533263`) è il run [46645338268](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46645338268), concluso con success; non è un test di questo ramo.
- Anteprima Netlify di questo ramo: non disponibile, nessuna PR aperta. Nessuna verifica visiva UI #270.
- Nessuna scheda applicativa, file protetto, `bonus.ts`, `destinatari.ts`, `demo/index.ts`, anagrafica o script modificato.
- Nessuna email inviata, nessun merge, pubblicazione o deploy.

## Cosa manca

1. Confermare i recapiti sociali sul sito del Comune.
2. Ottenere l'avviso operativo ATS VEN_09 per DGR 1266 e DGR 1421.
3. Ottenere l'avviso locale per il voucher Fattore Famiglia 2026/27.
4. Verificare criteri e tariffe aggiornati per SAD, trasporto sociale, ICD, telesoccorso e integrazione rette.
5. Individuare il Centro Sollievo accessibile ai residenti di Mogliano.
6. Verificare associazioni sportive, ricreative e di volontariato con recapiti aggiornati.
7. Cercare eventuali misure comunali 2026 ulteriori e ricontrollare il TARI.
8. Prima di ogni richiesta agli uffici, consultare l'archivio Drive/Gmail classificato; nessuna richiesta è stata inviata in questa esecuzione.
9. Dopo la liberazione dello slot Veneto, valutare la creazione della scheda e l'inserimento in `demo/index.ts`, poi eseguire `segna-scheda.js --scrivi` nell'ambiente di repository. La scheda dovrà mostrare l'avviso accessibile della issue #270 finché incompleta.

## Stato issue #270

Mogliano Veneto resta **solo anagrafica su main** e il dossier è **parziale**. Non è completo e non è chiuso in attesa di riscontro. Una sezione vuota non viene interpretata come assenza di diritti o servizi.


## Addendum 02/12/2026 — nuovi riscontri e corrispondenza

| Ambito | Nuovo riscontro | Fonte / data | Esito per l'app |
|---|---|---|---|
| Servizi sociali | Portale ATS Treviso: Servizio Sociale di Base, contributi economici su progetto individuale; contatti 041/5930699 e `assistenza.sociale@comunemoglianoveneto.it`; ufficio amministrativo 041 5930600/609/615 e `politiche.sociali@comunemoglianoveneto.it`. Data aggiornamento non esposta. | https://www.sportellofamiglia.tv.it/servizio/servizi-sociali-comune-di-mogliano-veneto/ — 02/12/2026 | Contatto da verificare per attualità; non aggiornato in app. |
| Servizi sociali | Avviso comunale Prot. 20806/2024 del 07/06/2024: Via Terraglio 3, 041-5930600, `politiche.sociali@comunemoglianoveneto.it`, PEC e orari lunedì-giovedì 10:00-12:30. | https://www.comunemoglianoveneto.it/myportal/C_F269/api/content/download?id=6662da293239e6008d217fb3#page=1 — 07/06/2024; riletto 02/12/2026 | Fonte primaria ma non aggiornata al 2026; non risolve il conflitto con il portale ATS. |
| Disabilità | Directory AULSS 2: Servizio Disabilità Mogliano, Via Scesa 42, 041 5988621, `segdirpolodisa@aulss2.veneto.it`. | https://www.aulss2.veneto.it/Disabilit-Treviso-Sud — 02/12/2026 | Pagina senza data di aggiornamento visibile; pista istituzionale, non inserire ancora. |
| Ticket | Sportello amministrativo AULSS 2 Mogliano, Via XXIV Maggio 33, 041 5988211, `sportellotvsud@aulss2.veneto.it`; pagina aggiornata 27/05/2026. Apertura diretta 403. | https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Treviso-Sud — 27/05/2026; verificata 02/12/2026 | Riferimento territoriale; nessuna modifica applicativa. |
| Assistenza domiciliare | ISRAA/EnEA dichiara SAD anche a Mogliano per la popolazione anziana; rinvio ai Servizi Sociali del Comune. | https://www.eneatreviso.it/ae03223/zf/index.php/servizi-aggiuntivi/index/index/idtesto/34 — 02/12/2026 | Conferma solo il perimetro del servizio; non pubblicare requisiti, tariffe o disponibilità non presenti. |
| Regolamento SAD/trasporto | PDF comunale con riga di approvazione incompleta (numero e data della delibera assenti). | https://www.comunemoglianoveneto.it/myportal/C_F269/api/content/download?id=6597c4998badff0089edf93a — 02/12/2026 | Non prova vigenza; escluso come fonte per criteri e tariffe. |
| Corrispondenza | 29/11 messaggio di presentazione al recapito di settore con dominio precedente: notifiche SMTP 550 di ritardo, tentativi previsti fino al 02/12/2026 12:55 CET. 01/12 messaggio al front office per inoltro: inviato, nessuna risposta in Gmail. | Gmail TutelApp, verificato 02/12/2026 | Sono contatti di presentazione, non richieste puntuali di dati: non applicare `CHIUSO – IN ATTESA DI RISCONTRO`. Nessun nuovo invio. |
| Archivio Drive | Nessun connettore Google Drive disponibile in questa sessione; la ricerca Library non ha restituito l'archivio classificato. | Verifica strumenti 02/12/2026 | Archivio non verificato; non inviare richieste ulteriori prima del controllo Drive. |

**Stato:** Mogliano Veneto parziale; 0 Comuni completati in questa esecuzione. Nessuna modifica applicativa, nessun nuovo invio, nessuna pubblicazione. Il Comune non è chiuso in attesa di risposta perché non risulta una richiesta puntuale di dati effettivamente inviata.

**Prossimo passo:** accesso all'archivio Drive classificato; conferma dei recapiti 2026; verifica della funzione e attualità del Servizio Disabilità AULSS 2; acquisizione dell'atto approvativo vigente per SAD/trasporto; elenco istituzionale aggiornato delle associazioni locali.


## Correzione 02/12/2026 — AULSS 2 e «Scrivi al tuo Comune»

| Ambito | Precisazione | Fonte / data | Esito |
|---|---|---|---|
| Disabilità AULSS 2 | La pagina «Disabilità – Treviso Sud» mostra ultimo aggiornamento 21/11/2023 (non è senza data). Servizio Disabilità Mogliano: Via Scesa 42, 041 5988621, `segdirpolodisa@aulss2.veneto.it`; distinta la segreteria distrettuale 041 5998129, Via Torni 51. | https://www.aulss2.veneto.it/Disabilit-Treviso-Sud — consultata 02/12/2026 | Fonte ufficiale ma datata 2023; contatto non inserito senza riconferma. |
| Ticket AULSS 2 | Sportello Amministrativo Mogliano: Via XXIV Maggio 33, 041 5988211, `sportellotvsud@aulss2.veneto.it`; pagina aggiornata 27/05/2026. Tra le attività: registrazione esenzioni patologia/reddito. | https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Treviso-Sud — consultata 02/12/2026 | Riferimento aggiornato; non dedurre altre categorie di esenzione. Apertura diretta 403, contenuto ufficiale leggibile dal risultato indicizzato. |
| Destinatario Comune | Portale istituzionale: `protocollo@comunemoglianoveneto.it`, centralino 041 5930111, PEC comunale. | https://pagopa.comune.moglianoveneto.tv.it/it — consultata 02/12/2026 | Email generica ufficiale candidata per «Scrivi al tuo Comune»; non inserita perché `destinatari.ts` è occupato dalla PR #423. |

**Precisazione:** l'indirizzo usato nella mail del 29/11 appartiene al dominio precedente `comune.mogliano-veneto.tv.it`; il recapito generale attuale pubblicato dal Comune è sul dominio `comunemoglianoveneto.it`. Non è stata inviata una nuova email. La precedente indicazione «pagina AULSS 2 senza data visibile» è corretta: la pagina indica 21/11/2023, quindi il recapito è istituzionale ma datato e va riconfermato.


## Addendum 02/12/2026 — rete associativa

| Fonte | Risultato | Limite | Esito |
|---|---|---|---|
| Comune di Mogliano Veneto, «Sport per tutti 2024/25» | Elenco ufficiale di 20 associazioni sportive aderenti al progetto, con discipline e recapiti nel documento. | Annualità 2024/25; non è un elenco completo, non prova attività/adesione 2026/27 né accessibilità o inclusione. | Solo candidati storici; nessuna associazione inserita in app. https://www.comunemoglianoveneto.it/myportal/C_F269/api/content/download?id=670cdc25d6e0d8008bc9e0c0 |
| Comune di Mogliano Veneto, «Sport per tutti 2023/24» | Secondo elenco storico usato come confronto. | Annualità 2023/24; non conferma dati correnti. | Nessuna integrazione in app. https://www.comunemoglianoveneto.it/myportal/C_F269/api/content/download?id=65155a84c4013f0092a6e862 |
| Comune di Mogliano Veneto, piattaforma comunicazioni alle associazioni | Pagina aggiornata 06/05/2025: le associazioni possono iscriversi per ricevere comunicazioni comunali. | Non è un elenco pubblico delle associazioni. | Non basta per completare la rete associativa. https://pagopa.comune.moglianoveneto.tv.it/it/page/411816 |
| Guida alle associazioni di volontariato sociale | Collegamento dalla pagina ATS; apertura tentata 02/12/2026. | Errore «Cache miss»; ricerca sito comunale senza elenco 2025/26 o 2026/27. | Ostacolo registrato; volontariato ancora da verificare. |

**Stato rete associativa:** PARZIALE. Non sono stati aggiunti recapiti associativi in app; non sono state considerate confermate le adesioni o l'accessibilità.
