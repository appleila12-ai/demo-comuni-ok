# Otto Comuni del Molise e dell'area di Fano (schede snelle)

- Data: 22/12/2026
- Autore: Claude
- Ramo / PR: dati/2026-12-22-comuni-molise-fano
- Classe (da `--classifica origin/main`): A

## Cosa è cambiato

Aggiunte 8 schede in `demo/`, 8 destinatari (nessun indirizzo di protocollo), segno «ha scheda» e coordinate.
Termoli, Fano e Senigallia c'erano già: non modificate.

| Comune | Fonte (URL) | Stato verifica |
|---|---|---|
| Guglionesi, San Martino in Pensilis | https://www.comune.termoli.cb.it/amministrazione/unita_organizzativa/programmazione-attivita-sociali-intercomunali/ · https://comune.montenerodibisaccia.cb.it/it/news/avviso-pubblico-per-la-presentazione-della-domanda-di-accesso-al-servizio-di-sostegno-socio-educativo-scolastico-sses-anno-scolastico-2026-2027 | recapiti dell'Ambito Basso Molise |
| Agnone, Bagnoli del Trigno | https://comune.frosolone.is.it/wp-content/uploads/2026/02/AVVISO_INFORMATIVO_TAVOLO_DI_CONCERTAZIONE_PERMANENTE_-_ATS_ALTO_MOLISE.pdf · https://www.ambitoagnone.it/contatti/ · https://www.atsisernia.com/segretariato-sociale/ | recapiti degli uffici di Ambito |
| Mondolfo, San Costanzo | https://www.ambitofano.it/ambito-6-sociale/contatti-comuni-ats-6 · https://www.ambitofano.it/fileadmin/user_upload/Avviso_Assegno_di_cura_2026_signed.pdf | pagina contatti senza data |
| Colli al Metauro, Cartoceto | https://www.ambito7fossombrone.it/contatti | verificato |

## Rimozioni

nessuna

## Controlli

- `controlla-dati.js --confronta origin/main`: zero errori, 8 aggiunte, 0 tolte.

## Cosa manca

1. Bonus del Comune, associazioni, sport e tempo libero per gli 8 Comuni (siti comunali).
2. Mondolfo, telefono dell'assistente sociale: l'avviso 2026 dà 0721 939255 (usato), la pagina contatti 0721 939260. Da chiedere al Comune.
3. Bagnoli del Trigno: quale ufficio del nuovo Ambito Alto Molise segue il Comune e con quali orari (usato Isernia). Da chiedere all'Ambito.
4. Agnone: orario 9-12 su appuntamento (avviso 2026) o 9-13 (sito dell'Ambito)? Usato 9-12.
5. Termoli: la scheda esistente parla ancora dell'ex ATS di Termoli; telefono 0875 712201 (scheda) o 0875 712293 (pagina).
6. `ambiti-territoriali.json` riporta ancora Larino per San Martino in Pensilis (Ambito confluito nel Basso Molise).
7. Molti siti comunali vietano la lettura automatica (Colli al Metauro, Guglionesi, San Martino, Agnone, Bagnoli): non letti.
