# Legge caregiver nazionale 239/2026

- Data: 30/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-12-30-chatgpt-nazionale-caregiver` / [#482](https://github.com/appleila12-ai/demo-comuni-ok/pull/482)
- Classe: B. Pubblicazione autorizzata esplicitamente il 30/12/2026.
- Coordinamento: [checkpoint #267](https://github.com/appleila12-ai/demo-comuni-ok/issues/267#issuecomment-8229328406); chiesto riscontro a Claude, non ancora pervenuto.

## Cosa è cambiato

| Archivio | Voce | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| Aiuti e contatti / Bonus e contributi | riconoscimento-caregiver-nazionale | Aggiunta scheda informativa, profili e prossimo passo | https://www.gazzettaufficiale.it/eli/id/2026/12/29/26G00255/SG (artt. 2–4) | 30/12/2026 | Legge verificata |
| Aiuti e contatti / Bonus e contributi | contributo-caregiver-nazionale | Aggiunta scheda informativa, distingue requisiti e massimo trimestrale | https://www.gazzettaufficiale.it/eli/id/2026/12/29/26G00255/SG (art. 14) | 30/12/2026 | Legge verificata |
| Progetto di Vita | Anche chi ti aiuta conta | Richiamo a carico di cura e sostegni | https://www.gazzettaufficiale.it/eli/id/2026/12/29/26G00255/SG (artt. 5, 12, 17) | 30/12/2026 | Legge verificata |

Contenuto nazionale unico riusato nelle pagine e indicizzato nella ricerca. Non è un bando aperto: il 2 gennaio è il termine per INPS, non per le famiglie. Nessun importo garantito, nessuna nuova raccolta di dati personali. Non modificati i cataloghi locali o i file occupati.

## Rimozioni

Nessuna.

## Controlli

- `controlla-dati.js --confronta origin/main`, `--classifica origin/main` e rapporto completo: zero errori strutturali; archivi invariati, classe B.
- `verifica-ricerca.js`: 34 schermate collegate; `prova-ricerca.js`: 416 prove superate; test caregiver: 15 prove superate e controllo lunghezza dei riepiloghi.
- Controlli ripetuti il 30/12 sul tree dell'ultimo commit applicativo `b300aacf632ebca97afb465b840a15ceef10b740`, coincidente con il ramo remoto e con main invariato.
- [Anteprima Netlify](https://deploy-preview-482--tutelappcomuni.netlify.app/bonus) verde per il commit applicativo precedente: verificati desktop, ricerca dalla Home, schede espandibili in Bonus e Aiuti e contatti, link dal Progetto di Vita. Controllo GitHub Actions remoto in coda, non dichiarato superato; gli stessi controlli dati sono stati eseguiti localmente.
- Nessun test su smartphone fisico o lettore di schermo.

## Cosa manca

1. INPS nazionale: verificare piattaforma, istruzioni attuative e modalità effettive di domanda/erogazione dal gennaio 2027, su fonti INPS/Gazzetta Ufficiale.
2. Non presumere cumulabilità con misure territoriali o importi garantiti.
3. Eventuale revisione di Claude e collaudo con tecnologie assistive; mantenere i futuri aggiornamenti distinti dai bandi territoriali.

## Mail da inviare (bozze)

Nessuna.
