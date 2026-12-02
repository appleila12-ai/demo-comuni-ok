# Treviso — uffici sociali, ATS VEN 9 e Albo del Volontariato Singolo

- Data verifica: 02/12/2026
- Autore: ChatGPT
- Ramo: `dati/2026-12-02-chatgpt-veneto-treviso-servizi`
- PR: nessuna aperta; lo slot Veneto resta occupato dalla PR #423 (draft)
- Comune: Treviso (TV), slug `treviso`
- Stato su `main`: scheda parziale; questa ricognizione è documentale e non la rende completa.
- File applicativo interessato in futuro: `frontend/src/config/comuni/demo/treviso.ts` (già modificato dalla PR #423: non toccare finché la PR resta aperta).

## 1. Organizzazione dei servizi sociali e dell'ATS VEN 9

Il documento comunale **«Competenze e attribuzioni della struttura organizzativa del Comune di Treviso»**, denominato «competenze dei settori ottobre 2026», alle pagine 25–26 descrive in modo aggiornato le responsabilità del Settore Servizi Sociali, Scolastici e Politiche per lo Sport:

- **Servizio Sociale Professionale:** segretariato sociale, servizio sociale professionale, analisi dei bisogni, raccolta e istruttoria delle domande socio-assistenziali, progetti individuali, rapporti con volontariato, associazioni ed enti del Terzo settore, coordinamento del servizio domiciliare e valutazioni ICD.
- **Supporto amministrativo domiciliarità e residenzialità:** procedimenti per contributi alle famiglie (assegni di maternità, nuclei familiari numerosi e altri contributi), servizi di assistenza domiciliare, ricoveri e verifiche della capacità economica.
- **Ufficio Amministrativo Sociale Territoriale:** istruttorie e verifiche per domande ICD, rette per persone con disabilità e salute mentale, erogazioni economiche e assistenza domiciliare.
- **Servizio Ambito ATS VEN 9 e nuove progettualità:** responsabilità delle progettualità e dei finanziamenti assegnati a Treviso quale Comune capofila; supervisione e rendicontazione di progetti nazionali e regionali, con esempi espliciti RIA, Assegno di inclusione, contrasto alla povertà, famiglie fragili e Fattore Famiglia.
- **Servizio Sport:** rapporti con le associazioni sportive, assegnazione degli spazi, promozione delle attività e concessione di contributi alle associazioni sportive.

Fonte: Comune di Treviso, «Competenze e attribuzioni della struttura organizzativa del Comune di Treviso», pagine 25–26:
https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=6148af24c20eae0150dbcf69#page=25

Consultata il 02/12/2026. Il documento chiarisce le competenze degli uffici, ma non fornisce in queste pagine un nuovo recapito pubblico o un orario di sportello. Non sostituisce i recapiti già verificati nella scheda e nel registro del 30/11/2026.

## 2. Albo comunale del Volontariato Singolo

La pagina ufficiale del Comune descrive un servizio comunale di volontariato individuale, distinto dall'elenco delle associazioni:

- attività ammesse: accompagnamento e trasporto, piccole commissioni, assistenza alle persone, sostegno a iniziative culturali, sportive e ricreative, animazione per giovani e supporto ad altri servizi comunali;
- possono presentare domanda le persone maggiorenni residenti in un Comune italiano, in possesso dei requisiti indicati nella pagina;
- la pagina precisa che possono iscriversi anche persone con invalidità civile o disabilità, purché idonee a svolgere l'incarico;
- il Comune assegna un referente e sostiene la copertura assicurativa e infortunistica dell'attività;
- iscrizione tramite modulo online o domanda cartacea; la pagina indica anche le sedi comunali per la consegna;
- contatti pubblicati: 0422 658721, 0422 658337, 0422 658606; `voluntariosingolo@comune.treviso.it`.

Fonte: Comune di Treviso, «Albo del Volontariato Singolo»:
https://www2.comune.treviso.it/albovolontari/index.php

Consultata il 02/12/2026. La pagina non espone una data di ultimo aggiornamento: i recapiti sono quindi documentati come pubblicati al momento della consultazione, non come confermati da una risposta recente dell'ufficio.

**Proposta applicativa:** aggiungere un punto di supporto informativo con titolo «Albo del Volontariato Singolo», descrivendo le attività, la possibilità di candidatura delle persone con disabilità se idonee e il contatto pubblico. Non presentarlo come associazione, servizio di assistenza domiciliare o contributo economico.

Bozza del punto da valutare, da integrare chirurgicamente in `puntiSupporto` solo quando il file non sarà più occupato:

```ts
{
  icon: "people-outline",
  title: "Comune di Treviso · Albo del Volontariato Singolo",
  subtitle: "Per partecipare ad attività di aiuto alle persone, accompagnamento, trasporto, piccole commissioni e iniziative culturali, sportive e ricreative. Possono candidarsi anche persone con disabilità, se idonee all'incarico. Informazioni: 0422 658721 / 658337 / 658606 · voluntariosingolo@comune.treviso.it.",
  action: { type: "web", value: "https://www2.comune.treviso.it/albovolontari/index.php" },
},
```

## 3. Centri estivi e camp sportivi — evidenza storica 2026

L'avviso comunale prot. 104313 del 16/04/2026, approvato con determinazione n. 619 del 15/04/2026, ha disciplinato l'Albo degli enti gestori di centri estivi e camp sportivi per l'estate 2026. L'avviso richiedeva:

- accoglienza di minori con bisogni specifici, inclusi quelli con disabilità;
- per i minori con disabilità grave ai sensi dell'art. 3, comma 3, L. 104/1992, accoglienza previa azione concordata con il Servizio Età Evolutiva ULSS 2;
- sedi prive di barriere architettoniche;
- per i residenti a Treviso con ISEE non superiore a 7.000 euro, possibilità di frequenza gratuita fino a tre settimane, con contributo comunale versato direttamente al gestore;
- tariffe settimanali massime differenziate in base alla durata e alla presenza del servizio mensa.

L'avviso dichiara che l'Albo ha validità annuale per l'estate 2026 e fissava al 04/05/2026 il termine per le domande. **La misura è storica e conclusa: non va mostrata come aperta, non prova l'esistenza di un contributo attivo per l'estate 2027 e non va inserita come bonus attuale.** È utile come precedente istituzionale per ricontrollare la nuova edizione quando sarà pubblicata.

Fonte: Comune di Treviso, avviso pubblico «Albo enti gestori di centri estivi e camp sportivi – estate 2026», prot. 104313 del 16/04/2026:
https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=69e0c77e20c417008bd2015e#page=1

Consultato il 02/12/2026.

## 4. Coordinamento con le verifiche già presenti

- La PR #423 contiene già modifiche alla scheda `treviso.ts`, alla scheda di Conegliano, Vittorio Veneto e al file condiviso `destinatari.ts`. Non modificare questi file mentre la PR è aperta.
- Il registro `docs/registro/2026-11-30-chatgpt-veneto-treviso-ulss2-sportello.md` documenta lo sportello ULSS 2 Treviso Sud, il contatto sociale, il destinatario URP già presente e la ricerca sui bonus comunali.
- Le misure regionali DGR 1266/2026 e DGR 1421/2026 per ATS VEN_09 sono già trattate nei documenti regionali della PR #423 e nel dossier Mogliano. Non duplicare gli importi d'Ambito come contributi individuali.
- La richiesta del 06/11/2026 a `sociale@comune.treviso.it`, oggetto «Verifica dei dati del Comune di Treviso su TutelApp», è presente in Gmail (thread `1a1ac85b8444ca44`). Il thread contiene il messaggio inviato e nessuna risposta; non è stato inviato alcun nuovo messaggio il 02/12. L'attesa riguarda soltanto i quattro quesiti della richiesta, non rende completa la scheda.
- La ricerca dell'elenco comunale delle associazioni con recapiti aggiornati non è conclusa. L'Albo del Volontariato Singolo non è un elenco di associazioni e non colma questa lacuna.

## 5. Stato e limiti

- Nuova evidenza comunale verificata: organizzazione dei servizi sociali e ATS VEN 9, Albo del Volontariato Singolo e precedente inclusivo dei centri estivi 2026.
- Modifiche applicative: nessuna.
- Comuni completati: 0.
- Treviso: resta PARZIALE.
- Nessun Comune chiuso integralmente in attesa di riscontro.
- Nessuna email inviata, nessuna pubblicazione, nessun merge o deploy.


## 6. Orientamento ULSS 2 e recapito per la disabilità — nuova verifica

La pagina ufficiale **Contatti AULSS 2** indica un riferimento aggiornato per orientamento sui servizi sanitari e socio-sanitari:

- URP Treviso Nord e Treviso Sud: **0422 322922**, dal lunedì al venerdì, 08:30–16:00.
- L'URP dichiara di orientare i cittadini su servizi, percorsi, modalità di accesso e diritti.
- Accesso in presenza: URP Ca' Foncello, Piazzale Ospedale 1, lun–ven 09:00–12:00; URP Borgo Cavalli 42, lun–ven 08:00–16:00.

Fonte: AULSS 2, «Contatti»:
https://www.aulss2.veneto.it/Contatti

Consultata il 02/12/2026; il risultato ufficiale indica ultimo aggiornamento circa sei mesi prima della consultazione. L'apertura diretta della pagina ha restituito HTTP 403, quindi il contenuto è stato letto dal risultato indicizzato del dominio ufficiale. È un recapito URP generale, distinto dallo Sportello Amministrativo Treviso già presente nella scheda.

**Punto di supporto proposto:** «ULSS 2 · URP Treviso Nord e Sud», con il numero e gli orari sopra, collegato alla pagina ufficiale Contatti. Non sostituisce il recapito del Servizio Disabilità né quello dello Sportello Amministrativo.

### Servizio Disabilità Treviso — contatto da riverificare

La pagina ULSS 2 «Disabilità – Treviso Sud» elenca il Servizio Disabilità Treviso in Via Biscaro 35, tel. 0422 323388, email `segdirpolodisa@aulss2.veneto.it`. La pagina risulta aggiornata al 21/11/2023; l'apertura diretta ha restituito HTTP 403. Un elenco ufficiale delle sedi ULSS 2 per il periodo 2025–2027 conferma che Via Biscaro 35 è una sede ambulatoriale, ma non conferma il numero e l'email del servizio.

Fonti:
- https://www.aulss2.veneto.it/Disabilit-Treviso-Sud
- https://www.aulss2.veneto.it/trasparenza/bando_apridoc/id/11116/allegato/14613#page=2

**Non inserire ancora il telefono e l'email del Servizio Disabilità nella scheda**: il recapito è una pista ufficiale ma datata. In assenza di una conferma aggiornata, usare l'URP AULSS 2 per orientamento, senza confondere i due uffici.

La pagina «Centri Sollievo – Treviso Sud» non è stata recuperata: l'apertura ha restituito HTTP 403 e la ricerca mirata non ha restituito un elenco verificabile di sedi del Distretto Sud. Non si dichiara quindi la presenza o l'assenza di un Centro Sollievo a Treviso città.


## 7. Assistenza domiciliare in collaborazione con ISRAA

Un atto comunale del 22/11/2024 (determinazione 2049/2024) documenta un accordo tra Comune di Treviso e ISRAA per lo svolgimento in collaborazione del servizio di assistenza domiciliare nel periodo **01/01/2024–31/12/2028**. Questo conferma che il servizio rientra in una collaborazione formalizzata con durata che comprende l'anno 2026.

Fonte: Comune di Treviso, determinazione 2049/2024 del 22/11/2024:
https://www2.comune.treviso.it/trasparenza/determina.php?id=695968AFE4517F49C1258BD9003F629C

La scheda comunale di procedimento «Servizi domiciliari alle persone in difficoltà» descrive storicamente prestazioni di assistenza a domicilio, pasti e lavanderia per adulti e anziani. La scheda non espone una data di aggiornamento e richiama regolamenti risalenti al 1982–2003; i requisiti documentali e i tempi indicati non sono quindi riutilizzati come condizioni attuali.

Fonte: Comune di Treviso, scheda di procedimento:
https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=60c0da3449b1750150b5c725#page=1

**Esito:** è verificata l'esistenza di un accordo comunale con ISRAA fino al 31/12/2028; non sono ancora verificati il catalogo operativo 2026, i criteri aggiornati, eventuali tariffe, il canale di domanda e il recapito specifico del servizio. Non inserire importi o requisiti della vecchia scheda nell'app. La voce può essere proposta come servizio domiciliare da chiedere ai Servizi Sociali, senza presentare come attuali dettagli non aggiornati.


## 8. Contributi comunali assistenziali, rimborso ticket e rette residenziali

### 8.1 Assistenza economica a persone e famiglie in difficoltà

La pagina comunale aggiornata e consultabile nell'area «Tipologie di procedimento» elenca i **contributi economici assistenziali continuativi/straordinari** e il **rimborso dei ticket sanitari** tra i procedimenti dei Servizi Sociali:
https://www.comune.treviso.it/amministrazionetrasparente/_08_attivita_e_procedimenti/_01_tipologie_di_procedimento

La scheda di procedimento comunale, revisionata il 04/05/2023, descrive aiuti economici continuativi mensili, straordinari e per il riscaldamento, inclusi interventi per l'affitto di mini-alloggi ISRAA. La domanda è valutata in base al regolamento comunale approvato con DCC n. 5 del 28/02/2023, alla situazione economica e familiare e alle spese documentate; la scheda indica una durata media del procedimento di 180 giorni, compatibilmente con le risorse disponibili.

Fonte: Comune di Treviso, «Erogazione Assistenza Economica a persone e Famiglie in difficoltà»:
https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=6453ac97b229480242493f7f#page=1

La lista documentale pubblicata dall'Ufficio Servizi Sociali indica ISEE, redditi e trattamenti percepiti, spese per affitto/mutuo e condominio, spese di riscaldamento e ticket sanitari, certificato di invalidità e certificazione L. 104 tra i documenti che possono essere richiesti. La pagina non riporta una data di aggiornamento: è un elenco documentale di riferimento, non prova da solo i requisiti attuali.

Fonte: Comune di Treviso, «Ufficio Servizi Sociali — elenco dei documenti da allegare»:
https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=64428a5018bac8008e1fcc62#page=1

La variazione PEG 2025/2027 approvata con DGC n. 230 del 05/08/2025 riporta per il capitolo «Erogazioni economiche – minimo vitale» uno stanziamento di **€ 235.000 per il 2026**. È una dotazione di bilancio complessiva, non un importo individuale né una promessa di erogazione.

Fonte: Comune di Treviso, DGC n. 230 del 05/08/2025, allegato PEG, pagine 88–89:
https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=68de541f439041008bdadca5#page=88

### 8.2 Rimborso ticket sanitari

Il rimborso dei ticket sanitari compare nel catalogo comunale dei procedimenti e risultano atti di erogazione per l'anno 2025. Non è stato individuato un avviso 2026 con requisiti, soglie, massimali e modalità aggiornate. La misura va quindi descritta come **procedura comunale da chiedere ai Servizi Sociali**, senza importi o scadenze non documentati. È distinta dall'esenzione ticket rilasciata dall'ULSS 2.

Fonte di catalogo:
https://www.comune.treviso.it/amministrazionetrasparente/_08_attivita_e_procedimenti/_01_tipologie_di_procedimento

Esempio di atto 2025: determinazione 2175/2025 del 02/12/2025, «Rimborso ticket spese sanitarie – anno 2025»:
https://www2.comune.treviso.it/trasparenza/determine.php?cercaAnno=&cercaNome=&cercaUfficio=&pagina=10

### 8.3 Integrazione delle rette di ricovero per anziani

La determinazione comunale 2174/2025 del 02/12/2025 ha impegnato **€ 810.000** per l'integrazione delle rette di ricovero in strutture residenziali per utenti anziani nell'anno 2026. Il catalogo comunale elenca anche il procedimento «Ricoveri in strutture». La cifra è un impegno complessivo di bilancio, non l'importo riconosciuto a una singola persona; non sono stati trovati in questa verifica i criteri individuali aggiornati.

Fonte: elenco ufficiale delle determinazioni comunali, atto 2174/2025:
https://www2.comune.treviso.it/trasparenza/determine.php?cercaAnno=&cercaNome=&cercaUfficio=&pagina=10

### Testo applicativo proposto (da usare solo quando il file comunale sarà libero)

**Contributi economici e rimborso ticket sanitari**

«Il Comune può valutare contributi economici continuativi o straordinari per persone e famiglie in difficoltà, anche in relazione a spese essenziali come affitto, riscaldamento e spese sanitarie. Il Comune prevede inoltre una procedura per il rimborso dei ticket sanitari. I Servizi Sociali valutano la situazione e la documentazione del nucleo; importi, requisiti e accesso dipendono dal regolamento e dalla valutazione del caso. Per sapere quali interventi sono disponibili e come presentare domanda, contatta i Servizi Sociali del Comune di Treviso.»

**Integrazione della retta di ricovero**

«Per le persone anziane accolte in strutture residenziali, il Comune prevede un procedimento per valutare l'eventuale integrazione della retta. Requisiti e importo a carico del Comune sono valutati dai Servizi Sociali in base alla situazione della persona e alle regole comunali.»

Non riportare nella scheda cittadino gli stanziamenti complessivi di bilancio (€ 235.000 o € 810.000) come se fossero importi individuali. Non indicare soglie ISEE o scadenze: le fonti consultate non le specificano per il 2026.


## 9. ISRAA — Centro Diurno Alzheimer, SAPA e Rete Alzheimer

La Carta dei Servizi delle «Residenze per Anziani Città di Treviso», approvata dal CdA ISRAA con delibera n. 24 del 22/04/2024, documenta:

- **Centro Diurno Alzheimer** presso la Residenza Altinia, per anziani non autosufficienti con deterioramento cognitivo o Alzheimer; la Carta indica 10 posti e accesso secondo il regolamento ULSS 2 per i servizi semiresidenziali.
- **SAPA – Sezione Alta Protezione Alzheimer**: 15 posti, ricovero temporaneo fino a 60 giorni secondo graduatoria e regolamento ULSS 2.
- Per l'accesso residenziale/semiresidenziale convenzionato, la prima domanda va presentata al distretto socio-sanitario con scheda SVAMA; dopo la valutazione U.V.M.D. e l'impegnativa ULSS 2, si completa la domanda presso la struttura scelta.
- Assistenti sociali ISRAA: sede amministrativa, Borgo Mazzini 48, lun–ven 09:00–12:30 e giovedì 15:00–17:00, telefono **0422 414729**, in alternativa **0422 414728** e **0422 414748**; presso le Residenze per Anziani Città di Treviso, **0422 414401**.
- La Carta indica che il Centro Diurno può comprendere trasporto da/per il domicilio, compatibilmente con luogo di residenza e disponibilità ISRAA.

Fonti:
- ISRAA, «Carta dei Servizi — Residenze per Anziani Città di Treviso», approvata 22/04/2024, pagine 10 e 17:
https://trasparenza.israa.it/file/carta_servizi_sedi/2024%20Carta%20dei%20servizi%20RACT.pdf#page=17
- Portale ufficiale ISRAA, sezione «Attività», consultato il 02/12/2026:
https://trasparenza.israa.it/

**Orario Centro Diurno DISCORDANTE:** la Carta 2024 riporta 07:00–19:00, mentre la pagina ufficiale ISRAA attualmente indicizzata riporta 07:30–19:00 (in un'altra sezione del portale 07:45–19:00). Non riportare un orario in app finché non viene chiarito con una fonte più recente.

La pagina ISRAA descrive inoltre il **Centro Specialistico Demenze (CSD)**, attivo presso la sede delle Residenze, con attività territoriali e gestione della «Rete Alzheimer» in collaborazione o su incarico dell'ULSS 2. Il recapito specifico del CSD non è riportato nel contenuto reperito; per informazioni generali il portale ISRAA indica centralino **0422 4146** e `info@israa.it`.

**Punto di supporto proposto:** «ISRAA · Centro Diurno Alzheimer e Rete Alzheimer», con descrizione del servizio, accesso tramite ULSS 2/SVAMA e recapito delle assistenti sociali ISRAA. Non indicare disponibilità immediata, rette, orari del Centro Diurno o trasporto garantito.


## 10. Fondo per il Progetto di Vita — quota ATS VEN 09

La DGR Veneto n. 1146 del 13/10/2026, pubblicata nel BUR n. 141 del 16/10/2026, destina agli Ambiti Territoriali Sociali il Fondo statale per l'implementazione dei Progetti di Vita (annualità 2025), per un totale regionale di € 2.096.807. L'Allegato B assegna **€ 183.421 all'ATS VEN_09 – Treviso**. È una quota assegnata all'Ente capofila dell'Ambito, non un contributo diretto né un importo individuale.

Fonti:
- DGR 1146/2026, testo e linee guida operative:
https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=594215
- BUR Veneto n. 141 del 16/10/2026, DGR 1146 e Allegato B (quota ATS VEN_09 a pag. 95):
https://burv-be.regione.veneto.it/api/PublicBollettini/141/16-10-2026/preview/pdf#page=95

La DGR conferma che la sperimentazione della riforma della disabilità comprende le province di Treviso, Venezia, Verona e Vicenza. Per Treviso si applica quindi il percorso del **Progetto di Vita individuale, personalizzato e partecipato** ai sensi del D.Lgs. 62/2024, con UVM «potenziata» e coinvolgimento effettivo della persona e, quando previsto, dei familiari, del facilitatore e del caregiver.

Il Fondo finanzia esclusivamente **prestazioni atipiche**, integrative e aggiuntive rispetto ai servizi ordinari e al budget di progetto; non sostituisce LEPS/LEA né servizi già garantiti. Le linee guida regionali indicano, tra gli ambiti prioritari:
- inclusione sociale e relazionale;
- accompagnamento in contesti culturali, sportivi, associativi e del tempo libero;
- accompagnamento per inserimento e mantenimento lavorativo;
- trasporto connesso alla partecipazione lavorativa o a percorsi di cura e trattamenti specialistici;
- interventi accessori alla vita indipendente;
- mediazione comunicativa e supporto alla comprensione nei percorsi sanitari.

L'attivazione non è automatica: deve emergere dalla valutazione multidimensionale, essere collegata a un obiettivo concreto del Progetto di Vita, risultare necessaria perché le risposte standard e la ricomposizione delle risorse ordinarie non bastano, ed essere motivata nel progetto. La persona deve partecipare alla definizione del percorso.

### Testo applicativo proposto

**Progetto di Vita e sostegni personalizzati**

«Nel territorio di Treviso il Progetto di Vita può prevedere, quando necessari e dopo una valutazione multidimensionale, sostegni personalizzati aggiuntivi per favorire autonomia, partecipazione sociale, attività culturali e sportive, lavoro, trasporto per cure e supporto alla comunicazione. Questi interventi non sono un bonus automatico: vengono valutati e inseriti nel Progetto di Vita quando i servizi e le risorse ordinarie non sono sufficienti. Per avviare il percorso, rivolgiti ai Servizi Sociali del Comune e al distretto ULSS 2.»

Non indicare € 183.421 come importo disponibile per una persona: è la quota complessiva assegnata all'ATS VEN_09. Non indicare importi, scadenze o moduli individuali: la DGR non li stabilisce per il cittadino.


## 11. Spazio Famiglia e rete associativa comunale — aggiornamento 02/12/2026

### Spazio Famiglia Treviso: recapito comunale e nuova sede

La notizia istituzionale «Ottobre Mese del Bambino, 24 appuntamenti per mettere al centro infanzia e famiglie», pubblicata il 29/09/2026 e revisionata il 12/10/2026, documenta che il Comune ha inaugurato il 30/10/2026 la nuova sede di **Spazio Famiglia** presso la Biblioteca comunale di Sant'Antonino. La stessa notizia indica, per informazioni, il numero **340 1000864** e l'indirizzo **spaziofamiglia@comune.treviso.it**.

Fonte: Comune di Treviso, notizia «Ottobre Mese del Bambino, 24 appuntamenti per mettere al centro infanzia e famiglie»:
https://www.comune.treviso.it/home/dettaglio/news/ottobre-mese-bambino-24-appuntamenti

Consultata il 02/12/2026. La pagina non pubblica l'indirizzo civico della nuova sede né orari aggiornati: non aggiungerli.

La locandina comunale di Spazio Famiglia descrive il servizio come punto informativo per famiglie con figli minori e neogenitori, con orientamento su misure economiche, servizi e opportunità del territorio; indica inoltre una funzione di raccordo per associazioni, agenzie educative e servizi. La locandina è precedente (2024), quindi descrive la finalità del servizio ma non conferma gli orari o le condizioni operative attuali.

Fonte: Comune di Treviso, locandina «Spazio Famiglia Treviso»:
https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=68a5a743dbf710008bb0b5bf#page=1

**Integrazione proposta al punto già presente «Sportello Famiglia Treviso»** (non creare un duplicato):
- mantenere il collegamento al portale territoriale già presente;
- aggiungere telefono/WhatsApp 340 1000864 e spaziofamiglia@comune.treviso.it;
- indicare «nuova sede presso la Biblioteca comunale di Sant'Antonino», senza indirizzo civico e senza orari;
- non riproporre come attuali la gratuità, la riserva ai residenti o gli orari della locandina 2024 finché non confermati da una fonte comunale più recente.

Testo prudente suggerito:
«Spazio Famiglia Treviso offre orientamento alle famiglie sui servizi e sulle opportunità del territorio. La nuova sede comunale è presso la Biblioteca di Sant'Antonino. Informazioni: 340 1000864 (anche WhatsApp) · spaziofamiglia@comune.treviso.it.»

### Rete associativa e istituzionale: evidenza comunale 2026

La stessa notizia del 29/09/2026 documenta l'iniziativa comunale «Famiglie e associazioni in festa» del 04/10/2026: il Comune dichiara la partecipazione di 25 realtà associative e istituzionali, con attività gratuite per bambini e famiglie. Tra quelle nominate nella pagina figurano Progetto Famiglie in Rete, Famiglie 2000, Madamadorè, Fondazione PIME, ABiBRaT, Matite Colorate, ULSS 2, Tavolo Accoglienza e Affido, Ostetricia Treviso, Scout, UCIPEM, UNICEF, Associazione Montessori Treviso, Uniti per la Vita, ACR, Forum delle Associazioni Familiari, Radica ETS e LILT Giocare in Corsia, oltre agli asili nido comunali.

La notizia documenta inoltre l'esibizione del **Coro Loco**, nato nel 2025 all'interno del Servizio Integrazione Sociale dell'ULSS 2: 25 voci, tra persone seguite dal servizio per la disabilità e appassionati di canto del territorio. È una prova di un'iniziativa culturale inclusiva svolta nell'evento 2026, non una conferma di un'associazione autonoma, di un servizio continuativo o di un calendario attuale.

Fonte: Comune di Treviso, notizia sopra indicata, consultata il 02/12/2026:
https://www.comune.treviso.it/home/dettaglio/news/ottobre-mese-bambino-24-appuntamenti

Ulteriore riscontro istituzionale: verbale del Tavolo per la Famiglia e i Minori del 04/09/2025, che riporta la partecipazione di Spazio Famiglia, ABiBRaT, Sogno Numero2 Anteas ETS, Ascoltare per Costruire, Matite Colorate, UNICEF, Famiglie 2000, FISM, Fondazione PIME, Forum Famiglie, Uniti per la Vita, UCIPEM e altri soggetti:
https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=68d38954b0879e0089a9e382#page=1

**Limite per la scheda:** queste fonti provano la partecipazione alla rete e all'evento in date determinate, ma non costituiscono un albo completo e aggiornato delle associazioni, non riportano recapiti diretti per ciascuna realtà e non confermano che tutte le attività siano ancora disponibili. Non inserire automaticamente le realtà nell'archivio associazioni. Usarle come elenco di piste da verificare su fonti pubbliche idonee, distinguendo associazioni, enti pubblici, servizi e singoli eventi.

### Prossimi controlli

1. Chiedere, senza inviare email in questa esecuzione, al Servizio Sport o a Spazio Famiglia se esiste un elenco comunale aggiornato delle associazioni con attività e recapiti pubblici.
2. Verificare con ULSS 2 se il Coro Loco prosegue dopo l'evento del 04/10/2026 e se esiste un riferimento pubblico del Servizio Integrazione Sociale per le attività inclusive.
3. Verificare gli orari e l'indirizzo civico della nuova sede di Spazio Famiglia prima di inserirli nella scheda.


## 12. Destinatario «Scrivi al tuo Comune» — verifica del recapito URP

La mappatura attuale su main in frontend/src/config/comuni/destinatari.ts contiene già:
- slug treviso;
- email ordinaria urp@comune.treviso.it;
- fonte registrata: «indicato da Ilaria (URP)».

Ho verificato il recapito anche su pagine istituzionali pubbliche del Comune:
- pagina «Segnalazioni» del portale comunale, il cui riquadro Contatti riporta l'URP urp@comune.treviso.it e il Protocollo protocollo@comune.treviso.it;
- portale comunale dei pagamenti, pagina «Richiedi Assistenza», che riporta lo stesso contatto URP, oltre a Protocollo e PEC.

Fonti:
- Comune di Treviso, portale «Segnalazioni»: https://trevisoapp.comune.treviso.it/segnalazioni_page/
- Comune di Treviso, portale pagamenti, «Richiedi Assistenza»: https://pagamentipa.comune.treviso.it/it/help
- Comune di Treviso, portale pagamenti, «Istanza»: https://pagamentipa.comune.treviso.it/it/page/istanza

Consultate il 02/12/2026. La pagina «Segnalazioni» non si è aperta nel browser di verifica (timeout), ma il risultato indicizzato del dominio comunale espone il blocco Contatti; il portale pagamenti ha restituito lo stesso recapito nel risultato indicizzato. Non ho modificato la voce esistente né il relativo campo fonte, perché destinatari.ts è occupato dalla PR #423.

**Esito:** il recapito ordinario per «Scrivi al tuo Comune» è confermato da pagine istituzionali del Comune. In una futura modifica chirurgica, quando il file sarà libero, aggiornare solo la descrizione della fonte per indicare la pagina comunale consultata il 02/12/2026. Non sostituire l'URP con il Protocollo o la PEC: sono canali distinti.


## 7. Trasporto scolastico provinciale per alunni con necessità di sostegno intensivo — avviso ULSS 2 2026

La pagina ufficiale AULSS 2 «Altre procedure comparative», con ultimo aggiornamento 08/06/2026, pubblica un avviso per individuare enti, organizzazioni o associazioni di volontariato/promozione sociale incaricati del trasporto scolastico di alunni con necessità di sostegno intensivo residenti nei Comuni della provincia di Treviso e iscritti a scuole secondarie di secondo grado.

- Pubblicazione: 08/06/2026.
- Scadenza della manifestazione di interesse: 29/06/2026, ore 12:00.
- La comunicazione istituzionale del Comune di Vedelago specifica l'orizzonte degli anni scolastici 2026/2027 e 2027/2028 e descrive i destinatari come alunni con grave disabilità residenti nei Comuni della provincia di Treviso.
- Le fonti consultate documentano l'avviso di selezione, ma non l'esito della procedura, il soggetto individuato, il numero di posti, le modalità individuali di richiesta o l'eventuale disponibilità attuale del trasporto.

Fonti istituzionali consultate il 02/12/2026:
1. AULSS 2, «Altre procedure comparative» (pagina con avviso e allegati): https://www.aulss2.veneto.it/Altre-procedure-comparative
2. Comune di Vedelago, avviso pubblicato il 24/06/2026 e aggiornato il 24/06/2026: https://www.comune.vedelago.tv.it/novita/avviso-pubblico-per-lindividualizzazione-di-enti-per-il-trasporto-scolastico-di-alunni-con-necessita-di-sostegno-intensivo/

**Esito prudente:** l'avviso è scaduto e riguarda una procedura per individuare il soggetto gestore, non un bonus economico al cittadino. Non inserirlo tra i bonus comunali di Treviso né presentare il trasporto come servizio attualmente prenotabile. Per un eventuale punto informativo provinciale servono l'esito della selezione e un canale operativo confermato.

## 8. Directory ULSS 2 delle associazioni convenzionate — limite di aggiornamento

La pagina istituzionale «Volontariato - Terzo Settore» dichiara che ULSS 2 promuove collaborazioni con associazioni di volontariato e di tutela dei diritti; contiene una sezione «Associazioni di Volontariato in convenzione». La pagina riporta ultimo aggiornamento 30/05/2025. Le schede individuali restituite dalla ricerca (ad esempio AVO, Croce Bianca italiana volontari del soccorso e Croce Verde la Marca) riportano invece ultimo aggiornamento 17/04/2024.

Fonti consultate il 02/12/2026:
- ULSS 2, directory «Volontariato - Terzo Settore»: https://www.aulss2.veneto.it/volontariato-terzo-settore
- AVO: https://www.aulss2.veneto.it/avo-associazione-volontari-ospedalieri
- Croce Bianca italiana volontari del soccorso: https://www.aulss2.veneto.it/Croce-Bianca-italiana-volontari-del-soccorso
- Croce Verde la Marca: https://www.aulss2.veneto.it/Croce-Verde-la-Marca

**Esito prudente:** la directory è una pista istituzionale utile, ma le schede disponibili non sono abbastanza recenti per attestare l'attività e i recapiti al 2026. Non importare automaticamente le associazioni nella scheda Treviso; verificare singolarmente esistenza, sede operativa, attività e contatto aggiornato. La lacuna sull'elenco locale aggiornato delle associazioni resta aperta.


## 11. Rete motoria e ricreativa ULSS 2 — edizione 2026 conclusa

La pagina ufficiale AULSS 2 «RiDatti una Mossa», edizione 2026, descrive un'iniziativa estiva di attività motorie ludico-ricreative a basso impatto cardiovascolare nei parchi e negli spazi pubblici. La pagina indica lezioni gratuite a libero accesso da metà giugno a metà settembre, rivolte ad adulti, ragazzi e bambini; per partecipare è però richiesta una tessera assicurativa una tantum di **€ 10**. L'edizione 2026 comprende 34 Comuni, fra cui Treviso, Vittorio Veneto, San Vendemiano e Codognè. La notizia AULSS 2 del 29/05/2026 stima oltre 600 ore, circa 150 associazioni e 80 discipline.

Fonti ufficiali consultate il 02/12/2026:
- AULSS 2, «RiDatti una Mossa», ultimo aggiornamento indicato 19/06/2026: https://www.aulss2.veneto.it/ridatti-una-mossa
- AULSS 2, notizia «Al via la 13ª edizione di Ridatti una mossa», 29/05/2026: https://www.aulss2.veneto.it/Al-via-la-13-edizione-di-Ridatti-una-mossa-raddoppiati-i-Comuni-e-le-associazioni-partecipanti

**Limiti:** l'edizione 2026 è conclusa (attività previste fino all'11/09/2026); non è un servizio attualmente disponibile a dicembre 2026. Le pagine non attestano un programma specifico per la disabilità, né assistenza individuale o accessibilità garantita per ogni attività. Il numero di 150 associazioni non è accompagnato, nella pagina consultata, da un elenco completo con recapiti. Non importare quindi il progetto come servizio attivo né le associazioni come aderenti/confermate. È una pista istituzionale per controllare il calendario e le modalità di inclusione dell'edizione 2027.

## 12. Albo comunale centri estivi e camp sportivi — piste per la verifica 2027

Il PDF ufficiale «Albo comunale centri estivi e camp sportivi 2026» raccoglie gestori, sedi, fasce d'età, periodi, attività, contatti e tariffe delle iniziative estive patrocinata dal Comune. La tabella documenta, fra gli altri:

- **Cooperativa La Bussola**, progetto «In viaggio tra le storie» (6–31/07/2026, fascia 3–5 anni), descritto come spazio educativo strutturato e inclusivo;
- **EnEA – Ente Educazione Assistenza**, progetto «E...state con noi 2026» (1–31/07/2026, fascia 0–6 anni), con attività per socializzazione e inclusione;
- **Cooperativa Sociale Solidarietà**, attività estiva 29/06–14/08/2026, con laboratori progettati anche dai centri diurni.

Fonte: Comune di Treviso, «Albo comunale centri estivi e camp sportivi 2026», consultato il 02/12/2026:
https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=6a0ab02ea6faec008b9b1e9c

**Limiti:** i periodi indicati sono terminati; il documento non dimostra che le stesse attività siano riproposte nel 2027. Le parole «inclusivo» e «inclusione» non bastano a dimostrare l'accoglienza di minori con disabilità, la disponibilità di educatori, il sostegno individuale o l'accessibilità delle sedi. Questi gestori sono soltanto piste da ricontrollare quando sarà pubblicato l'Albo 2027; non inserirli come servizi per la disabilità né riutilizzare contatti, tariffe o orari senza nuova verifica.

### Conseguenza per la scheda Treviso

Nessuna nuova misura attiva o servizio individuale per persone con disabilità è stata dimostrata da queste due fonti. La scheda resta **PARZIALE**; non cambiano i cinque requisiti della issue #270. Nessuna modifica applicativa è autorizzata o eseguita.


## 13. Esenzione ticket per i residenti di Treviso — Regione Veneto e AULSS 2

L'esenzione dal ticket è distinta dai contributi comunali per il rimborso delle spese sanitarie già documentati nella sezione 8: la prima riguarda le prestazioni del Servizio sanitario e segue condizioni regionali/nazionali; il rimborso comunale è un procedimento assistenziale separato.

### Invalidità, patologie e malattie rare

La pagina regionale «Ticket ed Esenzioni», aggiornata al 20/05/2026, conferma che il rilascio degli attestati compete all'Azienda ULSS di assistenza e rinvia al catalogo delle prestazioni correlate per verificare quali prestazioni siano esenti in relazione a una patologia o malattia rara.

Per l'invalidità civile al 100%, dal 01/10/2025 il precedente codice 3C1 è convertito automaticamente: i nuovi attestati riportano **C01** per chi non ha indennità di accompagnamento e **C02** per chi ne è titolare. La Regione precisa che il cambio di codice non modifica i benefici. Questo riferimento non va esteso automaticamente a ogni percentuale o forma di invalidità.

Fonti regionali:
- Regione del Veneto, «Ticket ed Esenzioni», ultimo aggiornamento 20/05/2026: https://salute.regione.veneto.it/organizzazione-sssr/attivit%C3%A0--del-servizio-socio-sanitario-veneto/assistenza-distrettuale/visite-ed-esami-ambulatoriali/ticket-ed-esenzioni
- Regione del Veneto, FAQ «Perché non trovo più l'esenzione con codice 3C1?»: https://salute.regione.veneto.it/lista-faq/perche-non-trovo-piu-lesenzione-con-codice-3c1
- Regione del Veneto, «Prestazioni correlate all'esenzione» (ricerca per codice o descrizione): https://salute.regione.veneto.it/guest/servizi/prestazioni-esenzione

### Esenzioni per reddito gestite da AULSS 2

La pagina AULSS 2 «Richiedere l'esenzione per reddito», aggiornata al 31/03/2026, distingue i codici:
- **E01** (ex 7R2): minori di 6 anni e persone con più di 65 anni, con reddito familiare lordo dell'anno precedente non superiore a € 36.151,98;
- **E02** (ex 7R3): persone in stato di disoccupazione e familiari fiscalmente a carico, con reddito entro € 8.263,32, aumentato a € 11.362,05 in presenza del coniuge e di € 516,46 per ogni figlio a carico;
- **E03** (ex 7R4): persone con più di 65 anni titolari di assegno sociale e familiari fiscalmente a carico;
- **E04** (ex 7R5): titolari di pensione al minimo con più di 60 anni, con i limiti reddituali indicati dalla pagina;
- **7RQ**: accesso alle prestazioni odontostomatologiche della branca 35, con reddito familiare inferiore a € 29.000 e pagamento del ticket;
- **6R0**: prestazioni odontoiatriche per vulnerabilità sociale, per residenti in Veneto fra 7 e 64 anni, con il limite reddituale indicato dalla pagina e richiesta allo sportello amministrativo distrettuale.

Per E01, E02, E03, E04 e 7RQ la pagina descrive l'autocertificazione tramite Sistema Tessera Sanitaria; indica inoltre l'invio del modulo e di una copia del documento identificativo a **esenzioni.reddito@aulss2.veneto.it**. Per E01/E03/E04 è indicato l'accesso con SPID; per E02/7RQ con SPID, CIE o TS/CNS. La pagina ricorda che il certificato è valido un anno o fino alla data indicata, va rinnovato alla scadenza e deve essere presentato al medico prescrittore affinché il codice sia riportato nell'impegnativa; se il codice manca, il ticket è dovuto.

Fonti AULSS 2:
- «Richiedere l'esenzione per reddito», ultimo aggiornamento 31/03/2026: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-reddito
- Avviso n. 61/2026 «I nuovi certificati di esenzione per reddito scaricabili da domani», che comunica dal 01/04/2026 il passaggio da 7R2/7R4/7R5 a E01/E03/E04 e la validità dei certificati odontoiatrici 7RQ fino a marzo 2027: https://www.aulss2.veneto.it/I-nuovi-certificati-di-esenzione-per-reddito-scaricabili-da-domani

Le due pagine AULSS 2 hanno restituito HTTP 403 all'apertura diretta del browser di verifica; il contenuto è stato letto dai risultati indicizzati del dominio istituzionale. Le pagine regionali sopra sono state aperte e lette direttamente. La verifica AULSS 2 va ripetuta se l'accesso diretto torna disponibile.

### Testo prudente proposto per l'app

«Le esenzioni dal ticket dipendono dalla condizione riconosciuta e dalle prestazioni previste per quel codice. Per invalidità civile al 100%, in Veneto i codici sono C01 o C02. Per patologie e malattie rare consulta l'elenco regionale delle prestazioni esenti. Per le esenzioni per reddito, AULSS 2 indica codici E01–E04 e le relative modalità di richiesta. Porta sempre l'attestato al medico: il codice deve essere riportato nell'impegnativa. Per informazioni sulle esenzioni per reddito: esenzioni.reddito@aulss2.veneto.it.»

Non presentare 7RQ come esenzione totale: la fonte specifica che resta dovuto il ticket per la branca 35. Non confondere l'esenzione sanitaria con il rimborso comunale dei ticket. Il testo è una proposta documentale: nessuna modifica applicativa è stata eseguita perché le pagine di codice e il flusso di esenzione restano fuori da questo ramo.


## 14. Recapito generale del Settore Servizi Sociali — conferma documentale 2025/2026

L'elenco comunale dei CAF convenzionati per il biennio 2025/2026, pubblicato per le prestazioni sociali agevolate, riporta in calce il recapito generale del Settore Servizi Sociali, Scolastici e Politiche per lo Sport:
- telefono **0422 658555**;
- email **sociale@comune.treviso.it**.

Fonte: Comune di Treviso, «Elenco CAF convenzionati biennio 2025/2026 per la richiesta di prestazioni sociali agevolate», consultato il 02/12/2026:
https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=69b15818e9bb41008d7f71e7#page=1

Il recapito generale di Settore va distinto dal numero diretto del Segretariato Sociale (**0422 658610**), riportato nella scheda comunale del Servizio Sociale Professionale aggiornata al 31/05/2025, con sportello in Viale Vittorio Veneto 27 e orario lun–ven 09:00–11:00. I due numeri non sono alternativi senza distinzione: 658555 è il contatto generale del Settore; 658610 è il riferimento diretto pubblicato per il primo accesso al Segretariato.

Il documento 2025/2026 conferma anche l'email istituzionale sociale@comune.treviso.it, già utilizzata nella richiesta del 06/11/2026 e nel thread Gmail verificato il 02/12/2026. Non è una risposta del Comune e non conferma altri recapiti o requisiti.

**Proposta applicativa:** mantenere l'email sociale@comune.treviso.it per «Scrivi al tuo Comune»; se si mostra un telefono, etichettare chiaramente **0422 658555 – Settore Servizi Sociali** e, separatamente, **0422 658610 – Segretariato Sociale (lun–ven 09:00–11:00; sede Viale Vittorio Veneto 27, dato da ricontrollare)**. Non indicare il numero diretto come recapito del Servizio Disabilità.


## 15. SAD ISRAA — copertura territoriale e canale di accesso

La pagina ufficiale ISRAA «SAD (Servizio Assistenza Domiciliare)», aperta e letta direttamente il 02/12/2026, dichiara che ISRAA gestisce il SAD dei seguenti Comuni:
- Treviso;
- Silea;
- Casier;
- San Biagio di Callalta;
- Quinto;
- Morgano;
- Spresiano;
- Ponzano Veneto;
- Carbonera;
- Breda;
- Maserada;
- Mogliano.

La pagina descrive l'attività come presa in carico a domicilio e nella comunità della popolazione anziana. Per maggiori informazioni indica espressamente di contattare l'**Ufficio Servizi Sociali del Comune di residenza**. Pertanto il canale di accesso da indicare al cittadino è il Comune, non l'email generale di ISRAA.

Contatti generali dell'ente riportati nella stessa pagina:
- ISRAA / EnEA, Borgo Mazzini 48, 31100 Treviso;
- centralino **0422 4146**;
- **info@israa.it**;
- PEC **enea@pec.eneatreviso.it**.

Fonte: ISRAA, «SAD (Servizio Assistenza Domiciliare)»:
https://www.eneatreviso.it/ae03223/zf/index.php/servizi-aggiuntivi/index/index/idtesto/34

La pagina non espone una data di ultimo aggiornamento. È stata aperta direttamente il 02/12/2026; il sito riporta copyright 2026. Non specifica requisiti, ISEE, tariffe, prestazioni incluse, disponibilità, modulistica o tempi di attivazione. Non afferma che il servizio sia rivolto a tutte le persone con disabilità: il testo si riferisce alla popolazione anziana. Non estendere quindi la copertura a ogni adulto con disabilità senza conferma del Comune.

Un'ulteriore evidenza di operatività nel 2026 è l'avviso ISRAA per l'assunzione a tempo determinato di 12 mesi e part-time di un addetto ai servizi territoriali da destinare alla consegna pasti a domicilio, con scadenza candidature 20/11/2026. È un avviso di reclutamento, non una domanda di accesso al servizio né un beneficio per i cittadini.

Fonte: ISRAA, «Ricerca personale», sezione avvisi attivi, consultata il 02/12/2026:
https://trasparenza.israa.it/file/amm_trasp/concorsi/attivi/conc_attivi.php

La pagina di reclutamento è stata aperta direttamente: l'avviso per la consegna pasti è elencato alle righe iniziali con scadenza 20/11/2026. Non vengono ricavati requisiti o tariffe per l'utenza.

**Impatto sul dossier e riuso territoriale:** l'esistenza del SAD ISRAA e il canale di accesso tramite Servizi Sociali sono ora documentati per Treviso. La stessa fonte può essere riutilizzata per gli altri undici Comuni elencati, evitando ricerche duplicate; per ciascun Comune restano da verificare i recapiti comunali e l'eventuale dettaglio locale di accesso. La misura non rende completa la scheda Treviso e non va confusa con contributi individuali o con l'ICD regionale.
