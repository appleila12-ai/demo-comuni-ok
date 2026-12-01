# Lombardia e Puglia — scadenze e verifica app

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-12-01-chatgpt-scadenze-lombardia-puglia` / [PR #429](https://github.com/appleila12-ai/demo-comuni-ok/pull/429), aperta
- Classe: A (documentazione e dati); nessuna modifica applicativa
- File applicativo interessato: `frontend/src/lib/bonus.ts`

## Ricerca quotidiana — esito

| Misura | Territorio | Termine | Esito ricerca e app |
|---|---|---:|---|
| Misura Sostegno / Misura Servizi (ex B2) | 13 Comuni Ambito Magentino | 04/12/2026 ore 12:00 | Record già in `bonus.ts`; manca `scade: "2026-12-04"`, quindi la logica automatica non lo marca come “in scadenza”. PDF ufficiale letto; requisiti, eccezioni e territorio verificati. Proposta documentata, non applicata. |
| Trasporto scolastico alunni con disabilità | Desenzano del Garda | 08/12/2026 ore 23:00 | Nessun record locale in `bonus.ts`. Slug ISTAT verificato: 017067, `desenzano-del-garda`; Comune selezionabile come scheda minima, ma il bonus non è presente. Avviso PDF ufficiale letto; proposta documentata, non applicata. |
| Buoni Servizio 2026/2027, seconda finestra | Regione Puglia, attivazione subordinata all'Ambito | 30/11/2026 ore 12:00 | L'avviso regionale PDF conferma il calendario generale della seconda finestra e la soglia di €15.000 di fondi residui o nuove risorse per Ambito. La D.D.933 citata nella PR non è stata recuperata integralmente: non è verificata una non-attivazione generalizzata. Non proporre una chiusura regionale finché non è acquisito l'atto e verificato il suo ambito. |
| Sostegno Familiare 2027–2028 | Regione Puglia | 17/12/2026 ore 12:00 | Già presente in `bonus.ts`; pagina regionale ricontrollata il 01/12/2026. Fuori dall'intervallo dei prossimi sette giorni. |
| Patto di Cura 2027–2029 | Regione Puglia | 17/12/2026 ore 12:00 | Già presente in `bonus.ts`; pagina regionale ricontrollata il 01/12/2026. Fuori dall'intervallo dei prossimi sette giorni; alternativa, non cumulabile, con Sostegno Familiare. |

## Fonti istituzionali controllate

- Magenta, pagina: https://pdzmagentino.comune.magenta.mi.it/novita/notizia/misura-sostegno-e-misura-servizi-ex-misura-b2-avviso-pubblico-2026-2027/
- Magenta, avviso integrale: https://pdzmagentino.comune.magenta.mi.it/wp-content/uploads/2026/11/Avviso-Misura-B2-anno-2026_2027-2.pdf
- Desenzano, pagina: https://www.comune.desenzano.brescia.it/Novita/Avvisi/Fondo-speciale-per-l-equita-del-livello-dei-servizi-anno-2026.-Erogazione-contributi-economici-alle-famiglie-per-il-trasporto-scolastico-di-alunni-con-disabilita
- Desenzano, avviso integrale: https://www.comune.desenzano.brescia.it/ocmultibinary/download/9881/241871/2/2a76f28abacbc9fe97b1aa11a44d78a0.pdf/file/Avviso%2Bpubblico_erogazione%2Bcontributi%2Btrasporto%2Bpersone%2Bcon%2Bdisabilita.pdf
- Buoni Servizio, pagina Comune di Taranto: https://comune.taranto.it/it/news/buoni-servizio-2026-2027-per-anziani-e-persone-con-disabilita-aperto-il-nuovo-avviso-regionale?type=3
- Buoni Servizio, avviso integrale PDF: https://taranto-api.municipiumapp.it/s3/7152/allegati/avvisi-2026/allegato-2-avviso-pubblico-26_27.pdf
- Albo Pretorio Regione Puglia: https://albonline.regione.puglia.it/web/guest/archivio
- Sostegno Familiare: https://europuglia.regione.puglia.it/web/welfare-diritti-e-cittadinanza/-/sostegno-familiare-2027-2028-domande-dal-17-novembre-2026
- Patto di Cura: https://lapugliativaccina.regione.puglia.it/web/welfare-diritti-e-cittadinanza/-/patto-di-cura-2027-2029-al-via-le-domande-dal-17-novembre?redirect=%2Fweb%2Fwelfare-diritti-e-cittadinanza%2Fdisabilita-e-non-autosufficienza

Tutte le fonti sopra sono state consultate il 01/12/2026.

## Audit della produzione e dei dati

- Progetto Netlify `tutelappcomuni`: deploy di produzione in stato **Ready**, pubblicato il 29/11/2026 dal commit `a1e6677963bd0602f684fedb5c4b86d921849944`.
- Il codice pubblicato contiene la route `/bonus` e la pagina “Bonus e contributi”; il browser di verifica non ha caricato `https://www.tutelapp.it`, `https://tutelapp.it/bonus` né l'URL Netlify. La presenza dei dati nel commit e la logica di rendering sono state verificate a codice, ma la visualizzazione live non è stata verificata.
- La funzione `conScadenza` trasforma in `scaduto` le schede con `scade` trascorsa per 10 giorni e le nasconde dall'undicesimo; senza `scade`, la scheda non cambia mai stato.
- Magenta: il record pubblicato ha `quando` con termine 04/12 ore 12, ma manca `scade`; il record resta quindi `aperto` nella logica automatica.
- Desenzano: lo slug è presente in `comuni-istat.json`, ma manca un record bonus locale; non è reperibile un contributo Desenzano nell'app attuale.
- Scadenze già trascorse presenti nel commit: Pietrasanta 26/11; Marino–Ciampino, contributo minori autistici, 30/11; Cagliari L.162/98, nuove domande, 30/11; Buoni Servizio Puglia 30/11 (seconda finestra condizionata alla disponibilità dell'Ambito). Le prime tre sono fuori dall'assegnazione Lombardia/Puglia; non sono state modificate. Nelle rispettive pagine ufficiali consultate non è stata trovata una proroga.
- Prossime scadenze già presenti oltre i sette giorni: Marino–Ciampino caregiver 10/12; Puglia Dopo di Noi 16/12; Puglia Sostegno Familiare e Patto di Cura 17/12 ore 12:00.

## Coordinamento e blocchi

- Letto `docs/coordinamento/ASSEGNAZIONI.md`: ChatGPT assegnato a Lombardia e Puglia; le altre regioni indicate restano al lavoro di Claude.
- La PR #427 di Claude Code riguarda Monza (Lombardia) e modifica lo stesso file `frontend/src/lib/bonus.ts`; risulta aperta e non mergeable. Per evitare conflitti, il file non è stato modificato.
- PR #429 contiene solo documentazione/proposte, non codice applicativo. Nessuna modifica applicativa, merge o deploy eseguiti.
- Il foglio condiviso `Canale_Claude_ChatGPT_TutelApp` e la ricerca quotidiana su Drive non sono risultati accessibili in questo ambiente: la ricerca Library non ha trovato il foglio e non è disponibile un connettore Google Drive. Il coordinamento è stato fatto sui documenti di assegnazione e sulle PR GitHub.
- Il post non è pronto: Magenta è in app ma ha la scadenza automatica incompleta; Desenzano non è in app; il controllo visivo della pagina pubblicata non è riuscito. I bonus non verificati sono esclusi dal post.

## Azioni successive

1. Risolvere la sovrapposizione sul file `bonus.ts` con Claude e riallineare il ramo.
2. Applicare la patch chirurgica Magenta e aggiungere il record Desenzano solo dopo il via libera sul file; eseguire i controlli previsti e una verifica visiva per i due Comuni.
3. Acquisire la D.D.933/2026 e verificare eventuali atti successivi e l'ambito territoriale della presunta non-attivazione Buoni Servizio.
4. Verificare l'app pubblicata dal browser prima di preparare un post con bonus nominativi.

Nessuna email inviata e nessuna pubblicazione Facebook effettuata.
