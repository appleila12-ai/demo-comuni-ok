# Contrassegno CUDE: validità del definitivo e del temporaneo nel questionario

- Data: 21/12/2026
- Autore: ChatGPT
- Ramo: dati/2026-12-21-cude-validita-temporanea
- Classe: B (codice testuale del questionario; attendere il «pubblica»).

## Cosa cambia
| Archivio | Voce | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| frontend/src/lib/agevolazioni.ts | cude | distingue la durata quinquennale del definitivo dal periodo del temporaneo indicato dalla certificazione; preserva il link al calendario | https://aci.gov.it/approfondimento/disabilita-e-diritto-alla-mobilita/contrassegno-disabili/ | 21/12/2026 | fonte confermata, prova visiva da fare |

ACI, pagina «Contrassegno persone con disabilità», aggiornata il 16/04/2026. Citazioni brevi: «validità per cinque anni» e «la relativa certificazione medica deve specificare espressamente il presumibile periodo di durata della validità del contrassegno». Nessuna variazione di requisiti, logica o altre misure. La ricerca della home aveva già la distinzione (PR #455).

Rimozioni: nessuna.

## Controlli
- Test locale Node 24, confronto tra calcola() prima/dopo su tutte le 24.192 combinazioni delle opzioni DOMANDE: OK, 8.064 con CUDE; identiche tutte le proprietà e tutte le altre descrizioni. La nuova descrizione contiene la distinzione del contrassegno temporaneo.
- Controlli dati GitHub e anteprima Netlify da leggere sulla PR.
- Verifica visiva obbligatoria sul questionario /agevolazioni: da effettuare nell'anteprima. Nessuna pubblicazione automatica.

## Cosa manca
- Anteprima Netlify, verifica reale desktop/mobile e autorizzazione alla pubblicazione.
