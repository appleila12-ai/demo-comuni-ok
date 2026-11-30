# Veneto VEN_07 — verifica delle richieste inviate e dei riscontri Gmail

- Data verifica: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — sola documentazione; nessuna modifica applicativa.
- Perimetro: richieste già inviate a Belluno, Conegliano e Susegana. Nessun nuovo contatto.

## Esito della verifica Gmail

Controllate le conversazioni complete in Posta inviata e le ricerche per mittente istituzionale. Le conversazioni elencate contengono i messaggi in uscita indicati e nessuna risposta in ingresso alla data della verifica.

| Comune | Data invio (ora italiana) | Destinatario | Oggetto | Esito |
|---|---|---|---|---|
| Belluno | 16/11/2026 | poninclusione@comune.belluno.it | TutelApp – verifica contributi e servizi sociali del Comune di Belluno e Ambito VEN_01 | inviata; nessuna risposta nella conversazione |
| Belluno | 17/11/2026 | poninclusione@comune.belluno.it | Il Comune di Belluno su TutelApp: verificate i dati dei vostri servizi | inviata; nessuna risposta nella conversazione |
| Belluno | 19/11/2026 | ambitoven01@comune.belluno.it | Re: Il Comune di Belluno su TutelApp: verificate i dati dei vostri servizi | follow-up inviato; nessuna risposta nella conversazione |
| Conegliano | 06/11/2026 | servizisociali@comune.conegliano.tv.it | Verifica dei dati del Comune di Conegliano su TutelApp | inviata; nessuna risposta nella conversazione |
| Susegana | 20/11/2026 | servizisociali@comune.susegana.tv.it | TutelApp – Susegana: verifica delle informazioni mancanti per i cittadini | inviata; nessuna risposta nella conversazione |

Le ricerche Gmail per mittenti dei domini `comune.belluno.it`, `comune.conegliano.tv.it` e `comune.susegana.tv.it` non hanno restituito risposte pertinenti. L'esito riguarda le caselle e le conversazioni consultate, non prova l'assenza dei servizi o dei contributi.

## Archivio classificato su Drive

È stata cercata nella Library la documentazione relativa all'archivio email/risposte classificato da Claude. È emerso il CSV `comuni-email-servizi-sociali-verifica.csv`, che censisce recapiti e fonti ma non contiene lo storico delle richieste e delle risposte. Non è stato trovato un archivio di corrispondenza classificata. In questa esecuzione non è disponibile un connettore Google Drive: non dichiaro quindi verificato il contenuto della cartella Drive indicata nel workflow.

## Applicazione della issue #262 e distinzione #270

- **Belluno:** richiesta inviata con prova Gmail. Mantenere l'attesa soltanto per i quesiti effettivamente richiesti; la verifica ticket ULSS 1 resta separata e non risulta oggetto di richiesta inviata in questa attività.
- **Conegliano:** richiesta inviata con prova Gmail. Attesa limitata a recapiti/servizi sociali, referente Legge 104/Progetto di vita, contributi comunali per disabilità e destinatario; non estendere lo stato a ticket e associazioni non richiesti.
- **Susegana:** richiesta inviata con prova Gmail. Mantenere `CHIUSO – IN ATTESA DI RISCONTRO` limitatamente ai punti elencati nella mail (accesso ai Servizi Sociali, contributi comunali/ATS, destinatario e riferimento ticket).
- Nessun Comune viene dichiarato completo o chiuso integralmente in attesa. La richiesta non certifica l'inesistenza di un diritto e non sostituisce le verifiche mancanti.

Non è stata inviata alcuna email e non è stata modificata alcuna classificazione applicativa. Nessuna risposta è stata aggiunta all'archivio Drive perché non è stata reperita una risposta.

## Conteggio reale del lotto #423

- Comuni completi: **0**.
- Schede parziali: **3** — Belluno, Conegliano, Vittorio Veneto.
- Solo anagrafica: **6** — Susegana, San Vendemiano, Pieve di Soligo, Godega di Sant'Urbano, Farra di Soligo, Santa Lucia di Piave.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Quesiti con invio verificato e senza risposta nelle conversazioni Gmail consultate: **3 Comuni** — Belluno, Conegliano, Susegana.
- Completamenti giornalieri: **0/20**. La verifica delle email non conta come Comune completato.

## Cosa manca

1. Consultare l'archivio classificato nella cartella Drive condivisa da Claude, quando il relativo accesso sarà disponibile; verificare eventuali annotazioni o risposte registrate fuori da Gmail.
2. Non duplicare le richieste già inviate. Se arriva una risposta, aggiornare prima l'archivio condiviso e poi il registro/scheda con fonte e data.
3. Proseguire le verifiche indipendenti delle lacune di Belluno, Conegliano, Susegana e degli altri Comuni VEN_07 senza attribuire loro lo stato di completezza.
4. Verificare a vista l'avviso accessibile della issue #270 nell'anteprima Netlify quando le pagine saranno accessibili.

Nessuna email inviata; nessun merge, pubblicazione o deploy manuale.
