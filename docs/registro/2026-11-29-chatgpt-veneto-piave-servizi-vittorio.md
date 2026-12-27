# Veneto: nuove misure Piave Servizi e Vittorio Veneto

- Data: 29/11/2026
- Autore: ChatGPT
- Ramo / PR: dati/2026-11-27-chatgpt-veneto-lotto-chiusura / #417
- Classe prevista: A (solo documentazione/proposte; nessuna modifica applicativa; classificazione automatica non eseguita).
- Ambito: Veneto, con una misura riutilizzabile in 39 Comuni Piave Servizi e due misure specifiche di Vittorio Veneto.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| proposta | liberalità-piave-servizi-2026-2028 | Nuova proposta per 39 Comuni; importi e requisiti dal regolamento; mappatura tecnica 39/39 sugli slug esistenti dell'app, da riallineare all'ISTAT 2026 prima dell'integrazione | https://www.piaveservizi.eu/dam/jcr%3A443fb888-bfad-43ae-a07e-fc10eddebc05/0_Regolamento_Liberalit%C3%A0PS_2026-2028.pdf | 29/11/2026 | verificato sul regolamento; slug tecnici non ancora certificati ISTAT 2026 |
| proposta | vittorio-veneto-contributo-prima-infanzia-2026 | Nuova proposta: contributo rette 3–36 mesi, scadenza 09/12/2026 | https://www.comune.vittorio-veneto.tv.it/dam/jcr%3Ac6fb6b43-2b83-424d-afb9-206c17e6809c/AVVISO%20PUBBLICO%20CONTR%20NIDI.pdf | 29/11/2026 | verificato |
| proposta | vittorio-veneto-erp-anziani-2026 | Nuova proposta: 18 mini-alloggi per anziani autosufficienti over 65, scadenza 10/12/2026 | https://www.comune.vittorio-veneto.tv.it/dam/jcr%3Aa1bf5de7-f287-413b-94eb-4f58fa222be6/BANDO_SPECIALE_ERP_2026_ANZIANI_OVER_65.pdf | 29/11/2026 | verificato |
| verifica | vittorio-veneto-trasporto-scolastico-disabilita-2026 | Rilevato avviso con scadenza 30/11/2026; non inserito perché requisiti e modalità non verificati | https://www.comune.vittorio-veneto.tv.it/home/vivere/Scuola/contributi.html | 29/11/2026 | parziale, serve avviso completo |
| verifica | liberalità-piave-servizi-2026-2028 | Verificata la modalità locale di presentazione a Vittorio Veneto (consegna a mano e orari); Conegliano e Susegana restano senza modalità locale puntuale | https://www.comune.vittorio-veneto.tv.it/notizie/bonusacqua.html | 29/11/2026 | Vittorio verificato; Conegliano/Susegana da approfondire |

## Rimozioni

nessuna

## Controlli

- node frontend/scripts/controlla-dati.js --confronta origin/main: non eseguito; repository non presente nel container e git clone non riuscito: Could not resolve host: github.com.
- node frontend/scripts/controlla-dati.js --classifica origin/main: non eseguito per lo stesso impedimento.
- node frontend/scripts/controlla-dati.js: non eseguito per lo stesso impedimento.
- GitHub Actions, controllo controlli sul commit 11aeb7bfdceae7e0cf24cefa0a8a25ba61b546e6: success, 29/11/2026 10:17:56–10:18:04 UTC.
- Netlify Deploy Preview sul commit `c0d20f08e41f46d97176c46455f86000ba5ac673`: cancellata, stato neutral. Nessuna anteprima visiva disponibile/verificata.
- GitHub Actions sul commit `c0d20f08e41f46d97176c46455f86000ba5ac673`: workflow «Controlli dati TutelApp» completato con esito `success`.
- Confronto main...branch: 7 commit ahead, 0 behind, 4 file cambiati; il diff corrente contiene soltanto i due nuovi documenti e i due documenti del lotto già aperto.
- Nessun file applicativo modificato. La PR #416 di Claude resta aperta e tocca frontend/src/lib/bonus.ts; l'integrazione resta sospesa per evitare conflitti.
- **Disallineamento metadati PR:** `get_pr_info` continua a mostrare 13 commit/45 file cambiati, mentre il confronto esplicito tra `main` SHA `36357bbc8da2526ab569cd3e420ee7fdfa117961` e head `ee86449bf504fb121901d4cf09176b9d73825f45` restituisce 10 commit e 4 soli documenti (le due proposte e i due registri Veneto). Prima di un eventuale merge verificare che la vista Confronto di GitHub sia aggiornata; nessun merge è autorizzato.

## Cosa manca

1. Integrare la liberalità Piave Servizi in `bonus.ts` con i 39 slug mappati, solo dopo il rilascio del file dalla PR #416 e il confronto dei codici/denominazioni con l'elenco ufficiale ISTAT 2026. Non applicare automaticamente a tutti i Comuni veneti.
2. Integrare il contributo prima infanzia 2026 e il bando ERP 2026 nella voce dati appropriata di Vittorio Veneto, dopo la liberazione di `bonus.ts`.
3. Acquisire il bando completo sul trasporto scolastico per studenti con disabilità; non inserire requisiti o importi dedotti dalla sola pagina riepilogativa.
4. Verificare modalità, orari e recapito dedicato della liberalità Piave per Conegliano e Susegana; per Vittorio Veneto la consegna a mano e gli orari sono documentati.
5. Verificare in UI l'avviso visibile della issue #270; non dichiarare complete Conegliano e Vittorio Veneto. Susegana resta solo anagrafica.
6. Nessuna richiesta istituzionale è stata inviata in questo intervento; nessun Comune è chiuso in attesa di riscontro.

## Conteggio reale

- Comuni completati: 0.
- Comuni chiusi – verificato: 0.
- Comuni chiusi – in attesa di riscontro: 0.
- Schede parziali: 2 (Conegliano, Vittorio Veneto).
- Solo anagrafica: 1 (Susegana).
- Comuni con misura ufficiale individuata da riutilizzare: 39 (Piave Servizi; non conteggiati come schede completate).
- Obiettivo giornaliero: 0/20 Comuni completati.


## Aggiornamento operativo del 29/11/2026 (12:xx)

- Aggiunti alla proposta documentale tre oggetti TypeScript pronti per il trasferimento chirurgico in `frontend/src/lib/bonus.ts`: liberalità Piave Servizi con perimetro di 39 slug, contributo rette prima infanzia di Vittorio Veneto, bando mini-alloggi ERP di Vittorio Veneto.
- Nessuna modifica applicativa: `frontend/src/lib/bonus.ts` risulta effettivamente modificato dalla PR Claude #416 (Monza FNA); il vincolo di non toccare file coinvolti in PR aperte resta attivo.
- Corretto nel blocco di codice l'URL del PDF del regolamento Piave con il carattere accentato percent-encoded.
- Verificato che la proposta copre 39/39 nomi dell'elenco Piave rispetto agli slug già presenti nel JSON dell'app. Il JSON del repository non sostituisce la verifica dei codici nell'elenco ISTAT aggiornato al 21/02/2026.
- Il contributo trasporto scolastico per studenti con disabilità resta escluso: avviso completo non acquisito.
- Prossimo passo: appena #416 è chiusa o non modifica più `bonus.ts`, riallineare il ramo a `main`, controllare il file aggiornato, inserire le tre voci senza sovrascrivere il file e lanciare i tre controlli Node.


## Nuove verifiche istituzionali (29/11/2026)

- Vittorio Veneto, trasporto scolastico studenti con disabilità: la pagina ufficiale contributi economici indica ancora «Bando non ancora disponibile», mentre la homepage mostra una scadenza 30/11/2026. Requisiti, importi e modalità non verificabili; misura esclusa dall'app in attesa del bando. Fonti: https://www.comune.vittorio-veneto.tv.it/home/vivere/Scuola/contributi.html e https://www.comune.vittorio-veneto.tv.it/home.
- Conegliano: individuato su fonte comunale l'indirizzo dell'Ufficio Servizi Sociali `servizisociali@comune.conegliano.tv.it`; un altro documento comunale riporta i telefoni 0438/413488 e 0438/413212. I documenti non provano che questi siano i canali ammessi per la domanda Piave Servizi: non attribuire loro questa funzione.
- Susegana: i risultati disponibili sono documenti storici; non si usano come recapiti attuali.
- Nessuna email inviata; nessun Comune chiuso in attesa di riscontro.
- La proposta contiene ora tre oggetti TypeScript pronti per l'integrazione, ma nessuno è stato trasferito nell'app perché la PR #416 di Claude modifica ancora `frontend/src/lib/bonus.ts`.



## Controllo archivio Gmail — richieste pregresse (29/11/2026)

Ricerca in Gmail in sola lettura; nessun invio in questa esecuzione.

- **Conegliano:** thread `1a1ac85c40e02403`; email inviata il 06/11/2026 alle 08:02 UTC a `servizisociali@comune.conegliano.tv.it`, oggetto «Verifica dei dati del Comune di Conegliano su TutelApp». La richiesta chiedeva sede/telefono/email/orari dei Servizi Sociali, referente Legge 104/Progetto di vita, contributi comunali per persone con disabilità e email generale del Comune. Ricerca di risposte dal destinatario fino al 29/11: nessuna risposta trovata. Applicare issue #262 ai dati richiesti e non forniti: **CHIUSO – IN ATTESA DI RISCONTRO** limitatamente a quei campi. La scheda resta parziale; i dati già presenti e verificati non vengono annullati.
- **Vittorio Veneto:** non è stato trovato un invio ai Servizi Sociali comunali relativo alla richiesta dei bonus comunali o dei dati mancanti. Non classificare come «in attesa di riscontro». I due avvisi comunali 2026 e la liberalità Piave sono documentati nella proposta; restano da verificare altri bonus comunali/Ambito e gli altri campi della scheda.
- **Susegana:** richiesta inviata il 20/11/2026 alle 16:41 UTC e nessuna risposta trovata; dettaglio, prova e stato sono registrati nel file dedicato `docs/registro/2026-11-29-chatgpt-veneto-susegana.md`.

## Aggiornamento Susegana — fonte comunale 2026

Il Comune ha pubblicato l'avviso Fattore Famiglia Prot. 6309 del 30/03/2026. La pagina identifica l'Ufficio Servizi Sociali e riporta `servizisociali@comune.susegana.tv.it`, telefono 0438 437455 e orari di supporto per quel procedimento (lun–ven 08:30–10:00; gio anche 15:00–17:00). L'avviso riguarda l'annualità 2025 e domande 01/04–15/05/2026: **scaduto**, non inserire come attivo. La proposta Susegana separata documenta la discordanza interna della dicitura «Voucher 2024» e distingue il recapito sociale da quello generale `info@comune.susegana.tv.it`.
Fonte: https://www.comune.susegana.tv.it/myportal/C_L014/api/content/download?id=69ca7cdb786d1d008a7d0343 (controllata 29/11/2026).

## Conteggio corretto del lotto Piave/VEN-07

- Comuni completati: 0.
- Schede parziali nell'app: Conegliano e Vittorio Veneto (2).
- Solo anagrafica nell'app: Susegana (1; il record ISTAT 026083 ha flag 0 e non esiste ancora `susegana.ts`).
- Comuni con richiesta ufficiale inviata e senza risposta trovata: Conegliano e Susegana (2); lo stato riguarda solo i dati richiesti e non certifica completezza.
- Vittorio Veneto: nessuna richiesta ai Servizi Sociali comunali trovata; non è «in attesa».
- Comuni completati rispetto all'obiettivo giornaliero: 0/20.


## Checkpoint tecnico aggiornato — 29/11/2026, 14:xx CET

- Head PR #417: `7c20c6619fb785b7abeebb55d69494011c5dc57d`.
- HEAD `main` verificato via API commits: `4ab20ee93eb5d11334ac7776cc4202d39424ca35` (13:10:56 UTC).
- Confronto esplicito tra main SHA e ramo PR: **35 commit ahead / 3 behind**; merge-base `36357bbc8da2526ab569cd3e420ee7fdfa117961`; diff attuale: 8 soli file documentali. La lista PR GitHub espone 49 file: conteggio non allineato alla comparazione corrente. Nessun merge; il ramo non è aggiornato con gli ultimi commit di main (#414, #420 e #419).
- GitHub Actions run #549 sul merge ref della PR: job `controlli` success. Log: eseguiti `node frontend/scripts/controlla-dati.js --max 25`, `--confronta origin/main` e `--classifica origin/main`. Il comando senza opzioni non è nel workflow e non è stato eseguito localmente.
- Netlify: ultimo deploy-preview pronto identificato `6b0bfb34619b28588a3660c8`, commit codice `763d6b3359bb83334118adc8236c6daea310a17f`; URL alias `https://deploy-preview-417--tutelappcomuni.netlify.app/`. Non è il commit documentale corrente. I deploy successivi dei soli documenti sono stati annullati con «Canceled build due to no content change».
- Verifica visiva non riuscita: apertura web e download container della preview hanno restituito URL non accessibile / `Temporary failure in name resolution`. Avviso visibile UI #270 non verificato.
- Nessun file applicativo modificato; nessuna email inviata; nessun merge o deploy di produzione.
- Conteggio invariato: 0 Comuni completati / 20; Conegliano e Vittorio Veneto parziali; Susegana solo anagrafica; richieste inviate senza risposta per Conegliano e Susegana, limitatamente ai campi richiesti.
