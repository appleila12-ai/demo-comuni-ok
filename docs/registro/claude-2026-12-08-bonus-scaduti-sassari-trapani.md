# Bonus scaduti: tolti Sassari e Trapani, controllo delle altre date passate

- Data: 08/12/2026
- Autore: Claude
- Ramo / PR: dati/2026-12-08-claude-bonus-scaduti-sassari-trapani / (PR in bozza)
- Classe (da `--classifica origin/main`): A

## Cosa è cambiato

| Archivio | Voce | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| bonus | sassari-trasporto-scolastico-autonomo-2026 | rimozione (scaduta il 23/11/2026, da 15 giorni; la pagina non indica proroghe) | https://www.comune.sassari.it/it/amministrazione/documenti-dati/documento-pubblico/Voucher-per-il-servizio-di-trasporto-scolastico-in-favore-di-studenti-disabili-frequentanti-il-primo-ciclo-di-studi-residenti-nel-Comune-di-Sassari-anno-2026/ | 08/12/2026 | verificato (pagina aggiornata il 03/11/2026) |
| bonus | trapani-tessere-atm-2027 | rimozione (scaduta il 20/11/2026, da 18 giorni; la pagina non indica proroghe) | https://comune.trapani.it/novita/tessere-atm-2027-aperte-le-domande-per-gli-aventi-diritto/ | 08/12/2026 | verificato (pagina aggiornata il 01/10/2026) |

## Rimozioni

RIMOSSO: sassari-trasporto-scolastico-autonomo-2026; trapani-tessere-atm-2027

## Altre voci segnalate dalla coda e lasciate invariate

Le date segnalate sono di pubblicazione o di notizia, non scadenze per i cittadini (regola: senza scadenza indicata non è scaduta). Non toccate:
sicilia-disabilita-gravissima, palermo-disabilita-gravissima-distretto42, calabria-assegno-cura-gravissima-2026, sardegna-ritornare-a-casa-plus-2026-2027, sardegna-piani-162-98-2026, campania-registro-caregiver, umbria-cura-e-autonomia-2026.

## Controlli

- `controlla-dati.js --confronta origin/main`: vedi PR
- Controllo su GitHub: vedi PR
- Anteprima Netlify: non verificata a vista (sessione senza accesso all'anteprima)

## Cosa manca

1. Liguria, ausili sportivi 2026 e patenti speciali 2026 («aperti», date del 14/07 e 17/04/2026) · Liguria · il sito della Regione blocca la lettura automatica (robots), da ricontrollare a mano sulle pagine in fonte · Consulta regionale per la tutela dei diritti della persona con disabilità.
2. prato-vita-indipendente-chi-fa-da-se · Toscana · la fonte è sul dominio sds.prato.it (Società della Salute Area Pratese, consorzio pubblico): non riconosciuto dal controllo; cercare la stessa pagina sul sito del Comune di Prato o della Regione Toscana, oppure confermare il dominio a mano · SdS Area Pratese.
3. Legnano (trasporto scolastico, chiuso da 22 giorni) e Puglia Buoni Servizio 2026/27 (chiuso da 40 giorni) · Regioni di ChatGPT, non toccate qui.
