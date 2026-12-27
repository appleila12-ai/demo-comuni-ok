# Veneto — integrazione degli sportelli amministrativi ULSS 2 per Conegliano e Vittorio Veneto

- Data: 01/12/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: A — dati nelle schede comunali e registro; nessuna modifica UI.
- Fonte primaria: ULSS 2 Marca Trevigiana, Sportelli Amministrativi di Distretto – Pieve di Soligo.
- URL: https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo
- Ultimo aggiornamento dichiarato dalla fonte: 20/03/2026; consultata il 01/12/2026.

## Modifiche applicative

| Comune | File | Dato inserito | Stato |
|---|---|---|---|
| Conegliano (ISTAT 026021) | `frontend/src/config/comuni/demo/conegliano.ts` | Sportello ULSS 2, Via Galvani 4; 0438 663920; amministrativo.conegliano@aulss2.veneto.it; orari lun/mer 9–12 e 15–17, mar/gio/ven 9–12; accesso senza appuntamento. | Inserito nella card dei punti di supporto |
| Vittorio Veneto (ISTAT 026092) | `frontend/src/config/comuni/demo/vittorio-veneto.ts` | Sportello ULSS 2, Piazza Foro Boario 9; 0438 665920; amministrativo.vittorio@aulss2.veneto.it; apertura lun–ven 8:30–12; contatto telefonico 8:30–10; accesso su appuntamento. | Inserito nella card dei punti di supporto |

Per entrambi i Comuni il testo specifica che lo sportello registra esenzioni per patologia o reddito e riporta i documenti indicati dalla ULSS: documento d'identità, tessera sanitaria cartacea, certificazione medica o autocertificazione di reddito/stato di disoccupazione secondo il caso.

La pagina ULSS 2 elenca separatamente le procedure per invalidità civile e invalidità/infortunio sul lavoro: le nuove card non le sostituiscono e non attribuiscono codici di esenzione non indicati dalla fonte.

## Verifiche e limiti

- La fonte è dell'azienda sanitaria pubblica competente e riporta l'ultimo aggiornamento 20/03/2026.
- Le due schede erano già modificate dalla PR #423; nessun'altra PR aperta modifica questi due file.
- Nessun cambiamento a `bonus.ts`, `destinatari.ts`, `demo/index.ts`, file protetti o UI.
- Nessun dato relativo a importi o scadenze aggiunto.
- L'avviso visibile richiesto dalla issue #270 non è stato modificato né verificato a vista: resta un controllo separato.
- Le due schede restano **parziali**; l'integrazione dello sportello non le rende complete.

## Conteggio reale

- Comuni completati grazie a questo intervento: **0**.
- Comuni chiusi integralmente in attesa di riscontro: **0**.
- Schede parziali interessate: **2** (Conegliano, Vittorio Veneto).
- Obiettivo giornaliero: **0/20 Comuni completati**; non si conteggiano aggiornamenti parziali come completamenti.
- Email inviate: **0**.
- Merge, pubblicazioni o deploy manuali: **0**.

## Controlli tecnici

- Commit applicativo Conegliano: `0a782d6750ea3738b7f74b7c0844a5d673ac4c88`.
- Commit applicativo Vittorio Veneto: `b5d17d66f4d21dedea4ab62d8f1dbd2033d1ac14`.
- GitHub Actions run [#46754977290](https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/46754977290), job `controlli`: **success** sul commit `13956d34e2a08997649a059e9ad6ee07a766715c`. Il log conferma `controlla-dati.js --max 25`, `--confronta origin/main` e `--classifica origin/main` completati senza errori.
- Controlli locali Node: tutti e tre tentati (`--confronta origin/main`, `--classifica origin/main`, senza opzioni); tutti terminati con exit code 1, Node v22.16.0, `MODULE_NOT_FOUND: Cannot find module '/frontend/scripts/controlla-dati.js'`, perché il checkout non è presente nel container.
- Netlify deploy preview `6b0f43561e2aaee6afbb9ecd` sul commit `13956d3`: stato `building` all'ultima lettura; alias https://deploy-preview-423--tutelappcomuni.netlify.app. I tentativi di apertura di `/conegliano` e `/vittorio-veneto` restituiscono «URL non accessibile via questo strumento»: anteprima non verificata a vista e avviso UI #270 non verificato.

## Cosa manca

1. Completare per entrambi i Comuni i bonus comunali e di Ambito, le associazioni e il destinatario «Scrivi al tuo Comune».
2. Verificare in browser la resa dei due nuovi punti e l'avviso accessibile della issue #270.
3. Mantenere separati i percorsi ticket per patologia/reddito e quelli per invalidità civile o da lavoro.
4. Non dichiarare complete le schede finché tutti e cinque i requisiti della issue #270 non risultano documentati.
