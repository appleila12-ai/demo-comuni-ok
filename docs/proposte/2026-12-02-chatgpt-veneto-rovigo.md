# Rovigo — rimborso TARIP 2026 scaduto, richiesta bonus comunali e destinatario

- Data verifica: 02/12/2026
- Autore: ChatGPT
- Ramo: `dati/2026-12-02-chatgpt-veneto-rovigo`
- PR: nessuna; lo slot Veneto resta occupato dalla PR draft #423. Non aprire una terza PR ChatGPT.
- Comune: Rovigo (RO), codice ISTAT 029041, slug `rovigo`.
- Stato su `main`: scheda dimostrativa/parziale; questa ricognizione non la rende completa.
- File applicativi interessati in un futuro aggiornamento: `frontend/src/config/comuni/demo/rovigo.ts` e `frontend/src/config/comuni/destinatari.ts`. Nessuno dei due è stato modificato.

## 1. Avviso comunale 2026: rimborso parziale TARIP

Il Comune di Rovigo ha pubblicato un avviso per contributi alle famiglie residenti, sotto forma di rimborso parziale delle bollette TARIP 2026.

**Fonte primaria:** Comune di Rovigo, «Avviso pubblico per l’erogazione di contributi a favore di famiglie residenti nel Comune di Rovigo, sotto forma di rimborso parziale dei costi sostenuti per il pagamento delle bollette TARIP relative all’anno 2026», PDF:
https://www.comune.rovigo.it/myportal/C_H620/api/content/download?id=6ad1efc8f7ef77008bb499d1

L'avviso richiama:
- DGC n. 326 del 24/09/2026, con stanziamento complessivo dichiarato di € 95.000;
- determinazione dirigenziale n. 3540 del 12/10/2026, di approvazione dello schema dell'avviso;
- scadenza per le domande: **15/11/2026 alle ore 23:59**;
- presentazione esclusivamente online, con SPID o CIE, sulla piattaforma https://cittadino-rovigo.welfaregov.it/;
- rimborso parziale delle spese TARIP 2026 documentate e già versate entro il 30/09/2026, relative all'abitazione di residenza; la ripartizione è proporzionale tra i richiedenti e dipende dai fondi disponibili;
- due categorie alternative: nuclei già beneficiari del Bonus Sociale Rifiuti ARERA; oppure nuclei con almeno un componente con disabilità certificata ai sensi dell'art. 3, comma 1 o 3, L. 104/1992, o con invalidità pari o superiore al 66%, e ISEE ordinario/corrente 2026 non superiore a € 13.000;
- per utenti con disabilità L. 104, invalidità almeno 66% o età superiore a 65 anni, la domanda può essere presentata anche da familiari, amministratori di sostegno o tutori.

### Stato alla data di questa verifica

La scadenza è passata da oltre 10 giorni. Non va inserito in app come bonus aperto o attivo e non deve essere mantenuto visibile come scaduto oltre la finestra editoriale di 10 giorni. Non è stato trovato, nella ricerca mirata del 02/12/2026, un atto di riapertura dei termini o l'esito finale della procedura; questo non prova che non siano stati pubblicati altrove.

**Attenzione a due distinzioni:**
1. Il rimborso comunale TARIP è una misura locale, distinta dal Bonus Sociale Rifiuti nazionale gestito da Ecoambiente/Consiglio di Bacino.
2. Non è un contributo individuale per disabilità: è un rimborso di spese TARIP del nucleo familiare, con una specifica via di accesso per nuclei con persona con disabilità o invalidità.

### Incongruenza interna dell'avviso

L'avviso dichiara un finanziamento totale di € 95.000; nello stesso articolo indica massimali di € 65.000 per la prima categoria e € 35.000 per la seconda, che sommati danno € 100.000. La fonte non chiarisce la differenza. Non correggere per deduzione e non presentare i due massimali come importi individuali. L'eventuale chiarimento va richiesto all'ufficio, senza inviare una nuova email in questa esecuzione.

## 2. Richiesta ufficiale già inviata: non duplicare

La richiesta ai Servizi Sociali del Comune di Rovigo sui bonus comunali per persone con disabilità e famiglie risulta realmente inviata.

- Destinatario: `sportelloservizisociali@comune.rovigo.it`
- Oggetto: «Una domanda per la scheda del Comune di Rovigo su TutelApp»
- Data messaggio: 28/11/2026, ore 12:53:52 UTC (13:53:52 ora italiana)
- Gmail thread: `1a222381cd52ba56`
- Messaggio con etichetta `SENT`; il thread contiene un solo messaggio e nessuna risposta.
- Ricerca Gmail eseguita il 02/12/2026 per destinatario e per mittente: non è emerso un messaggio di risposta.

La richiesta riguarda soltanto la domanda «il Comune ha oggi contributi o bonus comunali per le persone con disabilità e le loro famiglie?». Per questo specifico quesito lo stato operativo è **CHIUSO – IN ATTESA DI RISCONTRO**, ai sensi dell'issue #262. Non rende completa la scheda e non dimostra l'assenza di altri servizi o contributi.

La registrazione su `frontend/src/content/in-validazione.json` è coerente:
- `rovigo.bonus-comunali`: dal 28/11/2026, richiesta ai Servizi Sociali, stato `chiesto`;
- `rovigo.esenzione-ticket`: dal 24/11/2026, richiesta all'URP dell'azienda sanitaria ancora `da chiedere`.

Nessuna nuova email inviata. Non duplicare la richiesta del 28/11. La procedura locale ULSS 5 per le esenzioni ticket resta da verificare separatamente; non trasformare la voce ancora `da chiedere` in attesa di risposta.

## 3. «Scrivi al tuo Comune»: recapito presente ma da sostituire

In `frontend/src/config/comuni/destinatari.ts` su `main` è presente:
```ts
// Rovigo (RO)
"rovigo": { email: "rtd@comune.rovigo.it", tipo: "ordinaria", fonte: "elenco Excel dei Comuni" },
```

La fonte attualmente registrata non è una pagina istituzionale e l'indirizzo è riferito al Responsabile per la Transizione Digitale, non ai Servizi Sociali.

L'avviso comunale TARIP 2026, art. 11, pubblica invece come recapito per informazioni:
- `sportelloservizisociali@comune.rovigo.it`
- telefono 0425 206556.

**Modifica chirurgica proposta**, da applicare solo quando il file sarà modificabile in sicurezza:
```ts
// Rovigo (RO)
"rovigo": { email: "sportelloservizisociali@comune.rovigo.it", tipo: "ordinaria", fonte: "Comune di Rovigo, Avviso TARIP 2026, art. 11 (consultato il 02/12/2026)" },
```

È un recapito generico di un ufficio comunale competente per le domande sociali, non un indirizzo personale. Il file `rovigo.ts` contiene già la stessa email e il telefono 0425 206556 nella sezione dei Servizi Sociali. Non cambiare la PEC né usare il recapito del RTD come se fosse una casella dei Servizi Sociali.

## 4. Esenzione ticket, ATS e servizi: limiti della verifica

- La pagina regionale «Ticket ed Esenzioni», ultimo aggiornamento 20/05/2026, resta la fonte regionale riutilizzabile per i codici e le categorie di esenzione:
  https://salute.regione.veneto.it/organizzazione-sssr/attivit%C3%A0--del-servizio-socio-sanitario-veneto/assistenza-distrettuale/visite-ed-esami-ambulatoriali/ticket-ed-esenzioni
- I tentativi di apertura diretta delle pagine AULSS 5 sullo Sportello Amministrativo Distrettuale e sulle esenzioni hanno restituito «URL non accessibile via questo strumento». Le ricerche mirate sul dominio AULSS 5 non hanno fornito una pagina operativa aggiornata leggibile. Non usare articoli di giornale del 2024/2025 come prova di una procedura 2026.
- Un documento istituzionale di programmazione dell'Area Urbana di Rovigo (Decreto regionale n. 175 del 27/11/2023, allegato A) colloca 12 dei 13 Comuni dell'area nell'ATS VEN_18 – Lendinara e Adria nell'ATS VEN_19. È una fonte ufficiale ma del 2023: non basta, da sola, a certificare la mappatura aggiornata al 2026. Non usare importi d'Ambito come contributi individuali.
  https://venetocoesione.regione.veneto.it/documents/295581/ca86d06b-28d3-2516-d772-119953b2849e?download=true#page=8

## 5. Stato e proposta

- Rovigo resta **PARZIALE**; non dichiarare la scheda completa.
- Nuova misura comunale documentata: rimborso TARIP 2026, ma scaduto il 15/11/2026 e oltre la finestra di visibilità.
- Richiesta sui bonus comunali: invio provato, nessuna risposta nel thread; stato limitato a quel quesito **CHIUSO – IN ATTESA DI RISCONTRO**.
- Destinatario «Scrivi al tuo Comune»: presente ma con fonte debole; proposta sostituzione con la casella ufficiale dei Servizi Sociali.
- Ticket ULSS 5: ancora da verificare; nessuna richiesta inviata in questa esecuzione.
- Nessuna modifica applicativa, nessuna rimozione, nessuna email, nessuna pubblicazione, nessun merge o deploy.

