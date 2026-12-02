# Registro — Veneto, Fattore Famiglia 2025 e 2026/2027

- Data: 02/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / [PR #423](https://github.com/appleila12-ai/demo-comuni-ok/pull/423)
- Classe: A — sola documentazione.
- Ambito: Regione Veneto; pubblicazione locale Follina, ATS VEN_07.
- Stato: verifica documentale, non completamento di scheda comunale.

## Attività eseguita

1. Consultata la pagina ufficiale del Comune di Follina «FATTORE FAMIGLIA», pubblicata il 01/04/2026: l'avviso riguarda il voucher per l'anno 2025 e indica domande dal 01/04/2026 al 15/05/2026. La finestra è chiusa.
2. Consultata la DGR Veneto n. 1054 dell'08/09/2025: per l'anno 2025 il voucher riguarda servizi 0–3 anni frequentati dal 01/09/2025 al 31/08/2026; contributo una tantum da 900 a 1.500 euro per minore, con Fattore Famiglia e soglia ISEE rideterminata massima di 15.000 euro. Non si trasferiscono i parametri a annualità successive.
3. Consultata la DGR Veneto n. 830 del 28/07/2026: prosecuzione per l'anno educativo 01/09/2026–31/08/2027. La DGR demanda al Direttore la definizione delle modalità operative e l'approvazione delle graduatorie; prevede una piattaforma e un importo massimo complessivo di 4.638.622,07 euro comprensivo del servizio tecnico e delle somme per gli ATS. Nel testo consultato non sono specificati importo individuale, soglia ISEE o finestra per le domande.
4. Verificata la pagina generale regionale: ultimo aggiornamento 26/02/2025, quindi non idonea a definire i parametri 2026/2027.
5. Le pagine ufficiali consultate non hanno restituito un successivo avviso operativo 2026/2027 per Follina. Non si estende questo esito a tutti i 28 Comuni ATS VEN_07.

## Fonti e date

- Comune di Follina, avviso 01/04/2026: https://www.comune.follina.tv.it/notizie/voucher-fattore-famiglia1.html
- Regione Veneto, DGR 1054/2025, BUR 122 del 16/09/2025: https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=564664
- Regione Veneto, DGR 830/2026, BUR 109 dell'11/08/2026: https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=589548
- Regione Veneto, pagina generale Fattore Famiglia, aggiornata 26/02/2025: https://www.regione.veneto.it/web/sociale/fattore-famiglia

## Stato e cautele

- Follina resta **parziale** e solo anagrafica su main secondo il checkpoint della PR #423.
- Nessun Comune completato; nessun Comune chiuso integralmente in attesa di riscontro.
- Nessuna email inviata; non applicare lo stato «CHIUSO – IN ATTESA DI RISCONTRO».
- Nessuna modifica ai dati applicativi o all'anagrafica.
- Il PDF allegato all'avviso locale non è stato acquisito; requisiti locali ulteriori e budget ATS VEN_07 non sono dedotti.
- Prossimo passo: monitorare gli atti del Direttore regionale e l'avviso del capofila ATS VEN_07; verificare l'archivio email/risposte classificato prima di qualsiasi eventuale richiesta agli enti.

## Controlli

- I tre comandi Node richiesti sono stati tentati dalla radice dell'ambiente, ma il checkout non è montato. Tutti e tre terminano con exit code 1 e lo stesso errore effettivo: `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'` (Node v22.16.0). Non è stato installato o modificato nulla per aggirare il limite. Il controllo CI sul commit documentale è stato letto separatamente.
- Nessuna anteprima Netlify richiesta come verifica visiva: la modifica è solo documentale e non tocca la UI.
- Nessun merge, pubblicazione o deploy manuale.
