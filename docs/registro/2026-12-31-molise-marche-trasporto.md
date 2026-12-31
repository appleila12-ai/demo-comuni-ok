# Molise e Marche — trasporto pubblico agevolato 2027

- Data: 31/12/2026
- Autore: ChatGPT
- Ramo: dati/2026-12-31-molise-marche-trasporto
- Classe: A — solo dati

## Cosa è cambiato

| Archivio | Voce | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| bonus | molise-rinnovo-tessere-trasporto-2027 | aggiunta regionale | https://www.comune.montemitro.cb.it/s3/4386/allegati/copia_docprincipale_comunicazione_per_rinnovo_ann.pdf | 31/12/2026 | CONFERMATO |
| bonus | marche-trasporto-agevolato-2024-2027 | aggiunta regionale | https://contenuti.regione.marche.it/Regione-Utile/Trasporti/Trasporto-pubblico-locale | 31/12/2026 | CONFERMATO |

### Fonti primarie e riscontri

- Molise, Regione, Servizio Mobilità, nota prot. 158355/2026 del 30/11/2026, pubblicata dal Comune di Montemitro il 02/12/2026: «termineranno entro e non oltre la data del 31 marzo 2027». Nota regionale pagine 1–2: soglie ISEE, verbale d'invalidità, documenti per il rinnovo, tessera 2026 valida fino al 31/03/2027. Riscontro: https://www.comune.montemitro.cb.it/it/news/tessere-di-libera-circolazione-tpl-per-portatori-di-invalidita-rinnovo-anno-2027-regione-molise . La nota non disciplina espressamente la prima domanda; nessuna scadenza attribuita alla prima richiesta.
- Marche, Regione, pagina aggiornata 23/09/2026: «La decorrenza della misura è il 1/9/2024 ed é confermata fino al 31/08/2027.» DGR 1303 del 26/08/2024, BUR n. 81 del 06/09/2024, allegato 1, punti 2, 3, 4, letti il 31/12/2026: https://bur.regione.marche.it/bur/PDF/2024/N81%20del%206%20settembre%202024.pdf#page=35 . Categoria A1/A2, B, C e costo come percentuale del prezzo ordinario, accompagnatore, certificazione, adesione del Comune e fondo disponibile. La data finale è la validità della misura, non una scadenza di domanda. Conferma attuazione da settembre 2026: https://bum.comunesbt.it/2026/08/28/si-fa-domanda-per-il-trasporto-pubblico-agevolato/ (28/08/2026, consultato 31/12/2026).

## Rimozioni

Nessuna.

## Controlli

Confronto: 119 → 121 bonus (+2, zero rimossi); nessun cambiamento negli altri archivi. Classe A, zero errori strutturali; verifica anagrafica e ricerca superate. Git diff --check superato. CI e anteprima da verificare sulla PR.

## Cosa manca

- 12 nuovi Comuni Molise/Marche già ricercati: checkpoint in docs/proposte/2026-12-23-molise-marche-lotto2.md. Non modificati gli indici comuni, impegnati dalla PR #471, né duplicate le tre voci confluite in #477.
- Molise: chiarire con Servizio Mobilità (tramite Comune) procedura di primo rilascio e soglie ISEE fra 10.140 e 10.141 euro. Le soglie sono riportate come pubblicate, senza inferenze.
- Molise: pagina regionale caregiver non apribile durante questo controllo. Non modificata la scheda; verificare singoli avvisi ATS e distinguere scadenza enti da scadenza cittadino.
- Marche: barriera architettonica, procedura annuale confermata dalla Regione, ma fonti 2027 e relativa disponibilità dei fondi non accertate. Nessuna nuova voce in questo lotto trasporto.
- Marche: bollo auto, informazioni sulla tempistica discordanti tra pagina regionale e FAQ; attendere chiarimento da Tributi.
- Nessuna email inviata.
