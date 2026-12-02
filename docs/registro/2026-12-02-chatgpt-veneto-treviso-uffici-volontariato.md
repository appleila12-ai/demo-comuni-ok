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


## Aggiornamento 02/12/2026 — Spazio Famiglia e rete associativa

Nuova verifica su fonti comunali:
- Notizia comunale pubblicata 29/09/2026 e revisionata 12/10/2026: nuova sede Spazio Famiglia presso Biblioteca comunale di Sant'Antonino, inaugurata il 30/10; recapiti informativi 340 1000864 e spaziofamiglia@comune.treviso.it. Non sono indicati indirizzo civico e orari attuali.
- Locandina comunale 2024: descrive Spazio Famiglia come punto informativo per famiglie con figli minori/neogenitori, con orientamento su misure economiche, servizi e opportunità, e come spazio di rete per associazioni e servizi. Non si trasferiscono alla scheda gli orari o le condizioni 2024 senza conferma aggiornata.
- La notizia comunale documenta 25 realtà associative e istituzionali coinvolte nell'evento «Famiglie e associazioni in festa» del 04/10/2026; tra quelle nominate: Progetto Famiglie in Rete, Famiglie 2000, Madamadorè, Fondazione PIME, ABiBRaT, Matite Colorate, ULSS 2, Tavolo Accoglienza e Affido, Ostetricia Treviso, Scout, UCIPEM, UNICEF, Associazione Montessori Treviso, Uniti per la Vita, ACR, Forum delle Associazioni Familiari, Radica ETS e LILT Giocare in Corsia.
- La stessa notizia documenta l'esibizione del Coro Loco, nato nel 2025 nel Servizio Integrazione Sociale ULSS 2, con 25 voci tra persone seguite dal servizio per la disabilità e appassionati del territorio. Non è prova di un'attività permanente o di un'associazione autonoma.
- Il verbale comunale del Tavolo per la Famiglia e i Minori del 04/09/2025 conferma la rete di soggetti coinvolti e il ruolo di coordinamento di Spazio Famiglia.

Fonti e data di controllo (02/12/2026):
1. Comune di Treviso, notizia 2026: https://www.comune.treviso.it/home/dettaglio/news/ottobre-mese-bambino-24-appuntamenti
2. Comune di Treviso, locandina Spazio Famiglia 2024: https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=68a5a743dbf710008bb0b5bf#page=1
3. Comune di Treviso, verbale Tavolo Famiglia e Minori 04/09/2025: https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=68d38954b0879e0089a9e382#page=1

Esito operativo:
- Integrazione documentale proposta: aggiornare il punto «Sportello Famiglia Treviso» già esistente con telefono/WhatsApp e email comunale; non creare un secondo punto duplicato.
- Associazioni: acquisito un elenco parziale di realtà coinvolte nell'evento 2026, non un albo completo. Non inserire le singole realtà in associazioni.ts senza attività, contatti e territorialità verificati; il file resta comunque fuori da questo intervento.
- Coro Loco: pista per verifica ULSS 2, non inserire come servizio continuativo senza conferma.
- Nessuna modifica applicativa, nessuna email inviata, nessuna nuova PR. La PR Veneto #423 continua a occupare la scheda Treviso e il ramo applicativo condiviso.

### Conteggio aggiornato

- Comuni completati: 0.
- Comuni chiusi integralmente in attesa di riscontro: 0.
- Treviso: PARZIALE.
- Dossier Treviso con nuova evidenza: 1.
- Obiettivo giornaliero: 0/20 Comuni completati, non raggiunto.


## Aggiornamento 02/12/2026 — destinatario «Scrivi al tuo Comune»

Verificata la voce già presente su main in frontend/src/config/comuni/destinatari.ts:
- slug treviso;
- email ordinaria urp@comune.treviso.it;
- fonte attualmente registrata: «indicato da Ilaria (URP)».

Il recapito URP è confermato anche da pagine istituzionali del Comune:
- portale comunale Segnalazioni: il riquadro Contatti riporta URP urp@comune.treviso.it, Protocollo protocollo@comune.treviso.it e PEC postacertificata@cert.comune.treviso.it;
- portale pagamenti, «Richiedi Assistenza» e «Istanza»: riportano lo stesso indirizzo URP e distinguono Protocollo e PEC.

Fonti, consultate il 02/12/2026:
1. https://trevisoapp.comune.treviso.it/segnalazioni_page/
2. https://pagamentipa.comune.treviso.it/it/help
3. https://pagamentipa.comune.treviso.it/it/page/istanza

La pagina Segnalazioni ha restituito timeout all'apertura diretta, ma il risultato indicizzato del dominio comunale mostra il blocco Contatti; il portale pagamenti mostra lo stesso recapito. La voce applicativa non è stata modificata perché destinatari.ts è occupato dalla PR #423.

Esito: il destinatario ordinario URP è confermato. In un futuro aggiornamento chirurgico, quando il file sarà libero, si potrà sostituire la fonte descrittiva «indicato da Ilaria (URP)» con la pagina istituzionale verificata. Non confondere URP, Protocollo e PEC.


## Esito controlli aggiornato — 02/12/2026, ore 00:55

### Verifica locale dei tre comandi

Eseguiti dalla directory di lavoro effettiva / con Node.js v22.16.0:
1. node frontend/scripts/controlla-dati.js --confronta origin/main
2. node frontend/scripts/controlla-dati.js --classifica origin/main
3. node frontend/scripts/controlla-dati.js

Tutti e tre terminano con exit code 1 e lo stesso errore:
MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'.

Il container non contiene il checkout del repository e il percorso /frontend/scripts/controlla-dati.js non esiste. Non è stato possibile eseguire il rapporto locale, la classificazione o il confronto. Non è stato tentato alcun workaround che modifichi file protetti.

### Stato dei rami e controlli remoti

- Confronto GitHub del ramo documentale con main: **16 commit avanti / 0 indietro**, due soli file aggiunti: proposta e registro Treviso. Nessuna modifica applicativa.
- Nessuna GitHub Actions o anteprima Netlify è generata per il ramo documentale perché non è stata aperta una PR.
- PR Veneto #423 resta open/draft; il run GitHub Actions #46755265229 sul suo head 2fa9b52a6a5b04395904d03d68501b94c03a702b risulta **success** per il job controlli.
- Netlify Deploy Preview più recente di #423: deploy 6b0f43afbdb1b80479758d67, **error**, messaggio «Failed during stage 'building site': Build script returned non-zero exit code: 2». Il connettore Netlify restituisce il messaggio ma non il log dettagliato della build. Nessuna anteprima pronta e nessuna verifica visiva dell'avviso accessibile #270.
- Nessun deploy manuale avviato; nessun tentativo di aggirare il controllo.

### Conteggio reale

- Comuni completati: **0**.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Treviso: **PARZIALE**; dossier documentale aggiornato, ma non scheda completa.
- Obiettivo giornaliero: **0/20**, non raggiunto.

Nessuna email inviata, nessuna modifica applicativa, nessuna nuova PR, nessun merge o pubblicazione.


## Aggiornamento integrativo 02/12/2026 — trasporto scolastico provinciale e directory ULSS 2

### Nuova evidenza
- AULSS 2 ha pubblicato l'08/06/2026 un avviso per individuare enti/organizzazioni/associazioni per il trasporto scolastico di alunni con necessità di sostegno intensivo residenti nei Comuni della provincia di Treviso e iscritti alla scuola secondaria di secondo grado. Scadenza della manifestazione di interesse: 29/06/2026 ore 12:00.
- Il Comune di Vedelago, nella comunicazione del 24/06/2026, specifica l'orizzonte degli anni scolastici 2026/2027 e 2027/2028 e descrive i destinatari come alunni con grave disabilità residenti nei Comuni della provincia.
- Non è stato reperito l'esito della selezione, né il soggetto gestore, né un canale di richiesta individuale. L'avviso è scaduto e non è un bonus individuale o comunale. Non si inserisce come servizio attualmente disponibile nella scheda Treviso.
- La directory ULSS 2 «Volontariato - Terzo Settore» (ultimo aggiornamento 30/05/2025) contiene associazioni in convenzione; le schede individuali AVO, Croce Bianca italiana e Croce Verde la Marca indicano ultimo aggiornamento 17/04/2024. Sono piste da ricontrollare, non conferme di attività/recapiti attuali.

### Fonti istituzionali consultate il 02/12/2026
1. AULSS 2, https://www.aulss2.veneto.it/Altre-procedure-comparative
2. Comune di Vedelago, https://www.comune.vedelago.tv.it/novita/avviso-pubblico-per-lindividualizzazione-di-enti-per-il-trasporto-scolastico-di-alunni-con-necessita-di-sostegno-intensivo/
3. AULSS 2, https://www.aulss2.veneto.it/volontariato-terzo-settore
4. AULSS 2, https://www.aulss2.veneto.it/avo-associazione-volontari-ospedalieri
5. AULSS 2, https://www.aulss2.veneto.it/Croce-Bianca-italiana-volontari-del-soccorso
6. AULSS 2, https://www.aulss2.veneto.it/Croce-Verde-la-Marca

### Impatto sullo stato
Nuovo dato documentale provinciale acquisito; nessun Comune completato. Treviso resta PARZIALE. Restano da verificare l'esito della procedura ULSS 2, i contatti attuali degli enti e una directory comunale/territoriale aggiornata delle associazioni. Nessuna modifica applicativa, nessuna email inviata, nessuna pubblicazione o merge.


## Aggiornamento integrativo 02/12/2026 — rete motoria ULSS 2 e Albo centri estivi

### Nuove fonti istituzionali consultate
1. AULSS 2, pagina «RiDatti una Mossa», edizione 2026, ultimo aggiornamento indicato 19/06/2026: https://www.aulss2.veneto.it/ridatti-una-mossa
2. AULSS 2, notizia del 29/05/2026 sulla 13ª edizione: https://www.aulss2.veneto.it/Al-via-la-13-edizione-di-Ridatti-una-mossa-raddoppiati-i-Comuni-e-le-associazioni-partecipanti
3. Comune di Treviso, «Albo comunale centri estivi e camp sportivi 2026»: https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=6a0ab02ea6faec008b9b1e9c

### Esito documentale
- «RiDatti una Mossa» 2026 ha coinvolto 34 Comuni, fra cui Treviso, Vittorio Veneto, San Vendemiano e Codognè; la notizia AULSS 2 stima circa 150 associazioni, 80 discipline e oltre 600 ore. Le attività erano previste fino all'11/09/2026; per partecipare era richiesta tessera assicurativa una tantum di € 10. Nessun elenco completo delle associazioni o prova di un programma specifico per la disabilità è stato reperito.
- L'Albo comunale 2026 documenta gestori di centri estivi e camp sportivi; La Bussola ed EnEA descrivono attività come inclusive, mentre la Cooperativa Sociale Solidarietà collega alcune attività ai centri diurni. Le edizioni indicate sono concluse e le descrizioni non dimostrano supporto individuale o accessibilità per minori con disabilità.
- I dati sono stati registrati esclusivamente come piste per la verifica dell'edizione 2027. Nessuna associazione è stata aggiunta all'app; nessun servizio scaduto è stato presentato come attivo.

### Verifiche e limiti
- La ricerca mirata non ha individuato un esito pubblico dell'avviso AULSS 2 per il trasporto scolastico provinciale scaduto il 29/06/2026, né il soggetto gestore: resta un dato non reperito, non una prova che il servizio non sia stato attivato.
- Ricontrollato il thread Gmail «Verifica dei dati del Comune di Treviso su TutelApp»: contiene soltanto la richiesta inviata il 06/11/2026 a sociale@comune.treviso.it; nessuna risposta presente nel thread al 02/12/2026. Non è stato inviato alcun nuovo messaggio. L'eventuale stato «CHIUSO – IN ATTESA DI RISCONTRO» resta limitato ai quesiti effettivamente inviati e non rende completa la scheda.
- Le pagine AULSS 2 hanno restituito HTTP 403 all'apertura diretta; il contenuto è stato letto dai risultati indicizzati ufficiali. Il PDF comunale è stato aperto e consultato.

### Stato e conteggio
- Treviso: **PARZIALE**.
- Comuni completati: **0**.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Nuovi Comuni completati in questa esecuzione: **0**.
- Nessuna modifica applicativa, nessuna email inviata, nessuna PR nuova, nessun merge o deploy.
- Prossimo passo: attendere la pubblicazione degli avvisi 2027 per centri estivi e «RiDatti una Mossa»; verificare requisiti espliciti di inclusione, accessibilità e supporto individuale prima di proporre qualsiasi voce.


## Aggiornamento integrativo 02/12/2026 — esenzione ticket AULSS 2 e Regione Veneto

### Nuovo risultato

La ricognizione di Treviso ora comprende anche le modalità regionali e aziendali per l'esenzione dal ticket, distinguendole dai contributi comunali di rimborso ticket già documentati:

1. Regione Veneto, pagina «Ticket ed Esenzioni», aggiornata 20/05/2026: per invalidità civile al 100% il precedente 3C1 è convertito dal 01/10/2025 in C01 (senza accompagnamento) o C02 (con accompagnamento), senza modifica dei benefici. Per patologie e malattie rare rimanda al catalogo delle prestazioni correlate al codice.
2. AULSS 2, pagina «Richiedere l'esenzione per reddito», aggiornata 31/03/2026: codici E01/E02/E03/E04, 7RQ per odontostomatologia e 6R0 per vulnerabilità sociale odontoiatrica; modalità tramite Sistema Tessera Sanitaria, autocertificazione e, secondo il codice, sportello amministrativo distrettuale. La pagina indica esenzioni.reddito@aulss2.veneto.it per l'invio del modulo con documento identificativo e ricorda validità/rinnovo del certificato e necessità del codice in impegnativa.
3. Avviso AULSS 2 n. 61/2026: dal 01/04/2026 i codici 7R2, 7R4 e 7R5 sono sostituiti da E01, E03 ed E04; i requisiti restano invariati. Il codice 7RQ è indicato con validità fino a marzo 2027.

### Fonti ufficiali consultate il 02/12/2026

- Regione Veneto, Ticket ed Esenzioni: https://salute.regione.veneto.it/organizzazione-sssr/attivit%C3%A0--del-servizio-socio-sanitario-veneto/assistenza-distrettuale/visite-ed-esami-ambulatoriali/ticket-ed-esenzioni
- Regione Veneto, FAQ codice 3C1/C01/C02: https://salute.regione.veneto.it/lista-faq/perche-non-trovo-piu-lesenzione-con-codice-3c1
- Regione Veneto, catalogo prestazioni correlate: https://salute.regione.veneto.it/guest/servizi/prestazioni-esenzione
- AULSS 2, Richiedere l'esenzione per reddito: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-reddito
- AULSS 2, nuovi certificati 2026: https://www.aulss2.veneto.it/I-nuovi-certificati-di-esenzione-per-reddito-scaricabili-da-domani

Le due pagine AULSS 2 hanno restituito HTTP 403 all'apertura diretta; i contenuti sono stati letti dai risultati indicizzati ufficiali. Le pagine regionali sono state aperte e lette direttamente. Nessuna fonte secondaria utilizzata.

### Impatto sulla scheda e controlli

- Il requisito «esenzione ticket» è ora documentato a livello regionale/AULSS 2 per Treviso; non è una misura comunale e non sostituisce la verifica dei singoli casi.
- La distinzione fra esenzione sanitaria e rimborso comunale dei ticket è esplicita: non sommare o confondere le due procedure.
- Nessuna modifica a esenzione*.ts, componenti o UI; nessuna modifica ai file protetti.
- Treviso resta **PARZIALE**: restano da verificare la procedura operativa aggiornata dell'assistenza domiciliare, un elenco comunale/territoriale attuale di associazioni e il recapito del Servizio Disabilità; l'avviso visibile UI #270 non è verificabile finché la preview della PR #423 resta in errore.
- Gmail: il thread 1a1ac85b8444ca44 contiene ancora solo la richiesta inviata il 06/11/2026 a sociale@comune.treviso.it, senza risposta; nessun nuovo messaggio inviato.

### Stato GitHub e conteggio

- Branch documentale: dati/2026-12-02-chatgpt-veneto-treviso-servizi.
- Nessuna PR aperta per questo branch; non viene aperta una seconda PR Veneto mentre #423 è draft.
- Nessuna modifica applicativa, nessuna email, nessun merge o deploy.
- Comuni completati: **0**; chiusi integralmente in attesa di riscontro: **0**; dossier parziali aggiornati: **1 (Treviso)**.
- Obiettivo giornaliero: **0/20 Comuni completati**, non raggiunto.


## Aggiornamento integrativo 02/12/2026 — recapito generale del Settore Servizi Sociali

Nuova evidenza ufficiale: l'elenco comunale dei CAF convenzionati per il biennio 2025/2026 riporta in calce il contatto generale del Settore Servizi Sociali, Scolastici e Politiche per lo Sport: **0422 658555** e **sociale@comune.treviso.it**.

Fonte: https://www.comune.treviso.it/myportal/C_L407/api/content/download?id=69b15818e9bb41008d7f71e7#page=1 (Comune di Treviso, elenco CAF convenzionati 2025/2026, consultato il 02/12/2026; aperto direttamente e letto).

Distinzione da mantenere:
- 0422 658555 = recapito generale del Settore, pubblicato nell'elenco 2025/2026;
- 0422 658610 = numero diretto del Segretariato Sociale, nella scheda comunale aggiornata al 31/05/2025, con sede Viale Vittorio Veneto 27 e orario lun–ven 09:00–11:00;
- sociale@comune.treviso.it = email istituzionale generale, già utilizzata nella richiesta del 06/11/2026; la verifica Gmail del 02/12 non mostra risposte.

Il nuovo recapito generale non è un contatto specifico del Servizio Disabilità e non risolve la mancanza di un recapito diretto aggiornato di quel servizio. Nessuna email inviata; nessuna modifica applicativa, perché treviso.ts resta occupato dalla PR #423.

Treviso resta **PARZIALE**. Conteggio invariato: completati 0, chiusi integralmente in attesa 0, dossier parziali aggiornati 1. Obiettivo giornaliero 0/20.


## Aggiornamento integrativo 02/12/2026 — SAD ISRAA e copertura territoriale

Nuova verifica ufficiale, aperta direttamente: la pagina ISRAA «SAD (Servizio Assistenza Domiciliare)» dichiara la gestione del SAD per 12 Comuni: Treviso, Silea, Casier, San Biagio di Callalta, Quinto, Morgano, Spresiano, Ponzano Veneto, Carbonera, Breda, Maserada e Mogliano. Per informazioni la stessa pagina rinvia all'Ufficio Servizi Sociali del Comune di residenza.

Fonte: https://www.eneatreviso.it/ae03223/zf/index.php/servizi-aggiuntivi/index/index/idtesto/34 (consultata e aperta direttamente il 02/12/2026).

Contatti generali ISRAA indicati nella pagina: 0422 4146, info@israa.it, PEC enea@pec.eneatreviso.it, Borgo Mazzini 48, Treviso. Non presentarli come sportello per la domanda: la pagina indirizza il cittadino ai Servizi Sociali del proprio Comune.

La pagina descrive il SAD come servizio rivolto alla popolazione anziana; non pubblica requisiti, tariffe, ISEE, prestazioni dettagliate, disponibilità o modulistica e non conferma automaticamente l'accesso di ogni adulto con disabilità. La scheda comunale resta quindi parziale per questi aspetti.

Ulteriore conferma di attività nel 2026: la pagina ISRAA «Ricerca personale» elenca un avviso per un addetto ai servizi territoriali destinato alla consegna pasti a domicilio, contratto di 12 mesi part-time, scadenza 20/11/2026. È prova dell'organizzazione del servizio nel 2026, non una misura o una procedura per i cittadini:
https://trasparenza.israa.it/file/amm_trasp/concorsi/attivi/conc_attivi.php

**Riuso per i Comuni assegnati:** conservare la fonte SAD per gli altri undici Comuni elencati, verificando separatamente il contatto comunale e senza duplicare la ricerca sul gestore.

- Nessuna email inviata; nessuna modifica applicativa; nessun contatto diretto di ISRAA indicato come canale di domanda.
- Treviso resta PARZIALE. Comuni completati 0; chiusi integralmente in attesa 0; dossier parziali aggiornati 1; obiettivo 0/20.


## Verifica test locale 02/12/2026

Tentati realmente i tre comandi richiesti:
- node frontend/scripts/controlla-dati.js --confronta origin/main;
- node frontend/scripts/controlla-dati.js --classifica origin/main;
- node frontend/scripts/controlla-dati.js.

Tutti e tre terminano con exit code **1** e lo stesso errore Node **MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'**. La directory di lavoro del container è `/`; il repository non è montato e il percorso relativo viene risolto come `/frontend/scripts/controlla-dati.js`. La ricerca nei percorsi `/mnt/data`, `/workspace` e `/app` non ha trovato il file. Non è stato modificato né copiato alcuno script protetto.

La GitHub Actions della PR #423 sul commit head `2fa9b52a6a5b04395904d03d68501b94c03a702b` risulta **success** (run 46755265229); questo esito riguarda la PR #423, non il branch documentale corrente, che non ha una PR aperta. La Deploy Preview Netlify `6b0f43afbdb1b80479758d67` risulta **error**: Build script returned non-zero exit code: 2. Nessuna verifica visiva dell'avviso UI #270 è quindi possibile.

Stato invariato: nessuna modifica applicativa, nessuna email, nessuna pubblicazione, nessun merge o deploy. Treviso resta **PARZIALE**; completati 0, chiusi integralmente in attesa 0, dossier parziali aggiornati 1; obiettivo giornaliero 0/20.
