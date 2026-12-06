# Orsago (TV) — ricognizione istituzionale per TutelApp

- Data verifica: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / [PR #423](https://github.com/appleila12-ai/demo-comuni-ok/pull/423) (draft aperta)
- Regione / ATS: Veneto, ATS VEN_07 — Conegliano
- Stato: **PARZIALE — ricognizione documentale; nessuna modifica applicativa**
- Nessuna email inviata; nessuna pubblicazione o merge.

## 1. Identificazione anagrafica

Su main Orsago è presente soltanto nell'anagrafica ISTAT, non nell'indice dei Comuni dimostrativi e non in destinatari:

`["026053","Orsago","TV","Veneto",45.9309,12.4236,"orsago",0]`

- Codice ISTAT: **026053**
- Slug: **orsago**
- Flag scheda: **0**
- SHA del file anagrafico main consultato: `a8f5a455605b6e641cd83c80b730d97a389e232f`
- Non esiste `frontend/src/config/comuni/demo/orsago.ts` su main.
- Orsago è il Comune n. 15 nell'elenco ufficiale dei 28 Comuni ATS VEN_07, Allegato A al Decreto regionale n. 20219 del 20/10/2026.

Non creare una scheda completa né impostare flag di completezza. L'importazione anagrafica nell'app resta bloccata dal fatto che `frontend/src/config/comuni/destinatari.ts` e `demo/index.ts` sono già modificati dalla PR aperta #423: non sovrascriverli.

Fonte anagrafica/territoriale: Regione del Veneto, Decreto n. 20219 del 20/10/2026, Allegato A, pagine 32–34:
https://burv-be.regione.veneto.it/api/PublicAtti/594404/DownloadAttachmentAtto/ALLEGATO%20A.PDF
Consultata il 01/12/2026.

## 2. Servizi sociali e sanitari territoriali

### Servizi alla Persona del Comune

L'ufficio comunale è denominato **Servizi alla Persona** ed è inserito nell'Area Socio-Culturale. La pagina dell'ufficio indica accesso su appuntamento; il recapito telefonico pubblicato è **0438 993518**. Il contatto del servizio è indicato nella pagina come PEC: non trattarlo come email ordinaria senza ulteriore conferma.

- Ufficio: https://www.comune.orsago.tv.it/home/amministrazione/uffici/Ufficio-10.html
- Elenco uffici: https://www.comune.orsago.tv.it/home/amministrazione/uffici.html
- Argomento Assistenza sociale: https://www.comune.orsago.tv.it/home/info/argomenti/007.html

La modulistica comunale, aggiornata il 07/02/2023, comprende:
- richiesta di accesso a struttura protetta o centro diurno;
- domanda di telecontrollo/telesoccorso;
- richiesta di assistenza economica;
- richiesta di pasti a domicilio;
- richiesta di assistenza domiciliare;
- richiesta di assegno di maternità di base.

La presenza di moduli non prova da sola che ogni servizio sia oggi attivo, quali siano le tariffe o quali siano i requisiti: serve conferma aggiornata del Servizio alla Persona prima di descrivere modalità e disponibilità.

Fonte: https://www.comune.orsago.tv.it/home/amministrazione/documenti/Documento-19.html
Consultata il 01/12/2026.

### Servizi e progetti pubblicati nel 2026

- **Connessioni: unire risorse, creare futuro** — progetto dell'ATS VEN_07, capofila Comune di Conegliano, DGR 827/2025. La pagina del Comune descrive seminari e workshop per assistenti sociali, insegnanti, educatori, amministratori, volontari e adulti con ruolo educativo verso adolescenti e giovani. È un progetto formativo, non un contributo individuale.
  https://www.comune.orsago.tv.it/notizie/Connessioni--unire-risorse--creare-futuro.html
  Consultata il 01/12/2026.
- **Saperi quotidiani, orizzonti nuovi** — coaching formativo gratuito rivolto a tutti, con particolare attenzione a donne italiane e straniere disoccupate con esperienza lavorativa assente o limitata. La pagina del 14/10/2026 non riporta una finestra di domanda o una scadenza.
  https://www.comune.orsago.tv.it/notizie/Saperi-quotidiani--orizzonti-nuovi.html
  Consultata il 01/12/2026.
- **DesTEENazione** — non attribuire il servizio a Orsago: la locandina pubblicata dal Comune indica come destinatari soltanto residenti di Conegliano, Vittorio Veneto e Pieve di Soligo.
  https://www.comune.orsago.tv.it/notizie/DesTEENazione-.html
  Consultata il 01/12/2026.
- **Assegno di maternità di base** — il catalogo comunale lo presenta come servizio online, ma il collegamento alla procedura ha restituito timeout durante la verifica. Non sono stati verificati requisiti, importi o passaggi operativi specifici del Comune.
- Le iniziative “Tessiamo legami” (dicembre 2025), “Sportello Tutele Legali” (febbraio 2025) e “Un aiuto a chi aiuta” (annualità 2024/2025) sono storiche: non presentarle come servizi aperti nel 2026 senza un nuovo avviso.

### ULSS 2 e accesso sanitario

Orsago ricade nel **Distretto Pieve di Soligo** dell'ULSS 2. La Casa della Comunità di Codognè include Orsago nel proprio bacino e pubblica servizi di accesso/PUA, CUP e assistenza territoriale. Questo collegamento territoriale non prova che Codognè sia lo sportello amministrativo assegnato a Orsago per ogni esenzione ticket.

- Atto aziendale ULSS 2: https://www.aulss2.veneto.it/index.cfm?action=mys.apridirectdoc&iddoc=1320
- Casa della Comunità di Codognè: https://www.aulss2.veneto.it/Casa-della-Comunita-di-Codogne
- Sportelli amministrativi del Distretto Pieve di Soligo: https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo
- Esenzione per reddito: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-reddito

Le pagine AULSS2 sulle esenzioni riportano le procedure per le esenzioni da reddito e per altre categorie; la pagina sull'esenzione da reddito è risultata non apribile (403) nel controllo diretto. La mappa dei singoli sportelli non attribuisce in modo univoco a Orsago un banco fisico per tutte le pratiche. Riutilizzare le fonti regionali/ULSS già raccolte nel registro comune, senza duplicare schede ticket e senza indicare Codognè come sportello ticket certo.

Fonti consultate il 01/12/2026; per i limiti di accesso e le fonti ULSS già condivise vedere il registro ATS VEN_07 e i registri ticket ULSS 2 della PR #423.

## 3. Misure comunali e regionali

### Liberalità Piave Servizi — annualità 2026

Il Comune ha pubblicato l'avviso il 28/10/2026 con scadenza **30/11/2026**. Alla data di questa verifica la scadenza è trascorsa.

Il regolamento ufficiale Piave Servizi per il triennio 2026–2028, approvato il 13/10/2026, stabilisce:
- residenza in uno dei Comuni serviti da Piave Servizi e contratto idrico attivo;
- utenza diretta domestica residente intestata al richiedente oppure utenza indiretta condominiale, con residenza coincidente con l'indirizzo di fornitura;
- ISEE in corso di validità non superiore a **16.000 euro**;
- domanda ai Servizi Sociali comunali entro il 30 novembre di ogni anno;
- documenti: domanda, ISEE, documento d'identità e ultima bolletta o contratto;
- liberalità annua per componente: 1 = 5,08 euro; 2 = 10,16; 3 = 15,24; 4 = 20,32; 5 = 25,40; 6 = 30,48; 7 o più = 35,56 euro.

La pagina comunale allega però un PDF con tabella non coerente con il regolamento 2026–2028 e con data in calce 27/08/2025. Per soglia, importi e requisiti prevale il regolamento aggiornato del gestore, non la tabella comunale discordante.

- Avviso Comune di Orsago: https://www.comune.orsago.tv.it/notizie/Liberalit--Piave-Servizi---anno-2026.html
- Pagina e regolamento Piave Servizi: https://www.piaveservizi.eu/home/Servizi/agevolazioni/liberalitaPS.html
- Regolamento 2026–2028: https://www.piaveservizi.eu/dam/jcr%3A443fb888-bfad-43ae-a07e-fc10eddebc05/0_Regolamento_Liberalit%C3%A0PS_2026-2028.pdf

Consultati il 01/12/2026. Non inserire la misura come aperta. Se si decide di registrarla nella finestra dei dieci giorni successivi alla scadenza, lo stato per il cittadino deve essere “scaduto”; nessuna modifica a bonus.ts in questa PR.

### Agevolazione rifiuti urbani — SAVNO

Avviso comunale pubblicato il 07/09/2026, con scadenza indicata **15/11/2026**. Il PDF allegato reca però la data 27/08/2025, pur parlando dell'annualità 2026, e riporta una soglia ISEE e una riduzione tariffaria non coerenti con una verifica indipendente aggiornata. Non trasferire soglia, percentuale o importo nell'app finché il Comune/SAVNO non pubblica un documento 2026 inequivocabile.

- Avviso: https://www.comune.orsago.tv.it/notizie/Agevolazione-rifiuti-urbani.html
- PDF allegato: https://www.comune.orsago.tv.it/dam/jcr%3A8f7726c7-a040-4498-94a7-5de2f49f2afd/SAVNO.pdf

Consultati il 01/12/2026. Scadenza trascorsa; dato economico **discordante/non utilizzabile**.

### Contributo comunale doposcuola 2026/2027

Avviso del 29/09/2026, deliberazione G.C. n. 58 del 28/09/2026. Destinato a famiglie residenti a Orsago con figli che frequentano scuola primaria o secondaria di primo grado e il doposcuola gestito dall'associazione L'Albero Maestro.

- ISEE massimo: 13.000 euro.
- Copertura del 100% del costo per ISEE fino a 6.000 euro.
- Riduzione lineare fino ad azzeramento a 13.000 euro.
- Massimo: 110 euro per alunno per ogni mese intero di frequenza, esclusa la mensa.
- Domanda entro le ore 12:30 del 14/10/2026.

La scadenza è trascorsa da oltre dieci giorni: non inserirlo come misura aperta.

- Avviso: https://www.comune.orsago.tv.it/notizie/Contributo-doposcuola-2026-2027.html
- PDF avviso: https://www.comune.orsago.tv.it/dam/jcr%3A1884caf3-c73d-43df-8267-1bfe06b121e5/avviso.pdf
- Modulo: https://www.comune.orsago.tv.it/dam/jcr%3A1df153e3-53a5-44f9-82c7-afd6bf0d441f/richiesta%20doposcuola%202026-2027.pdf

Consultati il 01/12/2026.

### Misure regionali da riutilizzare per ATS VEN_07

Non creare doppioni per ciascun Comune: riutilizzare i registri regionali condivisi nella PR #423.

- **DGR 1266/2026 — famiglie fragili:** per ATS VEN_07 è assegnata una quota complessiva di 174.316,93 euro, articolata tra le tre tipologie previste dalla legge regionale. La quota è assegnata all'ATS, non al singolo Comune o nucleo. Requisiti regionali: ISEE non superiore a 20.000 euro e appartenenza a una delle tipologie previste; modalità e avviso locale dell'ATS non ancora documentati per Orsago.
  https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=595534
- **DGR 1421/2026 — contributo sperimentale da 500 euro:** VEN_07 non è tra i cinque ATS destinatari. Non attribuire la misura a Orsago.
  https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=597705
- **DGR 830/2026 — voucher Fattore Famiglia prima infanzia 2026/2027:** misura regionale approvata per servizi 0–3 anni, ma non risultano ancora verificati importi individuali, soglia ISEE, finestra e istruzioni operative per VEN_07. Riutilizzare il registro regionale già presente nella PR #423; non mostrare la misura come aperta.
  https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=589548
- **Buono Libri 2026/2027:** ISEE massimo 15.748,78 euro; importo massimo 200 euro per ISEE fino a 10.632,94 e 150 euro nella fascia superiore fino a 15.748,78; domande dal 14/09/2026 al 09/10/2026 ore 14:00. Scaduto.
  https://www.comune.orsago.tv.it/notizie/Contributo-Regionale-Buono-Libri.html
  https://www.regione.veneto.it/web/formazione-e-istruzione/buono_libri
- **Buono Scuola 2025/2026:** misura regionale conclusa il 30/06/2026; ISEE fino a 40.000 euro, elevato a 60.000 euro per studenti con disabilità; per le spese di personale dedicato alla didattica di sostegno il bando prevedeva un massimo di 15.000 euro. Non risulta un bando 2026/2027 nelle fonti regionali consultate.
  https://www.regione.veneto.it/web/rete-degli-urp-del-veneto/scuola-aiuti-agli-studenti

Consultazione regionale: 01/12/2026. Per DGR 1266, DGR 1421 e DGR 830 usare i registri condivisi della PR #423, senza duplicare il lavoro.

## 4. Associazioni e attività sportive/ricreative

La pagina istituzionale comunale elenca associazioni sociali, sanitarie, educative, culturali, sportive e di volontariato. La pagina non mostra una data di aggiornamento: i nominativi sono **candidati documentali**, non adesioni confermate e non prova di attività corrente.

Candidati da verificare prima dell'inserimento in associazioni.ts:
- Sociale: Associazione Moreno e Roberto.
- Educativa: L'Albero Maestro; Scout AGESCI gruppo Orsago.
- Sanitaria: FIDAS Orsago; Associazione Nazionale Dimagrire insieme; ACAT del Livenza (sede indicata a Sacile, non a Orsago).
- Volontariato: Gruppi Alpini Orsago.
- Sport: Sci Club Orsago; ACD Calcio Orsago; Team Bosco Orsago; Bocciofila Orsago; Gruppo Sportivo Mercuryus.
- Socio-culturale: Pro Loco Orsaghese APS; Circolo culturale Don Giuseppe Zago; Circolo artistico F. Pollesel; Associazione Teatrale Amatoriale Vabbè; Il Giardino delle Idee.

Fonte: https://www.comune.orsago.tv.it/home/vivere/Associazioni.html
Consultata il 01/12/2026. Nessuna associazione è stata marcata come aderente.

## 5. Scrivi al tuo Comune

Recapito ordinario generale verificato nella homepage e nella pagina Uffici:
- **info.orsago@comune.orsago.tv.it**
- Comune di Orsago, Piazza Oberdan 2, 31010 Orsago (TV)
- centralino: **0438 993511**
- sito: https://www.comune.orsago.tv.it/

Non confondere il recapito generale con la PEC comunale. Per l'ufficio Servizi alla Persona è pubblicato anche il numero 0438 993518.

## 6. Stato reale, lacune e prossimo passo

**Stato: PARZIALE.** Non è una scheda comunale completa e non è stata inserita nell'app.

Dati da completare:
1. conferma aggiornata dell'effettiva operatività di assistenza domiciliare, pasti a domicilio, telesoccorso, assistenza economica e accesso a struttura protetta/centro diurno;
2. requisiti e procedura corrente dell'assegno di maternità online, il cui collegamento ha restituito timeout;
3. avviso e modalità ATS VEN_07 per DGR 1266/2026 e DGR 830/2026;
4. chiarimento del Comune/SAVNO sul PDF 2026 con data 2025;
5. sportello fisico ULSS 2 assegnato ai residenti di Orsago per le pratiche ticket, se diverso dai canali online;
6. data di aggiornamento e conferma di attività delle associazioni elencate.

Archivio corrispondenza: ricerca nella Library di ChatGPT per “Orsago” e “ATS VEN_07” senza risultati pertinenti; ricerca Gmail per “Orsago”, codice ISTAT e recapiti comunali senza thread pertinenti. Il connettore Google Drive non è esposto in questo ambiente: l'archivio Drive classificato da Claude non è stato verificabile. Per questo motivo non si dichiara che sia stata inviata una richiesta e non si usa lo stato “CHIUSO – IN ATTESA DI RISCONTRO”.

Non inviare email senza nuova autorizzazione. Non dichiarare assenti servizi o diritti sulla base delle sezioni vuote del sito. Non modificare file applicativi condivisi occupati dalla PR #423.
