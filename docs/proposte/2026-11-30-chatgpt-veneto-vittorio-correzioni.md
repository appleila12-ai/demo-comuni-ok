# Proposta di patch chirurgica — Vittorio Veneto (TV)

- Data verifica: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- File interessato: `frontend/src/config/comuni/demo/vittorio-veneto.ts`
- Stato: **proposta non applicata**. La scheda su GitHub è stata verificata e il blob corrente è quello originale `058758759a4006aaaf929edf3cfb6666c8ca9647`.

## Motivo del blocco tecnico

L'azione GitHub disponibile per aggiornare un file usa la sostituzione integrale del contenuto. Il workflow vieta di riscrivere il file della scheda invece di applicare una patch chirurgica. Un tentativo di sostituzione integrale è stato annullato immediatamente: commit `fbe1fccd0f181a44ddc4dd10782dc18ff45f09db`, ripristino chirurgico del blob precedente con commit `3330c340770ba69633506ffa10990f2a8bf74e28`. La verifica successiva ha confermato che il blob è tornato esattamente a `058758759a4006aaaf929edf3cfb6666c8ca9647`. Nessuna modifica applicativa è quindi rimasta.

## Verifiche e patch proposte

### 1. Recapiti Servizi Sociali

Fonte comunale del 22/09/2026 sul trasporto sociale:
https://www.comune.vittorio-veneto.tv.it/notizie/trasportosociale.html

L'avviso indica:
- sede: Via Giosuè Carducci 28, 31029 Vittorio Veneto;
- email: `sociale@comune.vittorio-veneto.tv.it`;
- telefoni: **0438 569311 / 0438 569318**.

La pagina organizzativa usata in precedenza è aggiornata al 10/11/2023. Non trasferire i suoi orari come attuali: l'avviso 2026 non li conferma.

Patch da applicare:
- `telefono`: sostituire `0438 569305` con `0438 569311 / 0438 569318`;
- `orari`: sostituire gli orari 2023 con `Contatta l'ufficio per conoscere gli orari aggiornati.`;
- nel primo `PuntoSupporto`, aggiornare il sottotitolo con i due numeri e rimuovere gli orari non riconfermati;
- azione telefonica: usare `0438569311` come primo recapito.

### 2. Contributo rette prima infanzia 2026 — canale via email confermato; nessuna patch

Avviso comunale prot. 0040244/2026 del 19/10/2026:
https://www.comune.vittorio-veneto.tv.it/dam/jcr%3Ac6fb6b43-2b83-424d-afb9-206c17e6809c/AVVISO%20PUBBLICO%20CONTR%20NIDI.pdf

L'art. 4 (pagine 3–4) richiede il modulo scaricato dal sito, documentazione delle spese, documento d'identità e ISEE entro il 09/12/2026. La pagina comunale aggiornata il 20/10/2026 specifica che il modulo va compilato e inviato via email entro il 09/12/2026 a `asilonido@comune.vittorio-veneto.tv.it`. L'art. 8 del PDF indica inoltre il telefono 0438 569310 e la stessa email per informazioni. La pagina completa il canale operativo non esplicitato nell'art. 4.

Nessuna patch richiesta: la card applicativa già indica correttamente l'invio via email. Non trasformare il recapito in un semplice contatto informativo: la pagina comunale lo indica come canale di presentazione.

### 3. Mini-alloggi ERP anziani over 65 — modalità aggiuntiva

Bando speciale prot. 0042659/2026 del 05/11/2026:
https://www.comune.vittorio-veneto.tv.it/dam/jcr%3Aa1bf5de7-f287-413b-94eb-4f58fa222be6/BANDO_SPECIALE_ERP_2026_ANZIANI_OVER_65.pdf

L'art. 3 consente:
- presentazione cartacea in Comune previo appuntamento con i Servizi Sociali (0438 569319);
- in alternativa, raccomandata A/R che deve pervenire al Protocollo entro la scadenza del 10/12/2026.

Patch proposta: integrare la card, che attualmente menziona soltanto l'appuntamento, con la modalità tramite raccomandata A/R.

### 4. Card da rimuovere quando la patch sarà applicata

- **Bonus rifiuti SAVNO 2026 (chiuso):** scadenza 15/11/2026, oltre i 10 giorni successivi previsti dal workflow. Fonte: https://www.comune.vittorio-veneto.tv.it/notizie/savno26.html.
- **Trasporto extraurbano Val Lapisina 2026 (domande chiuse):** la homepage comunale mostra la scadenza 30/11/2026, ma la scheda online collegata riporta ancora apertura 01/10/2025 e chiusura 30/11/2025, senza requisiti 2026/27. Non trasferire in app i requisiti della vecchia annualità né la scadenza 2026 non accompagnata da una scheda aggiornata. Fonti:
  - https://www.comune.vittorio-veneto.tv.it/home
  - https://servizi.comune.vittorio-veneto.tv.it/ServiziOnLine/Istanze/landingIstanza?Id=94

Le due rimozioni **non sono state eseguite** e non vanno ancora dichiarate con `RIMOSSO:` nel registro.

## Cosa resta in scheda

- Il bando 2026 per il trasporto scolastico di studenti con disabilità resta indicato come avviso con scadenza 30/11/2026: la pagina comunale conferma PDF e DOCX ma il lettore non espone gli URL diretti degli allegati. Requisiti, importi e modalità restano non verificati.
- La liberalità Piave Servizi 2026 resta distinta, con scadenza 30/11/2026; la pagina locale non indica un'ora limite.
- La scheda resta **parziale** e dimostrativa. Non dichiararla completa; l'avviso visibile della issue #270 deve essere verificato in una preview accessibile.

## Prossimo passo

Applicare solo le patch per recapiti, modalità ERP e rimozione delle card SAVNO/Val Lapisina con una patch parziale in un checkout locale; non modificare la card del contributo nido, il cui invio via email è confermato dalla pagina comunale. Aggiungere le righe `RIMOSSO:` al registro soltanto dopo le effettive rimozioni, quindi eseguire:
```
node frontend/scripts/controlla-dati.js --confronta origin/main
node frontend/scripts/controlla-dati.js --classifica origin/main
node frontend/scripts/controlla-dati.js
```
Verificare Actions, anteprima Netlify e avviso UI #270. Nessuna email, merge o deploy è autorizzata da questo intervento.
