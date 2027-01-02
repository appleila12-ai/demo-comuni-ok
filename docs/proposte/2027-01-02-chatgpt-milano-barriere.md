# Milano – contributo eliminazione barriere architettoniche (proposta)
Verifica 02/01/2027 · Responsabile ChatGPT · Base main 19aa6bc22edd8f8693a1b5d65217e410e2ef4c91 · stato: verificato, non integrato.
 
## Modifica da applicare
Inserire questo unico oggetto sotto il commento COMUNE DI MILANO in `frontend/src/lib/bonus.ts`. ID nuovo, slug Milano già presente nella scheda demo, nessuna duplicazione con le voci regionali o locali presenti.
```ts
  {
    id: "milano-barriere-architettoniche-2026-2027",
    regione: "Lombardia",
    comuni: ["milano"],
    titolo: "Milano: contributo per abbattere le barriere architettoniche negli edifici privati",
    perChi:
      "Persone con difficoltà motoria permanente, compresa la cecità, che risiedono nell’immobile in cui devono essere realizzati interventi per eliminare ostacoli alla mobilità, con certificazione medica; può presentare domanda anche chi ne esercita la protezione giuridica. Le opere non devono essere già realizzate o in corso.",
    cosa:
      "Contributo a fondo perduto ai sensi della legge 13/1989, fino a 7.101,28 euro. L’importo effettivo dipende dalle opere e dalle spese ammesse.",
    stato: "aperto",
    scade: "2027-03-01",
    quando: "Domande online entro il 1° marzo 2027, ore 23:59, per la finestra aperta il 2 marzo 2026.",
    comeSiChiede:
      "Domanda online con SPID o CIE sul modulo comunale. Servono marca da bollo elettronica da 16 euro, descrizione dei lavori, preventivo dettagliato intestato al beneficiario, foto con data e ora, certificato medico oppure verbale di invalidità civile per la precedenza prevista dalla legge, dati dei soggetti interessati e informativa privacy firmata. Se richiesto, codice fiscale del condominio, verbale assemblea condominiale o nulla osta dell’amministratore. Per aiuto: Ufficio Contributi Barriere Architettoniche, via Sile 8, ingresso 3, su appuntamento, PSS.UffBarrArch@comune.milano.it oppure 02 88453399 / 02 88466443 (8:30–16:00).",
    fonte: {
      label: "Comune di Milano · Modulo online contributo barriere architettoniche negli edifici privati",
      url: "https://formshd3.comune.milano.it/rwe2/module_preview.jsp?MODULE_TAG=BARRIERE_ARCHI_2026",
    },
    verificatoIl: "02/01/2027",
    nota: "Prima di iniziare i lavori attendi la comunicazione esplicita di autorizzazione dell’ufficio: la validazione della domanda non la sostituisce. La domanda non garantisce il finanziamento.",
  },
```
 
## Fonti e verifica
- Comune di Milano, [modulo online](https://formshd3.comune.milano.it/rwe2/module_preview.jsp?MODULE_TAG=BARRIERE_ARCHI_2026), pubblicato 02/03/2026, consultato 02/01/2027: «Scade il 01-03-2027 alle ore 23:59». Il titolo del modulo dice 2026, la scadenza esplicita è 2027. La pagina avverte che l'inizio dei lavori richiede comunicazione esplicita da parte dell'ufficio.
- Comune di Milano, [linee guida](https://www.comune.milano.it/documents/20118/199245/linee_guida_barriere_architettoniche_2026.pdf/69604dd7-8ea9-9201-7fe8-5272431d790d?download=true&t=1772188041612&version=1.1), lette 02/01/2027, p.1: massimo di € 7.101,28; richiesta annuale entro 1° marzo; certificato medico, documentazione, modalità SPID/CIE, contatti e avviso lavori non eseguiti né in corso. 
- [Regione Lombardia, contributi barriere](https://www.regione.lombardia.it/politiche-sociali-e-abitative/disabilita/barriere-architettoniche/contributi-eliminazione-barriere-architettoniche): stato e fondi distinti dalle domande del cittadino. Non confondere il termine regionale del 31/03/2027 riservato ai Comuni con il 01/03/2027 per la persona.
- Pagina servizio italiano del Comune non apribile con lo strumento web: https://www.comune.milano.it/servizi/welfare/contributo-per-abbattimento-barriere-architettoniche ; non utilizzata come fonte di dettagli. Modulo e PDF ufficiali aperti per intero. Nessuna indicazione di una soglia ISEE nelle linee guida; non inserire soglia.
 
## Controlli
119 ID su main → 120 in simulazione della sola patch Milano, nessuna rimozione o duplicazione. Nessuna modifica applicativa, nuova PR, merge, deploy o email. Node/CI/anteprima da eseguire dopo applicazione da shell con checkout aggiornato; attualmente #480 e #365 occupano i due slot ChatGPT. Non dichiarare Milano completo. Applicare separatamente dall'intervento FVG e ricontrollare lo stato main e le PR prima dell'integrazione.
