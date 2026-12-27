# Chieti, Vasto, Lanciano: recapiti dei Servizi Sociali (priorità provincia di Chieti)

- Data: 20/12/2026
- Autore: Claude
- Ramo / PR: dati/2026-12-20-chieti-vasto-lanciano / (bozza)
- Classe (da `--classifica origin/main`): A

## Cosa è cambiato

| Archivio | Voce | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| schede Comuni | chieti | modifica: sede Segretariato Sociale (Viale Amendola 53) e orari indicativi, sportello Chieti Scalo | https://comune.chieti.it/novita/carta-dedicata-a-te-2026-primo-acquisto-entro-il-16-dicembre-2026-e-rettifica-sulle-spese-ammissibili/ e https://comune.chieti.it/novita/chieti-scalo-al-villaggio-celdit-apre-un-nuovo-sportello-del-segretariato-sociale/ | 20/12/2026 | verificato |
| schede Comuni | lanciano | modifica: email Ufficio di Piano ADS 11 Frentano | https://san-vito-chietino-api.municipiumapp.it/s3/6438/allegati/avviso.pdf | 20/12/2026 | verificato (indirizzo e orari non inseriti) |
| schede Comuni | vasto | modifica: Piazza Barbacani 2, tel. 0873 309311 | https://casalbordino-api.municipiumapp.it/s3/1449/allegati/avvisi/compartecipazione2025/avviso_compartecipazioni_ambito-signed.pdf | 20/12/2026 | verificato (email e orari non inseriti) |
| destinatari | chieti, lanciano | modifica: tolta la PEC del protocollo, messa l'email dell'ufficio | stesse fonti | 20/12/2026 | verificato |

## Rimozioni

RIMOSSO: nessuna voce. Sostituiti nei destinatari le PEC di protocollo di Chieti e Lanciano; per Vasto la PEC resta (nessuna email ordinaria trovata).

## Controlli

- `controlla-dati.js --confronta origin/main`: vedi PR
- Anteprima Netlify: da aprire a PR creata (/chieti, /lanciano, /vasto)

## Cosa manca

1. Vasto: email ordinaria dei Servizi Sociali e orari · sito del Comune / Ambito 7 Vastese · Ufficio di Piano ADS 7.
2. Lanciano: indirizzo e orari del Servizio Politiche Sociali · sito del Comune di Lanciano · Ufficio di Piano ADS 11.
3. Chieti: responsabile del Segretariato; email confermata solo dalla Carta dei servizi (10/11/2026).
4. Bonus comunali, associazioni, ticket ASL 2 Abruzzo per tutti e tre.
