# Veneto — Prealpi Soccorso: trasporti assistiti per persone con mobilità ridotta

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — proposta e registro documentali; nessuna modifica applicativa.
- Comuni interessati: Vittorio Veneto e Conegliano; area dichiarata dall'associazione: provincia di Treviso.
- Nessuna email inviata.

## Risultato verificato

Il Comune di Vittorio Veneto pubblica l'Albo comunale dell'associazionismo e del volontariato con il PDF «Elenco Iscritti al 01/11/2026». A pagina 3 compare **PREALPI SOCCORSO ADV** nella sezione «VOLONTARIATO», con email `info@prealpisoccorso.org`.

Il sito dell'associazione descrive un servizio di trasporti assistiti:
- ambulanza per persone non autosufficienti o con mobilità ridotta;
- furgoncino attrezzato per persone in carrozzina o con mobilità ridotta ma autosufficienti;
- accompagnamenti per visite, esami, terapie e trasferimenti;
- attività dichiarata a Vittorio Veneto, Conegliano e in tutta la provincia di Treviso;
- prenotazione telefonica al 340 960 5922, lun–ven 8:30–12:30;
- contributo spese variabile in base a distanza, mezzo e assistenza, con preventivo prima della conferma.

La pagina contatti riporta sede Via A. Meucci, 2c, 31029 Vittorio Veneto (TV), email `info@prealpisoccorso.org` e telefono 340 960 5922.

## Fonti e date

- Albo comunale: https://www.comune.vittorio-veneto.tv.it/home/amministrazione/documenti/Documento-51.html
- Elenco iscritti al 01/11/2026: https://www.comune.vittorio-veneto.tv.it/dam/jcr%3A01e523f3-d844-4d1c-9196-89a40351a148/elenco%20al%2001_11_26.pdf
- Trasporti assistiti: https://prealpisoccorso.org/trasporti-assistiti/
- Contatti: https://prealpisoccorso.org/contatti/
- Procedura comunale distinta per il trasporto sociale: https://www.comune.vittorio-veneto.tv.it/notizie/trasportosociale.html

Tutte le fonti consultate il 30/11/2026.

## Cautele

Il servizio di Prealpi Soccorso è un servizio associativo su prenotazione e a contributo spese: non è gratuito e non va descritto come prestazione comunale. Non è prova che l'associazione sia stata selezionata dal Comune per la convenzione del trasporto sociale 2026–2029. L'avviso comunale e il relativo esito vanno verificati separatamente.

## Modifica proposta

Preparata una patch per aggiungere Prealpi Soccorso a `PER_PROVINCIA["TV"].volontariato` in `frontend/src/lib/associazioni.ts`, senza applicarla perché il connettore non consente modifiche chirurgiche a un file grande. La proposta dettagliata è:
`docs/proposte/2026-11-30-chatgpt-veneto-prealpi-soccorso-trasporti.md`.

## Stato dei Comuni e conteggio

- Vittorio Veneto: **parziale**.
- Conegliano: **parziale**.
- Comuni completati in questa esecuzione: **0**.
- Comuni chiusi in attesa di riscontro: **0 nuovi**.
- Nessuna scheda nuova creata o marcata completa.
- Nessuna modifica applicativa, nessuna email, nessun merge o pubblicazione.
