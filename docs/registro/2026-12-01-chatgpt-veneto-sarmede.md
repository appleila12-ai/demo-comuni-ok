# Registro — ricognizione documentale Sarmede (TV)

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / [PR #423](https://github.com/appleila12-ai/demo-comuni-ok/pull/423) (draft)
- Comune: Sarmede (TV), ISTAT 026078, slug `sarmede`
- Classe prevista: **A — sola documentazione**
- Stato: **PARZIALE**; presente nell'anagrafica, `ha_scheda=0`, nessun file demo o import in `demo/index.ts`.

## Cosa è cambiato

Aggiunta una ricognizione documentale in:
- `docs/proposte/2026-12-01-chatgpt-veneto-sarmede.md`

La ricognizione documenta ATS VEN_07 e Distretto ULSS 2 Pieve di Soligo, ufficio sociale e procedimenti elencati, misure nazionali/regionali e Piave Servizi, procedure ticket ULSS 2, associazioni visibili e destinatario ordinario candidato.

Non è stata modificata alcuna scheda comunale o voce applicativa. In particolare non sono stati toccati `destinatari.ts` (già modificato dalla PR #423), `bonus.ts` (modificato dalla PR #427), `demo/index.ts`, `comuni-istat.json` o la UI.

## Fonti principali consultate il 01/12/2026

| Ambito | Fonte | Esito |
|---|---|---|
| ATS VEN_07 | https://burv-be.regione.veneto.it/api/PublicAtti/594404/DownloadAttachmentAtto/ALLEGATO%20A.PDF | Sarmede elencato nell'ATS VEN_07 – Conegliano |
| Riparto famiglie fragili | https://burv-be.regione.veneto.it/api/PublicAtti/595534/DownloadAttachmentAtto/Dgr_1266_26_AllegatoB.pdf | 174.316,93 euro complessivi all'ATS VEN_07; non quota individuale/comunale |
| Servizi sociali | https://comune.sarmede.tv.it/it/unita_organizzative/ufficio-assistenza-sociale | Contatti, orari e procedimenti elencati; pagine di dettaglio telematiche HTTP 502 |
| LPU ATS VEN_07 | https://comune.sarmede.tv.it/it/news/avviso-pubblico-lavori-di-pubblica-utilita-e-cittadinanza-attiva | Progetto 2025/26 concluso |
| Carta Dedicata a Te | https://www.comune.sarmede.tv.it/it/news/carta-dedicata-a-te-2026-207-elenco-beneficiari | Avviso comunale 04/11/2026; allegati nominativi non aperti |
| Piave Servizi | https://www.comune.sarmede.tv.it/it/news/bonus-acqua-2026 | Termine 30/11/2026 trascorso |
| Regolamento Piave Servizi | https://www.comune.sarmede.tv/s3/6648/allegati/0_regolamento_liberalitaps_2026-2028-1.pdf | Requisiti ISEE fino a 16.000 euro; importo annuale 5,08–35,56 euro per composizione familiare |
| Fattore Famiglia 2026/27 | https://burv.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=589548 | DGR 830/2026 approvata; dettagli operativi 2026/27 non acquisiti |
| Ticket | https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo | Procedure ULSS 2 riutilizzate; nessuno sportello assegnato a Sarmede |
| Statuto e associazioni | https://comune.sarmede.tv.it/s3/6648/allegati/vl87r5-statuto-1-_-1.pdf | Art. 38 istituisce albo comunale in due sezioni; elenco completo non reperito |
| Pro Loco | https://www.comune.sarmede.tv.it/it/vivere/745075 | Scheda comunale aggiornata 02/07/2024; contatti da riconfermare |
| CER Prealpi Trevigiane | https://www.comune.sarmede.tv.it/it/news/comunita-energetica-unione-montana-delle-prealpi-trevigiane | Associazione non riconosciuta costituita 15/01/2025; stato operativo 2026 da riconfermare |
| Destinatario generale | https://www.comune.sarmede.tv.it/it/unita_organizzative/area-amministrativa-demografici-cultura-pubblica-istruzione-assistenza-sociale | `segreteria@comune.sarmede.tv.it`, pagina aggiornata 01/12/2025 |

## Dati mancanti / impedimenti documentati

1. Il portale telematico comunale collegato ai procedimenti di bonus economici, contributo per familiare non autosufficiente, ICD e barriere architettoniche ha restituito HTTP 502.
2. I collegamenti della sezione Amministrazione trasparente per criteri e atti di concessione hanno restituito HTTP 400 per reindirizzamento.
3. La pagina locale del Buono Libri 2026/27 restituisce HTTP 410; il risultato indicizzato non è stato usato per importi o requisiti.
4. Non è stato reperito l'elenco completo dell'albo comunale delle associazioni, pur essendo previsto dall'art. 38 dello Statuto.
5. Non è stata individuata una sede ULSS 2 specificamente assegnata ai residenti di Sarmede.
6. La ricerca Gmail “Sarmede” non ha restituito conversazioni; nessun riferimento trovato nei commenti dell'issue #262, nel documento bozze email Claude del 30/11/2026 o in `docs/informazioni-mancanti.md`. La Library non ha restituito un archivio di richieste/risposte per Sarmede. Non è disponibile un connettore Google Drive dedicato in questa sessione.
7. Non è stato individuato un avviso SAVNO 2026 specifico per Sarmede; il mancato reperimento non prova l'assenza di agevolazioni.

Nessuna email inviata o preparata. Non è stato usato lo stato “CHIUSO – IN ATTESA DI RISCONTRO”.

## Controlli

- Verifica anagrafica: Sarmede presente con codice ISTAT 026078 e `ha_scheda=0`.
- Verifica branch: nessuna proposta o registro Sarmede già presente; nessuna voce Sarmede in `demo/index.ts` o `destinatari.ts` sul ramo.
- Verifica PR aperte: 8 PR aperte lette e relativi file modificati esaminati. Nessun file applicativo modificato da questa ricognizione.
- Comandi Node `--confronta origin/main`, `--classifica origin/main` e senza opzioni: tentati nel container; tutti falliscono con `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'` perché non è montato un checkout del repository.
- GitHub Actions run **46624092215** (run 746), sul commit finale `d6f9453da00b2dc22d324f6cc496f818958ce31d`: job `controlli` concluso con `success`; eseguiti `--max 25`, `--confronta origin/main` e `--classifica origin/main`.
- Netlify Deploy Preview `6b0e9d5710dcdd7aef68bcd4`: build annullata nella fase di confronto contenuti (`Canceled build due to no content change`) perché il commit è solo documentale; nessun URL di anteprima e nessuna verifica visiva. Nessun cambiamento UI.
- Issue #270: nessuna scheda modificata; prima di una futura scheda occorre verificare l'avviso visibile in UI.

## Conteggio reale

- Comuni completati: **0**
- Comuni chiusi integralmente in attesa di riscontro: **0**
- Comuni parziali aggiornati in questa esecuzione: **1 — Sarmede**
- Email inviate: **0**
- Schede applicative modificate: **0**
- Merge/pubblicazioni: **0**
- Obiettivo giornaliero: **0/20 Comuni completati**

## Prossimo passo

Recuperare gli atti e le pagine telematiche comunali non accessibili, ottenere l'albo associazioni e la conferma ULSS 2 sullo sportello competente. Solo dopo si potrà valutare una scheda applicativa, previa verifica di tutti i campi obbligatori e dell'avviso visibile richiesto dall'issue #270.

## Addendum 01/12/2026 — avviso Bonus acqua e recapito sociale

- Verificato l'avviso comunale Bonus acqua 2026, pubblicato/aggiornato il 10/11/2026: ISEE ≤ €16.000, residenza a Sarmede, utenza idrica domestica residente o condominiale con residenza coincidente; documenti richiesti: ISEE, documento e ultima bolletta; invio email a servizisociali@comune.sarmede.tv.it o consegna previo appuntamento.
- Termine annualità 2026: 30/11/2026, scaduto al controllo 01/12/2026. La pagina non riporta importi individuali; nessun importo inserito.
- Nuova discrepanza da risolvere: l'avviso 2026 indica 0438 582740, la pagina ufficio aggiornata 10/10/2025 indica 0438 582770. L'email è confermata dall'avviso 2026.
- Fonte: https://www.comune.sarmede.tv.it/index.php/it/news/2075698 (consultata 01/12/2026).
- Stato resta PARZIALE; nessuna richiesta inviata, nessuna modifica applicativa.

## Addendum 01/12/2026 — regolamento Piave Servizi letto integralmente e recapiti chiariti

- Aperto e letto il PDF ufficiale Piave Servizi, approvato dal CdA il 13/10/2026. Per ISEE in corso di validità ≤ €16.000, la liberalità annuale è: 1 componente €5,08; 2 €10,16; 3 €15,24; 4 €20,32; 5 €25,40; 6 €30,48; 7 o più €35,56.
- Gli importi sono annuali, non mensili, e si riferiscono ai componenti del nucleo familiare anagrafico residenti presso l'utenza. Per l'utenza diretta il richiedente deve essere intestatario del contratto domestico residente attivo, residente all'indirizzo di fornitura e componente del nucleo ISEE; per l'indiretta deve risiedere all'indirizzo del condominio ed essere componente del nucleo ISEE.
- Domanda ai Servizi Sociali comunali entro il 30 novembre di ogni anno 2026–2028, con codice fornitura, ISEE, documento e ultima bolletta (o contratto se non è ancora stata emessa la prima bolletta). La domanda 2026 è scaduta il 30/11/2026; il regolamento non prova che il Comune abbia già pubblicato l'avviso per il 2027.
- Rettifica telefonica: 0438 582770 è il numero diretto dell'Ufficio Assistenza Sociale (pagina aggiornata 15/10/2026); 0438 582740 è il centralino/contatto generale del Comune, riportato anche nell'avviso Bonus acqua 2026. Non si tratta di due numeri discordanti dello stesso ufficio.
- Fonti consultate il 01/12/2026: https://www.piaveservizi.eu/home/Servizi/agevolazioni/liberalitaPS.html ; regolamento PDF https://www.piaveservizi.eu/dam/jcr%3A443fb888-bfad-43ae-a07e-fc10eddebc05/0_Regolamento_Liberalit%C3%A0PS_2026-2028.pdf ; https://comune.sarmede.tv.it/it/unita_organizzative/ufficio-assistenza-sociale ; https://comune.sarmede.tv.it/it/news/bonus-acqua-2026.
- Correzione della precedente nota: la pagina comunale dell'avviso non esponeva la tabella degli importi; la tabella è stata recuperata dal regolamento ufficiale allegato sul sito del gestore. La nota precedente non va quindi interpretata come assenza di importi nel regolamento.
- Stato resta PARZIALE; nessuna modifica applicativa, nessuna richiesta o email inviata.
## Addendum controlli GitHub / Netlify — 01/12/2026

- Ultimo commit documentale della ricognizione: `ff7df10431bcc823a5dca0974caf267de726b189`.
- GitHub Actions, workflow «Controlli dati TutelApp», run [#759](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46631360828): **success** sul commit `ff7df10431bcc823a5dca0974caf267de726b189`.
- Netlify deploy-preview sullo stesso commit, ID `6b0ea791b4230dcec857c792`: **error / build annullata** nella fase `checking build content for changes`, messaggio `Canceled build due to no content change`; nessuna nuova preview generata. Il deploy applicativo precedente della PR, ID `6b0dd8612b3c9b342a369183`, è ancora `ready` sul commit `c5fa51da106d65bf549ae34dfe394eff58d63efe`, alias https://deploy-preview-423--tutelappcomuni.netlify.app, ma non include i nuovi soli documenti Sarmede.
- Tentata apertura browser dell'anteprima esistente su `/` e `/treviso`: entrambe non accessibili allo strumento di consultazione (`URL ... is not accessible via this tool`). Nessuna verifica visiva dichiarata. Nessuna pagina Sarmede è disponibile perché non esiste ancora una scheda applicativa.
- I tre comandi locali `node frontend/scripts/controlla-dati.js --confronta origin/main`, `--classifica origin/main` e senza opzioni sono stati ritentati: tutti falliscono con `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'`; `pwd` restituisce `/` e non è presente un checkout del repository.
- Confronto aggiornato `main...dati/2026-11-29-chatgpt-veneto-misure-vittorio`: **235 commit ahead / 2 behind**, stato `diverged`; base main `f8f15cf7f0f136b48bfd49d1f829632690a47b68`, merge-base `cf984306f1ba596cf744f149236ae9f8787a7dfa`. PR #423 risulta mergeable, ma non è stato eseguito rebase/merge.
- Nessuna modifica applicativa, nessuna email inviata, nessuna pubblicazione o deploy manuale. Sarmede resta PARZIALE: 0 completati, 0 chiusi in attesa, 1 parziale aggiornata.