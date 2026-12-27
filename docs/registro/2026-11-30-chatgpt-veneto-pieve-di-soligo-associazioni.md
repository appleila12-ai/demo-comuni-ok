# Pieve di Soligo: associazioni socio-sanitarie e sport inclusive

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423
- Classe (da `--classifica origin/main`): A prevista; classificazione aggiornata da eseguire sulla PR.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| proposta | Pieve di Soligo · La Nostra Famiglia | aggiunta integrazione documentale: attività riabilitative, indirizzo, telefono, email e orari | https://www.comune.pievedisoligo.tv.it/vivere-il-comune/associazione/associazione-la-nostra-famiglia/ ; https://lanostrafamiglia.it/images/documenti/dove-siamo/pieve-di-soligo/pieve_carta_servizi_riabilitazione.pdf | 30/11/2026 | verificato |
| proposta | Pieve di Soligo · A.S.D. Viribus Unitis | aggiunta associazione sportiva inclusiva, attività e recapiti della sede | https://pieve.viribus.unitis.it/ ; https://pieve.viribus.unitis.it/70/modulistica/ ; https://lanostrafamiglia.it/chi-siamo/enti-collegati/viribus-unitis | 30/11/2026 | verificato |
| proposta | Pieve di Soligo · Ufficio Sport e Associazioni | aggiunto ufficio comunale competente e recapiti | https://www.comune.pievedisoligo.tv.it/amministrazione/unita_organizzativa/sport-e-associazioni/ | 30/11/2026 | verificato |

## Rimozioni

Nessuna.

## Controlli

- `controlla-dati.js --confronta origin/main`: non eseguito localmente; il container non contiene il checkout. La verifica va letta sulla PR dopo l'avvio di GitHub Actions.
- `controlla-dati.js --classifica origin/main`: non eseguito localmente; classe A prevista perché sono stati aggiunti soltanto documenti in `docs/proposte/` e `docs/registro/`.
- `controlla-dati.js` senza opzioni: non eseguito localmente; non sostituire questo dato con l'esito dei controlli parziali CI.
- Controllo GitHub / anteprima Netlify: in attesa del run successivo al commit di questo documento.
- Verifica visiva dell'avviso UI #270: non eseguita.

## Cosa manca

1. Pieve di Soligo · verificare l'elenco completo/Albo comunale delle associazioni e raccogliere altri recapiti istituzionali.
2. Pieve di Soligo · acquisire il testo integrale del protocollo Estenergy richiamato dalla D.G.C. 114/2026 e verificare condizioni e modalità di accesso.
3. ATS VEN_07 · individuare l'eventuale avviso locale 2026 collegato alla DGR 1266/2026, senza attribuire la dotazione ATS ai singoli cittadini.
4. Pieve di Soligo · completare esenzione ticket, bonus comunali/Ambito e destinatario «Scrivi al tuo Comune»; verificare la UI #270 prima di creare una scheda selezionabile.

## Stato reale

- Comuni completati con questo intervento: 0.
- Pieve di Soligo: solo anagrafica; non conteggiato come parziale né completo.
- Nessuna email inviata; nessun merge, pubblicazione o deploy manuale.
