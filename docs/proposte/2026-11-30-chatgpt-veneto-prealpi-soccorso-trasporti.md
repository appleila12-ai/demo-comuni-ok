# Proposta di integrazione — Prealpi Soccorso, trasporti assistiti a Vittorio Veneto e Conegliano

- Data verifica: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Territorio: Vittorio Veneto, Conegliano e provincia di Treviso
- Stato: associazione presente nell'Albo comunale di Vittorio Veneto; servizio, recapiti, area servita e costo verificati sul sito dell'associazione.
- File previsto: `frontend/src/lib/associazioni.ts` (integrazione chirurgica; non modificato in questa esecuzione).

## 1. Presenza nell'Albo comunale

La pagina del Comune di Vittorio Veneto dedicata all'Albo comunale dell'associazionismo e del volontariato collega il PDF «Elenco Iscritti al 01/11/2026». Nell'elenco, a pagina 3, compare **PREALPI SOCCORSO ADV** nella sezione «VOLONTARIATO», con email `info@prealpisoccorso.org`.

Fonti comunali:
- https://www.comune.vittorio-veneto.tv.it/home/amministrazione/documenti/Documento-51.html
- https://www.comune.vittorio-veneto.tv.it/dam/jcr%3A01e523f3-d844-4d1c-9196-89a40351a148/elenco%20al%2001_11_26.pdf

Consultate il 30/11/2026. Il PDF è intitolato «Elenco Iscritti al 01/11/2026»; la pagina contenitore riporta come ultima modifica 09/02/2026, ma il nome del documento identifica l'elenco aggiornato al 01/11/2026.

## 2. Attività e area servita

La pagina ufficiale «Trasporti assistiti» dichiara che il servizio è disponibile a **Vittorio Veneto, Conegliano e in tutta la provincia di Treviso**.

Sono descritti due mezzi/servizi:
- trasporto assistito in ambulanza per persone non autosufficienti o con mobilità ridotta, per visite, esami, terapie, trasferimenti da/per strutture e domicilio;
- furgoncino attrezzato per persone in carrozzina o con mobilità ridotta ma autosufficienti, per visite e spostamenti programmati.

La pagina precisa che il servizio è su prenotazione e che viene richiesto un **contributo spese variabile**, definito in base a distanza, mezzo e assistenza necessaria; il preventivo è comunicato prima della conferma. Non è quindi un servizio gratuito e non è corretto indicare un prezzo fisso.

Fonte:
https://prealpisoccorso.org/trasporti-assistiti/

Consultata il 30/11/2026.

## 3. Recapiti verificati

La pagina contatti dell'associazione riporta:
- sede: Via A. Meucci, 2c, 31029 Vittorio Veneto (TV);
- telefono: 340 960 5922;
- email: info@prealpisoccorso.org.

Fonte:
https://prealpisoccorso.org/contatti/

Consultata il 30/11/2026. La pagina del servizio indica disponibilità telefonica dal lunedì al venerdì, 8:30–12:30.

## 4. Patch proposta per l'archivio associazioni

Aggiungere chirurgicamente nella sezione della provincia TV di `frontend/src/lib/associazioni.ts`:

```ts
PER_PROVINCIA["TV"].volontariato.unshift({
  nome: "Prealpi Soccorso",
  cosa: "Associazione di volontariato iscritta all'Albo comunale di Vittorio Veneto. Offre trasporti assistiti in ambulanza per persone non autosufficienti o con mobilità ridotta e con furgoncino attrezzato per persone in carrozzina o con mobilità ridotta ma autosufficienti. Trasporti per visite, esami, terapie e trasferimenti. Servizio su prenotazione con contributo spese variabile, da richiedere prima della conferma.",
  dove: "Via A. Meucci, 2c, 31029 Vittorio Veneto (TV)",
  telefono: "340 960 5922",
  email: "info@prealpisoccorso.org",
  sito: "https://prealpisoccorso.org/trasporti-assistiti/",
  comuni: ["vittorio-veneto"],
});
```

La collocazione in `PER_PROVINCIA["TV"]` consente la distribuzione provinciale prevista dall'archivio; il campo `comuni` identifica Vittorio Veneto come Comune di iscrizione nell'Albo. La pagina del servizio conferma esplicitamente che l'attività raggiunge anche Conegliano e gli altri Comuni della provincia.

## 5. Distinzione dal trasporto sociale comunale

Questa associazione **non va confusa** con la procedura del Comune di Vittorio Veneto per individuare un ente del Terzo Settore che gestisca il servizio comunale di trasporto sociale dal 01/11/2026 al 31/12/2029 (avviso comunale del 22/09/2026, scadenza manifestazioni d'interesse 13/10/2026).

La pagina di Prealpi Soccorso descrive un proprio servizio su prenotazione e a contributo spese. Non prova che l'associazione sia il soggetto selezionato dal Comune per la convenzione comunale, né che il trasporto comunale sia già attivo. Non sostituire quindi la verifica dell'esito della procedura comunale con questa associazione.

Fonte comunale per la procedura distinta:
https://www.comune.vittorio-veneto.tv.it/notizie/trasportosociale.html

Consultata il 30/11/2026.

## 6. Limiti e prossimi passi

- La proposta non modifica `associazioni.ts`: il connettore non consente una patch parziale sicura del file grande.
- Non sono stati verificati eventuali requisiti di accesso, disponibilità per ogni fascia oraria o tariffe: l'associazione dichiara che valuta il singolo trasporto e fornisce un preventivo.
- Non è attribuita alcuna convenzione comunale a Prealpi Soccorso.
- Nessun logo: non è stata acquisita autorizzazione.
- Nessuna email inviata.

Vittorio Veneto e Conegliano restano schede **parziali**. Questa integrazione documentale non completa i cinque requisiti della issue #270 e non modifica il conteggio dei Comuni completati.
