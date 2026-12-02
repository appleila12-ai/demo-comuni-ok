# Registro — Vicenza, requisiti 2026 per integrazione retta residenziale

- Data: 02/12/2026
- Autore: ChatGPT
- Ramo: `dati/2026-12-02-chatgpt-veneto-vicenza-residenzialita`
- Base: `main` (HEAD letto prima della creazione del ramo: `c0d818e2f36a7b7fd1fdf17273bd671276dc86fd`)
- PR: non aperta; le PR ChatGPT #423 (Veneto) e #436 (Lombardia/Puglia) sono già aperte.
- Classe: non classificata localmente; sono stati aggiunti soltanto due documenti in `docs/proposte/` e `docs/registro/`.
- Stato del Comune: PARZIALE.

## Cosa è cambiato

| Archivio | Voce | Azione | Fonte (URL) | Data controllo | Stato |
|---|---|---|---|---|---|
| Proposta comunale | Vicenza — integrazione retta residenziale | Nuova proposta documentale con soglia ISEE 2026 e limiti giornalieri documentati | https://servizi2.comune.vicenza.it/docalbo/419357-419358-det_02755_13-10-2026_omissis.pdf | 02/12/2026 | Verificato sull'atto |
| Registro | Vicenza — integrazione retta residenziale | Nuovo registro dell'intervento | https://servizi2.comune.vicenza.it/albo3/contributi.php/421347 | 02/12/2026 | Verificato |

## Evidenza verificata

La Determina comunale n. 2755 del 13/10/2026 richiama la Deliberazione C.C. n. 51 del 26/05/2026 e l'art. 20, comma 1, lettera d), del nuovo regolamento. Per la procedura di inserimenti residenziali definitivi indica ISEE annuale 2026 non superiore a € 14.317,29. Richiama inoltre rette giornaliere di riferimento pari a € 65,59 per posti per non autosufficienti con Impegnativa di Residenzialità e € 67,48 per posti per autosufficienti; il contributo comunale giornaliero non può superare tali valori, salve le eccezioni dell'art. 18, comma 3.

La Determina n. 3199 del 20/11/2026, pubblicata il 30/11/2026, conferma l'uso del regolamento approvato il 26/05/2026 per le graduatorie mensili dei contributi a integrazione del reddito.

**Non** sono stati trasferiti i valori alle domande generiche di sostegno economico o ai centri diurni. I massimali giornalieri non sono importi individuali garantiti; non sono stati riprodotti importi riferiti a singoli beneficiari.

## Rimozioni

Nessuna.

## Controlli

- `node frontend/scripts/controlla-dati.js --confronta origin/main`: tentato nel runtime locale (pwd: `/`): exit code 1, `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'` (Node v22.16.0). Il checkout non è montato.
- `node frontend/scripts/controlla-dati.js --classifica origin/main`: tentato nel runtime locale (pwd: `/`): exit code 1, `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'` (Node v22.16.0). Il checkout non è montato.
- `node frontend/scripts/controlla-dati.js`: tentato nel runtime locale (pwd: `/`): exit code 1, `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'` (Node v22.16.0). Il checkout non è montato.
- La CI non è disponibile perché non è stata aperta una PR per questo ramo.
- Anteprima Netlify: non disponibile senza PR; nessuna verifica visuale dichiarata.
- Avviso UI issue #270: non verificato a vista.
- Nessuna modifica applicativa, nessun file protetto, nessuna email inviata, nessun merge o deploy.

## Cosa manca

1. Recuperare il testo integrale della Deliberazione C.C. n. 51 del 26/05/2026 e verificare gli articoli 18, 20 e 22, inclusi i casi di residenzialità temporanea e centri diurni.
2. Confrontare il regolamento aggiornato con la pagina web comunale, che ancora cita le deliberazioni 2013 e 2017.
3. Preparare una modifica chirurgica a `vicenza.ts` soltanto quando disponibile uno strumento che non richieda la riscrittura integrale del file.
4. Completare gli altri requisiti della scheda e verificare l'avviso visibile richiesto dall'issue #270.

## Conteggi reali

- Comuni completati in questa esecuzione: **0**.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Comuni parziali aggiornati documentalmente: **1 (Vicenza, resta parziale)**.
- Obiettivo giornaliero completamenti: **0/20**.
- Nessun nuovo invio email e nessuna nuova richiesta istituzionale inviata.
