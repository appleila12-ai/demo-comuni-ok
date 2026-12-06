# Veneto — R.I.A., So.A. e povertà minorile 2026

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — proposta regionale riutilizzabile, nessuna modifica applicativa.
- Fonte primaria: DGR Veneto n. 1130 del 22/09/2025, annualità 2026.
- Stato: misura regionale confermata per il 2026; accesso via presa in carico dei Servizi Sociali.

## Dati ufficiali verificati

La Regione conferma per l'annualità 2026:
1. R.I.A. di sostegno: attivazione sociale presso enti pubblici/privati, contributo fino a 6 mesi, rinnovabile per ulteriori 6 mesi o più su valutazione sociale.
2. R.I.A. di inserimento: progetto personalizzato formativo/occupazionale, contributo fino a 12 mesi.
3. So.A.: sostegno a nuclei in precarietà abitativa sulla prima casa (anche ERP), per utenze, spese condominiali, manutenzione e locazione; anche morosità documentata o anticipo preventivo.
4. Povertà minorile: progetti prioritariamente per minori 3–17 anni, con attività educative, culturali, sportive e di socializzazione.

La pagina regionale indica che l'accesso alle misure passa dai Servizi Sociali comunali e dalla presa in carico. La DGR non indica importi individuali standard né una soglia ISEE unica per tutte le misure; non vanno inventati.

La DGR n. 1130/2025 determina un finanziamento massimo complessivo di 6 milioni di euro a favore di 21 ATS secondo il quadro territoriale vigente al momento dell'atto. Non attribuire tale totale a un singolo ATS o Comune e non trasferire automaticamente quote al nuovo assetto ATS 2026.

## Evidenza locale Pieve di Soligo

Le determine comunali nn. 657 del 15/09/2026 e 716 del 05/10/2026 (oltre alle nn. 690 e 691 del 25/09/2026) riportano impegni per contributi a famiglie con minori nell'ambito RIA XII / povertà minorile 2026/2027. Sono atti riferiti a casi specifici, non un bando aperto.

## Fonti

- Regione Veneto, Misure di contrasto alla povertà, consultata il 30/11/2026:
  https://www.regione.veneto.it/web/rete-degli-urp-del-veneto/nuove-misure-contrasto-poverta
- DGR 1130/2025:
  https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=565579
- DDR 12750/2025:
  https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDecreto.aspx?id=571773
- Comune di Pieve di Soligo, determina 657/2026:
  https://servizionline.comune.pievedisoligo.tv.it/c026057/zf/index.php/atti-amministrativi/determine/dettaglio/atto/GTlRFM0E5RT0-H
- Elenco determine comunali:
  https://servizionline.comune.pievedisoligo.tv.it/c026057/zf/index.php/atti-amministrativi/determine/index/table-determine-public-page/1

## Stato app e limiti

La ricerca nel file `frontend/src/lib/bonus.ts` su main non trova le voci R.I.A., So.A. o povertà minorile. Il file è di circa 204 KB; non viene modificato con uno strumento che richiede la sostituzione integrale. La proposta è pronta per una futura patch parziale e il riuso su tutte le schede venete.

## Conteggi

- Comuni completati da questa verifica: 0.
- Comuni chiusi in attesa di riscontro: 0.
- La misura non rende completa alcuna scheda comunale.


## Correzione collegamento determina 716 — 30/11/2026

Il link individuale corretto della Determina n. 716 del 05/10/2026 è:
https://servizionline.comune.pievedisoligo.tv.it/c026057/zf/index.php/atti-amministrativi/determine/dettaglio/atto/GTlRFNU61ST0-H

La Determina n. 657 del 15/09/2026 è invece:
https://servizionline.comune.pievedisoligo.tv.it/c026057/zf/index.php/atti-amministrativi/determine/dettaglio/atto/GTlRFM0E5RT0-H
