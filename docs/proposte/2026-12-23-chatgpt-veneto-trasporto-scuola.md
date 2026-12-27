# Proposta di integrazione — Veneto, due contributi trasporto scolastico

Autore ChatGPT · verifica 23/12/2026 · stato: fonti verificate, NON ancora nell'app. Nessuna scheda comunale certificata completa.

## Inserimento chirurgico
File `frontend/src/lib/bonus.ts`, sezione VENETO, subito dopo l'oggetto `veneto-impegnative-cura-domiciliare`, prima di `conegliano-erp-2026`. Aggiungere i due oggetti a `BONUS` senza alterare altre voci. Verificare nuovamente disponibilità del file e assenza di ID duplicati prima di applicare. Blob di main letto: ccc4de2b10957af6cdfecca82a96716ebe83d4e7. Nessuna occorrenza dei tre slug in bonus.ts al controllo. Slug ISTAT verificati: spinea 027038 (ha-scheda 1), conselve 028034 (0), terrassa-padovana 028090 (0). Verificare visualizzazione per tutti e tre anche quando senza scheda, senza cambiare lo stato territoriale.

```ts
{
  "id": "spinea-trasporto-scolastico-disabilita-2026",
  "regione": "Veneto",
  "comuni": [
    "spinea"
  ],
  "titolo": "Spinea: contributo per il trasporto scolastico 2026",
  "perChi": "Famiglie di alunni residenti a Spinea, privi di autonomia, con certificazione valida ai sensi dell'art. 3, comma 3, della legge 104/1992. Devono aver frequentato nel 2026 una scuola pubblica o paritaria dell'infanzia, primaria o secondaria di primo grado, anche in un altro Comune, con trasporto organizzato dalla famiglia con mezzi propri.",
  "cosa": "Contributo a rimborso delle spese di trasporto: massimo 4.383,58 euro per alunno, non garantiti. L'importo dipende dalle domande ammesse e dai mesi di frequenza nel 2026; il fondo complessivo è di 56.987,55 euro. Pagamento unico tramite bonifico.",
  "stato": "aperto",
  "scade": "2027-02-16",
  "quando": "Entro il 16 febbraio 2027.",
  "comeSiChiede": "Compila e firma il Modello B (una domanda per ciascun figlio minore): https://www.comune.spinea.ve.it/s3/7038/allegati/modello-b-contributo-disabili-trasporto-comune-di-spinea-anno-solare-2026.pdf. Indica IBAN e mesi di frequenza; allega documento d'identità, certificazione di disabilità e diagnosi funzionale, informativa privacy firmata. Consegna al Protocollo del Municipio (lun-ven 8:30-12:30, mar e gio anche 15:00-17:00) oppure invia documenti PDF, non JPG, a protocollo.comune.spinea.ve@pecveneto.it, anche da email ordinaria.",
  "fonte": {
    "label": "Comune di Spinea · Avviso 21/12/2026",
    "url": "https://www.comune.spinea.ve.it/s3/7038/allegati/avviso-pubblico-contributo-disabili-trasporto-comune-di-spinea-anno-solare-2026.pdf"
  },
  "verificatoIl": "23/12/2026",
  "nota": "L'importo effettivo è determinato dopo l'istruttoria, entro le risorse disponibili."
},
{
  "id": "conselve-terrassa-padovana-trasporto-scolastico-disabilita-2026",
  "regione": "Veneto",
  "comuni": [
    "conselve",
    "terrassa-padovana"
  ],
  "titolo": "Conselve e Terrassa Padovana: contributo trasporto scolastico 2026/27",
  "perChi": "Famiglie di alunni residenti in uno dei due Comuni, iscritti nell'anno scolastico 2026/27 a scuola dell'infanzia, primaria o secondaria di primo grado, statale o paritaria, anche fuori Comune. Serve una certificazione di disabilità dalla quale risulti la mancanza di autonomia; il modulo richiede dichiarazioni sulla non fruizione e impossibilità di usare il trasporto scolastico esistente. Per richiedenti non UE, soggiorno regolare.",
  "cosa": "Contributo straordinario al trasporto casa-scuola organizzato autonomamente. L'importo individuale dipende dalle domande e dalle risorse disponibili, entro il costo standard previsto. Fondo: 7.728,29 euro per Conselve e 4.383,66 euro per Terrassa Padovana; non sono importi individuali. Pagamento su conto intestato al richiedente.",
  "stato": "aperto",
  "scade": "2027-01-15",
  "quando": "Entro le ore 12:00 del 15 gennaio 2027.",
  "comeSiChiede": "Compila il modulo https://www.comune.conselve.pd.it/s3/2308/allegati/modulo-richiesta-contributo-2026.pdf, indicando IBAN. Allegati richiesti dall'avviso e dal modulo: documenti d'identità validi di richiedente e studente, codice fiscale del dichiarante, certificazione di disabilità, attestazione di iscrizione/frequenza o autocertificazione e, se necessario, titolo di soggiorno valido o ricevuta di rinnovo. Consegna al Protocollo di Conselve o Terrassa Padovana oppure via PEC a segreteria@pec.unioneconselvano.it. Informazioni: Servizi sociali, 049 9596563, servizisociali1@comune.conselve.pd.it.",
  "fonte": {
    "label": "Comune di Conselve · Avviso famiglie, notizia 09/12/2026",
    "url": "https://www.comune.conselve.pd.it/it/news/2095271"
  },
  "verificatoIl": "23/12/2026",
  "nota": "L'importo effettivo dipende dalle risorse disponibili; verifica le condizioni con l'ufficio prima di presentare domanda."
},
```

## Fonti primarie e riscontri
- Spinea, pagina del 21/12, aggiornata 23/12: https://www.comune.spinea.ve.it/it/news/119441/avviso-pubblico-contributo-per-il-trsporto-scolastico-disabili · avviso e modello B letti il 23/12. Avviso datato 21/12, delibera 122 del 10/09/2026, determina 2261 del 24/11/2026. PDF avviso e modulo nei campi sopra. Estratto: «Il termine di presentazione delle domande è fissato al 16 febbraio 2027.» Stato CONFERMATO.
- Conselve, notizia 09/12/2026: https://www.comune.conselve.pd.it/it/news/2095271 · determina 593 del 03/12/2026 citata nella pagina, allegato avviso https://www.comune.conselve.pd.it/s3/2308/allegati/avviso-famiglie-2026.pdf (presenta segnaposto per il numero e data della determina; non trasferirli nell'app). Modulo nel campo sopra. Estratto: «fino alle ore 12.00 del giorno 15 gennaio 2027». Stato CONFERMATO per scadenza, Comuni, requisiti e modalità in avviso/modulo; segnaposto atto annotato, numero effettivo riferito dalla pagina.

## Cosa manca
- Applicazione in ambiente con git autenticato e modifica chirurgica, test di confronto, classe, build e controllo visuale. Nessuna email inviata; non necessaria per questi due avvisi pubblici.
- Per Conselve e Terrassa Padovana manca ancora una scheda comunale: ricercare Servizi sociali, ULSS, destinatario, associazioni e altri servizi; non chiamarle complete. Spinea: non certificata completa in questo intervento.
- Scadenza ore 12:00 Conselve/Terrassa resta nel campo quando: il motore scade gestisce solo il giorno.
