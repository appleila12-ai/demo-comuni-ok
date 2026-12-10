# Vittorio Veneto — correzione verifica del contributo Val Lapisina 2026

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — sola documentazione/proposta; da confermare con i controlli automatici.
- Comune: Vittorio Veneto (TV)
- Stato scheda: parziale; nessun completamento attribuito.
- Nessuna email inviata, nessuna pubblicazione, merge o deploy.

## Cosa è cambiato

La verifica del 29/11 aveva registrato timeout sull'istanza online Id=94 e lasciato non acquisiti requisiti e modalità. Il 30/11 la pagina è stata aperta correttamente e il contenuto è ora verificato. La nota precedente resta storicamente corretta per il tentativo del 29/11, ma è superata per lo stato attuale dell'accesso.

### Dati verificati il 30/11/2026

- Destinatari: residenti nel quartiere Val Lapisina, per studenti iscritti nell'a.s. 2025/2026 e/o 2026/2027 a scuole di Vittorio Veneto o località limitrofe; per le località limitrofe si considera la sola tratta fino a Vittorio Veneto.
- Condizioni: residenza dello studente in Val Lapisina; uso del trasporto extraurbano; pagamento dell'abbonamento annuale extraurbano.
- Oggetto del contributo: copertura della differenza tra tariffa urbana ed extraurbana.
- Spese ammesse: documentazione di spesa sostenuta dal 01/01/2026; originale da conservare per eventuali controlli.
- ISEE: non richiesto.
- Domanda: online con SPID/CIE, con allegato PDF della documentazione di spesa.
- Costo della procedura: nessuno.
- Termine: concluso il 30/11/2026 alle ore 00:00. La pagina mostra «Servizio non attivo» e «Temporaneamente sospeso».
- Contatti ufficio: 0438 569310; `scuola@comune.vittorio-veneto.tv.it`.

La pagina non indica importo o percentuale individuale; non sono stati dedotti.

## Fonti

1. Comune di Vittorio Veneto, istanza online Id=94, aggiornata 20/10/2026, letta 30/11/2026:
   https://servizi.comune.vittorio-veneto.tv.it/ServiziOnLine/Istanze/landingIstanza?Id=94
2. Comune di Vittorio Veneto, elenco servizi «Educazione e formazione», letto 30/11/2026:
   https://www.comune.vittorio-veneto.tv.it/home/servizi.html?categoria=%2FServizi%2F101
3. Homepage comunale, letta 30/11/2026:
   https://www.comune.vittorio-veneto.tv.it/home

## Limiti tecnici

- Il PDF «Avviso Pubblico.pdf» è elencato nella pagina, ma il download tramite il lettore web è fallito con HTTP 400 / content-type `application/octet-stream`; non dichiaro il PDF letto.
- Il collegamento «Termini e condizioni di servizio» punta a un download non acquisibile dal lettore web per lo stesso limite di contenuto binario.
- La fonte HTML dell'istanza contiene comunque i requisiti e la scadenza sopra riportati.
- Nessuna modifica a `vittorio-veneto.ts`: il connettore GitHub consente solo la sostituzione integrale del file e il workflow vieta di riscriverlo. La proposta app-ready è separata in `docs/proposte/2026-11-30-chatgpt-veneto-val-lapisina-vittorio.md`.

## Proposta

Aggiunta la proposta di testo per una card con etichetta esplicita «domande chiuse», senza importo inventato e senza requisito di disabilità:
`docs/proposte/2026-11-30-chatgpt-veneto-val-lapisina-vittorio.md`.

## Stato e conteggio

- Vittorio Veneto: parziale, non completo.
- Comuni completati in questa esecuzione: 0.
- Comuni interamente chiusi in attesa di riscontro: 0.
- Nessuna richiesta email inviata o duplicata.
- Nessun dato applicativo/anagrafico modificato.

## Prossimi passi

1. Applicare la card soltanto con patch chirurgica su `vittorio-veneto.ts` in un ambiente che consenta una modifica parziale.
2. Acquisire il PDF dell'avviso e i termini di servizio se disponibili tramite download diretto o portale documentale.
3. Proseguire la verifica degli allegati del bando trasporto scolastico per studenti con disabilità, che resta distinta e incompleta.
4. Verificare a vista la UI e l'avviso accessibile della issue #270 quando la preview Netlify sarà accessibile.


## Aggiornamento applicativo — 30/11/2026

Il testo proposto è stato applicato alla scheda di Vittorio Veneto in `frontend/src/config/comuni/demo/vittorio-veneto.ts`, commit `7a9a496b5faed0aec3d2a09480324890a3dc1862`. La modifica aggiunge una voce separata «Trasporto extraurbano Val Lapisina 2026 (domande chiuse)», senza confonderla con il bando per studenti con disabilità e senza indicare importi non pubblicati.

- GitHub Actions #593: success; il workflow ha eseguito `--max 25`, `--confronta origin/main` e `--classifica origin/main`.
- Netlify deploy del commit applicativo `6b0ccc634863d3ccffaa470e`: **ready**; preview `https://deploy-preview-423--tutelappcomuni.netlify.app`.
- La preview non è stata ispezionabile visivamente: apertura browser non riuscita («URL non accessibile a questo strumento») e tentativo di download con `curl` fallito per risoluzione DNS. L'avviso UI della issue #270 resta quindi non verificato a vista.
- Il commit documentale successivo `e5662302` ha generato un deploy separato cancellato da Netlify per «no content change»; non annulla lo stato ready del deploy applicativo precedente.

Nessuna pubblicazione, merge o deploy manuale.
