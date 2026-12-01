# Treviso — uffici sociali, ATS VEN 9 e Albo del Volontariato Singolo

- Data: 02/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-12-02-chatgpt-veneto-treviso-servizi` / nessuna PR aperta; lo slot Veneto resta occupato dalla PR #423 (draft)
- Classe prevista: A — sola documentazione in `docs/proposte/` e `docs/registro/`; classificazione automatica non eseguita
- Comune: Treviso (TV), slug `treviso`
- Stato: scheda PARZIALE; nessun completamento conteggiato.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| proposta | `treviso` / organizzazione servizi sociali e ATS VEN 9 | aggiunta ricognizione delle competenze di Servizio Sociale Professionale, supporto domiciliarità/residenzialità, Ufficio Amministrativo Sociale Territoriale e Servizio Ambito ATS VEN 9 | https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=6148af24c20eae0150dbcf69#page=25 | 02/12/2026 | documento comunale «competenze dei settori ottobre 2026», pp. 25–26 |
| proposta | `treviso` / Albo del Volontariato Singolo | documentate attività, requisiti, inclusione di persone con disabilità se idonee, copertura assicurativa e recapiti pubblici | https://www2.comune.treviso.it/albovolontari/index.php | 02/12/2026 | pagina ufficiale consultata; non indica una data di ultimo aggiornamento |
| proposta | `treviso` / centri estivi e camp sportivi 2026 | registrato come precedente storico il requisito di accessibilità, accoglienza di minori con disabilità e sostegno fino a tre settimane per residenti con ISEE ≤ 7.000 euro | https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=69e0c77e20c417008bd2015e#page=1 | 02/12/2026 | avviso prot. 104313 del 16/04/2026; Albo valido solo per estate 2026, termine 04/05/2026 scaduto |

## Risultato e interpretazione

- La struttura comunale aggiornata conferma che il Comune capofila ha un servizio specifico per i progetti e i finanziamenti dell'ATS VEN 9, oltre a uffici che trattano ICD, contributi alle famiglie e assistenza domiciliare.
- L'Albo del Volontariato Singolo è un servizio comunale di partecipazione, non un elenco di associazioni. La pagina ammette anche persone con disabilità, purché idonee all'incarico, e indica che la copertura assicurativa è a carico del Comune.
- L'avviso dei centri estivi 2026 è scaduto e non è stato inserito come misura attiva. Va ricontrollata l'eventuale edizione 2027 quando sarà pubblicata.
- Non è stata individuata in questa verifica una directory comunale aggiornata di associazioni locali con recapiti pubblici verificati.

## Rimozioni

Nessuna.

## Controlli

- Il ramo è stato creato da `main`; la proposta e il presente registro sono gli unici file previsti per questo lotto documentale.
- Tentato `node frontend/scripts/controlla-dati.js --confronta origin/main`: fallito con exit code 1, Node.js v22.16.0, errore effettivo `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'`. Il container parte da `/` e non contiene il checkout.
- Non sono stati eseguiti `--classifica origin/main` né il rapporto senza opzioni, perché il file script non è presente nell'ambiente.
- Nessun workflow GitHub Actions o deploy Netlify è generato da questo ramo perché non è stata aperta una PR. Non si trasferisce a questo ramo l'esito CI/Netlify della PR #423.
- PR #423 resta aperta e in bozza; i file applicativi Treviso, Conegliano, Vittorio Veneto e `destinatari.ts` sono occupati da quella PR e non sono stati modificati.
- Nessuna verifica visiva UI #270: questo intervento è solo documentale e non dispone di una nuova preview.
- Nessuna email inviata, nessuna modifica applicativa, nessun merge, pubblicazione o deploy.

## Cosa manca

1. Treviso — elenco aggiornato di associazioni di volontariato, sportive e ricreative con recapiti pubblici — sito e albo ufficiale del Comune; non sostituire la ricerca con l'Albo del Volontariato Singolo.
2. Treviso / ATS VEN 9 — avviso operativo 2026 per le misure regionali DGR 1266/2026 e DGR 1421/2026, con canale, requisiti, scadenze e importi individuali — sito del Comune capofila e siti ufficiali dei Comuni dell'Ambito. Le dotazioni d'Ambito non sono importi individuali.
3. Treviso — eventuale Albo/avviso centri estivi e camp sportivi 2027 — ricontrollare il sito comunale quando sarà pubblicata la nuova annualità; l'avviso 2026 è concluso.
4. Treviso — risposta ai quattro quesiti della richiesta del 06/11/2026 a `sociale@comune.treviso.it` — thread Gmail `1a1ac85b8444ca44`; al 02/12 contiene solo il messaggio inviato, nessuna risposta. Non duplicare la richiesta.
5. Treviso — verificare la fonte aggiornata del destinatario URP già presente in `destinatari.ts` quando il file sarà libero; il file è modificato dalla PR #423.
6. Treviso — verificare a vista l'avviso accessibile richiesto dalla issue #270 nell'anteprima Netlify, prima di dichiarare la scheda completa.

## Conteggio reale

- Comuni completati in questa esecuzione: **0**.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Dossier comunali con nuova evidenza: **1 (Treviso)**.
- Stato Treviso: **PARZIALE**; questa ricognizione non certifica i cinque requisiti della issue #270.
- Obiettivo giornaliero: **0/20 Comuni completati**; non raggiunto.
- Email inviate: **0**.


## Aggiornamento integrativo 02/12/2026 — ULSS 2

Nuova evidenza istituzionale aggiunta alla proposta:
- AULSS 2 «Contatti»: URP Treviso Nord e Sud, tel. 0422 322922, lun–ven 08:30–16:00; il servizio orienta su percorsi, accesso e diritti. Pagina indicizzata dal dominio ufficiale, consultata il 02/12/2026; apertura diretta HTTP 403.
- AULSS 2 «Disabilità – Treviso Sud»: indica Servizio Disabilità Treviso in Via Biscaro 35, tel. 0422 323388, `segdirpolodisa@aulss2.veneto.it`. Pagina aggiornata al 21/11/2023; non inserita come contatto attuale senza nuova conferma. L'elenco sedi ULSS 2 2025–2027 conferma la sede di Via Biscaro 35, non il recapito del servizio.
- «Centri Sollievo – Treviso Sud»: apertura HTTP 403; nessun elenco di sedi Treviso Sud recuperato. Nessuna conclusione di assenza.

Nuovo punto di supporto proposto: URP AULSS 2 Treviso Nord/Sud, distinto dallo Sportello Amministrativo già presente. Il recapito del Servizio Disabilità resta da riverificare.


## Aggiornamento integrativo 02/12/2026 — assistenza domiciliare

- Determinazione comunale 2049/2024 del 22/11/2024: accordo Comune–ISRAA per il servizio di assistenza domiciliare dal 01/01/2024 al 31/12/2028. Fonte: https://www2.comune.treviso.it/trasparenza/determina.php?id=695968AFE4517F49C1258BD9003F629C
- La scheda comunale «Servizi domiciliari alle persone in difficoltà» descrive assistenza, pasti e lavanderia a domicilio, ma non riporta una data di aggiornamento e cita regolamenti 1982–2003. Fonte: https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=60c0da3449b1750150b5c725#page=1
- Esito prudente: l'accordo con ISRAA è documentato fino al 2028; requisiti, tariffe, domanda e contatto specifico del servizio non sono aggiornati/verificati e non vengono trasferiti nell'app.

Nuova lacuna da chiudere: recuperare una scheda operativa 2026 del servizio domiciliare o una pagina aggiornata con criteri, canale di accesso e recapito. Nessuna richiesta email inviata.


## Aggiornamento integrativo 02/12/2026 — misure comunali

Nuova evidenza rilevante per la sezione bonus/aiuti comunali:

1. Il catalogo ufficiale «Tipologie di procedimento», consultato il 02/12/2026 (pagina indicizzata e aggiornata circa sei giorni prima), elenca contributi economici assistenziali continuativi/straordinari e rimborso ticket sanitari tra i procedimenti dei Servizi Sociali.
2. La scheda comunale «Erogazione Assistenza Economica a persone e Famiglie in difficoltà», revisionata 04/05/2023, descrive contributi mensili, straordinari e per riscaldamento, inclusi interventi per mini-alloggi ISRAA; valutazione secondo DCC n. 5 del 28/02/2023 e documentazione socio-economica; durata media indicata 180 giorni e disponibilità di risorse. Non contiene importi individuali o soglie ISEE.
3. La lista documentale dell'Ufficio Servizi Sociali include ISEE, redditi, spese abitative, riscaldamento, ticket sanitari, certificato di invalidità e L. 104; non riporta una data di aggiornamento.
4. La DGC n. 230 del 05/08/2025, variazione PEG 2025/2027, riporta uno stanziamento complessivo di **€ 235.000 per il 2026** sul capitolo «Erogazioni economiche – minimo vitale». Non è un importo individuale.
5. La determinazione 2175/2025 del 02/12/2025 documenta rimborsi ticket sanitari per l'anno 2025; nessun avviso 2026 con requisiti e massimali è stato trovato.
6. La determinazione 2174/2025 del 02/12/2025 impegna **€ 810.000** per l'integrazione delle rette di ricovero in strutture residenziali per utenti anziani nell'anno 2026. È un importo complessivo, non individuale; i criteri individuali restano da reperire.

**Esito:** non è corretto dichiarare «nessun bonus comunale». Esistono procedimenti comunali documentati di assistenza economica, rimborso ticket e integrazione delle rette. Per l'app si propone una descrizione prudente con contatto ai Servizi Sociali, senza soglie ISEE, importi individuali o scadenze non documentate. La scheda Treviso resta PARZIALE perché il file applicativo è occupato dalla PR #423 e non è stata verificata la UI #270.


## Aggiornamento integrativo 02/12/2026 — ISRAA e Alzheimer

- La Carta dei Servizi ISRAA, approvata con delibera CdA n. 24 del 22/04/2024, documenta il Centro Diurno Alzheimer (10 posti), la SAPA (15 posti, fino a 60 giorni) e il percorso di accesso tramite distretto ULSS 2, SVAMA, U.V.M.D. e impegnativa di residenzialità.
- Recapiti assistenti sociali ISRAA: Borgo Mazzini 48, 0422 414729 / 414728 / 414748; presso Residenze per Anziani Città di Treviso 0422 414401. Orari amministrativi indicati nella Carta: lun–ven 09:00–12:30, giovedì 15:00–17:00.
- La Carta indica possibile trasporto da/per il Centro Diurno in base a residenza e disponibilità.
- Il portale ISRAA attualmente indicizzato conferma il Centro Diurno Alzheimer e il Centro Specialistico Demenze/Rete Alzheimer. **Orari Centro Diurno discordanti:** Carta 2024 07:00–19:00, portale 07:30–19:00 / 07:45–19:00. Nessun orario trasferito in app.
- CSD: attività territoriale e Rete Alzheimer in collaborazione con ULSS 2; non reperito un contatto specifico. Contatto generale ISRAA: 0422 4146, `info@israa.it`.

Fonti:
- https://trasparenza.israa.it/file/carta_servizi_sedi/2024%20Carta%20dei%20servizi%20RACT.pdf#page=17
- https://trasparenza.israa.it/

Nuova opportunità di supporto locale da valutare per la scheda Treviso. Non modifica lo stato della scheda, che resta PARZIALE; file applicativo occupato dalla PR #423.


## Aggiornamento integrativo 02/12/2026 — Fondo Progetto di Vita ATS VEN_09

Nuovo risultato regionale direttamente pertinente a Treviso e alla scheda Progetto di Vita:

- DGR Veneto n. 1146 del 13/10/2026, pubblicata nel BUR n. 141 del 16/10/2026: Fondo statale per i Progetti di Vita, annualità 2025, totale Veneto **€ 2.096.807**.
- Allegato B: quota assegnata all'ATS VEN_09 – Treviso **€ 183.421**. È un trasferimento all'Ente capofila ATS, non un contributo diretto al cittadino e non un importo individuale.
- La DGR include la provincia di Treviso tra i territori della sperimentazione del D.Lgs. 62/2024; si applica il Progetto di Vita individuale, personalizzato e partecipato con UVM «potenziata».
- Le linee guida limitano il Fondo alle prestazioni atipiche, integrative e aggiuntive rispetto ai servizi ordinari e al budget di progetto; esempi: inclusione sociale, accompagnamento culturale/sportivo/associativo, inserimento lavorativo, trasporto per lavoro o cure, vita indipendente, mediazione comunicativa.
- Attivazione solo dopo valutazione multidimensionale, collegamento a obiettivi concreti, verifica dell'insufficienza delle risorse ordinarie e partecipazione della persona. Non è un bonus automatico e non esiste un importo individuale ricavabile dalla quota ATS.

Fonti:
- https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=594215
- https://burv-be.regione.veneto.it/api/PublicBollettini/141/16-10-2026/preview/pdf#page=95

**Impatto sulla scheda:** proposta di aggiungere una voce informativa Progetto di Vita per Treviso, con percorso tramite Servizi Sociali e distretto ULSS 2. Nessuna modifica applicativa perché il file è occupato dalla PR #423; nessuna scadenza, importo individuale o domanda diretta da inventare.
