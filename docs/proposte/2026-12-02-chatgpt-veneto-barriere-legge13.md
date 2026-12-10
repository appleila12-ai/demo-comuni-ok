# Veneto — contributo per barriere architettoniche nelle abitazioni private (Legge 13/1989)

- Data verifica: 02/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / [PR #423](https://github.com/appleila12-ai/demo-comuni-ok/pull/423), bozza
- Ambito: intera Regione Veneto
- Stato: proposta documentale per una misura regionale applicativa di una legge statale; nessuna modifica a bonus.ts o alle schede comunali.

## Esito della verifica

La Regione del Veneto descrive il contributo statale previsto dalla Legge 9 gennaio 1989, n. 13 per interventi che eliminano ostacoli alla mobilità in immobili privati. La domanda:

- è presentata dalla persona con menomazioni o limitazioni funzionali permanenti;
- riguarda l'immobile nel quale la persona ha la dimora abituale;
- va presentata al Comune in cui si trova l'immobile;
- deve essere presentata **prima dell'inizio dei lavori**;
- ha termine annuale il **1° marzo**;
- se non soddisfatta per insufficienza di fondi, resta valida negli anni successivi finché permangono i presupposti del diritto.

La DGR Veneto n. 1384 del 17/11/2026, pubblicata nel BUR n. 165 del 23/11/2026, precisa che il fondo della Legge 13/1989 riguarda edifici privati costruiti o interamente ristrutturati prima dell'11/08/1989. La stessa DGR assegna complessivamente **1.177.926,62 euro** a Comuni e Unioni che avevano comunicato il fabbisogno aggiornato al **1° marzo 2025**. Le risorse sono destinate alle domande già rilevate dagli enti e saranno liquidate da Comuni e Unioni agli aventi diritto sulla base della normativa e dei pareri ministeriali.

**Attenzione:** la DGR 1384/2026 non apre una nuova finestra né attribuisce 1.177.926,62 euro ai singoli cittadini. Non è possibile dedurre dal solo atto se una specifica domanda sia inclusa nel riparto o quando sarà liquidata: la persona deve verificare la propria pratica con il Comune che l'ha ricevuta.

La pagina regionale non indica una soglia ISEE né un importo individuale: non inserirli. Non confondere il contributo statale della Legge 13/1989 con la distinta L.R. Veneto 16/2007. La Regione segnala che quest'ultima è in vigore ma si attiva con bandi dedicati e che, nella pagina consultata, i capitoli non presentano finanziamento sufficiente.

## Proposta per bonus.ts

Il file `frontend/src/lib/bonus.ts` è coinvolto nelle PR aperte #427 e #433: non è stato modificato. La proposta da valutare, dopo la liberazione del file e il controllo delle eventuali voci sovrapposte, è:

```ts
{
  id: "veneto-barriere-architettoniche-legge-13-1989",
  regione: "Veneto",
  titolo: "Contributo per eliminare le barriere architettoniche nella casa (Legge 13/1989)",
  perChi:
    "Persone con menomazioni o limitazioni funzionali permanenti che devono eliminare ostacoli alla mobilità nell'abitazione privata in cui hanno la dimora abituale. La Legge 13/1989 riguarda edifici privati costruiti o interamente ristrutturati prima dell'11/08/1989.",
  cosa:
    "Contributo statale per opere dirette a eliminare barriere architettoniche nell'abitazione. La domanda va presentata al Comune prima dell'inizio dei lavori. Le domande non soddisfatte per insufficienza di fondi restano valide negli anni successivi finché permangono i presupposti del diritto. La pagina regionale non indica un importo individuale.",
  stato: "attivo",
  quando:
    "Il termine per presentare la domanda è il 1° marzo di ciascun anno. La domanda deve precedere l'inizio dei lavori.",
  comeSiChiede:
    "Presentare la domanda, in regola con l'imposta di bollo, al Comune in cui si trova l'immobile nel quale la persona ha la dimora abituale, prima di iniziare i lavori. Per modulistica, istruttoria e stato della pratica rivolgersi al Comune competente.",
  fonte: {
    label: "Regione del Veneto · Eliminazione delle barriere architettoniche — contributi statali (Legge 13/1989)",
    url: "https://www.regione.veneto.it/web/sociale/eliminazione-barriere-architettoniche",
  },
  verificatoIl: "02/12/2026",
  nota:
    "La DGR Veneto 1384/2026 ha ripartito 1.177.926,62 euro tra Comuni e Unioni per il fabbisogno aggiornato al 01/03/2025: non è un nuovo bando e non è un importo individuale. Verificare con il Comune se la domanda già presentata è compresa nel riparto e lo stato della liquidazione.",
}
```

La proposta è regionale e non richiede una ricerca duplicata Comune per Comune per la regola generale. Restano da verificare localmente i recapiti, la modulistica e l'eventuale stato della singola pratica. Per Verona esiste già la voce comunale `verona-barriere-architettoniche`: prima di integrare la nuova voce, confrontare i due testi e mantenere nella voce di Verona soltanto le informazioni locali non duplicate.

## Fonti istituzionali consultate il 02/12/2026

1. Regione del Veneto, «Eliminazione delle barriere architettoniche», contributi statali Legge 13/1989 e contributi regionali L.R. 16/2007: https://www.regione.veneto.it/web/sociale/eliminazione-barriere-architettoniche
2. Regione del Veneto, DGR n. 1384 del 17/11/2026, BUR n. 165 del 23/11/2026, «Assegnazione di risorse a favore di Comuni e Unioni di Comuni per interventi volti all'eliminazione delle barriere architettoniche negli edifici privati. Fabbisogno regionale al 1° marzo 2025. Legge n. 13/1989»: https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=597150

## Impatto e limiti

- La misura è pertinente a tutti i Comuni veneti; la domanda e l'istruttoria restano comunali.
- Il termine annuale del 1° marzo e l'obbligo di domanda prima dei lavori sono riportati dalla Regione.
- Non sono stati verificati importi individuali, soglie ISEE, tempi di liquidazione o documenti tecnici uniformi: non aggiungerli.
- Il riparto 2026 riguarda il fabbisogno aggiornato al 01/03/2025; non affermare che le nuove domande presentate ora siano già finanziate.
- Nessun Comune completato o chiuso in attesa di riscontro; nessuna email inviata.
- Nessuna modifica applicativa, nessuna modifica a destinatari.ts, anagrafica, UI o file protetti.
