# 24 dicembre 2026 — Verifica app pubblicata: navigazione bonus (PR #463)

- Run precedente: https://github.com/appleila12-ai/demo-comuni-ok/actions/runs/50856253518 — salute dei due domini OK; 2/14 casi verificati (Conegliano), 12/14 falliti per attesa della schermata bonus su Bari/Trani.
- Causa riprodotta sull’app pubblicata: il nome accessibile del pulsante di navigazione contiene l’icona U+F133. Il confronto esatto non lo trovava; il fallback intercettava il pulsante Salva.
- Correzione: espressioni regolari ancorate all'intero nome accessibile, icona finale ammessa, clic univoco. Nessuna modifica ai dati, ai criteri di verifica, all'app o al workflow.
- Verifica manuale sul browser reale: ricerca “bonus regionali” a Bari e Trani, selettore unico, navigazione a https://tutelapp.it/bonus e schermata bonus visibile; misure pugliesi scadute presenti con avviso di scadenza.
- Verifica locale: controllo sintattico Node.js e 5/5 casi del selettore, inclusa esclusione di Salva. Nuova CI end-to-end da verificare prima del merge.
