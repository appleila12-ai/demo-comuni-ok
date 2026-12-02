# Vicenza — esenzioni ticket ULSS 8 Berica: sportello e procedura locale

- Data verifica: 02/12/2026
- Comune: Vicenza (VI), codice ISTAT 024116, slug `vicenza`
- File di destinazione: `frontend/src/config/comuni/demo/vicenza.ts`
- Stato: proposta documentale, non applicata al codice

## Risultato della verifica

La pagina ufficiale ULSS 8 Berica **Sportello amministrativo online** (pubblicata l'11/02/2026, aggiornata il 16/06/2026) elenca i moduli per:
- esenzione per invalidità civile;
- esenzione per invalidi del lavoro;
- esenzione per invalidi di servizio (pubblico impiego);
- esenzione per invalidi di guerra;
- esenzione per vittime del terrorismo e delle stragi;
- esenzione per donatori di sangue, midollo osseo o organo tra viventi;
- esenzione per malattia rara;
- esenzione per patologia;
- esenzioni per reddito.

La stessa pagina offre la prenotazione online allo sportello amministrativo e rimanda al modulo **Richiesta di attestato di esenzione**. La pagina del modulo indica la possibilità di procedere con SPID/CIE e la precompilazione dei dati.

Questo conferma una procedura locale ULSS 8 per presentare richieste di attestato anche per invalidità civile. Non documenta però, da sola, i singoli codici e tutti i requisiti dell'esenzione per invalidità civile: non attribuire automaticamente un'esenzione a ogni verbale o percentuale di invalidità.

## Sportello amministrativo — sede di Vicenza

- Indirizzo: Viale Torino 19, 36100 Vicenza.
- Telefono: 0444 754266.
- Email: `distretto.vicenza@aulss8.veneto.it`.
- Accesso solo su appuntamento.
- Prenotazioni telefoniche dal lunedì al venerdì, 9:00–13:00.
- Prenotazione online tramite il portale ULSS 8.

La pagina dello sportello elenca espressamente le pratiche di esenzione per patologia, reddito, malattia rara e invalidità. Per la sede di Vicenza il recapito è coerente con quello riportato nelle singole pagine ULSS 8.

## Categorie con dettagli specifici reperiti

| Categoria | Informazione documentata | Limite |
|---|---|---|
| Invalidi del lavoro | Codici 3L1, 3L2, 3L3 secondo il grado di invalidità; richiesta dell'attestato allo sportello con verbale della Commissione INAIL | Non estendere i codici ad altre categorie |
| Invalidi per servizio (pubblici dipendenti) | Codici 3M1, 3M2, 3M3; attestato richiesto allo sportello con verbale della competente Commissione ministeriale | Riguarda invalidità per motivi di servizio |
| Persone non vedenti | Codice 3N1; esenzione totale per prestazioni specialistiche e quota fissa sui farmaci di fascia A; attestato inviato al domicilio o richiedibile allo sportello con verbale | Riguarda cecità assoluta o residuo visivo non superiore a un decimo a entrambi gli occhi, riconosciuti dalla Commissione Invalidi Ciechi Civili |
| Condizioni socio-economiche | ULSS 8 documenta i codici di esenzione per reddito 7R2, 7R4 e 7R5 e il rilascio del certificato tramite FSE o sportello | Requisiti puntuali da verificare nell'allegato ufficiale; non ricavarli per analogia |

La pagina generale del portale elenca anche le esenzioni per invalidità civile e guerra, ma in questa verifica non è stato recuperato un testo ufficiale completo dei relativi codici e requisiti. La scheda non deve quindi inventarli.

## Testo proposto per la scheda

> **Esenzioni ticket — ULSS 8 Berica**
>
> Per richiedere o verificare un'esenzione dal ticket puoi usare lo Sportello amministrativo online dell'ULSS 8 Berica. Il portale mette a disposizione i moduli per esenzione per invalidità civile, invalidità da lavoro o di servizio, patologia, malattia rara e reddito.
>
> Per la sede di Vicenza lo sportello si trova in Viale Torino 19. Riceve su appuntamento: puoi prenotare online oppure telefonare al numero 0444 754266 dal lunedì al venerdì, dalle 9:00 alle 13:00. Email: distretto.vicenza@aulss8.veneto.it.
>
> I requisiti e il codice di esenzione dipendono dalla specifica condizione riconosciuta. Non tutte le invalidità danno automaticamente diritto alla stessa esenzione: verifica il tuo caso con l'ULSS.

## Proposta tecnica

Nel file `vicenza.ts` il campo `esenzioneTicket` attualmente rimanda solo alla pagina generale della Regione Veneto. Proposta:
- usare come collegamento principale `https://www.aulss8.veneto.it/servizi-online/sportello-amministrativo-online/`;
- aggiungere in `puntiSupporto` il recapito dello Sportello amministrativo ULSS 8 — sede di Vicenza;
- mantenere il riferimento regionale come fonte generale secondaria, senza eliminare o restringere le altre categorie di esenzione.

Non è stata modificata la scheda perché il connettore GitHub disponibile sostituisce il file intero e la modifica deve essere chirurgica.

## Fonti istituzionali consultate il 02/12/2026

1. ULSS 8 Berica, **Sportello amministrativo online**, pubblicato 11/02/2026, ultimo aggiornamento 16/06/2026: https://www.aulss8.veneto.it/servizi-online/sportello-amministrativo-online/
2. ULSS 8 Berica, **Richiesta di attestato di esenzione**: https://web.aulss8.veneto.it/formonline/formonline.php/f6
3. ULSS 8 Berica, **Sportello amministrativo — sede di Vicenza**: https://www.aulss8.veneto.it/sedi/sportello-amministrativo-sede-di-vicenza/
4. ULSS 8 Berica, **Certificato (attestato) di esenzione per condizioni socio-economiche**: https://www.aulss8.veneto.it/prestazioni/certificato-attestato-di-esenzione-per-condizioni-socio-economiche/
5. ULSS 8 Berica, **Esenzione per persone non vedenti**: https://www.aulss8.veneto.it/prestazioni/esenzione-per-persone-non-vedenti-distretto-est-e-distretto-ovest/
6. ULSS 8 Berica, **Esenzione per invalidi del lavoro**: https://www.aulss8.veneto.it/prestazioni/esenzione-per-invalidi-del-lavoro-distretto-est-e-distretto-ovest/
7. ULSS 8 Berica, **Esenzione per invalidi per servizio (pubblici dipendenti)**: https://www.aulss8.veneto.it/prestazioni/esenzione-per-invalidi-per-servizio-pubblici-dipendenti-distretto-est-e-distretto-ovest/

## Cosa manca

1. Recuperare la pagina o il modulo completo con codici e requisiti specifici per l'esenzione per invalidità civile.
2. Verificare in dettaglio i criteri delle esenzioni per reddito 7R2, 7R4 e 7R5 prima di riportare soglie o destinatari.
3. Preparare una modifica chirurgica a `vicenza.ts` quando disponibile uno strumento che non richieda la riscrittura integrale del file.
4. Verificare l'avviso visibile richiesto dall'issue #270: la scheda Vicenza resta PARZIALE.
