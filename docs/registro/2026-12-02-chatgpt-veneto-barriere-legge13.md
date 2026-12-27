# Registro — Veneto, contributo barriere architettoniche Legge 13/1989

- Data controllo: 02/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / [PR #423](https://github.com/appleila12-ai/demo-comuni-ok/pull/423), bozza
- Classe: A — sola documentazione.
- Ambito: Regione Veneto, misura statale amministrata dai Comuni.
- Stato: dossier regionale verificato; proposta per futura integrazione, non modifica applicativa.

## Attività eseguita

1. Consultata la pagina ufficiale della Regione del Veneto «Eliminazione delle barriere architettoniche». La Regione indica per la Legge 13/1989: domanda al Comune in cui si trova l'immobile e in cui il richiedente ha la dimora abituale; domanda prima dell'inizio dei lavori; termine annuale 1° marzo; domande non soddisfatte per insufficienza di fondi valide anche per gli anni successivi finché permangono i presupposti.
2. Consultata la DGR n. 1384 del 17/11/2026, pubblicata nel BUR n. 165 del 23/11/2026. La delibera destina 1.177.926,62 euro a Comuni e Unioni per il fabbisogno aggiornato al 1° marzo 2025 e riguarda edifici privati costruiti o interamente ristrutturati prima dell'11/08/1989. Comuni e Unioni liquidano agli aventi diritto sulla base della normativa e dei pareri ministeriali.
3. Distinto il riparto delle pratiche pregresse da un nuovo bando: la DGR non apre una nuova finestra e non attribuisce l'importo complessivo ai singoli cittadini.
4. Verificato in `frontend/src/lib/bonus.ts` su main che non esiste una voce regionale Veneto per la Legge 13/1989; è presente una voce specifica per Verona. La proposta evita di duplicare i dati locali di Verona.
5. Il file `bonus.ts` non è stato modificato perché è coinvolto nelle PR aperte #427 e #433. La proposta completa è in `docs/proposte/2026-12-02-chatgpt-veneto-barriere-legge13.md`.

## Fonti e date

- Regione del Veneto, «Eliminazione delle barriere architettoniche», consultata 02/12/2026: https://www.regione.veneto.it/web/sociale/eliminazione-barriere-architettoniche
- Regione del Veneto, DGR n. 1384 del 17/11/2026, BUR n. 165 del 23/11/2026, consultata 02/12/2026: https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=597150

## Esito e cautele

- Nuova misura regionale documentata per la Legge 13/1989; non è una misura esclusivamente comunale.
- La pagina regionale non indica una soglia ISEE né un importo individuale: non sono stati aggiunti.
- Non si attribuisce ai nuovi richiedenti la disponibilità del riparto 2026, basato sul fabbisogno aggiornato al 01/03/2025.
- La distinta L.R. 16/2007 non è stata proposta come misura attiva: la pagina regionale riferisce che si attiva con bandi dedicati e che i capitoli, nella pagina consultata, non presentano finanziamento sufficiente.
- Nessun Comune completato, nessun Comune chiuso integralmente in attesa di riscontro, nessuna scheda comunale aggiornata.
- Nessuna email inviata, nessun merge o pubblicazione.

## Controlli e prossimo passo

- I controlli Node locali non sono stati eseguiti in questo passaggio: il checkout non è montato nell'ambiente. I controlli vanno eseguiti sulla PR da GitHub Actions; non dichiarare l'esito finché il run relativo ai nuovi commit non è concluso.
- Nessuna anteprima Netlify richiesta come verifica visiva: la modifica è solo documentale.
- Prossimo passo: attendere la liberazione di `bonus.ts`, controllare le PR che lo modificano, applicare una patch chirurgica della sola voce regionale, quindi verificare con `--confronta`, `--classifica` e rapporto completo. Mantenere la PR #423 draft; nessun merge o deploy senza «pubblica».
