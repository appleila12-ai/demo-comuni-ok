# Proposta dati: esenzione ticket per invalidità civile — ULSS 2

- Data verifica: 29/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-27-chatgpt-veneto-lotto-chiusura` / #417
- Classe prevista: A (testi informativi nelle schede comunali); proposta documentale, non ancora applicata.

## Fonte primaria

- ULSS 2 Marca trevigiana, [Richiedere l'esenzione per invalidità civile](https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-civile), ultimo aggiornamento indicato dalla pagina: 03/02/2026; consultata il 29/11/2026.
- La pagina precisa che la procedura riguarda l'invalidità civile riconosciuta al 100% e distingue i codici C01 (senza indennità di accompagnamento) e C02 (con indennità di accompagnamento).
- Per chiedere la Tessera Sanitaria Regionale con esenzione: online con SPID o CIE, allegando il verbale della commissione medico-legale; in alternativa, presso gli sportelli amministrativi distrettuali, portando il verbale.
- L'esenzione viene applicata alla prestazione se il medico prescrittore indica il codice nell'impegnativa; non può essere aggiunto dopo l'emissione.

Fonti territoriali di supporto:
- [Sportelli amministrativi del Distretto Pieve di Soligo](https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo), consultata il 29/11/2026: la pagina elenca gli sportelli di Conegliano e Vittorio Veneto.
- [Continuità assistenziale di Conegliano](https://www.aulss2.veneto.it/Continuit-Assistenziale-Conegliano), consultata il 29/11/2026: elenca Conegliano, Susegana e altri Comuni afferenti al servizio di Conegliano. Questo supporta il riferimento territoriale ULSS 2 per Susegana, ma non certifica da solo uno specifico sportello per l'esenzione ticket.

## Proposta chirurgica

Nei file:
- `frontend/src/config/comuni/demo/conegliano.ts`
- `frontend/src/config/comuni/demo/vittorio-veneto.ts`

Rendere più preciso il riquadro `puntiSupporto` già collegato alla pagina ULSS 2 sull'invalidità civile, usando titolo e testo seguenti; mantenere l'azione web sulla fonte primaria:

**Titolo**
`ULSS 2 · Esenzione per invalidità civile al 100%`

**Testo**
`Per invalidità civile riconosciuta al 100%: codice C01 senza indennità di accompagnamento, C02 con indennità. L’esenzione riguarda prestazioni specialistiche ambulatoriali e assistenza farmaceutica. Puoi chiedere la Tessera Sanitaria Regionale con esenzione online con SPID o CIE, allegando il verbale della commissione medico-legale, oppure agli sportelli amministrativi distrettuali. Il medico deve indicare il codice sull’impegnativa: non si può aggiungere dopo l’emissione.`

Non estendere questa informazione ad altre percentuali o condizioni non indicate dalla fonte. Conservare separatamente il collegamento già presente per l'esenzione per patologia e quello per invalidità/infortunio sul lavoro.

## Susegana

Susegana è ancora solo anagrafica nella scheda pubblica: non aggiungere una scheda comunale né dichiararla completa in questo intervento. La fonte ULSS 2 è riutilizzabile quando si costruirà la scheda, dopo aver verificato gli altri quattro campi obbligatori e l'avviso visibile previsto dalla issue #270.

## Limiti della verifica

La ricerca ha restituito il testo delle pagine ufficiali ULSS 2. Il tentativo di apertura diretta delle tre pagine il 29/11/2026 ha restituito HTTP 403 nell'ambiente di consultazione; non sono stati verificati moduli scaricabili o ulteriori recapiti oltre a quelli riportati nelle pagine indicizzate. Nessuna email inviata.


## Estensione della verifica: invalidità da lavoro e reddito (29/11/2026)

### Invalidità e infortunio sul lavoro

La pagina ULSS 2 aggiornata il 03/02/2026 distingue:
- L01: grandi invalidi del lavoro 80–100%;
- L02: riduzione della capacità lavorativa superiore a 2/3 (67–79%);
- L03: riduzione inferiore a 2/3 (1–66%);
- L04: esenzione temporanea limitata al periodo dell'infortunio/malattia, con certificato INAIL da presentare al medico prescrittore.

La Tessera Sanitaria Regionale con esenzione può essere richiesta online con SPID/CIE o presso gli sportelli amministrativi distrettuali; per l'accesso allo sportello portare certificazione della commissione INAIL e documento.

Fonte: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-e-infortunio-sul-lavoro (ultimo aggiornamento 03/02/2026; consultata 29/11/2026).

### Esenzione per reddito

La pagina ULSS 2 aggiornata il 31/03/2026 descrive i codici E01, E02, E03, E04, 7RQ e 6R0 e le relative categorie. Tra i limiti riportati:
- E01: minori di 6 anni e persone oltre 65 anni con reddito familiare lordo dell'anno precedente fino a 36.151,98 euro;
- E02: disoccupati e familiari fiscalmente a carico, fino a 8.263,32 euro, con gli incrementi previsti per coniuge e figli;
- E04: pensionati al minimo oltre 60 anni, con gli stessi limiti reddituali indicati per E02;
- 7RQ: per residenti in Veneto con reddito familiare inferiore a 29.000 euro, per prestazioni odontostomatologiche;
- 6R0: vulnerabilità sociale odontoiatrica per residenti 7–64 anni, con il limite reddituale indicato nella pagina.

Per E01/E03/E04 la pagina indica il Portale Sistema Tessera Sanitaria con SPID oppure l'invio del modulo e del documento identificativo a `esenzioni.reddito@aulss2.veneto.it`. Per E02/7RQ sono indicati SPID, CIE o TS/CNS e la stessa casella per la documentazione. La pagina contiene i dettagli completi di nucleo fiscale, reddito e documenti: non semplificare i requisiti oltre il testo ufficiale.

Fonte: https://www.aulss2.veneto.it/Richiedere-lesenzione-per-reddito (ultimo aggiornamento 31/03/2026; consultata 29/11/2026).

### Sportelli territoriali e limite di assegnazione

La pagina ULSS 2 «Sportelli Amministrativi di Distretto – Pieve di Soligo» (ultimo aggiornamento 20/03/2026; consultata 29/11/2026) elenca lo sportello amministrativo di Conegliano:
- Via Galvani 4, Conegliano;
- telefono 0438 663920;
- `amministrativo.conegliano@aulss2.veneto.it`;
- lunedì e mercoledì 09:00–12:00 e 15:00–17:00; martedì, giovedì e venerdì 09:00–12:00;
- accesso senza appuntamento.

Fonte: https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo

La pagina «Casa della Comunità di Conegliano» elenca Conegliano, San Pietro di Feletto, Santa Lucia di Piave e Susegana tra i Comuni afferenti alla sede di Via Daniele Manin 110; PUA/CUP 10:00–12:00 dal lunedì al venerdì. Fonte: https://www.aulss2.veneto.it/Casa-della-Comunita-di-Conegliano.

**Limite:** il collegamento territoriale alla Casa della Comunità non prova da solo che lo sportello amministrativo di Conegliano sia lo sportello assegnato per ogni pratica di esenzione dei residenti di Susegana. Per Susegana non indicare il recapito del ticket come sportello locale certo finché l'ULSS non lo conferma. La ricerca diretta delle pagine ULSS ha restituito HTTP 403 nell'apertura, ma i risultati indicizzati riportano i testi e le date di aggiornamento sopra indicate.

## Riutilizzo e perimetro

Le procedure generali ULSS 2 sono riutilizzabili nelle schede dei Comuni serviti dall'azienda, con i riferimenti territoriali corretti. Non attribuire a un Comune sportelli o recapiti di un altro Comune senza fonte che dimostri l'assegnazione. Nessun contatto email è stato inviato.
