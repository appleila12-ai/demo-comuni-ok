---
name: tutelapp-verifica-app-pubblicata
description: Verifica in browser reale che le misure con scadenza ravvicinata siano mostrate correttamente nell'app pubblicata TutelApp (tutelapp.it), Comune per Comune, e produce un rapporto Markdown + JSON. Da usare prima dello Scadenzario, dopo ogni deploy e prima di scrivere post con bonus concreti.
---

# TutelApp – Verifica app pubblicata

Serve a rispondere a una sola domanda: **«quello che c'è scritto nei dati è davvero visibile, giusto e coerente nell'app online?»**
Non basta HTTP 200, la presenza nel sorgente, la build verde o la foto della home: si apre l'app come un cittadino.

## Regole che non si negoziano
1. **Sola lettura.** Nessun invio, nessuna pubblicazione (Facebook compresa), nessun merge, nessun deploy. Non si scrive nell'app e non si inseriscono dati personali.
2. **Mai «verificato» ciò che non è stato testato.** Ogni combinazione ha uno di quattro esiti: `verificata`, `difformita`, `misura_assente`, `accesso_fallito`. Tutto ciò che non compare nel rapporto è **NON VERIFICATO**.
3. **Due verifiche separate.** (a) *Fonte istituzionale*: URL e data di controllo, scritti nei dati (`bonus.ts`); (b) *Verifica UI*: questa skill. Una misura entra in una bozza di post solo se **entrambe** sono positive. La verifica UI **non** rilegge la fonte.
4. **Non dedurre orari.** Se la fonte non scrive l'ora di chiusura, il rapporto lo dice; non si inventa.
5. **Nessun credito Netlify Agent Runner**, nessuna installazione nel repository. Playwright si installa fuori dal repository (`npm install --no-save --prefix /tmp/pw playwright`).
6. File protetti (`.github/`, `package.json`, lockfile, `frontend/scripts/`, `netlify.toml`): non si toccano senza l'ok esplicito della dott.ssa Baudone per quel file.

## Procedura
1. Leggere `CHATGPT_WORKFLOW.md`, `docs/AUTORIZZAZIONI.md`, PR aperte e ultimi 10 commit di `main`.
2. Elenco delle misure da testare (senza browser):
   `node docs/strumenti/verifica-app-pubblicata/verifica.mjs --comuni bari,trani --giorni 3 --solo-elenco`
   (misure con scadenza entro 3 giorni da oggi, in ora di Roma, e scadute da non oltre 10 giorni; le misure con `comuni:` si provano solo nei Comuni pertinenti).
3. Esecuzione:
   `NODE_PATH=/tmp/pw/node_modules node docs/strumenti/verifica-app-pubblicata/verifica.mjs --base https://tutelapp.it --comuni bari,trani --giorni 3 --canale chrome --out /tmp/verifica`
4. Per ogni misura × Comune × schermo (desktop 1280 e mobile 375) lo script: apre `/<slug-comune>`, controlla il Comune scelto, apre «Bonus e contributi», trova la scheda e controlla **titolo, stato (in scadenza / scaduto), «Quando», fonte, «Controllato il …»**, e se il testo indica l'ora di chiusura segnala se è già passata ma la scheda dice ancora «In scadenza».
5. Esiti: `rapporto.md` (leggibile), `rapporto.json` (strutturato, per ChatGPT e Claude), `schermate/` (solo schede di misure, nessun dato personale).
6. Registrare l'esito nell'issue #267 e nel registro `docs/registro/`, con link alla PR/al rapporto.

## Come si leggono gli esiti
| Esito | Significato | Cosa fare |
|---|---|---|
| `verificata` | Tutte le asserzioni passate | La misura può entrare in una bozza (se la fonte è istituzionale e recente) |
| `difformita` | La scheda c'è ma un'asserzione fallisce (stato, testo, fonte…) | Non usare la misura; aprire una correzione dei dati |
| `misura_assente` | La scheda non compare ma dovrebbe | Non usare; controllare dati e filtri per Comune |
| `accesso_fallito` | Pagina non raggiungibile o errore di rete | Ripetere; non è un giudizio sulla misura |

## Versione iniziale: limiti storici (14/12)
- Il percorso verso «Bonus e contributi» è l'**URL diretta** `/bonus` dopo la scelta del Comune da `/<slug>`: non è ancora un clic dalla home.
- Il sito non espone l'ID del deploy Netlify: si registrano ETag e Last-Modified della home e lo SHA del commit passato con `--commit`.
- Lo stato dopo la scadenza **oraria** cambia solo il giorno dopo (regola in `bonus.ts`): lo script lo segnala come osservazione.
- Esecuzione automatica quotidiana: richiede il workflow proposto in `docs/proposte/2026-12-14-verifica-app-pubblicata-workflow.yml` (file protetto: serve l'ok).
- Limiti di carico: un Comune e una misura alla volta, pausa di 1,5 s, massimo 30 misure per esecuzione, timeout di 45 s per pagina.

## Aggiornamento 21/12/2026 — versione 2
- Il workflow `.github/workflows/verifica-app-pubblicata.yml` è preparato nella PR #463. È di classe C, limitato a questo file: **non è schedulato finché non viene autorizzato il merge su main**.
- Prima prova in PR tramite GitHub Actions; dopo il merge, ogni giorno alle 05:37 UTC (06:37/07:37 in Italia), ed esecuzione manuale dopo un deploy. Nessun trigger Facebook.
- Il test usa la scelta effettiva del Comune, il riquadro di scadenza o la ricerca dalla Home per aprire Bonus e contributi; non salta direttamente alla scheda.
- `--comuni auto --giorni 7 --max 8`: tutte le misure locali candidate entrano nella coda con i Comuni applicabili; per quelle regionali/nazionali due Comuni rappresentativi, massimo 8 coppie per esecuzione. La copertura riporta territori non pianificati. Le misure senza coppia testata restano non verificate.
- Usa ID delle schede, testi integrali dei requisiti, importi, procedure, date e stato, etichetta e destinazione del link fonte (senza aprire il sito dell'ente), screenshot e due viewport. Controlla entrambi i domini anche se non ci sono misure da testare.
- La fonte istituzionale deve comunque essere riletta separatamente. Una scadenza oraria già passata ma ancora aperta, se rilevabile, è difformità; se l'ora non si può estrarre serve controllo manuale. Un esito tecnico positivo non equivale alla verifica della fonte.
- Gli artefatti restano 14 giorni, non contengono dati personali. SHA riportato = riferimento del repository, non attestazione del deploy effettivo. 
- Prima esecuzione reale ancora da verificare; i test locali di sintassi/selezione non sono una verifica dell'app online.

## Pilot proposto 01/01/2027 — Diritti quotidiani
- Il modulo verifica-rubriche.mjs aggiunge nelle esecuzioni auto (senza --ids) il percorso reale permessi 104 → lettera per il datore di lavoro, in Sarzana e Trani, mobile e desktop. I risultati sono separati dai bonus nel rapporto JSON/Markdown.
- Nessuna compilazione, invio o PDF scaricato. Il test non rilegge le fonti e non convalida altri temi. Una difformità del pilot rende il job non verde ma non modifica l’esito delle singole verifiche bonus.
- Prima del merge: prova CI, revisione manuale e autorizzazione. Non modifica il workflow protetto.
