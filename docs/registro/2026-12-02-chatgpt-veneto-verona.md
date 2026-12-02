# Verona — registro della verifica documentale del 02/12/2026

- Data: 02/12/2026
- Autore: ChatGPT
- Ramo: \`dati/2026-12-02-chatgpt-veneto-verona\`
- PR: non aperta; la PR Veneto #423 è già aperta e in bozza.
- Classe: non calcolata; i tre comandi locali non sono riusciti per assenza del checkout.
- Comune: Verona (VR), codice ISTAT 023091, slug \`verona\`.
- Stato: PARZIALE. Nessun Comune completato in questa esecuzione.

## Cosa è cambiato

| Archivio / documento | Voce | Azione | Fonte (URL) | Data controllo | Stato |
|---|---|---|---|---|---|
| Proposta | Verona 023091 | Nuovo dossier documentale | https://github.com/appleila12-ai/demo-comuni-ok/blob/dati/2026-12-02-chatgpt-veneto-verona/docs/proposte/2026-12-02-chatgpt-veneto-verona.md | 02/12/2026 | Parziale |
| Servizi Sociali | Sportello Sì | Verificati sede, numero verde, email e orari | https://www.comune.verona.it/Servizi/Sportello-Integrato-Informativo-del-Sociale | 02/12/2026 | Verificato |
| Mobilità | Trasporto gratuito disabili | Verificati requisiti, tragitti, gratuità, attesa massima e contatti | https://www.comune.verona.it/Servizi/Richiesta-servizio-di-trasporto-per-disabili | 02/12/2026 | Verificato |
| Sport | Tessera gratuita piscine | Verificati requisiti, accompagnatore, documenti e sospensioni festive | https://www.comune.verona.it/Servizi/Richiesta-della-tessera-di-accesso-gratuito-alle-piscine-comunali-per-disabili | 02/12/2026 | Verificato |
| Bonus comunale | Soggiorni climatici anziani con disabilità 2026 | Verificati importi, fasce ISEE e scadenza 31/12/2026 | https://www.comune.verona.it/Novita/Notizie/Contributi-per-soggiorni-climatici-per-anziani-con-disabilita-anno-2026 | 02/12/2026 | Verificato |
| Servizio/contributo | Impegnativa di sollievo | Verificati requisiti, 30 euro/giorno, soglie ISEE, graduatoria e stato del servizio online | https://www.comune.verona.it/Servizi/Impegnativa-di-sollievo-per-la-frequenza-di-centri-diurni-semiresidenziali-gravi-e-gravissimi | 02/12/2026 | Verificato; non è un bando online aperto |
| Servizi | Assistenza domiciliare e pasti a domicilio | Verificati destinatari, ISEE, compartecipazione e tempi massimi | https://www.comune.verona.it/Servizi/Assistenza-domiciliare | 02/12/2026 | Verificato |
| Regione | ICD 2026 | Riutilizzata DGR 836/2026 dal dossier Padova, senza duplicare ricerca | https://burv-be.regione.veneto.it/api/PublicAtti/588678/DownloadAttachmentAtto/Dgr_836_26_AllegatoA.pdf | 02/12/2026 | Verificato; nessuna modifica bonus.ts |
| ATS | VEN20/VEN26 | Verificata distinzione 2026/2027 e riparto 2025 per Progetto di Vita | https://burv-be.regione.veneto.it/api/PublicBollettini/141/16-10-2026/preview/pdf | 02/12/2026 | Verificato; non è un beneficio individuale |
| Associazioni | Consulta comunale disabilità | Individuate 14 realtà candidate da elenco comunale giugno 2025 | https://www.comune.verona.it/content/download/9903/210872/file/21_CH_elenco_associazioni_per_SITO_GIUGNO_2025.pdf | 02/12/2026 | Da ricontrollare prima dell'inserimento |
| Destinatario | Verona | Confermata email URP già presente in destinatari.ts | https://www.comune.verona.it/Amministrazione/Uffici/Ufficio-URP | 02/12/2026 | Verificato; file occupato da PR #423 |

## Rimozioni

Nessuna.

## Controlli

- \`node frontend/scripts/controlla-dati.js --confronta origin/main\`: tentato; fallito con \`MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'\`.
- \`node frontend/scripts/controlla-dati.js --classifica origin/main\`: tentato; stesso errore.
- \`node frontend/scripts/controlla-dati.js\`: tentato; stesso errore.
- Ambiente: Node v22.16.0, directory corrente \`/\`; il checkout del repository non è montato nel container.
- CI del nuovo ramo: non disponibile, perché non è stata aperta una PR. Nessuna modifica applicativa è stata fatta.
- PR Veneto #423: resta aperta, draft, mergeable; 118 file. GitHub Actions sul commit head: success. Stato Netlify Deploy Preview sullo stesso head: failure; nessuna anteprima di questo nuovo ramo è disponibile.
- Verifica visiva #270: non eseguita. Il tipo \`ComuneConfig\` dichiara che \`daVerificare\` è un promemoria interno non mostrato ai cittadini; \`dimostrativo\` mostra soltanto «Versione dimostrativa».
- Nessun controllo automatico o anteprima è stato simulato.

## Stato scheda secondo issue #270

- Servizi Sociali: parziale; Sportello Sì e servizi domiciliari documentati, ma non integrati nella scheda.
- Bonus regionali: parziale; ICD regionali riutilizzate dal dossier Padova.
- Bonus comunali: parziale; un contributo 2026 aperto e specifico per anziani con disabilità individuato.
- Esenzione ticket: link regionale presente; procedura ULSS 9 locale non ricontrollata.
- Scrivi al tuo Comune: URP ordinario presente e confermato da fonte ufficiale.
- Associazioni: 14 candidate da elenco ufficiale della Consulta, recapiti da ricontrollare.
- Avviso visibile #270: non verificato a vista. Il flag tecnico \`daVerificare\` non basta.

## Cosa manca

1. Integrare in modo chirurgico la scheda Verona con il trasporto gratuito, la tessera piscina e i servizi domiciliari; lo strumento disponibile sostituisce file interi, quindi non è stato usato su \`verona.ts\`.
2. Inserire il contributo soggiorni climatici 2026 in \`bonus.ts\`, dopo la chiusura delle PR #427 e #433 e il controllo di eventuali inserimenti concorrenti.
3. Valutare l'Impegnativa di sollievo come servizio/contributo con graduatoria, non come bando online aperto.
4. Riutilizzare l'oggetto regionale ICD aggiornato con DGR 836, rispettando la distinzione 2026/2027; nessun duplicato locale.
5. Ricontrollare recapiti e duplicati delle associazioni candidate prima dell'inserimento.
6. Mantenere VEN20 per il 2026; aggiornare a VEN26 soltanto dal 2027, dopo verifica dei riferimenti operativi.
7. Verificare a vista il banner di aggiornamento richiesto dall'issue #270. Nessuna modifica UI è stata fatta.
8. Verificare l'archivio Drive delle richieste/risposte prima di preparare qualsiasi email. In questa esecuzione non è stata inviata né preparata una richiesta all'ente.

## Contabilità

- Comuni completati: 0.
- Comuni chiusi integralmente in attesa di riscontro: 0.
- Comuni parziali: 2 dossier aggiornati (Padova e Verona); le schede su main restano parziali.
- Obiettivo giornaliero: 0/20 Comuni completati.
- Nessuna email inviata, nessuna modifica applicativa, nessun merge, pubblicazione o deploy.

## Copertura ISTAT nazionale — ultimo checkpoint disponibile

Ultimo confronto documentato il 01/12/2026, non ricalcolato in questa esecuzione:
- 7.894 Comuni ISTAT;
- 7.857 record in \`comuni-istat.json\` su main;
- differenza numerica: 37 codici, localizzati nel checkpoint precedente in 12 Piemonte e 25 Trentino-Alto Adige;
- 424 record con \`ha_scheda=1\`, che non equivalgono a schede complete.

Il presente intervento non modifica né ricalcola l'anagrafica nazionale.
