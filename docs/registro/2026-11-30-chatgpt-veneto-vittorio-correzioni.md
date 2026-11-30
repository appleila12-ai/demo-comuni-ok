# Vittorio Veneto — correzione card ERP e rimozione riferimenti scaduti

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — scheda comunale e documentazione; classificazione CI da confermare.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| scheda Comune | `vittorio-veneto` / Mini alloggi ERP over 65 | Aggiornata la card con graduatoria per 18 mini-alloggi, ISEE-ERP 2026 massimo 22.990 euro, requisiti speciali over 65 autosufficienti, termine 10/12/2026 e doppia modalità: consegna cartacea previo appuntamento o raccomandata A/R ricevuta dal Protocollo entro la scadenza | https://atertv.it/wp-content/uploads/2026/11/ERP_2026_OVER_65-VITTORIO-VENETO.pdf | 30/11/2026 | verificato sul bando integrale, prot. comunale 0042659/2026 del 05/11/2026 |
| scheda Comune | `vittorio-veneto` / Bonus rifiuti SAVNO 2026 (chiuso) | Rimossa la card: termine 15/11/2026, oltre i 10 giorni di visibilità dopo la scadenza | https://www.comune.vittorio-veneto.tv.it/notizie/savno26.html | 30/11/2026 | scadenza verificata |
| scheda Comune | `vittorio-veneto` / Trasporto extraurbano Val Lapisina 2026 | Rimossa la card perché la homepage esponeva una scadenza 30/11/2026, mentre la procedura collegata non è stata recuperabile in questa verifica e la documentazione già acquisita nel registro indica la precedente annualità 2025. Nessun requisito 2026/27 viene mantenuto nell'app | https://www.comune.vittorio-veneto.tv.it/home · https://servizi.comune.vittorio-veneto.tv.it/ServiziOnLine/Istanze/landingIstanza?Id=94 | 30/11/2026 | discordanza documentale; annualità 2026 non verificata |

## Rimozioni

RIMOSSO: Bonus rifiuti SAVNO 2026 (chiuso); Trasporto extraurbano Val Lapisina 2026 (domande chiuse)

## Controlli

- Il bando ERP integrale è stato aperto e verificato: art. 1 indica 18 mini-alloggi, età superiore a 65 anni, autosufficienza documentata e ISEE-ERP 2026 non superiore a 22.990 euro; artt. 3–4 ammettono consegna cartacea previo appuntamento o raccomandata A/R che deve pervenire al Protocollo entro il 10/12/2026.
- La pagina comunale SAVNO indica il termine 15/11/2026.
- La homepage comunale mostra la scadenza 30/11/2026 per Val Lapisina; il collegamento alla procedura ha restituito timeout durante il controllo odierno. La documentazione già acquisita nella proposta collegata riporta la procedura precedente con annualità 2025; per questo i dettagli non verificati 2026 sono stati tolti dalla scheda.
- `node frontend/scripts/controlla-dati.js --confronta origin/main`: non eseguibile localmente; Node v22.16.0 presente, ma il file non è montato (`MODULE_NOT_FOUND: /frontend/scripts/controlla-dati.js`).
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: stesso errore locale.
- `node frontend/scripts/controlla-dati.js`: stesso errore locale.
- GitHub Actions run #46451884892 sul commit `af04aa0ad9f800b6b901fb84e4e023e10ada17b8`: **success**, job `controlli` completato.
- Netlify Deploy Preview `6b0d97321d6429fe9902f515`: **ready**, alias https://deploy-preview-423--tutelappcomuni.netlify.app. L'apertura della pagina `/vittorio-veneto` e dello screenshot automatico non è riuscita: browser e `curl` restituiscono URL non accessibile / errore DNS. La verifica visiva UI #270 resta non eseguita.
- Il ramo era 96 commit ahead / 0 behind rispetto a `main` al momento della verifica del commit applicativo.

## Cosa manca

1. Recuperare e leggere integralmente l'avviso e il modulo del trasporto scolastico per studenti con disabilità, pubblicati dal Comune con scadenza 30/11/2026; i link diretti agli allegati non sono stati acquisiti.
2. Verificare in una preview accessibile l'avviso visibile della issue #270. La verifica visiva non è stata eseguita.
3. Completare le sezioni ancora mancanti della scheda di Vittorio Veneto: ulteriori misure comunali e di Ambito, ticket per invalidità civile/da lavoro e destinatario «Scrivi al tuo Comune». Non dichiarare la scheda completa.

## Conteggio reale

- Comuni completati in questa esecuzione: 0.
- Comuni chiusi integralmente in attesa di riscontro: 0.
- Schede parziali nell'ambito della PR #423: 3 (Belluno, Conegliano, Vittorio Veneto).
- Comuni solo anagrafica nell'ambito della PR #423: 6 (Susegana, San Vendemiano, Pieve di Soligo, Godega di Sant'Urbano, Farra di Soligo, Santa Lucia di Piave).
- Richieste ufficiali già inviate senza risposta, limitatamente ai quesiti: 3 (Belluno, Conegliano, Susegana).
- Obiettivo giornaliero: 0/20 Comuni completati.

Nessuna email inviata; nessun merge, pubblicazione o deploy di produzione.

