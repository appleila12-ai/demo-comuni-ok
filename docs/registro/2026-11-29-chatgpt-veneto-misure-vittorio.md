# Veneto: verifica aggiornata liberalità Piave Servizi e misure Vittorio Veneto

- Data: 29/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe (prevista, da confermare in CI): A — sola documentazione/proposte
- Ambito: Veneto; liberalità Piave Servizi per 39 Comuni e due misure specifiche di Vittorio Veneto.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| proposta | `piave-servizi-liberalita-2026-2028` | Riconfermati requisiti, importi, scadenza 30/11/2026 e modalità; 39/39 nomi ufficiali mappati sugli slug ISTAT presenti nell'app. Oggetto pronto ma non trasferito in `bonus.ts`. | https://www.piaveservizi.eu/home/Servizi/agevolazioni/liberalitaPS.html | 29/11/2026 | verificato |
| proposta | `vittorio-veneto-contributo-retta-prima-infanzia-2026` | Letto il PDF comunale integrale; corretta la modalità di domanda: l'email è un contatto informativo, non un canale di invio dichiarato dal bando. Oggetto pronto ma non trasferito. | https://www.comune.vittorio-veneto.tv.it/dam/jcr%3Ac6fb6b43-2b83-424d-afb9-206c17e6809c/AVVISO%20PUBBLICO%20CONTR%20NIDI.pdf | 29/11/2026 | verificato |
| proposta | `vittorio-veneto-mini-alloggi-erp-anziani-2026` | Letto il bando completo ATER/Comune; confermati 18 mini-alloggi, ISEE-ERP €22.990, requisiti, modalità cartacea e scadenza 10/12/2026. Oggetto pronto ma non trasferito. | https://atertv.it/wp-content/uploads/2026/11/ERP_2026_OVER_65-VITTORIO-VENETO.pdf | 29/11/2026 | verificato |
| verifica | `vittorio-veneto-trasporto-scolastico-disabilita-2026` | Corretto il precedente esito: la pagina aggiornata il 20/10/2026 elenca PDF e modulo, scadenza 30/11/2026. Allegato non acquisito integralmente; non aggiungere requisiti/importi. | https://www.comune.vittorio-veneto.tv.it/home/vivere/Scuola/contributi.html | 29/11/2026 | parziale, allegato da acquisire |

### Fonti aggiuntive per il perimetro Piave

- Elenco ufficiale dei 39 Comuni: https://www.piaveservizi.eu/home/Societa/Mission.html
- Regolamento approvato il 13/10/2026: https://www.piaveservizi.eu/dam/jcr%3A443fb888-bfad-43ae-a07e-fc10eddebc05/0_Regolamento_Liberalit%C3%A0PS_2026-2028.pdf
- Pagina comunale ERP con appuntamento, orari e scadenza: https://www.comune.vittorio-veneto.tv.it/home/vivere/Servizi-Sociali/Case-popolari---E.R.P..html
- Portale ERP Regione Veneto: https://erp.regione.veneto.it/Bandi/Details/6c659870-d448-40dd-95a4-34d9528f452a

## Rimozioni

nessuna

## Controlli

- `node frontend/scripts/controlla-dati.js --confronta origin/main`: non eseguito localmente.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: non eseguito localmente.
- `node frontend/scripts/controlla-dati.js`: non eseguito localmente.
- Motivo: repository non montato nel container; il tentativo di accesso con Git ha restituito `Could not resolve host: github.com` (exit 128). Non simulo l'esito.
- GitHub Actions run #558 (commit `622df54499ff66a2ca640b71fcf343842e7c3cc8`): success; job `controlli`, passi «Rapporto completo» e «Confronto con il ramo di destinazione» conclusi con successo.
- Anteprima Netlify: deploy-preview annullata con `Canceled build due to no content change` (deploy `6b0c4189dba4b0a6fb7e1a97`); nessuna URL di preview. Avviso visibile UI #270 non verificato.
- `frontend/src/content/comuni-istat.json` letto su main: 7.857 record; i 39 nomi ufficiali Piave Servizi hanno 39/39 corrispondenze con gli slug presenti.
- `frontend/src/lib/bonus.ts`: non modificato. Le azioni disponibili non permettono patch di singole righe: `update_file` richiede il file intero e `create_blob` crea un blob completo. Il workflow vieta di riscrivere il file grande; gli oggetti restano nella proposta.
- `PUBBLICAZIONE_AUTOMATICA_DATI: no`: PR in bozza, nessun merge o deploy.

## Cosa manca

1. Inserire chirurgicamente i tre oggetti in `frontend/src/lib/bonus.ts` quando sarà disponibile un vero strumento di patch per righe o un ambiente Git locale funzionante; non sostituire il file intero.
2. Recuperare l'URL diretto e leggere integralmente il PDF «Avviso pubblico» per il trasporto scolastico di studenti con disabilità a Vittorio Veneto. Fino ad allora non inserire importi, requisiti o modalità.
3. Per la liberalità Piave, aggiornare la scadenza 2027 e 2028 solo dopo il controllo delle rispettive annualità.
4. Completare gli altri campi delle schede Conegliano e Vittorio Veneto e verificare l'avviso visibile #270; non dichiarare complete le schede.
5. Susegana resta solo anagrafica finché non viene creata e verificata la scheda; la richiesta del 20/11 resta in attesa limitatamente ai dati richiesti.
6. Nessuna nuova email da inviare in questa esecuzione.

## Mail da inviare (bozze)

nessuna

## Conteggio reale

- Comuni completati in questa esecuzione: **0**.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Schede parziali nel lotto Veneto: **3** (Belluno, Conegliano, Vittorio Veneto).
- Solo anagrafica: **1** (Susegana).
- Richieste ufficiali senza risposta per campi specifici: **3 Comuni** (Belluno, Conegliano, Susegana); nessuno è chiuso integralmente in attesa.
- Misura Piave documentata e riutilizzabile: **39 Comuni** (non conteggiati come 39 schede complete).
- Obiettivo giornaliero: **0/20 Comuni completati**.
- Nessuna email inviata; nessuna modifica UI; nessun merge o deploy.


## Ulteriori verifiche Vittorio Veneto — 29/11/2026

### Servizi sociali e recapiti
- Avviso comunale trasporto sociale 2026–2029: il servizio è rivolto ad anziani, persone con disabilità, persone fragili e minori. L'avviso è una selezione del gestore, non una domanda per i cittadini.
- Contatti pubblicati nell'avviso 2026: Ufficio Servizi Sociali e Assistenziali, Via Carducci 28, `sociale@comune.vittorio-veneto.tv.it`, telefoni 0438 569311/318.
- «Scrivi al tuo Comune»: `segreteria@comune.vittorio-veneto.tv.it`, centralino 0438 5691, PEC `pec.comune.vittorioveneto.tv@pecveneto.it`.
- Orari generali del Comune/Servizi Sociali non inseriti: la pagina ufficio riporta ultima modifica 10/11/2023.
- Fonti: https://www.comune.vittorio-veneto.tv.it/notizie/trasportosociale.html ; https://www.comune.vittorio-veneto.tv.it/home/amministrazione/aree_amministrative/Area-4.html

### Esenzione ticket
Sportello Amministrativo ULSS 2 — Vittorio Veneto: Piazza Foro Boario 9; 0438 665920; `amministrativo.vittorio@aulss2.veneto.it`; lun–ven 08:30–12:00; contatto telefonico 08:30–10:00; accesso previo appuntamento. La pagina elenca registrazione esenzioni patologia/reddito e i documenti richiesti. Non dichiara espressamente la gestione delle esenzioni per invalidità civile/da lavoro: la sezione ticket resta parziale fino a conferma.
Fonte: https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo (aggiornamento indicato 20/03/2026; apertura diretta 403, dati disponibili nel risultato di ricerca istituzionale).

### Altre misure e discrepanze
- Bonus SAVNO 2026: ISEE €9.796–15.000, riduzione tariffaria; domanda entro 15/11/2026. Al 29/11 è scaduto da 14 giorni, quindi non va aggiunto ora all'app; resta registrato come bonus comunale individuato e scaduto. Fonte: https://www.comune.vittorio-veneto.tv.it/notizie/savno26.html
- Trasporto extraurbano Val Lapisina: homepage con scadenza 30/11/2026, ma la scheda di servizio collegata è aggiornata 12/11/2025 e chiudeva il 30/11/2025 per gli anni scolastici 2024/25 e 2025/26. Discordanza aperta; non inserire requisiti o scadenze 2026. Fonti: https://www.comune.vittorio-veneto.tv.it/home ; https://servizi.comune.vittorio-veneto.tv.it/ServiziOnLine/Istanze/landingIstanza?Id=94
- Trasporto scolastico studenti con disabilità: pagina aggiornata 20/10/2026, PDF avviso e DOCX modulo presenti, scadenza 30/11/2026; allegato non acquisito integralmente.
- Trasporto sociale 2026–2029: servizio descritto per anziani, disabili, persone fragili e minori, ma l'avviso è rivolto a ODV/APS per la gestione; accesso per i cittadini non documentato.

## Stato scheda e conteggio
- Vittorio Veneto resta **parziale**: Servizi Sociali e recapiti ora documentati; sportello ULSS2 individuato, ma applicazione alle esenzioni per invalidità da confermare; bonus SAVNO scaduto; due pagine trasporto con allegati/discrepanze da risolvere.
- Comuni completati oggi: **0**.
- Comuni integralmente chiusi in attesa: **0**.
- Schede parziali nel lotto: **3** (Belluno, Conegliano, Vittorio Veneto).
- Solo anagrafica: **1** (Susegana).
- Richieste ufficiali senza risposta per campi specifici: **3** (Belluno, Conegliano, Susegana).
- Misura Piave documentata per 39 Comuni: non conteggiata come 39 schede complete.


## Verifica supplementare — 29/11/2026, ore 17:00

### Archivio richieste e risposte
- Consultato nella Library il documento TutelApp_registro_risposte_enti.md (prima versione 12/11/2026): contiene otto casi letti l'11/11 e non registra risposte per i Comuni veneti di questo lotto. La ricerca nella Library non ha restituito una scheda classificata per Conegliano, Susegana o Belluno.
- Verificata la prova di invio in Gmail con ricerca in:sent e lettura dei messaggi completi:
  - **Conegliano:** richiesta inviata il 06/11/2026 a servizisociali@comune.conegliano.tv.it; oggetto «Verifica dei dati del Comune di Conegliano su TutelApp». Nessuna risposta dalla casella indicata al 29/11. Stato dei quesiti inviati: **CHIUSO – IN ATTESA DI RISCONTRO**.
  - **Susegana:** richiesta inviata il 20/11/2026 a servizisociali@comune.susegana.tv.it; oggetto «TutelApp – Susegana: verifica delle informazioni mancanti per i cittadini». Nessuna risposta dalla casella indicata al 29/11. Stato dei quesiti inviati: **CHIUSO – IN ATTESA DI RISCONTRO**.
  - **Belluno:** richieste inviate il 16/11/2026 a poninclusione@comune.belluno.it e il 19/11/2026 a ambitoven01@comune.belluno.it; nessuna risposta da queste caselle al 29/11. Stato dei quesiti inviati: **CHIUSO – IN ATTESA DI RISCONTRO**.
- La chiusura riguarda soltanto le informazioni richieste e non fornite: non prova che servizi o contributi non esistano e non rende complete le schede. Susegana resta **solo anagrafica**.

### Correzioni documentali e audit scheda Vittorio Veneto
- Corretto nella proposta il canale del contributo rette prima infanzia: l'email dell'Ufficio Asilo Nido è un contatto informativo, non un canale di presentazione dichiarato dall'avviso.
- Corretto il vecchio esito del trasporto scolastico disabili: la pagina comunale aggiornata 20/10/2026 elenca PDF e DOCX e la scadenza 30/11/2026; gli allegati non sono stati acquisiti.
- Confermata una discordanza ERP: la pagina comunale del 06/11/2026 indica solo appuntamento, mentre il bando integrale prot. 0042659/2026 ammette anche raccomandata A/R. Per il contenuto della domanda prevale il bando; la pagina web è incompleta.
- Audit di frontend/src/config/comuni/demo/vittorio-veneto.ts su main (blob e2a3a2aa71e6d18df162cc1d29aa0d00316b83af): telefono e orari dei Servizi Sociali derivano da pagina aggiornata nel 2023; la card nido dichiara un invio email non previsto dal bando; la card ERP omette la raccomandata A/R; la card SAVNO è ancora visibile 14 giorni dopo la scadenza e va rimossa secondo la regola dei 10 giorni. Le correzioni applicative non sono state eseguite perché lo strumento disponibile sostituisce il file completo.
- Carta Dedicata a te 2026–2027: pagina comunale aggiornata il 03/11/2026 riletta; la card esistente è già presente, quindi non si crea un duplicato. Fonte: https://www.comune.vittorio-veneto.tv.it/home/vivere/Servizi-Sociali/Contributi--assegni-e-sussidi-economici/Carta-acquisti-dedicata-a-te.html.

### Stato e controlli
- PR #416 (Monza FNA) risulta **merged**; bonus.ts non è più occupato da quella PR. Resta non modificato perché l'unico aggiornamento disponibile sostituisce il file intero.
- PR #423: **10 commit ahead / 0 behind** rispetto a main a1e6677963bd0602f684fedb5c4b86d921849944; head febb98bb4333b5402a03ce49bc05da3df093adc9; due soli documenti nella PR.
- GitHub Actions run #563, job controlli: **success**, inclusi «Rapporto completo» e «Confronto con il ramo di destinazione».
- Netlify Deploy Preview 6b0c4e3487b0a441ae505427 sul commit febb98bb4333b5402a03ce49bc05da3df093adc9: **canceled** («Canceled build due to no content change»); nessuna preview aggiornata da aprire. Avviso visibile UI #270 non verificato.
- Test Node locali non eseguiti: il tentativo reale di git ls-remote https://github.com/appleila12-ai/demo-comuni-ok.git refs/heads/main è fallito con `fatal: unable to access 'https://github.com/appleila12-ai/demo-comuni-ok.git/': Could not resolve host: github.com` (exit 128). Non era disponibile un clone locale; si usa l'esito CI, senza simulare i tre comandi.
- Nessuna modifica applicativa, nessuna email inviata, nessun merge o deploy.

### Conteggio reale del lotto
- Comuni completati oggi: **0**.
- Verifiche chiuse in attesa di riscontro per i quesiti inviati: **3** (Belluno, Conegliano, Susegana).
- Schede con dati già presenti ma ancora parziali: **3** (Belluno, Conegliano, Vittorio Veneto).
- Solo anagrafica: **1** (Susegana; compreso anche nei 3 casi in attesa).
- Misura Piave documentata per 39 Comuni: non conteggiata come 39 schede complete.
- Obiettivo giornaliero: **0/20 Comuni completati**.


## Aggiornamento controlli commit 3181c5c — 29/11/2026, ore 18:55

- GitHub Actions run **#566** sul commit `3181c5cea3719300af6f78b6b786d6159870b4fd`: completato con esito **success**. Job `controlli` e tutti i passaggi completati; i log confermano `node frontend/scripts/controlla-dati.js --max 25`, `--confronta origin/main` e `--classifica origin/main`.
- Netlify Deploy Preview per lo stesso commit: **canceled** (deploy `6b0c6419a9f61a6ff8fe8d88`). Lo stato positivo del controllo combinato non equivale a una preview disponibile: non esiste un URL di anteprima da aprire e la verifica visiva UI #270 resta non eseguita.
- Confronto aggiornato con main: **13 commit ahead / 0 behind**, quattro file documentali, nessun file applicativo modificato.
- PR #423 resta in bozza. Nessun merge, pubblicazione o deploy manuale.


## Esito finale controlli PR #423 — 29/11/2026, ore 19:05

- Head PR: `0acf79b7d8a2a17f7e7b3095b3ccb56f3e6f339a`; confronto con main `a1e6677963bd0602f684fedb5c4b86d921849944`: **15 ahead / 0 behind**, quattro file documentali, nessun file applicativo.
- GitHub Actions run **#567**: completato **success**. Job `controlli` riuscito; log: `node frontend/scripts/controlla-dati.js --max 25`, `--confronta origin/main`, `--classifica origin/main` eseguiti senza errore.
- Netlify Deploy Preview sul commit `0acf79b`: **canceled** (deploy `6b0c6920746c2bad7a3376f8`). Il check di stato non fornisce una preview utilizzabile; nessuna verifica visiva dell'avviso #270.
- Il comando locale senza opzioni non è stato eseguito: repository assente nell'ambiente locale. La verifica CI è quella sopra descritta.
- PR #423 resta draft; nessun merge, pubblicazione o deploy manuale.


## Ultimo aggiornamento del checkpoint PR #423 — 29/11/2026, ore 19:10

- Head verificato: `ee9f368c2f68fe52b507804a59753b4d5a363701`; 17 commit ahead / 0 behind; quattro documenti, nessun file applicativo.
- GitHub Actions run **#568** sul medesimo head: **success**; completati rapporto `--max 25`, confronto con `origin/main` e classificazione `origin/main`.
- Netlify Deploy Preview sul medesimo head: **canceled** (deploy `6b0c694f7319addf2cf20e48`); nessuna preview utilizzabile, avviso UI #270 non verificato.
- PR #423 resta draft; nessun merge, pubblicazione o deploy manuale.
