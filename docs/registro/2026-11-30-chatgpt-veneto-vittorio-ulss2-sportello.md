# Vittorio Veneto — recapito ULSS 2 per esenzioni patologia e reddito

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — proposta e registro documentale; nessuna modifica applicativa.
- Comune: Vittorio Veneto (TV), ISTAT 026092.
- Stato: scheda parziale; il dato ULSS è documentato, ma la proposta non è ancora applicata al file Comune.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| proposta | `vittorio-veneto` / Sportello amministrativo ULSS 2 | Nuova proposta di punto di supporto con sede, telefono, email, orari, appuntamento e documenti per registrare esenzioni per patologia/reddito | https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo | 30/11/2026 | dati presenti nel risultato indicizzato ufficiale; apertura diretta HTTP 403 |

## Dato istituzionale

La pagina ULSS 2 «Sportelli Amministrativi di Distretto – Pieve di Soligo» (ultimo aggiornamento dichiarato 20/03/2026) elenca lo sportello di Vittorio Veneto:
- Piazza Foro Boario 9, 31029 Vittorio Veneto;
- telefono 0438 665920;
- email amministrativo.vittorio@aulss2.veneto.it;
- apertura lunedì–venerdì 08:30–12:00;
- contatto telefonico lunedì–venerdì 08:30–10:00;
- accesso previo appuntamento.

Tra le attività è indicata la «Registrazione Esenzioni patologia/reddito». I documenti elencati sono documento d'identità, tessera sanitaria cartacea, certificazione medica di esenzione e autocertificazione del reddito/stato di disoccupazione, secondo il caso.

La fonte non specifica codici di esenzione né descrive la procedura per invalidità civile o da lavoro. La proposta mantiene quindi distinti i collegamenti ULSS 2 già presenti per tali percorsi.

## Rimozioni

Nessuna.

## Controlli

- Il dato è stato confrontato con la scheda corrente `frontend/src/config/comuni/demo/vittorio-veneto.ts` sul ramo #423: non contiene ancora questo recapito ULSS 2.
- La modifica applicativa non è stata applicata: il connettore disponibile per aggiornare un file sostituisce il contenuto integrale; non è stato usato sul file TS per rispettare il vincolo di patch chirurgica.
- La patch proposta è in `docs/proposte/2026-11-30-chatgpt-veneto-vittorio-ulss2-sportello.md`.
- GitHub Actions e anteprima Netlify da ricontrollare dopo il commit documentale; la preview pronta più recente contiene il codice applicativo precedente.
- Verifica visiva dell'avviso UI #270 non eseguita: l'URL della preview non è accessibile al browser di verifica.

## Cosa manca

1. Applicare la patch in un checkout locale, senza riscrivere il file completo.
2. Verificare a vista l'avviso accessibile della issue #270.
3. Completare bonus comunali e di Ambito, associazioni e destinatario «Scrivi al tuo Comune».
4. Verificare separatamente i percorsi ULSS 2 per invalidità civile e invalidità/infortunio sul lavoro; questa nuova fonte copre soltanto la registrazione delle esenzioni per patologia/reddito.

## Conteggio reale

- Comuni completati in questa esecuzione: **0**.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Schede parziali nel lotto PR #423: **4** (Belluno, Conegliano, Vittorio Veneto, Treviso).
- Comuni solo anagrafica nel lotto PR #423: **7** (Susegana, San Vendemiano, Pieve di Soligo, Godega di Sant'Urbano, Farra di Soligo, Santa Lucia di Piave, Codognè).
- Quesiti con invio Gmail documentato e senza risposta nelle conversazioni consultate: **3 Comuni** (Belluno, Conegliano, Susegana); non estendere lo stato all'intera scheda.
- Obiettivo giornaliero: **0/20 Comuni completi**.

Nessuna email inviata; nessun merge, pubblicazione o deploy manuale.
