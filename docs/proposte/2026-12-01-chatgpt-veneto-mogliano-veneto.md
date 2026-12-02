# Mogliano Veneto (TV) — ricognizione documentale per la futura scheda

- Data della verifica: 01/12/2026
- Autore: ChatGPT
- Codice ISTAT: 026043
- Slug: `mogliano-veneto`
- Ambito: ATS VEN_09 — Treviso
- Distretto sanitario: ULSS 2, Treviso Sud
- Stato: **solo anagrafica su main; dossier documentale parziale**
- Ramo: `dati/2026-12-01-chatgpt-veneto-mogliano`
- PR: non aperta. La PR Veneto #423 è ancora draft e occupa lo slot operativo; questa ricognizione resta separata e non modifica i suoi file.

## 1. Identificazione e stato della scheda

Il record ISTAT su `main` è:

`["026043","Mogliano Veneto","TV","Veneto",45.5613,12.2377,"mogliano-veneto",0]`

Il flag finale è `0`; il file `frontend/src/config/comuni/demo/mogliano-veneto.ts` non è presente e lo slug non compare in `frontend/src/config/comuni/demo/index.ts`. Mogliano non è quindi una scheda comunale selezionabile completa: questa proposta non cambia tale stato.

La Regione Veneto include Mogliano Veneto nell'**Ambito Sociale VEN_09 — Treviso**, con Comune capofila Treviso (Decreto regionale n. 20219 del 20/10/2026, Allegato A, pag. 36). L'ATS comprende 37 Comuni; il portale Sportello Famiglia Treviso è presentato dal Comune di Treviso come portale dell'ATS VEN_09.

Fonti:
- Regione Veneto, Decreto n. 20219/2026, Allegato A, pag. 36: https://burv-be.regione.veneto.it/api/PublicAtti/594404/DownloadAttachmentAtto/ALLEGATO%20A.PDF#page=36
- Comune di Treviso, Tavolo per la Famiglia e i Minori, presentazione del portale ATS: https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=63e4efce1b0b0c0088edc4f9#page=3
- Sportello Famiglia Treviso, elenco dei servizi del Comune di Mogliano: https://www.sportellofamiglia.tv.it/comune/mogliano-veneto/?directory_type=general&view=map

## 2. Servizi sociali comunali

La scheda del portale ATS descrive il Servizio Sociale di Base come punto di accesso per orientamento, consulenze e prestazioni, con possibilità di contributi economici inseriti in un progetto individuale. Elenca:
- assistenza domiciliare;
- trasporto sociale;
- impegnativa di cura domiciliare (ICD);
- telesoccorso e telecontrollo;
- contributi per l'integrazione delle rette di ricovero;
- centro ricreativo culturale anziani;
- interventi di sostegno economico e orientamento.

Recapiti pubblicati dal portale ATS:
- primo contatto con le assistenti sociali: 041 5930699;
- email: assistenza.sociale@comunemoglianoveneto.it;
- orari indicati: lunedì 8:30–10:30, martedì 14:30–16:30, giovedì 8:30–10:30;
- Settore Politiche sociali / ufficio amministrativo: 041 5930600, 041 5930609, 041 5930615; politiche.sociali@comunemoglianoveneto.it;
- PEC riportata: protocollo.comune.mogliano-veneto.tv@pecveneto.it.

La pagina ATS non espone una data di ultimo aggiornamento: recapiti e orari vanno ricontrollati sul sito comunale prima dell'inserimento in app. Non sono pubblicati importi o criteri aggiornati per contributi economici, SAD, trasporto sociale, ICD e integrazione rette; non ricavare requisiti dai regolamenti storici.

Fonti:
- Sportello Famiglia Treviso, Servizi Sociali Comune di Mogliano Veneto (consultato 01/12/2026): https://www.sportellofamiglia.tv.it/servizio/servizi-sociali-comune-di-mogliano-veneto/
- Comune di Treviso, verbale del Tavolo per la Famiglia e i Minori: https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=63e4efce1b0b0c0088edc4f9#page=3

## 3. Misure nazionali, regionali e comunali

### 3.1 Carta “Dedicata a Te” 2026–2027

**Misura nazionale con attuazione locale verificata.** Il Comune ha pubblicato la lista consolidata dei beneficiari 2026, consultabile tramite il protocollo DSU/ISEE. Non sono stati copiati nel repository identificativi, numeri di protocollo o dati dei beneficiari.

La misura prevede:
- 500 euro per l'annualità 2026 e 500 euro per l'annualità 2027;
- individuazione automatica da parte di INPS, senza domanda del cittadino;
- ISEE ordinario non superiore a 15.000 euro e iscrizione anagrafica di tutti i componenti;
- selezione secondo le priorità del decreto e numero di carte assegnato al Comune;
- almeno un acquisto entro il **16/12/2026** per non perdere la quota 2026;
- seconda ricarica prevista da aprile 2027.

La pubblicazione comunale della lista non autorizza a riprodurre i codici DSU nell'app o in questo repository.

Fonti:
- INPS, modalità operative 2026–2027, pubblicazione 24/09/2026: https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.09.carta-dedicata-a-te-modalit-operative-per-il-2026-2027.html
- Comune di Mogliano Veneto, lista consolidata Carta Dedicata a Te 2026 (consultata 01/12/2026; contiene identificativi DSU, non riprodotti): https://www.comune.moglianoveneto.tv.it/myportal/C_F269/api/content/download?id=6ae9fc5c41d836008b122252

### 3.2 Famiglie fragili — DGR 1266/2026

La DGR 1266 del 30/10/2026 assegna all'ATS VEN_09 una quota complessiva di **350.247,89 euro**. È una dotazione dell'Ambito, non un importo individuale né una garanzia di contributo per ogni famiglia. Le linee riguardano famiglie con figli minori rimasti orfani, famiglie monoparentali/genitori separati o divorziati e famiglie numerose.

Al 01/12/2026, nelle fonti comunali di Mogliano e Treviso consultate non è stato individuato un avviso operativo 2026 con domanda, documenti, graduatoria e scadenza. La misura resta da monitorare; non inserirla come domanda aperta.

Fonti:
- Regione Veneto, DGR 1266/2026: https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=595534
- Regione Veneto, Allegato B — riparto ATS, pagine 1–3: https://burv-be.regione.veneto.it/api/PublicAtti/595534/DownloadAttachmentAtto/Dgr_1266_26_AllegatoB.pdf#page=1

### 3.3 Contributo 2026 per famiglie numerose — DGR 1421/2026

Mogliano appartiene a VEN_09, uno dei cinque Ambiti ammessi alla sperimentazione. La DGR prevede 50 quote da 500 euro per VEN_09 (dotazione massima 25.000 euro per l'Ambito), per nuclei con parto trigemellare o almeno quattro figli, ISEE non superiore a 40.000 euro e ulteriori criteri dell'art. 13 delle linee regionali. La graduatoria e la disponibilità effettiva delle quote restano determinanti. Il contributo non è cumulabile con i contributi economici riconosciuti per il 2026 ai sensi della DGR 1266.

Al 01/12/2026 non è stato individuato un avviso operativo dell'ATS VEN_09. Non presentare i 500 euro come già richiedibili.

Fonte:
- Regione Veneto, DGR 1421/2026, BUR n. 169 del 27/11/2026: https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=597705

### 3.4 Voucher prima infanzia 2026–2027 — DGR 830/2026

La Regione ha disposto la prosecuzione del Fattore Famiglia per i servizi educativi 0–3 anni nell'anno educativo 01/09/2026–31/08/2027. La DGR demanda alla struttura regionale la definizione delle modalità operative e delle graduatorie: l'atto non fornisce ancora un importo individuale, una finestra di domanda o un modulo locale per Mogliano. Non riutilizzare automaticamente importi e scadenze del voucher 2025.

Fonte:
- Regione Veneto, DGR 830 del 28/07/2026, BUR n. 109 dell'11/08/2026: https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=589548

### 3.5 Misure comunali e scolastiche

| Misura | Informazioni documentate | Stato al 01/12/2026 |
|---|---|---|
| Trasporto scolastico | Tariffa ordinaria annua 200 euro; esonero per alunni con disabilità certificata ULSS ai sensi L. 104/92 e ISEE inferiore a 25.000 euro; tariffa agevolata 60 euro se ISEE pari o superiore a 25.000 euro; quota mensile 35 euro per periodi da 1 a 5 mesi. Bando annuale 1–30 giugno. | Servizio indicato attivo; finestra 2026 trascorsa. Prossima apertura non ancora documentata. |
| Rimborso nidi convenzionati | Rimborso del contributo fisso di iscrizione di 130 euro per Nido Lilliput e Centro Infanzia Brucomela; bambini 3–36 mesi; domanda 1 aprile–30 giugno, liquidazione luglio–agosto. | Servizio indicato attivo; finestra 2026 trascorsa. |
| Diritto allo studio | Contributi per assistenza e refezione scolastica; richiesta con ISEE in corso di validità. Bando annuale 1–30 settembre. | Finestra 2026 trascorsa; pagina non espone una soglia ISEE unica. |
| Borsa di studio maturandi 2025/2026 | Premio di merito per residenti con diploma almeno 100/100; domanda 03/08–30/09/2026. | Chiusa. |
| Sport per tutti 2025/2026 | Contributo per figli 5–18 anni iscritti a società sportive aderenti; domanda entro 27/10/2025. | Edizione 2025/2026 chiusa; nessun avviso 2026/2027 individuato. |
| Contributo TARI | Individuata la DGC n. 269 del 16/10/2024 per rimborso TARI a persone in grave disagio economico. | Atto riferito al 2024; non riutilizzare come misura 2026. |

Fonti:
- Comune, Trasporto scolastico, ultimo aggiornamento 11/05/2026: https://serviziscolastici.comune.moglianoveneto.tv.it/servizi/dettaglio/Trasporto-scolastico-00001/
- Comune, Nidi d'infanzia convenzionati, ultimo aggiornamento 13/04/2026: https://serviziscolastici.comune.moglianoveneto.tv.it/servizi/dettaglio/Nidi-dinfanzia-convenzionati/
- Comune, Sostegno economico alle famiglie, ultimo aggiornamento 05/08/2026: https://serviziscolastici.comune.moglianoveneto.tv.it/servizi/dettaglio/Sostegno-economico-alle-famiglie/
- Comune, Sport per tutti, ultimo aggiornamento 02/12/2025: https://serviziscolastici.comune.moglianoveneto.tv.it/servizi/dettaglio/Sport-per-tutti/
- Comune, DGC n. 269/2024, contributo TARI: https://www.comune.moglianoveneto.tv.it/myportal/C_F269/api/content/download?id=67221d17154e98008d8c5b26#page=5

Non è stato individuato un ulteriore bando comunale 2026 di contributo economico generale specifico per disabilità o non autosufficienza. La frase non significa che altri aiuti non esistano: i servizi e le misure sopra elencati restano distinti e vanno mantenuti.

## 4. Esenzione ticket e servizi ULSS 2

Mogliano ricade nel Distretto Treviso Sud. L'ULSS 2 elenca a Mogliano uno sportello amministrativo in **Via XXIV Maggio 33**, telefono **041 5988211**, email **sportellotvsud@aulss2.veneto.it**. La pagina, aggiornata il 27/05/2026, indica la registrazione delle esenzioni per patologia e reddito e gli altri servizi amministrativi distrettuali. Orari pubblicati: lunedì 8:30–13:00; martedì–venerdì 10:30–13:00.

Le procedure ULSS 2 per esenzione per invalidità civile (C01/C02) e per invalidità/infortunio sul lavoro (L01–L04) sono documentate nelle pagine aziendali aggiornate il 03/02/2026. Non estendere i codici ad altre condizioni senza fonte.

Fonti:
- ULSS 2, Sportelli Amministrativi Distretto Treviso Sud: https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Treviso-Sud
- ULSS 2, esenzione per invalidità civile: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-civile
- ULSS 2, esenzione per invalidità e infortunio sul lavoro: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-e-infortunio-sul-lavoro

Ulteriori servizi ULSS 2 presenti a Mogliano nei repertori aziendali includono il Centro di Salute Mentale. La rete ULSS 2 dei Centri Sollievo è stata ampliata a 55 centri nel 2026, ma la fonte consultata non individua quale sede sia utilizzabile specificamente da Mogliano: non assegnare un centro locale senza verifica.

Fonti:
- ULSS 2, Centro di Salute Mentale Treviso Sud: https://www.aulss2.veneto.it/CSM-Centro-di-Salute-Mentale-Treviso-Sud
- ULSS 2, rete Centri Sollievo, notizia 05/05/2026: https://www.aulss2.veneto.it/Centri-Sollievo-rete-che-cresce-pi-servizi-e-supporto

## 5. Associazioni e attività ricreative

Il Comune, in un comunicato del 07/03/2026, dichiara nove Associazioni di Quartiere e Frazione attive: Campocroce, Zerman, Bonisiolo, Marocco, Ovest-Ghetto, Est, Centro nord, Centro sud e Mazzocco. Otto direttivi erano in rinnovo nel 2026; il comunicato non riporta recapiti individuali.

Il portale ATS elenca anche il Gruppo Mogliano Veneto 1 – Scout AGESCI e attività ricreative/sportive, ma non tutte le schede riportano data, calendario o recapiti aggiornati. Non inserire un'associazione come aderente a TutelApp e non pubblicare recapiti non verificati.

Fonti:
- Comune di Mogliano Veneto, comunicato stampa 07/03/2026: https://www.comune.moglianoveneto.tv.it/myportal/C_F269/api/content/download?id=69ba8dda112889008d0d245f#page=1
- Sportello Famiglia Treviso, elenco dei servizi e delle attività territoriali: https://www.sportellofamiglia.tv.it/servizi/

## 6. Destinatario “Scrivi al tuo Comune”

Il portale servizi del Comune riporta:
- email ordinaria generica: **protocollo@comunemoglianoveneto.it**;
- PEC: protocollo.comune.mogliano-veneto.tv@pecveneto.it;
- centralino: 041 593 0111;
- sede: Piazza Caduti 8, 31021 Mogliano Veneto (TV).

Per il campo “Scrivi al tuo Comune” usare l'email ordinaria generica, con fonte e data di controllo 01/12/2026. La PEC non sostituisce il recapito ordinario.

Fonte:
- Comune di Mogliano Veneto, portale servizi scolastici, contatti del Comune: https://serviziscolastici.comune.moglianoveneto.tv.it/home/

## 7. Stato e lacune — issue #270

**Stato: dossier parziale; Comune solo anagrafico su main. Non completo.**

Verificato documentalmente:
- ATS VEN_09 e Comune capofila;
- recapito generico “Scrivi al tuo Comune”;
- Carta Dedicata a Te 2026–2027 e lista locale pubblicata;
- misure comunali scolastiche sopra elencate;
- dotazioni regionali DGR 1266 e DGR 1421 per VEN_09;
- sportello amministrativo ULSS 2 Treviso Sud e pagine aziendali sulle esenzioni.

Da completare prima di creare la scheda:
1. confermare sul sito comunale recapiti e orari aggiornati dei Servizi Sociali; il portale ATS non mostra la data di aggiornamento;
2. reperire l'avviso operativo 2026 dell'ATS VEN_09 per DGR 1266 e DGR 1421, con modulo, documenti, date e graduatoria;
3. reperire l'avviso operativo 2026/2027 del voucher Fattore Famiglia;
4. verificare criteri e tariffe aggiornati per SAD, trasporto sociale, ICD, telesoccorso e integrazione rette;
5. identificare un Centro Sollievo effettivamente accessibile ai residenti di Mogliano;
6. verificare elenco e recapiti aggiornati delle associazioni sportive, ricreative e di volontariato;
7. verificare eventuali misure comunali 2026 ulteriori, inclusi TARI e contributi economici, senza inferire l'assenza da pagine vuote.

Prima di qualsiasi richiesta agli uffici va consultato l'archivio Drive/Gmail classificato, per evitare duplicazioni. **Nessuna email è stata inviata e nessuna richiesta è stata dichiarata pendente**: non usare “CHIUSO – IN ATTESA DI RISCONTRO”.

Quando sarà possibile creare la scheda, l'avviso visibile e accessibile previsto dalla issue #270 dovrà comparire per il Comune parziale. Nessuna modifica UI è proposta in questo intervento.


## Aggiornamento integrativo 02/12/2026 — contatti, ULSS 2 e servizi domiciliari

### Servizi sociali: contatti in conflitto, nessun aggiornamento applicativo

- La scheda del portale istituzionale dello Sportello Famiglia dell'ATS Treviso (37 Comuni) indica il Servizio Sociale di Base del Comune, gli interventi economici su progetto individuale e il primo contatto telefonico 041/5930699, con `assistenza.sociale@comunemoglianoveneto.it`; per l'ufficio amministrativo indica 041 5930600/609/615 e `politiche.sociali@comunemoglianoveneto.it`. La pagina non espone una data di ultimo aggiornamento: https://www.sportellofamiglia.tv.it/servizio/servizi-sociali-comune-di-mogliano-veneto/ (consultata 02/12/2026).
- Un avviso ufficiale del Comune, Prot. 20806/2024 del 07/06/2024, conferma Ufficio Servizi Sociali in Via Terraglio 3, telefono 041-5930600, `politiche.sociali@comunemoglianoveneto.it`, PEC comunale e orario lunedì-giovedì 10:00-12:30: https://www.comunemoglianoveneto.it/myportal/C_F269/api/content/download?id=6662da293239e6008d217fb3#page=1 (consultato 02/12/2026).
- La fonte comunale è però del 2024 e la pagina ATS non indica la data di aggiornamento. Il recapito per il primo contatto e la sua attualità nel 2026 restano da confermare; non sostituire i recapiti nell'app in questa fase.

### Servizi sanitari e domiciliari

- La directory ufficiale AULSS 2 elenca un Servizio Disabilità a Mogliano Veneto, Via Scesa 42, telefono 041 5988621, email `segdirpolodisa@aulss2.veneto.it`: https://www.aulss2.veneto.it/Disabilit-Treviso-Sud (consultata 02/12/2026). La pagina non mostra una data di aggiornamento visibile; registrare il contatto come pista istituzionale, non inserirlo in app finché non è verificata la funzione dello sportello e l'attualità del recapito.
- La pagina AULSS 2 degli sportelli amministrativi del Distretto Treviso Sud indica per Mogliano Veneto la sede di Via XXIV Maggio 33, telefono 041 5988211 e `sportellotvsud@aulss2.veneto.it`, con orari di accesso; ultimo aggiornamento indicato 27/05/2026. L'apertura diretta della pagina ha restituito 403 in questa verifica; il contenuto è visibile nell'indice ufficiale: https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Treviso-Sud (consultato 02/12/2026).
- La pagina ufficiale ISRAA/EnEA dichiara che il SAD è gestito anche per Mogliano, nell'ambito di un servizio rivolto alla popolazione anziana, e rinvia per informazioni all'Ufficio Servizi Sociali del Comune di residenza: https://www.eneatreviso.it/ae03223/zf/index.php/servizi-aggiuntivi/index/index/idtesto/34 (consultato 02/12/2026). Non sono pubblicati in questa pagina requisiti, tariffe, ISEE, disponibilità o modulistica: non dedurli.
- Il PDF comunale intitolato al regolamento per assistenza domiciliare e trasporto sociale contiene una riga di approvazione incompleta (numero e data della delibera non compilati): https://www.comunemoglianoveneto.it/myportal/C_F269/api/content/download?id=6597c4998badff0089edf93a (consultato 02/12/2026). Non prova l'approvazione né la vigenza del regolamento; non usare il testo per requisiti, tariffe o criteri.

### Bonus e associazioni

- Nessun nuovo bando comunale 2026 o requisito aggiornato è stato confermato in questa sessione. Restano valide le cautele già annotate: non trasformare la mancata individuazione in una dichiarazione di inesistenza e non pubblicare sezioni vuote come assenza di aiuti.
- Non è emerso un elenco comunale aggiornato 2026 delle associazioni sportive, ricreative e di volontariato con contatti verificati; il punto resta aperto.

### Corrispondenza già inviata: solo presentazione, non richiesta dati

- In Gmail risultano due messaggi di presentazione: 29/11/2026 al recapito di settore con dominio `comune.mogliano-veneto.tv.it`; il server ha restituito due notifiche di ritardo SMTP 550 e il tentativo di consegna è ancora previsto fino al 02/12/2026 alle 12:55 CET. Non è arrivata una notifica finale di mancata consegna al momento del controllo.
- Il 01/12/2026 è stato inviato un messaggio al front office chiedendo di inoltrare la presentazione all'Ufficio Servizi Sociali. In Gmail non risultano risposte.
- I due messaggi chiedono un colloquio o l'inoltro della presentazione: non contengono una richiesta puntuale di dati o conferma di servizi. **Non** classificare quindi il Comune come `CHIUSO – IN ATTESA DI RISCONTRO` ai sensi dell'issue #262. Nessun nuovo messaggio è stato inviato in questa sessione.
- La verifica dell'archivio classificato su Google Drive non è stata eseguita: in questa sessione non è esposto un connettore Google Drive; la ricerca nella Library di ChatGPT non ha restituito l'archivio e non è sostitutiva di Drive. Prima di un'eventuale richiesta informativa, controllare l'archivio Drive con accesso appropriato.

### Stato aggiornato

Mogliano Veneto resta **parzialmente verificato**. Nessuna scheda applicativa è stata creata o completata; nessun bonus è stato dichiarato inesistente; nessun recapito dubbio è stato inserito nell'app. Prossimo passo: verificare con accesso all'archivio Drive se esistono richieste/risposte precedenti; poi ottenere conferma aggiornata dei contatti sociali, del servizio Disabilità AULSS 2, dei criteri SAD/trasporto e dell'elenco associazioni.


## Correzione e integrazione 02/12/2026 — directory AULSS 2 e recapito generale

- La pagina ufficiale AULSS 2 «Disabilità – Treviso Sud» **riporta** un ultimo aggiornamento del 21/11/2023 (non è priva di data). Elenca il Servizio Disabilità Mogliano Veneto in Via Scesa 42, segreteria 041 5988621, `segdirpolodisa@aulss2.veneto.it`; distingue la segreteria distrettuale 041 5998129 in Via Torni 51. La pagina è quindi una fonte istituzionale, ma il dato è datato 2023 e va riconfermato prima di pubblicare il contatto come attuale: https://www.aulss2.veneto.it/Disabilit-Treviso-Sud (consultata 02/12/2026).
- La pagina AULSS 2 «Sportelli Amministrativi di Distretto – Treviso Sud», ultimo aggiornamento 27/05/2026, conferma lo sportello di Mogliano in Via XXIV Maggio 33, 041 5988211, `sportellotvsud@aulss2.veneto.it`, e indica tra le pratiche la registrazione delle esenzioni per patologia/reddito. Non estendere questo dato a categorie di esenzione non specificate nella pagina: https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Treviso-Sud (consultata 02/12/2026; apertura diretta 403, contenuto ufficiale restituito dall'indice).
- La pagina istituzionale online del Comune conferma il recapito generale `protocollo@comunemoglianoveneto.it`, centralino 041 5930111 e PEC `protocollo.comune.mogliano-veneto.tv@pecveneto.it`: https://pagopa.comune.moglianoveneto.tv.it/it (consultata 02/12/2026). Il recapito generico è idoneo come candidato per «Scrivi al tuo Comune»; non è stato inserito perché `destinatari.ts` è occupato dalla PR #423 e non va modificato in questa sessione.
- Correzione corrispondenza: l'indirizzo di settore usato nel messaggio del 29/11 aveva il dominio precedente `comune.mogliano-veneto.tv.it`, mentre la fonte comunale 2024 e la directory ATS riportano il dominio `comunemoglianoveneto.it`. Il messaggio al front office del 01/12 chiedeva soltanto di inoltrare la presentazione. Nessuna richiesta puntuale di dati è stata inviata e nessun nuovo messaggio è stato spedito.


## Aggiornamento integrativo 02/12/2026 — rete sportiva e associativa

- La fonte comunale più recente individuata è l'elenco delle associazioni aderenti al progetto «Sport per tutti 2024/25», pubblicato dal Comune: https://www.comunemoglianoveneto.it/myportal/C_F269/api/content/download?id=670cdc25d6e0d8008bc9e0c0 (consultato 02/12/2026). Elenca 20 realtà sportive: A.S. Zerman, Academy Skating Mogliano, Atletica Mogliano, C.S. Marocco, Club Il Cavallo, Club Ippico Condulmer, D.N.A., Extradry Ultimate Frisbee, F.C. Union Pro 1928, G.S. Campocroce, Indaco, Karate 2001, Mogliano Veneto Rugby Juniores, Mogliano Veneto Rugby SSDRL, Polisportiva Mogliano, Ranch, Ren Bu Kan Karate, Scherma Mogliano, Tennis Club Mogliano e Top Sport.
- Il documento è riferito al progetto 2024/25: non è un censimento completo delle associazioni del Comune, non prova l'attività o l'adesione nel 2026/27 e non indica accessibilità, inclusione di persone con disabilità o disponibilità di accompagnamento. I nomi sono candidati storici da ricontrollare; non aggiungere ancora associazioni in app e non copiare recapiti non riconfermati.
- L'elenco comunale del progetto 2023/24 è stato aperto come confronto storico, ma non aggiunge una verifica corrente: https://www.comunemoglianoveneto.it/myportal/C_F269/api/content/download?id=65155a84c4013f0092a6e862 (consultato 02/12/2026).
- La pagina comunale «Iscrizione al servizio integrato di Comunicazione Istituzionale rivolto alle associazioni», aggiornata 06/05/2025, descrive una piattaforma per inviare comunicazioni alle associazioni che si registrano; non è un elenco pubblico delle associazioni: https://pagopa.comune.moglianoveneto.tv.it/it/page/411816 (consultato 02/12/2026).
- Il collegamento «Guida alle associazioni di volontariato sociale» presente nella scheda ATS non è stato recuperato: tentativo di apertura 02/12/2026 terminato con errore «Cache miss». Le ricerche sul sito comunale non hanno individuato un elenco volontariato aggiornato 2025/26 o 2026/27.

**Esito:** rete associativa ancora PARZIALE. L'elenco 2024/25 è utile per una futura verifica, ma non costituisce conferma sufficiente per inserire associazioni o dichiarare completa la scheda.
