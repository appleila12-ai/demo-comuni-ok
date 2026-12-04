# Treviso: sportello ULSS 2 per le esenzioni ticket

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423
- Classe (da `--classifica origin/main`): A — dati di una scheda comunale

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| scheda Comune | `treviso` / ULSS 2 – Sportello amministrativo Treviso | aggiunto punto di supporto locale e collegato al passo 3 | https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Treviso-Sud | 30/11/2026 | contenuto istituzionale indicizzato; apertura diretta 403 |
| scheda Comune | `treviso` / esenzione ticket | etichetta resa specifica per l'esenzione per patologia | https://www.aulss2.veneto.it/Richiedere-lesenzione-per-patologia | 30/11/2026 | verificato |

La pagina ULSS 2 «Sportelli Amministrativi di Distretto – Treviso Sud» indica per lo Sportello Amministrativo Treviso: Borgo Cavalli 42, telefono 0422 323328, email `sportellotreviso@aulss2.veneto.it`, contatto telefonico dal lunedì al venerdì 9:00–13:00, sportello dal lunedì al venerdì 11:00–13:00 e accesso solo su prenotazione. Nella sezione «Attività» include la registrazione delle esenzioni per patologia e reddito. La pagina riporta ultimo aggiornamento 27/05/2026. Il browser non ha aperto direttamente la pagina (403); i dati sono stati letti nel risultato indicizzato del dominio ufficiale.

La pagina generale ULSS 2 per l'esenzione per patologia (ultimo aggiornamento 28/03/2024) conferma la richiesta online con SPID/CIE oppure agli sportelli amministrativi distrettuali: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-patologia. La procedura per invalidità civile resta distinta e continua a essere collegata alla pagina ULSS 2 già presente nella scheda.

## Verifiche correlate e limiti

- Servizi Sociali comunali: il PDF «Servizio Sociale Professionale», aggiornato al 31/05/2025, conferma Segretariato Sociale in Viale Vittorio Veneto 27, tel. 0422 658610, `sociale@comune.treviso.it`, lun–ven 9:00–11:00: https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=68c91ecb727b63008b965d56#page=4.
- Destinatario «Scrivi al tuo Comune»: la voce `treviso` è già presente in `destinatari.ts` su `main` con `urp@comune.treviso.it`. La pagina comunale Segnalazioni riporta URP `urp@comune.treviso.it` e Protocollo `protocollo@comune.treviso.it`: https://trevisoapp.comune.treviso.it/segnalazioni_page/ (data di aggiornamento non indicata; letta il 30/11/2026). Non è stato modificato `destinatari.ts`, perché è tra i file occupati dalla PR aperta #423; la fonte potrà sostituire la nota attuale «indicato da Ilaria (URP)» quando il file sarà libero.
- Bonus comunali: il Comune ha pubblicato un voucher prima infanzia 2026 con domande dal 01/04/2026 al 15/05/2026; misura scaduta da oltre 10 giorni, quindi non inserita: https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=69c51c1895a6840089d96464#page=2. Il contributo 2026 per l'integrazione delle rette di ricovero adulti risulta come impegno di spesa di bilancio (260.000 euro), non come avviso individuale con requisiti e domanda: https://www2.comune.treviso.it/incarichi/determina.php?id=2EEBC70442BD1CDAC1258D47003A88B8.
- Il registro `docs/informazioni-mancanti.md` riporta per i bonus comunali «chiesto» dal 06/11/2026. Gmail conferma l'invio il 06/11/2026 con oggetto «Verifica dei dati del Comune di Treviso su TutelApp»; non è stata trovata una risposta nel thread né nella ricerca delle email in ingresso dal dominio comunale. Non è stata inviata alcuna nuova email.
- La ricerca Library ha trovato il registro generale delle risposte degli enti, che contiene otto casi ma non Treviso. Il connettore Google Drive non è disponibile in questa sessione: l'archivio classificato su Drive non è stato controllato. Per questo il dato resta «chiesto» e non viene trasformato in «CHIUSO – IN ATTESA DI RISCONTRO».
- Non è stato inserito il vecchio procedimento «rimborso ticket sanitari»: la fonte reperita riporta aggiornamento novembre 2009 e non consente di confermarne l'attualità.
- Bonus regionali e misure dell'ATS VEN_09: verifica ancora incompleta. Associazioni locali: verifica ancora da fare.

## Rimozioni

Nessuna.

## Controlli

- `node frontend/scripts/controlla-dati.js --confronta origin/main`: non eseguito localmente; il tentativo di `git clone` è fallito con `Could not resolve host: github.com`.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: non eseguito localmente per lo stesso motivo.
- `node frontend/scripts/controlla-dati.js`: non eseguito localmente per lo stesso motivo.
- GitHub Actions e anteprima Netlify: da verificare sul nuovo commit.
- Anteprima visiva e avviso accessibile #270: non verificati; nessuna dichiarazione di scheda completa.

## Cosa manca

1. Bonus regionali e misure dell'ATS VEN_09: verificare atti e avvisi operativi 2026, non soltanto riparti di bilancio.
2. Bonus comunali: attendere e archiviare l'eventuale risposta alla richiesta del 06/11/2026; prima di aggiornare lo stato, verificare l'archivio Drive classificato da Claude.
3. Associazioni di volontariato, sportive e ricreative del territorio: elenco ufficiale aggiornato e fonti istituzionali.
4. Aggiornare la fonte del destinatario URP in `destinatari.ts` quando il file non sarà più occupato.
5. Verificare in anteprima il testo visibile dell'avviso #270; la scheda resta parziale e `daVerificare: true`.



## Aggiornamento controlli — 30/11/2026

- GitHub Actions run #668 sul commit applicativo `c5fa51da106d65bf549ae34dfe394eff58d63efe`: **success**. Il job ha eseguito `node frontend/scripts/controlla-dati.js --max 25`, `--confronta origin/main` e `--classifica origin/main`, tutti con esito positivo.
- Netlify deploy preview `6b0dd8612b3c9b342a369183`: **ready**, alias https://deploy-preview-423--tutelappcomuni.netlify.app. Il browser non apre né la pagina `/treviso` né la home («URL non accessibile via questo strumento»); la verifica visiva e l'avviso accessibile #270 non sono quindi eseguiti.
- I tre comandi Node non sono stati eseguiti localmente: il clone del repository è fallito con `Could not resolve host: github.com`.
