# Susegana (TV): primo recupero documentale per una scheda oggi solo anagrafica

- Data verifica: 29/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-27-chatgpt-veneto-lotto-chiusura` / #417
- Stato: proposta documentale parziale; nessun file applicativo modificato.

## Identità anagrafica e presenza nell'app

La riga ufficiale presente nel JSON anagrafico dell'app è:

- codice ISTAT: `026083`
- nome: Susegana
- provincia: TV
- Regione: Veneto
- slug: `susegana`
- flag scheda: `0`

Verifica eseguita leggendo `frontend/src/content/comuni-istat.json` su `main` il 29/11/2026 (blob SHA `a8f5a455605b6e641cd83c80b730d97a389e232f`). Non esiste `frontend/src/config/comuni/demo/susegana.ts`; `susegana` non compare in `demo/index.ts` né in `destinatari.ts`. Stato app: **solo anagrafica**, non scheda completa.

## Servizi Sociali — recapito specifico per l'avviso Fattore Famiglia 2025/26

Il Comune di Susegana ha pubblicato l'avviso Fattore Famiglia con Prot. 6309, approvato con determinazione n. 217 del 30/03/2026. Nel paragrafo «Informazioni» identifica l'Ufficio Servizi Sociali e riporta:

- email: `servizisociali@comune.susegana.tv.it`
- telefono per informazioni/supporto sul procedimento: `0438 437455`
- orari indicati per il supporto all'avviso: lunedì–venerdì 08:30–10:00; giovedì anche 15:00–17:00.
- responsabile del procedimento: Responsabile Area I – Servizi Istituzionali e Politiche Sociali.

Fonte: Comune di Susegana, avviso Prot. 6309 del 30/03/2026:
https://www.comune.susegana.tv.it/myportal/C_L014/api/content/download?id=69ca7cdb786d1d008a7d0343
Consultata il 29/11/2026.

**Limite d'uso:** il numero e gli orari sono esplicitamente indicati per informazioni e supporto a questo avviso; non presentarli come orario generale di apertura dei Servizi Sociali senza una pagina d'ufficio aggiornata. L'email è invece indicata come recapito dell'Ufficio Servizi Sociali nel medesimo avviso.

## «Scrivi al tuo Comune» — recapito generale distinto

La Banca Dati/URP della Regione del Veneto riporta per il Comune di Susegana:

- email ordinaria: `info@comune.susegana.tv.it`
- telefono: `0438 4373`
- sede: Piazza Martiri della Libertà, 10, 31058 Susegana.

Fonte: Regione del Veneto, «La rete degli URP – Treviso»:
https://www.regione.veneto.it/article-detail?articleId=90139
Consultata il 29/11/2026.

Questo indirizzo è per le comunicazioni generali al Comune; non sostituisce la casella dei Servizi Sociali.

## Bonus e contributi

### Liberalità Piave Servizi 2026–2028

Susegana è uno dei 39 Comuni serviti da Piave Servizi. La proposta già presente nella PR #417 documenta regolamento, requisiti, importi e scadenza annuale **30/11/2026**. Non duplico la ricerca della misura: riutilizzare la proposta `docs/proposte/2026-11-29-chatgpt-veneto-piave-servizi-vittorio.md`.

Fonte primaria: https://www.piaveservizi.eu/dam/jcr%3A443fb888-bfad-43ae-a07e-fc10eddebc05/0_Regolamento_Liberalit%C3%A0PS_2026-2028.pdf
Elenco Comuni: https://www.piaveservizi.eu/home/Societa/Mission.html
Verifica: 29/11/2026.

### Fattore Famiglia — avviso locale 2025/26, scaduto

L'avviso comunale Prot. 6309 attua la DGR 1054/2025 per servizi 0–3 anni frequentati dal 01/09/2025 al 31/08/2026. Riporta voucher da 900 a 1.500 euro per minore, ISEE ordinario/corrente massimo 22.000 euro e valore ISEE ricalcolato con le scale di equivalenza massimo 15.000 euro. Le domande erano online dal 01/04/2026 al 15/05/2026: **misura scaduta**, non inserire come aperta.

Il documento contiene una discordanza interna: il titolo parla dell'anno 2025 e il periodo è 2025/26, mentre il punto 1 usa la dicitura «Voucher 2024». Per classificare la misura ho seguito titolo, DGR 1054/2025 e periodo di frequenza, senza trasferire la dicitura discordante come annualità.

Il budget di 138.649 euro è indicato come disponibilità dell'intero ATS VEN_07, non come importo assegnato al singolo Comune o al singolo richiedente.

Fonte: https://www.comune.susegana.tv.it/myportal/C_L014/api/content/download?id=69ca7cdb786d1d008a7d0343
Consultata il 29/11/2026.

### Altri bonus comunali / ATS

Non dichiaro assenza di altre misure. La richiesta ufficiale inviata ai Servizi Sociali il 20/11/2026 chiedeva anche eventuali contributi comunali o dell'ATS VEN_07 per persone con disabilità e caregiver. Al 29/11 non è stata trovata risposta. Applicare issue #262: **CHIUSO – IN ATTESA DI RISCONTRO** limitatamente alle informazioni richieste, senza certificare completezza né inesistenza di servizi.

## Esenzione ticket e riferimenti ULSS 2

Per Susegana è riutilizzabile l'informazione generale ULSS 2, ma non è ancora verificato il preciso sportello amministrativo distrettuale da indicare per il Comune.

- Invalidità civile: codici C01/C02 per invalidità civile al 100%; domanda della Tessera Sanitaria Regionale con SPID/CIE allegando il verbale, oppure allo sportello amministrativo distrettuale.
  https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-civile
- Invalidità da lavoro: codici L01–L04 e procedura con certificazione INAIL.
  https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-e-infortunio-sul-lavoro
- Reddito: codici E01, E02, E03, E04, 7RQ e 6R0; per le modalità e i limiti aggiornati fare riferimento alla pagina ULSS 2. Per le autocertificazioni è indicata la casella `esenzioni.reddito@aulss2.veneto.it`.
  https://www.aulss2.veneto.it/Richiedere-lesenzione-per-reddito

Pagine consultate il 29/11/2026; le ultime date di aggiornamento dichiarate sono 03/02/2026 (invalidità e infortunio) e 31/03/2026 (reddito).

La Casa della Comunità di Conegliano elenca Susegana tra i Comuni afferenti alla sede di Via Daniele Manin 110 e riporta PUA/CUP lun–ven 10:00–12:00. Questo dato conferma il riferimento territoriale alla sede, ma **non dimostra da solo** che lì si gestisca ogni pratica di esenzione ticket:
https://www.aulss2.veneto.it/Casa-della-Comunita-di-Conegliano

## Richiesta istituzionale già inviata — stato secondo issue #262

Ricerca Gmail in sola lettura:

- invio effettivo: **20/11/2026, ore 16:41 UTC**;
- destinatario: `servizisociali@comune.susegana.tv.it`;
- oggetto: «TutelApp – Susegana: verifica delle informazioni mancanti per i cittadini»;
- richiesta: sede, telefono, orari e modalità di accesso; contributi comunali o ATS VEN_07 per persone con disabilità/caregiver; email per «Scrivi al tuo Comune»; ufficio competente per esenzioni ticket;
- thread Gmail: `1a1f9d549b5984f9`;
- ricerca delle risposte in arrivo dal destinatario fino al 29/11/2026: nessuna risposta trovata.

Stato: **CHIUSO – IN ATTESA DI RISCONTRO** per le informazioni richieste e non fornite. La scheda nell'app resta **solo anagrafica** perché non è stato creato né registrato il file Comune. Non dichiarare Susegana completo.

## Cosa manca prima di creare la scheda

1. Confermare con pagina d'ufficio aggiornata sede, telefono e orari generali dei Servizi Sociali; il numero/orario del Prot. 6309 è per il supporto a uno specifico avviso.
2. Verificare eventuali nuove misure comunali e ATS VEN_07 per il 2026/27, oltre alla liberalità Piave Servizi.
3. Verificare il preciso sportello ULSS 2 competente per le esenzioni ticket dei residenti a Susegana.
4. Verificare associazioni locali e sportive con fonti istituzionali, senza presumere che non esistano.
5. Preparare la voce destinatario con `info@comune.susegana.tv.it` (fonte Regione Veneto).
6. Creare `susegana.ts`, registrarlo in `demo/index.ts` e allineare l'anagrafica con `segna-scheda.js --scrivi` quando disponibile il checkout locale.
7. Verificare in anteprima l'avviso visibile richiesto dalla issue #270 prima di considerare la scheda utilizzabile.

## Conteggio di questo intervento

- Comuni completati: 0.
- Comuni chiusi – verificato: 0.
- Comuni con richiesta inviata e senza risposta: 1 (Susegana; verifica chiusa in attesa limitatamente ai campi richiesti).
- Schede app aggiornate: 0.
- Stato app Susegana: solo anagrafica.
- Nessuna email inviata in questa esecuzione; nessuna modifica applicativa; nessun merge/deploy.
