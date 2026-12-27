# Conegliano — recapito ULSS 2 per esenzioni patologia e reddito

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — proposta e registro documentale; nessuna modifica applicativa.
- Comune: Conegliano (TV), ISTAT 026015.
- Stato: scheda parziale; il dato ULSS è documentato, ma la proposta non è ancora applicata al file Comune.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| proposta | `conegliano` / Sportello amministrativo ULSS 2 | Nuova proposta di punto di supporto con sede, telefono, email, orari e documenti per registrare esenzioni per patologia/reddito | https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo | 30/11/2026 | dati presenti nel risultato indicizzato ufficiale; apertura diretta HTTP 403 |

## Dato istituzionale

La pagina ULSS 2 «Sportelli Amministrativi di Distretto – Pieve di Soligo» (ultimo aggiornamento dichiarato 20/03/2026) elenca lo sportello di Conegliano:
- Via Galvani 4, 31015 Conegliano (TV);
- telefono 0438 663920;
- email amministrativo.conegliano@aulss2.veneto.it;
- lunedì 09:00–12:00 e 15:00–17:00;
- martedì 09:00–12:00;
- mercoledì 09:00–12:00 e 15:00–17:00;
- giovedì e venerdì 09:00–12:00;
- accesso senza appuntamento.

Tra le attività è indicata la «Registrazione Esenzioni patologia/reddito». I documenti elencati sono documento d'identità, tessera sanitaria cartacea, certificazione medica di esenzione e autocertificazione del reddito/stato di disoccupazione, secondo il caso.

La fonte non specifica codici di esenzione né descrive la procedura per invalidità civile o da lavoro. I collegamenti già presenti nella scheda per questi percorsi restano distinti.

## Rimozioni

Nessuna.

## Controlli

- Il dato è stato confrontato con la scheda corrente `frontend/src/config/comuni/demo/conegliano.ts` sul ramo #423: non contiene ancora questo recapito ULSS 2.
- La modifica applicativa non è stata applicata: il connettore disponibile per aggiornare un file sostituisce il contenuto integrale; non è stato usato sul file TS per rispettare il vincolo di patch chirurgica.
- La patch proposta è in `docs/proposte/2026-11-30-chatgpt-veneto-conegliano-ulss2-sportello.md`.
- Verifica visiva dell'avviso UI #270 non eseguita: l'URL della preview non è accessibile al browser di verifica.

## Cosa manca

1. Applicare la patch in un checkout locale, senza riscrivere il file completo.
2. Verificare a vista l'avviso accessibile della issue #270.
3. Completare bonus comunali e di Ambito, associazioni e destinatario «Scrivi al tuo Comune».
4. Verificare separatamente i percorsi ULSS 2 per invalidità civile e invalidità/infortunio sul lavoro.

## Conteggio reale

- Comuni completati in questa esecuzione: **0**.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Schede parziali nel lotto PR #423: **4** (Belluno, Conegliano, Vittorio Veneto, Treviso).
- Comuni solo anagrafica nel lotto PR #423: **7** (Susegana, San Vendemiano, Pieve di Soligo, Godega di Sant'Urbano, Farra di Soligo, Santa Lucia di Piave, Codognè).
- Quesiti con invio Gmail documentato e senza risposta nelle conversazioni consultate: **3 Comuni** (Belluno, Conegliano, Susegana); non estendere lo stato all'intera scheda.
- Obiettivo giornaliero: **0/20 Comuni completi**.

Nessuna email inviata; nessun merge, pubblicazione o deploy manuale.


## Rettifica anagrafica — codice ISTAT (30/11/2026)

Nel frontespizio del registro era stato indicato per errore il codice ISTAT **026015**. Il codice corretto di Conegliano, verificato nel file `frontend/src/content/comuni-istat.json` su `main`, è **026021**. La correzione riguarda soltanto il metadato di questo registro; nessun dato applicativo è stato modificato.
