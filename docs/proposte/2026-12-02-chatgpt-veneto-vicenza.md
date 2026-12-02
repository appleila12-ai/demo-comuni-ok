# Vicenza — verifica documentale e proposta di completamento

**Verifica:** 2 dicembre 2026  
**Regione assegnata:** Veneto  
**Stato:** PARZIALE — non dichiarare completa la scheda  
**Codice ISTAT / slug:** `024116` / `vicenza`, verificati nel JSON nazionale corrente su `main`; `ha_scheda=1` indica presenza della scheda, non completezza.

## 1. Stato del repository

- Esiste `frontend/src/config/comuni/demo/vicenza.ts` ed è importato da `frontend/src/config/comuni/demo/index.ts`.
- `frontend/src/content/comuni-istat.json` su `main` contiene `024116, Vicenza, VI, Veneto, 45.6349, 11.4064, vicenza, 1`: il flag `ha_scheda=1` è un indicatore di presenza, non un certificato di completezza.
- Conteggio verificato direttamente sul JSON `main`: 7.857 record, 7.857 codici univoci e 7.857 slug univoci; 424 con `ha_scheda=1`, 7.433 con `ha_scheda=0`.
- Ultimo confronto ufficiale registrato su issue #267 (export SITUAS 18/11/2026): 7.894 Comuni e codici univoci contro 7.857 nel JSON app; 37 mancanti nelle sette Regioni assegnate, 0 extra: Piemonte 12, Trentino-Alto Adige 25; le altre cinque Regioni assegnate sono in parità. Questo confronto è il checkpoint del 1 dicembre, non un nuovo export SITUAS scaricato oggi.
- `docs/INDICE-ARCHIVI.md` su `main` riporta ancora la fotografia del 10/11/2026 con 7.867 Comuni: dato da riallineare in una revisione documentale autorizzata.
- La configurazione è marcata `daVerificare: true` e `dimostrativo: true`.
- Il commento nel file segnala ancora come mancanti altri CSST, la procedura ULSS locale, il destinatario di “Scrivi al Comune” e le associazioni.
- Il destinatario, però, è già presente in `frontend/src/config/comuni/destinatari.ts` su `main`: `segreteriadirezioneservizisociali@comune.vicenza.it`. Il commento del file comunale è quindi almeno in parte superato.
- Non sono stati modificati `destinatari.ts`, `bonus.ts` o il file di configurazione. Il primo è coinvolto nella PR #423; `bonus.ts` è coinvolto in PR aperte. Gli strumenti GitHub disponibili sostituiscono il file intero: non è stata eseguita una riscrittura integrale per evitare una modifica non chirurgica.
- Il ramo è stato creato da `main`. Non è stata aperta una nuova PR: il repository presenta già nove PR aperte e non è opportuno aggiungerne un'altra senza liberare uno slot e coordinare il lotto.

## 2. Servizi sociali e recapiti verificati

### Sede principale

Palazzo Negrisolo, Contrà Giovanni Busato 19, 36100 Vicenza.  
Telefono 0444 222520.  
Email: `segreteriadirezioneservizisociali@comune.vicenza.it`.  
Orari pubblicati: lunedì, mercoledì e venerdì 10:00–12:30; martedì e giovedì 10:00–12:30 e 16:30–18:00. La pagina indica validità dal 1 marzo 2024: ricontrollare gli orari prima di mostrarli come dato aggiornato.

### Tre Centri Servizi Sociali Territoriali (CSST)

| Centro | Indirizzo | Telefono | Email |
|---|---|---|---|
| Centro Nord | Via Antonio Turra 70, Vicenza | 0444 222940 / 0444 222950 | csst-centro-nord@comune.vicenza.it |
| Ovest | Via Thaon di Revel 44, Vicenza | 0444 222960 / 0444 222970 | csst-ovest@comune.vicenza.it |
| Sud Est | Via Adolfo Giuriato 72, Vicenza | 0444 222930 / 0444 222920 | csst-sud-est@comune.vicenza.it |

La pagina comunale dell'ICD elenca tutti e tre i centri e i relativi recapiti. L'attuale commento in `vicenza.ts` menziona solo Centro Nord e Sud Est: va corretto in un successivo intervento chirurgico.

### Ambito Territoriale Sociale

Vicenza è sede dell'ATS VEN_06, che comprende 35 Comuni. La pagina comunale distingue il Comitato dei Sindaci di Ambito dal Comitato dei Sindaci del Distretto Est ULSS 8 Berica.

Segreteria ATS: `comitatosindaciats06@comune.vicenza.it`; telefoni 0444 222575 e 0444 222561. Questo recapito è istituzionale e distinto dall'indirizzo dei Servizi Sociali comunali.

## 3. Servizi e misure locali documentate

### Sostegno economico a persone e famiglie in situazione di bisogno

Il servizio comunale è indicato come attivo. La domanda si presenta al CSST di zona con ISEE valido. L'intervento è determinato considerando proposta dell'assistente sociale, soglia di accesso, ISEE e risorse disponibili; le domande sono collocate in graduatoria.

La pagina del servizio è stata aggiornata il 26 novembre 2026, ma descrive ancora il regolamento 2013 modificato nel 2017. La determina comunale n. 3199 del 20 novembre 2026, pubblicata il 30 novembre, richiama invece una modifica del regolamento con Delibera di Consiglio n. 51 del 26 maggio 2026. Prima di inserire requisiti o importi in app occorre recuperare il testo aggiornato della delibera e del regolamento.

La stessa determina documenta che per ottobre 2026 furono istruite 71 domande: 63 accolte e 8 non accolte. Il dato non è un importo individuale né una promessa di disponibilità: non va trasformato in un importo del bonus.

### Integrazione della retta per strutture residenziali e centri diurni

Servizio comunale attivo per residenti a Vicenza. La domanda si presenta al CSST di zona. La pagina richiede residenza, autorizzazione UVMD e impegnativa di residenzialità ULSS, oltre a ISEE valido. Il contributo può coprire in parte o totalmente la retta. Importo e criteri puntuali non sono pubblicati nella pagina consultata: non inventarli.

### Trasporto sociale

Il Comune distingue due percorsi:
- trasporto verso strutture ambulatoriali per residenti con difficoltà di deambulazione o comportamentali, disagio socio-economico accertato e impossibilità di usare autonomamente i mezzi ordinari; è gratuito, previa autorizzazione e nei limiti della disponibilità dei volontari;
- trasporto per lavoro e autonomia personale, con riconoscimento di disabilità grave ai sensi della Legge 104/1992 e difficoltà motorie certificate; l'accesso è autorizzato dai Servizi Sociali e può prevedere compartecipazione secondo la tariffa del trasporto pubblico.

La domanda si presenta al CSST di residenza. La pagina non va semplificata in un generico trasporto gratuito per tutti.

### Servizi per la domiciliarità

Il Comune pubblica assistenza domiciliare, pasti a domicilio e telesoccorso. Per assistenza e pasti la compartecipazione dipende dall'ISEE; il telesoccorso è gratuito per i residenti in Veneto. La domanda passa dal CSST; per il telesoccorso è previsto anche il canale ULSS 8.

### Impegnativa di Cura Domiciliare (ICD)

La pagina comunale, aggiornata il 30 ottobre 2024, indica:
- ICDb: 120 euro mensili, erogati semestralmente; ISEE ordinario o sociosanitario inferiore a 16.700 euro, elevato a 23.900 euro nei casi indicati dalla pagina per la prima abitazione;
- ICDm: 400 euro mensili, erogati trimestralmente; accesso dopo istruttoria d'ufficio e valutazione distrettuale;
- ICDmgs e ICD B Plus: criteri e soglie ISEE distinti, con istruttoria d'ufficio; non pubblicare importi non presenti nella pagina comunale.

Per ICDb è prevista domanda online; per ICDm, ICDmgs e ICD B Plus occorre rivolgersi preventivamente ai Servizi Sociali. La pagina indica rinnovo annuale dell'ISEE e scadenze diverse per l'erogazione. Non sostituire queste informazioni con importi regionali non verificati per il singolo percorso.

### ICD Centri Diurni

Il Comune indica un contributo di 30 euro per ogni giorno di frequenza, con graduatoria e limiti delle risorse disponibili. La pagina si rivolge a persone non autosufficienti residenti, titolari di quota sanitaria di semiresidenzialità o con disabilità grave/gravissima oltre i 65 anni, valutazione SVaMA almeno 60 e soglie ISEE indicate nella pagina: sotto 16.700 euro per disabilità grave e sotto 50.000 euro per gravissima.

### Progetto di Vita

Servizio comunale attivo per persone con certificazione ai sensi della Legge 104/1992. La richiesta può essere presentata in qualsiasi momento dalla persona, dal rappresentante legale o da un familiare, anche non convivente. Invio tramite PEC `vicenza@cert.comune.vicenza.it` oppure appuntamento presso i Servizi Sociali. Tempo massimo indicato: 90 giorni. Contatto dedicato: 0444 222576, `progettidivitaatsven06@comune.vicenza.it`. Pagina aggiornata il 9 dicembre 2025.

### Abbattimento delle barriere architettoniche

Il Comune descrive contributi regionali ai sensi della L.R. 16/2007 e statali ai sensi della L. 13/1989. La domanda va presentata ai Servizi Sociali prima dell'inizio dei lavori o dell'acquisto degli ausili; per il contributo statale la pagina indica il termine del 1° marzo di ogni anno. Importo determinato sulle spese documentate; non è indicata una cifra fissa. Pagina aggiornata il 19 dicembre 2024: ricontrollare annualmente la disponibilità e le istruzioni.

### Ingresso gratuito alle piscine comunali scoperte

Il Comune indica l'agevolazione per residenti con disabilità in possesso di certificazione di invalidità totale e indennità di accompagnamento. Serve un tesserino nominativo rilasciato dai Servizi Sociali, da esibire insieme a un documento. La pagina è aggiornata l'8 novembre 2024: verificare la stagione e l'effettiva disponibilità prima di presentarla come utilizzabile.

### Progetto per anziani fragili “A casa più che posso”

Comunicato comunale del 17 settembre 2026: progetto triennale di Fondazione Gabaldo con supporto organizzativo di QuVi e raccordo dei Comuni di Vicenza e Monticello Conte Otto. Budget dichiarato: 240.000 euro annui per tre anni, a carico della Fondazione. Obiettivo: 350–450 anziani non autonomi e altrettante famiglie ogni anno, con interventi professionali a domicilio, volontari, supporto ai caregiver, trasporto accompagnato e attività per la demenza. È un progetto di servizi e rete territoriale, non un contributo in denaro da indicare come bonus comunale.

## 4. Bonus regionali e stato delle procedure ATS VEN_06

### Famiglie fragili — programma 2025

La pagina comunale è esplicitamente marcata “Servizio non attivo” e dichiara chiuso il bando 2025. Le domande erano aperte dal 1° al 31 ottobre 2025. Gli importi e i requisiti pubblicati in quella pagina appartengono all'annualità 2025 e non vanno riutilizzati come misura 2026.

### DGR Veneto 1266/2026

Il provvedimento del 30 ottobre 2026 assegna risorse per gli interventi regionali a favore delle famiglie fragili. Nell'allegato di riparto l'ATS VEN_06 riceve 260.668,37 euro. È un'assegnazione all'Ambito, non un importo individuale per il cittadino. Non è stata individuata in questa verifica una pagina locale 2026 con requisiti, calendario e modalità di domanda: non pubblicare la misura come bando aperto.

### DGR Veneto 1421/2026

Il provvedimento del 26 novembre 2026 prevede un contributo di 500 euro per nucleo per famiglie con parto trigemellare o almeno quattro figli, con ISEE non superiore a 40.000 euro, per le spese ammissibili indicate nell'atto. L'allegato assegna all'ATS VEN_06 38 quote, pari a 19.000 euro. Anche questa è una quota assegnata all'Ambito: manca ancora la verifica dell'avviso locale, della finestra di domanda e del soggetto che raccoglie le istanze. Non inserirla come domanda aperta senza questi elementi.

### Fattore Famiglia — voucher prima infanzia 2026/2027

La DGR Veneto n. 830 del 28 luglio 2026, pubblicata nel BUR n. 109 dell'11 agosto 2026, dispone la prosecuzione del Fattore Famiglia per i servizi educativi 0–3 anni nell'anno educativo 1 settembre 2026–31 agosto 2027. La Regione demanda al Direttore la definizione delle modalità operative, l'elaborazione delle graduatorie per ATS e la determinazione dell'importo spettante. Il provvedimento indica un massimale complessivo regionale di 4.638.622,07 euro, comprensivo dei costi tecnici e delle risorse da trasferire agli ATS: non è un importo individuale né la quota di Vicenza.

Il precedente voucher comunale per l'anno educativo 2025/2026 (DGR 1054/2025) risulta invece chiuso: l'Albo comunale indica termine 15 maggio 2026 e frequenza dal 1 settembre 2025 al 31 agosto 2026. I requisiti, le soglie e gli importi del ciclo precedente non vanno trasferiti al ciclo 2026/2027.

Alla data del 2 dicembre 2026 non è stata individuata una pagina o un avviso comunale/ATS VEN_06 che apra le domande per il nuovo ciclo 2026/2027. Stato: misura regionale programmata, procedura locale non ancora verificata; non presentarla come bando aperto.

### Altri procedimenti comunali rilevati nell'Albo

La pagina “Contributi e sussidi” mostra atti recenti relativi a:
- misura regionale Sostegno all'Abitare (SO.A.), determina 3198 del 20 novembre 2026, pubblicata il 30 novembre;
- contributi comunali a integrazione del reddito, graduatoria delle domande di ottobre 2026, determina 3199 del 20 novembre, pubblicata il 30 novembre;
- progetti RIA di inserimento e sostegno, determine pubblicate il 27 novembre 2026.

Questi atti provano che le procedure sono state gestite nel periodo, ma non sostituiscono l'avviso, il regolamento o la scheda di accesso. Per SO.A. e RIA restano da recuperare requisiti, canale di domanda, periodo e stato delle risorse prima di creare una voce cittadino.

## 5. Esenzione ticket — ULSS 8 Berica

La pagina ULSS 8 consultata riguarda in particolare gli invalidi del lavoro: descrive i codici 3L1, 3L2 e 3L3 e richiede il verbale INAIL per il relativo attestato. La stessa pagina elenca lo Sportello Amministrativo di Vicenza come punto per le pratiche di esenzione per invalidità, reddito, patologia e malattia rara.

Sportello sede di Vicenza: Viale Torino 19, 36100 Vicenza; 0444 754266; `distretto.vicenza@aulss8.veneto.it`. Riceve solo su appuntamento; prenotazioni telefoniche dal lunedì al venerdì 9:00–13:00.

La pagina principale è aggiornata al 5 febbraio 2024. Non sono stati verificati in questa esecuzione i codici e i requisiti specifici delle singole esenzioni per invalidità civile: non estendere i codici 3L1–3L3 ad altre categorie.

## 6. Associazioni e trasporto

Il Comune, nel comunicato del 24 novembre 2026 relativo a “VicenzAbility 2026” (evento del 28 novembre, quindi già svolto), elenca partecipanti e realtà attive sul tema dell'accessibilità. Nomi da approfondire come possibili schede associative, senza presumere che tutte offrano servizi continuativi:
- Fish Veneto;
- AISM / AISM Young;
- DisabilmenteMamme APS;
- Cittadinanza e Salute ODV Vicenza;
- ENS;
- Agendo;
- ANGLAT;
- Associazione culturale Il Pomodoro;
- Fondazione Efesto ETS;
- Swimlab;
- Io Colibrì;
- Subacquea Adattata Vicentina;
- UISP Sportpertutti;
- Wheelchair Basket in Carrozzina.

Per il trasporto verso strutture ambulatoriali, l'Albo comunale pubblica un elenco di enti ammessi per il periodo 1 aprile 2026–31 marzo 2027: Gruppo Volontari per Vicenza, Associazione Ozanam e Senior Veneto. La pagina del servizio precisa che l'accesso del cittadino richiede autorizzazione dei Servizi Sociali e dipende dalla disponibilità degli enti. Mancano ancora contatti diretti e verifica dei servizi effettivamente offerti da ciascuna associazione.

## 7. Richieste ufficiali già inviate — verifica Gmail del 2 dicembre 2026

Prima di classificare i dati mancanti sono stati letti i thread Gmail già esistenti. Non è stata inviata alcuna nuova email.

| Destinatario | Data/e | Oggetto | Esito del thread |
|---|---|---|---|
| Comune di Vicenza, Servizi Sociali | 16/11, 17/11 e 24/11/2026 | Verifica servizi e contributi; controllo dei dati; contributi per persone con disabilità e caregiver | Solo messaggi con etichetta SENT; nessuna risposta ricevuta |
| URP ULSS 8 Berica | 28/10/2026 | Informazioni su visita per invalidità civile e Legge 104 | Un messaggio SENT; nessuna risposta ricevuta |
| UILDM Vicenza | 28/10/2026 | Presentazione e possibile inserimento tra le associazioni | Un messaggio SENT; nessuna risposta ricevuta |

Per il Comune, la richiesta del 16 novembre chiedeva espressamente quali contributi fossero richiedibili, quali misure regionali fossero gestite da ATS VEN_06 e quali recapiti usare. Il messaggio del 24 novembre chiedeva inoltre conferma dei contributi per persone con disabilità e caregiver. Le informazioni oggetto di queste richieste possono essere classificate **CHIUSO – IN ATTESA DI RISCONTRO** a livello di singola richiesta, perché esiste prova di invio; la scheda complessiva di Vicenza resta però **PARZIALE**, non “chiusa in attesa”.

La richiesta a ULSS 8 riguarda la sede e la procedura della visita per invalidità civile e Legge 104, non le esenzioni ticket: non estendere il suo oggetto. La richiesta a UILDM riguarda la verifica dell'associazione. Non duplicare nessuno dei tre contatti in assenza di risposta.

La ricerca Gmail non ha restituito risposte nei thread. La ricerca nella Library per il documento di passaggio ISTAT/ambiti e per l'archivio classificato non ha individuato il file specifico; in questa esecuzione non è esposta un'azione Google Drive. Non si presume che l'archivio Drive non esista e non si ricostruiscono risposte mancanti.

## 8. Stato e decisioni

- **Stato scheda:** PARZIALE.
- **Comuni completati in questa esecuzione:** 0.
- **Comuni chiusi integralmente in attesa di riscontro:** 0. Vicenza resta parziale; le richieste specifiche già inviate al Comune, a ULSS 8 e a UILDM sono in attesa di risposta documentata.
- **Comune con dossier aggiornato:** Vicenza, 1 parziale.
- **Nessun bonus dichiarato inesistente.** Per le famiglie fragili è verificata la chiusura dell'annualità 2025; per il 2026 sono documentate assegnazioni ATS ma manca la procedura locale.
- **Nessuna nuova email inviata in questa esecuzione.** Sono state verificate le richieste già inviate il 16, 17 e 24 novembre al Comune, il 28 ottobre a ULSS 8 e il 28 ottobre a UILDM. Nessuna risposta nei thread letti. Nessuna pubblicazione, nessun merge o deploy.
- **Avviso UI #270:** non verificato visivamente su anteprima; la scheda resta parziale.
- **Anteprima Netlify del ramo Vicenza:** non disponibile perché il ramo non ha una PR. La PR Veneto #423 resta aperta/draft, 295 commit avanti e 3 indietro rispetto a main; il deploy preview più recente (ID `6b0fd88b9c07fe2cbcddd51e`, 02/12/2026 08:36 UTC) è in errore: `Failed during stage 'building site': Build script returned non-zero exit code: 2`. Il browser non apre l'URL preview e non è disponibile una preview pronta da verificare.
- **Test:** non eseguiti sul repository. Nel runtime locale manca il checkout: `node frontend/scripts/controlla-dati.js ...` fallisce con `MODULE_NOT_FOUND: /frontend/scripts/controlla-dati.js`.

## 9. Prossimi passi

1. Recuperare testo e allegati della Delibera C.C. 51/2026 sul contributo economico comunale; confrontarli con la pagina di servizio non aggiornata.
2. Verificare con ATS VEN_06 e Comune gli avvisi operativi 2026 per DGR 1266, DGR 1421 e DGR 830 (Fattore Famiglia 2026/2027), senza inviare richieste email finché non autorizzate.
3. Verificare la procedura ULSS 8 per le singole categorie di invalidità civile, non solo per invalidità da lavoro.
4. Completare il controllo dei contatti e dei servizi delle associazioni candidate.
5. Preparare una modifica chirurgica a `vicenza.ts` solo quando è possibile non riscrivere il file intero; aggiornare il commento obsoleto su “Scrivi al Comune”.
6. Verificare l'avviso visibile richiesto dall'issue #270 su un'anteprima reale prima di considerare la scheda completa.

## 10. Fonti ufficiali consultate il 2 dicembre 2026

- ISTAT, [Codici delle unità amministrative](https://www.istat.it/classificazione/codici-dei-comuni-delle-province-e-delle-regioni/) — aggiornamento 21 febbraio 2026; 7.894 Comuni.
- Comune di Vicenza, [Sede Servizi Sociali](https://www.comune.vicenza.it/Vivere-il-Comune/Luoghi/Sede-Servizi-Sociali).
- Comune di Vicenza, [Ufficio Servizi Sociali e servizi offerti](https://www.comune.vicenza.it/Amministrazione/Uffici/Ufficio-Servizi-Sociali/%28servizi_offerti%29/8).
- Comune di Vicenza, [Sostegno economico a persone in situazione di bisogno](https://www.comune.vicenza.it/Servizi/Sostegno-economico-a-persone-in-situazione-di-bisogno).
- Comune di Vicenza, [Integrazione retta per strutture e centri diurni](https://www.comune.vicenza.it/Servizi/Integrazione-retta-per-inserimento-in-casa-di-riposo-e-centri-diurni).
- Comune di Vicenza, [Servizi di trasporto sociale](https://www.comune.vicenza.it/Servizi/Servizi-di-trasporto-sociale).
- Comune di Vicenza, [Servizi per la domiciliarità](https://www.comune.vicenza.it/Servizi/Servizi-per-la-domiciliarita).
- Comune di Vicenza, [Impegnativa di cura domiciliare](https://www.comune.vicenza.it/Servizi/Impegnativa-di-cura-domiciliare).
- Comune di Vicenza, [ICD Centri Diurni](https://www.comune.vicenza.it/Servizi/ICD-Centri-Diurni).
- Comune di Vicenza, [Progetto di Vita](https://www.comune.vicenza.it/Servizi/Progetto-di-Vita-per-persone-con-disabilita).
- Comune di Vicenza, [Contributi per abbattimento barriere architettoniche](https://www.comune.vicenza.it/Servizi/Contributi-abbattimento-barriere-architettoniche).
- Comune di Vicenza, [Ingresso gratuito nelle piscine scoperte](https://www.comune.vicenza.it/Servizi/Ingresso-gratuito-nelle-piscine-scoperte).
- Comune di Vicenza, [Interventi regionali per le famiglie fragili — annualità 2025, bando chiuso](https://www.comune.vicenza.it/Servizi/Interventi-regionali-per-le-famiglie-fragili).
- Comune di Vicenza, [Contributi e sussidi — Albo](https://servizi2.comune.vicenza.it/albo3/contributi.php).
- Comune di Vicenza, [Determina 3199/2026 — graduatoria contributi a integrazione del reddito](https://servizi2.comune.vicenza.it/albo3/contributi.php/421347).
- Comune di Vicenza, [“A casa più che posso”](https://www.comune.vicenza.it/Novita/Comunicati/Prende-il-via-A-casa-piu-che-posso-rete-sociale-per-sostenere-gli-anziani-fragili-e-la-loro-vita-a-domicilio).
- Comune di Vicenza, [VicenzAbility 2026 — elenco partecipanti](https://www.comune.vicenza.it/Novita/Comunicati/VicenzAbility-il-28-novembre-alla-Centrale-un-evento-per-costruire-una-citta-accessibile-e-accogliente).
- Azienda ULSS 8 Berica, [Esenzione per invalidi del lavoro e recapiti sportello](https://www.aulss8.veneto.it/prestazioni/esenzione-per-invalidi-del-lavoro-distretto-est-e-distretto-ovest/).
- Regione del Veneto, [DGR 1266/2026](https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=595534).
- Regione del Veneto, [DGR 1421/2026](https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=597705).
- Regione del Veneto, [DGR 830/2026 — Fattore Famiglia 2026/2027](https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=589548).
- Comune di Vicenza, [Voucher Fattore Famiglia 2025 — procedura conclusa](https://servizi2.comune.vicenza.it/albo3/contributi.php/409110).
- Regione del Veneto, [DGR 836/2026 — allegato A](https://burv-be.regione.veneto.it/api/PublicAtti/588678/DownloadAttachmentAtto/Dgr_836_26_AllegatoA.pdf).
