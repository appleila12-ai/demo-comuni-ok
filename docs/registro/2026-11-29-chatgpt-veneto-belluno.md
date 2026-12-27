# Belluno: verifica servizi sociali, ATS, ticket e misure locali

- Data: 29/11/2026
- Autore: ChatGPT
- Ramo / PR: dati/2026-11-27-chatgpt-veneto-lotto-chiusura / #417
- Classe prevista: A (documentazione)

## Cosa è cambiato

| Archivio | Voce | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| Proposta comunale | belluno | Nuova proposta documentale, nessuna modifica app | https://www.comune.belluno.it/myportal/C_A757/api/content/download?id=693afd45f232a5008d52c9d2 | 29/11/2026 | parziale |
| ATS | VEN_01 | Recapiti del documento di progetto | https://www.comune.belluno.it/myportal/C_A757/api/content/download?id=66aa094505c35b008b5f9ff4 | 29/11/2026 | verificato per il progetto, non generalizzare |
| Ticket | ULSS 1 Dolomiti | Procedura invalidità e reddito | https://www.aulss1.veneto.it/apridoc/98C210CEFFC84037B983AF21925EFD4B7334 | 29/11/2026 | verificato |
| Ticket | ULSS 1 Dolomiti | Esenzioni reddito e contatti | https://www.aulss1.veneto.it/news-esenzioni-ticket-guida-pratica | 29/11/2026 | verificato |
| Disabilità | ULSS 1 Dolomiti | Contatti Servizio Sociale Disabilità | https://www.aulss1.veneto.it/ssd-servizio-sociale-disabilit-distretto-di-belluno | 29/11/2026 | verificato |
| Bonus locali | Belluno | Individuati atti amministrativi 2026, avvisi e requisiti non ancora acquisiti | https://trasparenza.comune.belluno.it/L190/atto/lista/218645?activePage=107&idSezione=80&justGrid=1&menu=1&order=asc&search=&sort=unita | 29/11/2026 | parziale |

## Rimozioni

Nessuna.

## Controlli

- Nessun file applicativo modificato.
- Comandi Node non eseguiti: ambiente locale/checkout non disponibile in questa sessione.
- Controlli GitHub della PR #417 da rivalutare sul nuovo head.
- Anteprima Netlify: non disponibile/verificata per questa integrazione documentale.
- Nessuna modifica UI, nessuna email inviata, nessun merge/deploy.

## Integrazione verifica Fattore Famiglia

Acquisita la determina comunale n. 303 del 01/04/2026 e l'avviso integrale: https://www.comune.belluno.it/myportal/C_A757/api/content/download?id=69ce8815bc6e45008ba3a99a. L'avviso riguardava servizi 0–3 anni frequentati dal 01/09/2025 al 31/08/2026; voucher 900–1.500 euro; ISEE ordinario 2026 fino a 22.000 euro e ISEE Fattore Famiglia fino a 15.000 euro; domande online 01/04–15/05/2026 con SPID/CIE. **Scaduto al 29/11/2026**; non inserirlo come aperto/attivo e non creare ora una voce chiusa oltre 10 giorni. Verificare un eventuale nuovo avviso 2026/2027.

## Cosa manca

1. Avviso completo Fattore Famiglia 2026 e stato delle domande.
2. Avvisi comunali correnti per disabilità, anziani, caregiver, famiglie e barriere.
3. Recapiti/orari aggiornati Servizi Sociali e SER.S.A.
4. Destinatario aggiornato per «Scrivi al tuo Comune».
5. Verifica UI issue #270.
6. Verificare se richieste pregresse a Belluno risultano già inviate: PR #421 segnala Belluno tra i recapiti ancora da chiedere; prima di qualsiasi contatto consultare archivio email Drive. Nessuna richiesta viene inviata da questa sessione.


## Aggiornamento del 29/11/2026 — nuove fonti, richiesta inviata e destinatario

### Nuove misure regionali
- DGR Veneto 1266 del 30/10/2026, BUR 03/11/2026: € 4.035.114,07 a 24 ATS; riparto Allegato B per ATS VEN_01: € 96.842,74. È una dotazione dell'ambito da attuare localmente, non un voucher individuale già aperto. Nessun avviso locale VEN_01 con requisiti e scadenza trovato al 29/11.
  - https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=595534
  - https://burv-be.regione.veneto.it/api/PublicAtti/595534/DownloadAttachmentAtto/Dgr_1266_26_AllegatoA.pdf
  - https://burv-be.regione.veneto.it/api/PublicAtti/595534/DownloadAttachmentAtto/Dgr_1266_26_AllegatoB.pdf
- DGR 1421 del 26/11/2026: intervento aggiuntivo da € 500 per famiglie numerose, ma limitato a cinque ATS; VEN_01/Belluno è escluso. https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=597705
- DGR 830 del 28/07/2026: Fattore Famiglia 2026/27 per servizi 0–3 anni, dotazione regionale € 4.638.622,07; finestra e importo individuale non risultano definiti nella deliberazione. https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=589548

### Atti locali
- Determina 431/2026: fondo ATER 2026 per inquilini indigenti, ma non è stato trovato un avviso con requisiti e modalità individuali: https://trasparenza.comune.belluno.it/L190/atto/lista/126390?activePage=146&idSezione=80&justGrid=1&menu=1&order=desc&search=&sort=oggetto
- Determina 722/2026: servizi residenziali/semiresidenziali per anziani tramite SER.S.A., impegno di spesa 2026: https://trasparenza.comune.belluno.it/L190/atto/lista/238312?activePage=2&idSezione=80&justGrid=1&menu=1&order=desc&search=&sort=dataPubblicazione
- Determina 196/2026: graduatorie beneficiari DGR 585/2025; determina 146/2026: accertamento/impegno della stessa misura. La precedente annualità famiglie fragili risulta quindi conclusa. Fonte: https://trasparenza.comune.belluno.it/L190/atto/lista/93695?activePage=77&idSezione=80&justGrid=1&menu=1&order=desc&search=&sort=unita

### Email: prova verificata
Gmail Posta inviata contiene la richiesta del 16/11/2026 a poninclusione@comune.belluno.it, oggetto «TutelApp – verifica contributi e servizi sociali del Comune di Belluno e Ambito VEN_01». La richiesta copriva recapiti/orari sociali, contributi comunali/ATS, misure regionali e destinatario «Scrivi al tuo Comune». Nessuna risposta trovata da poninclusione@comune.belluno.it o ambitoven01@comune.belluno.it fino al 29/11.
- Servizi sociali e bonus comunali/ATS: richiesta effettivamente inviata, quindi stato corretto «CHIUSO – IN ATTESA DI RISCONTRO» / `chiesto` secondo issue #262.
- Ticket ULSS 1: nessuna richiesta inviata; resta «richiesta da inviare/informazioni mancanti». Nessun invio duplicato.

### Destinatario generico
La Regione del Veneto pubblica per Belluno `info@comune.belluno.it` (ordinaria) e `belluno.bl@cert.ip-veneto.net` (PEC): https://www.regione.veneto.it/web/rete-degli-urp-del-veneto/enti-belluno (lettura 29/11/2026). Proposta di sostituire la PEC con l'indirizzo ordinario nella voce Belluno di `destinatari.ts`. Nessuna modifica al file: il connettore sostituisce il file intero e il workflow richiede patch chirurgiche.

### Incoerenza da correggere dopo la PR
Sul ramo #417 `in-validazione.json` e `docs/informazioni-mancanti.md` mostrano ancora `da chiedere` per servizi sociali e bonus comunali, nonostante la richiesta del 16/11. I file sono già coinvolti nella PR aperta: non modificati. La voce esenzione ticket resta correttamente `da chiedere` perché non è stata inviata alcuna richiesta all'ULSS.

### Controlli e conteggi
- Comuni completati: 0.
- Comuni chiusi integralmente in attesa: 0; 2 sezioni di Belluno in attesa di risposta.
- Comuni parziali: 1 (Belluno).
- Nessun dato applicativo modificato, nessuna email inviata in questa esecuzione, nessun merge/deploy.
- Netlify: preview PR #417 pronta sul commit codice `763d6b3359bb83334118adc8236c6daea310a17f`: https://deploy-preview-417--tutelappcomuni.netlify.app/. Il tentativo sul commit documentale `c3af6586a60080aaaceaf7a6d569beb0561e623e` è stato cancellato da Netlify per "no content change". Il lettore web non ha aperto la pagina, quindi il messaggio visibile in UI non è stato verificato.
- GitHub Actions e comandi Node: da ricontrollare sul nuovo head; non c'è checkout locale disponibile per eseguire i tre comandi `controlla-dati.js`.


### Precisazioni di classificazione — 29/11/2026

- La determina comunale 303/2026 attua la DGR 1054/2025: l'avviso riguarda l'anno educativo **01/09/2025–31/08/2026**, con domande 01/04–15/05/2026. È scaduto; non è il nuovo intervento 2026/27. La prosecuzione per il 2026/27 è disciplinata dalla DGR 830 del 28/07/2026, con dotazione massima complessiva € 4.638.622,07 e successiva definizione delle graduatorie/entità del contributo: https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=589548
- Determina 155/2026: integrazione retta per specifici casi di persone anziane/adulte indigenti e rifugiati; non è un avviso generale.
- Determina 256/2026: approvazione elenco beneficiari L. 13/1989 per barriere architettoniche; non prova una nuova finestra aperta.
- La DGR 1266/2026 ripartisce € 96.842,74 a VEN_01, ma l'Allegato B precisa che la quota è usata dall'ATS in relazione alle domande pervenute: non attribuire l'importo a un singolo cittadino né inserirlo come voucher già disponibile.
- La DGR 1421/2026 prevede un contributo forfettario di € 500 per nucleo con parto trigemellare o almeno quattro figli, ISEE massimo € 40.000, ma solo negli ATS VEN_09, VEN_26, VEN_06, VEN_12 e VEN_08. Belluno/VEN_01 è escluso.


### Stato tecnico finale del ramo — 29/11/2026, 13:47 CET

- Head PR #417: `c9c64ce98a58cd5bb36a4e2dd980c7ab104c99a8`; PR ancora draft/open.
- Confronto con main: 23 commit ahead, 1 behind; `compare_commits` elenca 6 file rispetto al merge-base, mentre la lista PR espone 47 file. Disallineamento non risolto: nessun merge.
- GitHub Actions run #541: job `controlli` completato con successo. I log confermano `controlla-dati.js --max 25`, `--confronta origin/main` e `--classifica origin/main`. Il comando senza opzioni non è stato eseguito: clone locale fallito con `Could not resolve host: github.com`.
- Netlify: deploy-preview #417 pronto per il commit codice `763d6b3359bb83334118adc8236c6daea310a17f` (alias https://deploy-preview-417--tutelappcomuni.netlify.app/). I deploy successivi sui commit solo documentali, incluso `c9c64ce`, sono stati annullati con errore «Canceled build due to no content change». Il lettore web e il container non riescono ad aprire il dominio; avviso visibile UI non verificato.
- Nessun file applicativo modificato; nessun invio email, merge o deploy di produzione.


### Archivio email Servizi Sociali — 29/11/2026

Il CSV operativo `comuni-email-servizi-sociali-verifica.csv`, aggiornato/verificato il 27/11/2026, riporta Belluno (riga 138) con email Servizi Sociali vuota ed esito `NON TROVATA NELLA RICERCA INIZIALE`. La casella `info@comune.belluno.it` è il recapito generale per «Scrivi al tuo Comune», non il contatto dei Servizi Sociali. `ambitoven01@comune.belluno.it` è citata nell'avviso Fattore Famiglia 2025/26 per informazioni su quella specifica misura; non generalizzare. Non duplicare la richiesta del 16/11 a `poninclusione@comune.belluno.it`; attendere risposta.


### Chiusura checkpoint di questa esecuzione — 29/11/2026

- Head PR #417 al termine delle modifiche documentali: `d54215e588b1c5125ddba58410e7cdd019769ea0`.
- PR #417 resta draft/open; confronto con main: 26 ahead / 1 behind; 47 file nella lista PR contro 6 nel confronto dal merge-base. Disallineamento non risolto, nessun merge.
- GitHub Actions run #543 sul commit `d54215e`: completato con successo (job `controlli`).
- Netlify ha annullato il tentativo di deploy documentale per «no content change». L'ultima preview pronta resta quella del codice al commit `763d6b3`; la verifica visiva dell'avviso UI non è stata possibile.
- Conteggio Belluno: 0 Comuni completi; 0 Comuni chiusi integralmente in attesa; 1 Comune parziale; 2 sezioni con richiesta inviata e in attesa; ticket ULSS ancora da richiedere.
- Nessuna email inviata in questa esecuzione, nessuna modifica applicativa, nessun merge o deploy di produzione.


### Correzione puntuale data atto — 29/11/2026

La data della determina 722/2026 riportata nella proposta è stata corretta da 13/08/2026 a **17/08/2026**, come da Amministrazione Trasparente del Comune: https://trasparenza.comune.belluno.it/L190/atto/lista/125307?activePage=184&idSezione=80&justGrid=1&menu=1&order=asc&search=&sort=oggetto (controllata il 29/11/2026).


### Nuovo recapito diretto Servizi Sociali — 29/11/2026

Trovata una fonte comunale più recente della riga archivio vuota: avviso Prot. 59437/2025 del 11/12/2025, che identifica l'Ufficio Sociale, politiche educative e giovanili, istruzione e pubblica **0437 913264** e **amministrazionepolitichesociali@comune.belluno.it**: https://www.comune.belluno.it/myportal/C_A757/api/content/download?id=693afd45f232a5008d52c9d2.
Un rendiconto comunale del 08/04/2025 conferma Area Politiche Sociali, Piazza Duomo 2 e la stessa email, ma riporta numeri telefonici diversi (0437/913442 e 0437/913104): https://www.comune.belluno.it/myportal/C_A757/api/content/download?id=681b27f55c9bfb008bab572c.
Proposta documentale per `belluno.ts`: indirizzo Piazza Duomo 2, telefono 0437 913264, email amministrazionepolitichesociali@comune.belluno.it; orari vuoti. Nessuna modifica applicativa perché il connettore sostituisce il file intero e il workflow richiede modifiche chirurgiche. La richiesta del 16/11 resta in attesa solo per conferma e orari. La riga CSV del 27/11 con email vuota è superata da questa fonte.

## Addendum 01/12/2026 — bonus elettrico, ULSS 1 e Centro per la Famiglia

- Comune di Belluno, determinazione 762/2026 del 02/09/2026: affidamento del servizio di gestione delle pratiche del Bonus elettrico per disagio fisico tramite SGAte fino al 31/12/2028. Prova la gestione comunale, non identifica da sola lo sportello/recapito pubblico. Fonte: https://trasparenza.comune.belluno.it/L190/atto/lista/238862?activePage=1&idSezione=80&justGrid=1&menu=1&search=&sort= (consultata 01/12/2026).
- ARERA: misura per grave malattia con necessità di apparecchiature elettromedicali salvavita; non basta il verbale di invalidità. Domanda al Comune del titolare della fornitura o CAF delegato; certificato ASL con apparecchiature/ore/indirizzo, modulo B, documento e CF, POD e potenza. Nessun ISEE. Importi 2026 annui per POD: fascia minima €142,35–€208,05; media €284,70–€335,80; massima €423,40–€463,55, in funzione di potenza e consumo aggiuntivo. Fonti: https://www.arera.it/consumatori/bonus-sociale/bonus-per-gravi-condizioni-di-salute/quali-sono-i-requisiti-per-accedere-al-bonus-per-disagio-fisico ; https://www.arera.it/consumatori/bonus-sociale/bonus-per-gravi-condizioni-di-salute/come-si-ottiene-il-bonus-per-disagio-fisico ; https://www.arera.it/consumatori/bonus-sociale/bonus-per-gravi-condizioni-di-salute/a-quanto-ammonta-il-bonus-per-disagio-fisico (consultate 01/12/2026).
- ULSS 1, Non Autosufficienza/Disabilità Belluno: Via Feltre 57; 0437 516834; disabilita.bl@aulss1.veneto.it; lun/mer/ven 08:30–12:00, mar/gio 08:30–12:00 e 14:00–16:00; preferibile appuntamento. Servizi: sociale disabili, ICD, domiciliarità, integrazione lavorativa, centri diurni, comunità alloggio/residenziali, UVMD. Fonte: https://www.aulss1.veneto.it/non-autosufficienza-belluno (consultata 01/12/2026).
- ULSS 1, guida ticket pubblicata 31/03/2026 e aggiornata 18/06/2026: dal 01/04/2026 i codici economici regionali 7R2–7R5 sono sostituiti da E01–E04; validità annuale con scadenza 31 marzo; Distretto Belluno 0437 516757; per esenzioni da reddito esenzioni@aulss1.veneto.it e canali online. Non confondere con invalidità civile/lavoro. Fonte: https://www.aulss1.veneto.it/news-esenzioni-ticket-guida-pratica-marzo.
- DGR Veneto 201 del 24/03/2026, BUR 36 del 25/03/2026: ATS VEN_01, capofila Comune di Belluno, €48.251,87 per nuovo Centro per la Famiglia a Cibiana di Cadore. È una risorsa territoriale, non bonus individuale; apertura e orari non verificati. Fonte: https://bur.regione.veneto.it/BurvServices/pubblica/stampapdfburv.aspx?date=25%2F03%2F2026&num=36#page=125 (DGR, pag. 125) e https://bur.regione.veneto.it/BurvServices/pubblica/stampapdfburv.aspx?date=25%2F03%2F2026&num=36#page=144 (Allegato C, pag. 144).
- Issue #270: controllo statico di `frontend/src/config/comuni/types.ts` su main. Il commento di `daVerificare` dichiara che il flag non viene mostrato ai cittadini; non equivale all'avviso accessibile richiesto dalla issue. Non modificata la scheda Belluno e non modificata la UI.
- Stato Belluno resta PARZIALE. Bonus elettrico gestito localmente e requisiti documentati; contatto pubblico per la domanda ancora da confermare. Centro VEN_01 non ancora verificato come operativo. RIA/SoA/povertà minorile: atto di impegno 509/2026, nessun avviso locale trovato. Ticket e servizi ULSS aggiornati. Nessuna nuova email, nessuna duplicazione della richiesta del 16/11, nessuna modifica applicativa.
## Controlli finali e stato PR — 01/12/2026

- Ultimo commit della proposta Belluno (riferimento DGR 201 corretto): `6707d1f229802585e9f03e7e5a3ce41131b767ec`.
- GitHub Actions run [#762](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46632186526), commit registro precedente `ce33befab573c6496f7387291b542ea2dfdab872`: job `controlli` **success**. I log confermano esecuzione riuscita di `node frontend/scripts/controlla-dati.js --max 25`, `--confronta origin/main` e `--classifica origin/main`. Il comando senza opzioni non è eseguito dal workflow.
- Sul commit successivo `6707d1f` non risulta un nuovo run GitHub Actions (`fetch_commit_workflow_runs` ha restituito lista vuota).
- Netlify ha annullato i deploy-preview documentali per `Canceled build due to no content change`; l'ultimo deploy applicativo pronto della PR #423 resta sul commit precedente `c5fa51da106d65bf549ae34dfe394eff58d63efe`, alias https://deploy-preview-423--tutelappcomuni.netlify.app. Non è stato possibile aprire `/` o `/treviso` con il lettore web; nessuna verifica visuale UI dichiarata. Il nuovo bonus elettrico e le integrazioni Belluno sono solo documentali, non app.
- Tentati localmente i tre comandi richiesti: `--confronta origin/main`, `--classifica origin/main` e senza opzioni. Tutti falliscono con `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'`; `pwd` restituisce `/` e il checkout non è presente nell'ambiente.
- Confronto `main...dati/2026-11-29-chatgpt-veneto-misure-vittorio`: **241 commit ahead / 2 behind**, stato `diverged`, merge-base `cf984306f1ba596cf744f149236ae9f8787a7dfa`; PR #423 risulta mergeable al controllo. Nessun rebase/merge effettuato per non riscrivere il ramo condiviso.
- Belluno resta PARZIALE; 0 Comuni completati, 0 Comuni integralmente chiusi in attesa, 1 Comune parziale aggiornato documentalmente (Belluno). Due sezioni (servizi sociali e bonus comunali/ATS) restano in attesa della richiesta effettivamente inviata il 16/11; ticket non oggetto di richiesta. Nessuna email inviata in questa esecuzione, nessuna modifica app/UI, nessuna pubblicazione.