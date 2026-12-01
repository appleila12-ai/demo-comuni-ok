# Lombardia e Puglia — scadenze e correzione bonus

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: dati/2026-12-01-chatgpt-scadenze-lombardia-puglia / da aprire
- Classe (prevista): A (documentazione e dati); non classificata localmente

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| proposta bonus | magenta-misura-sostegno-servizi-2026-2027 | proposta aggiunta scade 04/12/2026 | https://pdzmagentino.comune.magenta.mi.it/novita/notizia/misura-sostegno-e-misura-servizi-ex-misura-b2-avviso-pubblico-2026-2027/ | 01/12/2026 | verificato |
| proposta bonus | puglia-buoni-servizio-2026-2027 | proposta chiusura e rimozione falsa scadenza 30/11 | https://albonline.regione.puglia.it/web/guest/archivio | 01/12/2026 | titolo D.D. 933 verificato; PDF integrale da acquisire |
| proposta bonus | nuovo record Desenzano trasporto scolastico | proposta inserimento con termine 08/12 ore 23 | https://www.comune.desenzano.brescia.it/ocmultibinary/download/9881/241871/2/2a76f28abacbc9fe97b1aa11a44d78a0.pdf/file/Avviso%2Bpubblico_erogazione_contributi_trasporto_persone_con_disabilita.pdf | 01/12/2026 | verificato su avviso integrale |

## Rimozioni

Nessuna eseguita. La proposta Puglia prevede di eliminare il campo `scade` non applicabile alla finestra non attivata, non di rimuovere il record.

## Controlli

- `controlla-dati.js --confronta origin/main`: non eseguito (nessun checkout Node disponibile).
- Controllo GitHub: non eseguito.
- Anteprima Netlify: non prevista per la sola proposta documentale.

## Cosa manca

1. Acquisire il PDF integrale della D.D. 933/2026 e verificare eventuali atti successivi sulla seconda finestra Puglia.
2. Verificare lo slug effettivo di Desenzano nell'anagrafica e nelle schede.
3. Applicare le tre modifiche a `bonus.ts` solo dopo la chiusura/integrazione della PR #427 che occupa il file, con patch chirurgica.
4. Eseguire i tre controlli previsti dal workflow quando la patch sarà applicata.

## Mail da inviare (bozze)

Nessuna necessaria sulla base delle fonti disponibili.
