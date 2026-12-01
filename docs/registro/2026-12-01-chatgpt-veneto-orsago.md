# Registro — Orsago (TV), ricognizione istituzionale

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo: `dati/2026-11-29-chatgpt-veneto-misure-vittorio`
- PR: https://github.com/appleila12-ai/demo-comuni-ok/pull/423 (draft aperta)
- Regione assegnata: Veneto
- ATS: VEN_07 — Conegliano
- Comune: Orsago (TV), codice ISTAT 026053, slug orsago
- Stato: **PARZIALE — solo anagrafica su main; ricognizione documentale nella PR**
- Proposta completa: `docs/proposte/2026-12-01-chatgpt-veneto-orsago.md`

## Conteggio reale

- Comuni completati in questa verifica: **0**.
- Comuni chiusi in attesa di riscontro: **0**.
- Comuni parziali documentati in questa verifica: **1 — Orsago**.
- Orsago non è una scheda app e non incrementa i completamenti.
- Obiettivo giornaliero: **0/20 Comuni completati**.

Nel lotto documentale del 01/12/2026 sulla PR #423 risultano ora 7 Comuni con ricognizione parziale (Colle Umberto, Cordignano, Fregona, Gaiarine, Mareno di Piave, San Pietro di Feletto, Orsago). Nessuno dei sette è contato come Comune completato; i registri dei singoli Comuni restano la fonte del loro stato.

## Verifiche svolte

1. Letto `CHATGPT_WORKFLOW.md` su main, `AGENTS.md`, `docs/INDICE-ARCHIVI.md`, `docs/coordinamento/ASSEGNAZIONI.md` sul ramo richiesto, `docs/AUTORIZZAZIONI.md`, issue #262, #267 e #270.
2. Verificata la lista delle PR aperte e i file modificati dalla PR #423. Non sono stati modificati file già toccati dalla PR, né file protetti.
3. Verificati gli ultimi 10 commit di main; il commit più recente letto è `cf984306f1ba596cf744f149236ae9f8787a7dfa`.
4. Verificata l'anagrafica ISTAT su main: record Orsago presente con flag scheda 0. Il Comune non compare in `demo/index.ts` né in `destinatari.ts`; non esiste il file demo.
5. Ricerca istituzionale del Comune, dell'ATS VEN_07, dell'ULSS 2, della Regione Veneto e del gestore Piave Servizi.
6. Verificati i dati di bonus locali, misure regionali, servizi sociali, accesso ticket e associazioni; le lacune sono riportate nella proposta.
7. Ricerca Library ChatGPT e Gmail per Orsago senza corrispondenza pertinente. Google Drive non è esposto tra i connettori disponibili: archivio classificato da Claude non verificabile in questo ambiente. Nessuna email inviata.

## Dati e fonti principali

- Regione Veneto, Decreto n. 20219 del 20/10/2026, Allegato A: https://burv-be.regione.veneto.it/api/PublicAtti/594404/DownloadAttachmentAtto/ALLEGATO%20A.PDF
- Comune di Orsago, Servizi alla Persona e modulistica: https://www.comune.orsago.tv.it/home/amministrazione/documenti/Documento-19.html
- Comune di Orsago, liberalità Piave Servizi 2026: https://www.comune.orsago.tv.it/notizie/Liberalit--Piave-Servizi---anno-2026.html
- Piave Servizi, regolamento 2026–2028: https://www.piaveservizi.eu/dam/jcr%3A443fb888-bfad-43ae-a07e-fc10eddebc05/0_Regolamento_Liberalit%C3%A0PS_2026-2028.pdf
- Comune di Orsago, agevolazione rifiuti: https://www.comune.orsago.tv.it/notizie/Agevolazione-rifiuti-urbani.html
- Comune di Orsago, contributo doposcuola 2026/2027: https://www.comune.orsago.tv.it/notizie/Contributo-doposcuola-2026-2027.html
- Regione Veneto, aiuti per gli studenti: https://www.regione.veneto.it/web/rete-degli-urp-del-veneto/scuola-aiuti-agli-studenti
- Comune di Orsago, associazioni: https://www.comune.orsago.tv.it/home/vivere/Associazioni.html
- ULSS 2, Casa della Comunità di Codognè: https://www.aulss2.veneto.it/Casa-della-Comunita-di-Codogne

Tutte le pagine sono state consultate il 01/12/2026. Le fonti regionali ATS già raccolte nella PR #423 sono riutilizzate, non duplicate.

## Blocchi e prossimo passo

- **Drive:** verificare la cartella classificata da Claude prima di qualsiasi richiesta; non disponibile in questa sessione.
- **Comune/SAVNO:** chiarire la discordanza tra avviso 2026 e PDF datato 2025.
- **ATS VEN_07:** cercare l'avviso operativo 2026/2027 per DGR 1266 e DGR 830.
- **ULSS 2:** chiarire lo sportello amministrativo assegnato a Orsago per esenzioni ticket; non presumere che sia Codognè.
- **Servizi alla Persona:** aggiornare i dati dei servizi elencati nella modulistica 2023.
- **Associazioni:** verificare attività e data di aggiornamento prima di inserirle nell'app.
- **App:** attendere la liberazione dei file `destinatari.ts` e `demo/index.ts` dalla PR #423; non creare una scheda apparentemente completa e senza l'avviso UI richiesto dall'issue #270.

## Controlli

- Node locale: non eseguito. Il repository non è montato nell'ambiente; il tentativo di accesso Git remoto con `git ls-remote` è fallito con `Could not resolve host: github.com`.
- Controlli da leggere su GitHub Actions dopo il commit: `--confronta origin/main`, `--classifica origin/main` e controllo senza opzioni.
- Anteprima Netlify: da verificare dopo il nuovo commit; nessun deploy o pubblicazione manuale eseguiti.
- Classe prevista: A (soli documenti); nessuna modifica a dati o UI.
- Nessun merge, nessun invio email.


## Esito controlli successivo al commit

- Ultimo commit della ricognizione: `0ee7349434e3481db7715abb78d14e24ad219658`.
- GitHub Actions: run **46581962413**, job **controlli**, conclusione **success**. Sono passati il rapporto `controlla-dati.js --max 25`, il confronto `--confronta origin/main` e la classificazione `--classifica origin/main`. Il comando senza opzioni non è stato eseguito da questo workflow.
- Netlify: il tentativo sul commit corrente è stato annullato con il messaggio **“Canceled build due to no content change”**; non è un errore di compilazione. L'ultimo deploy-preview pronto per il ramo è il deploy **6b0e2b7a547731df96d3f3d8**, creato il 01/12/2026 alle 02:05, sul commit precedente `2d33b205321adca4fd10c3987b5d60f2132f6958`. URL: https://6b0e2b7a547731df96d3f3d8--tutelappcomuni.netlify.app/
- La pagina e lo screenshot della preview non sono risultati apribili tramite il browser disponibile; il deploy risulta comunque `ready` su Netlify. Nessuna modifica applicativa è stata fatta in questo intervento.
- PR #423 resta aperta; nessun merge, nessuna pubblicazione e nessuna email.


### Addendum tecnico — ultimo controllo della sessione

- Commit aggiornamento registro: `32f12199aab72da46693ed0b0e45aa3a9a5abf16`.
- GitHub Actions run **46582212176** (n. 707): job `controlli` concluso **success** anche sul commit di aggiornamento del registro.
- Netlify ha annullato il deploy-preview associato al commit con `Canceled build due to no content change`; non è stato un errore di compilazione.
- L'ultimo deploy-preview pronto resta `6b0e2b7a547731df96d3f3d8`, sullo stesso ramo ma su un commit precedente; nessun contenuto applicativo è cambiato in questa sessione.
- Il browser disponibile non ha aperto né l'URL della preview né lo screenshot: lo stato `ready` è verificato dal connettore Netlify, ma la verifica visiva non è stata completata.
