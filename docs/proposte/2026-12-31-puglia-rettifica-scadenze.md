# Puglia — rettifica scadenze Sostegno Familiare e Patto di Cura
Consultazione: 31/12/2026. Due schede già presenti: non creare duplicati.

## Riscontro documentale
**DISCORDANTE**: in `frontend/src/lib/bonus.ts` (blob ce0afc8c52aeaff7b70cc716850e2215f412db89) entrambe riportano 17/12/2026 ore 12. Le determinazioni regionali 1984 e 1985 del 17/12/2026 hanno prorogato le domande al 21/12/2026 ore 16, annullamento entro ore 15.

- Regione Puglia, avviso pubblicato il 17/12/2026: https://areeinterne.regione.puglia.it/web/welfare-diritti-e-cittadinanza/-/sostegno-familiare-e-patto-di-cura-prorogati-al-21-dicembre-2026-i-termini-per-la-presentazione-delle-domande?redirect=%2Fweb%2Fwelfare-diritti-e-cittadinanza%2F-%2Fsostegno-familiare-2027-2028-domande-dal-17-novembre-2026%3Fredirect%3D%252Fweb%252Fwelfare-diritti-e-cittadinanza%252F-%252Fpatto-di-cura-e-sostegno-familiare-operativi-dal-17-novembre-i-due-nuovi-avvisi-per-persone-con-disabilit%2525C3%2525A0-gravissima%253Fredirect%253D%25252Fweb%25252Fwelfare-diritti-e-cittadinanza%25252F-%25252Fpatto-di-cura-2027-2029-al-via-le-domande-dal-17-novembre
- D.D. 1984, Sostegno Familiare: https://cral.regione.puglia.it/documents/63821/13764759/192_DIR_2026_01984_Determina.pdf/2a837ad0-faef-e7e1-8fff-e1fe02a2b3df?t=1797504603761#page=12
- D.D. 1985, Patto di Cura: https://serviziocivile.regione.puglia.it/documents/63821/13764701/192_DIR_2026_01985_Determina.pdf/5439688e-de9e-aee8-811a-282309225e94?t=1797504698312#page=11
- Citazione comune dai due atti: «alle ore 16:00 del 21 dicembre 2026». Non sono emerse proroghe ulteriori nella ricerca istituzionale del 31/12/2026; assenza di risultati non equivale a prova di inesistenza.

## Proposta chirurgica (non applicata)
Cercare separatamente gli ID `puglia-sostegno-familiare-2027-2028` e `puglia-patto-di-cura-2027-2029`. Per ciascuno:
- `scade: "2026-12-21"` anziché 17/12;
- `quando: "Domande dalle ore 12:00 del 17/11/2026 alle ore 16:00 del 21/12/2026 (termine prorogato; annullamento entro le 15:00)."`
- aggiornare `verificatoIl: "31/12/2026"`;
- mantenere i dettagli dell'avviso originario, collegare nell'annotazione l'atto di proroga pertinente. Nessuna variazione di importi, requisiti, durata.
Al 31/12 sono trascorsi 10 giorni dalla data di chiusura: non eliminare prima di oltre 10 giorni. Non presentare le misure come nuove domande aperte. Dal 01/01/2027 rivalutare l'archiviazione secondo il workflow, solo previo controllo di eventuali riaperture, dichiarandone la rimozione nel registro. L'erogazione delle misure per chi è ammesso decorre nel 2027; non è una riapertura delle domande.

## Controlli e limiti
Confrontato il contenuto attuale di main e le fonti regionali; proposta documentale, nessuna modifica applicativa, nessuna rimozione. Verifiche Node, CI e anteprima da ripetere sul ramo che applicherà la patch. Il controllo della reale disponibilità di domande non è attestato oltre la fonte ufficiale.