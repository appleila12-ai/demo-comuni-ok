# Vittorio Veneto — aggiornamento scadenze e misure (02/12/2026)

- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / [PR #423](https://github.com/appleila12-ai/demo-comuni-ok/pull/423), bozza
- Classe: A — sola documentazione e verifica scadenze.
- Nessun file applicativo modificato; nessuna email inviata.

## 1. Liberalità Piave Servizi 2026

La pagina ufficiale del Comune è stata ricontrollata il 02/12/2026:
https://www.comune.vittorio-veneto.tv.it/notizie/bonusacqua.html

- Pubblicazione: 27/10/2026.
- Requisiti: residenza a Vittorio Veneto; utenza domestica residente o utenza condominiale con residenza coincidente con la fornitura; ISEE valido non superiore a 16.000 euro.
- Documenti: modulo, ISEE, documento d'identità, ultima bolletta dell'acqua.
- Presentazione: consegna a mano ai Servizi Sociali negli orari indicati.
- Termine scritto nella pagina: **30/11/2026**.

Il termine è trascorso il 30/11/2026. Non è stata trovata una proroga o riapertura nella pagina ufficiale consultata. Al 02/12/2026 la misura 2026 va considerata **scaduta** e, secondo la regola di visibilità delle misure scadute (10 giorni), può restare visibile con avviso «Scaduto» fino al 10/12/2026; dal giorno successivo non deve più comparire. Le annualità 2027 e 2028 previste dal regolamento non sono finestre attualmente aperte: non anticipare ora una nuova domanda.

La homepage comunale continua a mostrare la notizia tra i contenuti in evidenza, ma il testo della notizia mantiene la scadenza del 30/11/2026: la permanenza della notizia in homepage non proroga il termine.

## 2. Contributo rette servizi per la prima infanzia 2026

La misura resta **aperta fino al 09/12/2026**.

Fonti:
- Pagina comunale, ultima modifica 20/10/2026: https://www.comune.vittorio-veneto.tv.it/home/info/Asilo-nido/contributo2026.html
- Avviso pubblico prot. 0040244/2026 del 19/10/2026: https://www.comune.vittorio-veneto.tv.it/dam/jcr%3Ac6fb6b43-2b83-424d-afb9-206c17e6809c/AVVISO%20PUBBLICO%20CONTR%20NIDI.pdf

Requisiti essenziali: richiedente e figlio residenti a Vittorio Veneto; figlio di 3–36 mesi iscritto nel 2026 a servizio educativo per l'infanzia ammesso dall'avviso, organizzato per almeno 5 giorni a settimana e almeno 4 ore al giorno; cittadinanza italiana/UE oppure permesso di soggiorno regolare. Esclusi i minori che hanno frequentato il nido comunale nel 2026.

Il contributo rimborsa la differenza tra la retta effettivamente sostenuta nel 2026 e la retta comunale teorica secondo fascia ISEE e orario; massimo 11 mensilità; spese dal 01/01/2026 al 31/12/2026. Compatibile con Bonus nido INPS, che viene sottratto dal costo sostenuto. Domanda entro **09/12/2026** tramite modulo e invio via email a `asilonido@comune.vittorio-veneto.tv.it`, come indicato dalla pagina comunale; allegare documentazione della spesa, documento d'identità e ISEE. Una domanda per ciascun figlio.

Questa misura è già descritta nella proposta e nel registro del 29/11/2026. Il controllo odierno conferma che il termine non è ancora scaduto; non creare una seconda voce.

## 3. Bando mini-alloggi ERP per anziani over 65

La proposta del 29/11/2026 resta valida: bando speciale per 18 mini-alloggi ERP, ISEE-ERP non superiore a 22.990 euro, requisiti di età e autosufficienza indicati nell'avviso, domande dal 09/11 al **10/12/2026**.

Fonte: https://www.comune.vittorio-veneto.tv.it/dam/jcr%3Aa1bf5de7-f287-413b-94eb-4f58fa222be6/BANDO_SPECIALE_ERP_2026_ANZIANI_OVER_65.pdf (protocollo 0042659/2026 del 05/11/2026). Non è un contributo specifico per disabilità, ma è pertinente alla sezione anziani.

## 4. Misure con termine 30/11/2026, ma documentazione incompleta o discordante

- **Trasporto scolastico per studenti con disabilità:** la pagina comunale dei contributi economici indica un avviso e un modulo e la scadenza 30/11/2026. Al 02/12 il termine è trascorso; il contenuto dell'avviso e del modulo non è stato acquisito e non sono quindi verificati requisiti, importi, spese, documenti o modalità. Non inserire una voce incompleta.
  Fonte: https://www.comune.vittorio-veneto.tv.it/home/vivere/Scuola/contributi.html
- **Trasporto extraurbano Val Lapisina:** la homepage indica la scadenza 30/11/2026, ma la scheda di servizio collegata continua a descrivere il bando 2025 (chiuso il 30/11/2025). La discordanza resta irrisolta; non qualificare il 30/11/2026 come termine confermato per un bando 2026.
  Fonti: https://www.comune.vittorio-veneto.tv.it/home e https://servizi.comune.vittorio-veneto.tv.it/ServiziOnLine/Istanze/landingIstanza?Id=94
- **Bonus SAVNO 2026:** scadenza 15/11/2026, quindi il periodo di visibilità di 10 giorni dopo la scadenza è terminato. La voce non deve più essere mostrata in app. La rimozione non è stata eseguita in questo aggiornamento perché il file `frontend/src/lib/bonus.ts` è modificato da due PR aperte (#427 e #433). Non dichiarare RIMOSSO finché il codice non viene effettivamente corretto.

## 5. Vincoli tecnici e stato

- `frontend/src/lib/bonus.ts` è coinvolto nelle PR draft #427 e #433; non modificato.
- `frontend/src/config/comuni/demo/vittorio-veneto.ts` è già modificato dalla PR #423; non ulteriormente modificato.
- Nessun dato di misura scaduta è stato cancellato o dichiarato rimosso.
- Nessuna email inviata; nessuna pubblicazione, merge o deploy manuale.
- Nessun Comune completato da questo aggiornamento: si tratta di una verifica delle scadenze di una scheda già parziale.
- Vittorio Veneto resta **parziale**: i dati sulle misure non completano da soli tutti i campi obbligatori della issue #270 e l'avviso visibile UI non è stato verificato a vista.

## Prossimo passo

1. Mantenere il contributo nidi aperto fino al 09/12/2026 e il bando ERP fino al 10/12/2026.
2. Quando `bonus.ts` sarà libero, correggere chirurgicamente lo stato Piave 2026 a «Scaduto» e rimuovere SAVNO secondo la regola dei 10 giorni, verificando l'avviso UI.
3. Acquisire l'avviso integrale sul trasporto scolastico disabili solo se ancora disponibile nell'archivio comunale; non ricostruire i requisiti dalla sola homepage.
