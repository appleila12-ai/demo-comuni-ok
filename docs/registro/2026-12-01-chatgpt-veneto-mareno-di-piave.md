# Veneto — ricognizione documentale Mareno di Piave (TV)

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — sola documentazione; da confermare con i controlli automatici.
- Comune: Mareno di Piave, codice ISTAT 026038, slug `mareno-di-piave`.
- Nessuna modifica applicativa, nessuna email inviata, nessuna pubblicazione o merge.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| anagrafica | 026038 / mareno-di-piave | verificato record esistente, `ha_scheda=0` | `frontend/src/content/comuni-istat.json` su main | 01/12/2026 | verificato |
| schede demo | mareno-di-piave | verificata assenza del file e dell'import in `demo/index.ts` | repository main | 01/12/2026 | verificato |
| asilo nido | Mareno di Piave | registrato regolamento 2025, criteri ISEE, riduzioni e priorità disabilità; non acquisita tariffa 2026/27 | https://www.comune.marenodipiave.tv.it/myportal/C_E940/api/content/download?id=6866a76ad5e98d008d150fcd | 01/12/2026 | servizio documentato; tariffe annuali da acquisire |
| Centro per la Famiglia | Mareno di Piave / ATS VEN_07 | registrata previsione di nuova attivazione; apertura effettiva non verificata | https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=579326 | 01/12/2026 | programmazione confermata, servizio operativo non confermato |
| disabilità | Centro Lavoro Guidato Angelo e Teresa Vendrame | registrata sede, telefono e email riportati dalla directory ULSS 2 | https://www.aulss2.veneto.it/Disabilit-Pieve-di-Soligo | 01/12/2026 | fonte ULSS ufficiale; pagina aggiornata 06/10/2023, recapiti da riconfermare |
| distretto | Mareno di Piave / Pieve di Soligo | verificata appartenenza al Distretto Pieve di Soligo | https://www.aulss2.veneto.it/index.cfm?action=mys.apridoc&iddoc=11022 | 01/12/2026 | verificato |
| esenzione ticket | Distretto Pieve di Soligo | registrato che gli sportelli ULSS 2 trattano esenzioni per patologia e reddito; nessuno sportello a Mareno è indicato nella pagina | https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo | 01/12/2026 | servizio distrettuale documentato; sede da precisare |
| destinatario | mareno-di-piave | individuata email generale ordinaria per il Comune; non inserita nel file occupato dalla PR | https://pagamentipa.comune.marenodipiave.tv.it/it | 01/12/2026 | fonte istituzionale verificata |
| bonus comunali / ATS | Mareno di Piave / VEN_07 | nessun avviso 2026 con requisiti e domanda individuato nelle pagine consultate; ricerca non esaustiva | https://www.comune.marenodipiave.tv.it/home e registro ATS VEN_07 del 30/11/2026 | 01/12/2026 | da completare; non prova assenza di aiuti |
| associazioni | Mareno di Piave | elenco locale non ancora verificato | sito comunale e Albo/RUNTS da consultare | 01/12/2026 | mancante |

## Risultato concreto

1. È stata verificata l'anagrafica ISTAT 026038: Comune presente, `ha_scheda=0`, senza scheda demo su main.
2. È stato documentato il regolamento dell'Asilo Nido comunale approvato il 27/03/2025: accesso 3–36 mesi, priorità residenti e priorità specifiche per minori con disabilità o grave svantaggio, riduzioni tariffarie ISEE e per fratelli, con importi tariffari rimessi a deliberazione annuale della Giunta.
3. È stata individuata la DGR Veneto 201/2026 che programma un nuovo Centro per la Famiglia a Mareno di Piave. Non è stato trovato un avviso locale che dimostri l'apertura o definisca sede e accesso.
4. La directory ULSS 2 Pieve di Soligo elenca a Mareno il Centro Lavoro Guidato Angelo e Teresa Vendrame. La pagina è datata 06/10/2023: i recapiti sono documentati dalla fonte, ma vanno riconfermati prima dell'uso cittadino.
5. È stato verificato il Distretto Pieve di Soligo e il servizio di registrazione delle esenzioni per patologia e reddito presso gli sportelli amministrativi ULSS 2. La pagina non identifica uno sportello a Mareno né descrive tutte le esenzioni per invalidità civile o da lavoro.
6. È stato verificato il recapito generale `info@comune.marenodipiave.tv.it` per «Scrivi al tuo Comune». Non è stato verificato un indirizzo diretto dei Servizi Sociali.

Proposta dettagliata: `docs/proposte/2026-12-01-chatgpt-veneto-mareno-di-piave.md`.

## Rimozioni

Nessuna.

## Controlli

- `node frontend/scripts/controlla-dati.js --confronta origin/main`: non eseguito localmente; il checkout non è montato nell'ambiente. Da leggere l'esito CI dopo il commit.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: non eseguito localmente; il checkout non è montato nell'ambiente. Da leggere l'esito CI dopo il commit.
- `node frontend/scripts/controlla-dati.js`: non eseguito localmente; il checkout non è montato nell'ambiente. La CI va controllata; il workflow attuale esegue rapporto `--max 25`, confronto e classificazione, non il comando senza opzioni.
- Modifiche applicative: nessuna. Non è stata creata la scheda perché mancano recapiti diretti dei Servizi Sociali, tariffe 2026/27, avviso operativo ATS, conferma di apertura del Centro per la Famiglia e associazioni verificate.
- Preview Netlify: non attesa per questa modifica solo documentale; nessuna verifica visiva di UI è stata eseguita. L'avviso accessibile richiesto dalla issue #270 resta non verificato per questo Comune.
- Nessun merge, pubblicazione o deploy manuale.

## Stato scheda secondo issue #270 e #262

- Mareno di Piave resta **solo anagrafica** su main, con una ricognizione documentale parziale nella PR.
- Non è completo e non viene contato come completo.
- Non è «CHIUSO – IN ATTESA DI RISCONTRO»: non è stata inviata alcuna richiesta ufficiale in questa esecuzione.
- Le sezioni non verificate restano mancanti, non sono trasformate in «nessun servizio» o «nessun bonus».

## Cosa manca

1. Servizi Sociali: recapito diretto e orari da pagina comunale aggiornata.
2. Asilo Nido 2026/27: delibera tariffe e avviso iscrizioni correnti.
3. Centro per la Famiglia: prova apertura, sede e modalità.
4. Bonus comunali: verifica sistematica Albo pretorio, regolamento assistenziale e avvisi 2026.
5. ATS VEN_07: avviso attuativo DGR 1266/2026 con requisiti, documenti, canali e scadenze.
6. Ticket: conferma ULSS 2 del punto di accesso per residenti a Mareno e delle esenzioni per invalidità civile/lavoro.
7. Associazioni: ricognizione di elenchi istituzionali comunali, RUNTS e pagine di sport e cultura.
8. Archivio Drive: consultare l'archivio classificato di Claude prima di un eventuale invio; nessuna email inviata.

## Conteggio reale

- Comuni completati in questa esecuzione: **0**.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Comuni con scheda parziale già presente in app nel lotto #423: **4** — Belluno, Conegliano, Vittorio Veneto, Treviso.
- Comuni solo anagrafica su main nel lotto #423 prima di questa verifica: **9**.
- Mareno di Piave: **1 ulteriore Comune solo anagrafica**, con ricognizione documentale parziale; non è una scheda app e non incrementa i completamenti.
- Stato aggiornato del lotto: **4 parziali, 10 solo anagrafica, 0 completi, 0 chiusi integralmente in attesa**.
- Obiettivo giornaliero: **0/20 Comuni completati**.

## Prossimo passo

Completare i punti mancanti per Mareno e poi procedere al successivo Comune assegnato di VEN_07, riutilizzando le fonti regionali e distrettuali già verificate. Nessun contatto, modifica applicativa o pubblicazione senza le rispettive verifiche e autorizzazioni.


## Rettifica conteggio — 01/12/2026

Il conteggio iniziale riportato sopra era incompleto: non includeva Fregona e Monselice, già presenti nell'elenco di controllo dei Comuni senza file demo su `main` registrato nel checkpoint nazionale della issue #267 del 01/12/2026. Correzione:
- Prima di Mareno: **11** Comuni senza file demo nel portafoglio documentale della PR #423 (10 nel perimetro ATS VEN_07 e Monselice, che appartiene a un altro ambito veneto).
- Dopo Mareno: **12** Comuni senza file demo nel portafoglio della PR #423, di cui **11 in VEN_07** e 1 (Monselice) fuori da VEN_07.
- Schede app parziali: 4 (Belluno, Conegliano, Vittorio Veneto, Treviso).
- Comuni completi: 0.
- Comuni chiusi integralmente in attesa di riscontro: 0.
- Completamenti del giorno: 0/20.

Il Comune di Mareno resta solo anagrafica; la ricognizione documentale non è un completamento. La lista di 11 Comuni VEN_07 senza file demo è: Susegana, San Vendemiano, Pieve di Soligo, Godega di Sant'Urbano, Farra di Soligo, Santa Lucia di Piave, Codognè, Gaiarine, Cordignano, Fregona e Mareno di Piave.
