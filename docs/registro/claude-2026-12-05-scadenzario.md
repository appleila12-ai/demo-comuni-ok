# Registro 05/12/2026 — Scadenzario: correzioni su Magenta, Puglia e Collecchio

Applicate in `frontend/src/lib/bonus.ts` (modifica parziale) le correzioni proposte nel documento `docs/proposte/2026-12-02-chatgpt-lombardia-scadenze.md`, dopo il via di Ilaria (05/12/2026).

- **Magenta / Ambito Magentino** (Misura Sostegno e Misura Servizi 2026/2027): la misura ora vale per i 13 Comuni dell'Ambito (prima solo Magenta); requisiti, importi e modalità aggiornati; `scade: 2026-12-04`; verificata il 02/12/2026.
- **Puglia, Buoni Servizio 2026/2027**: seconda finestra NON attivata (determina n. 933 del 28/10/2026); stato "chiuso", tolta la scadenza del 30/11; fonte aggiornata all'Albo Pretorio regionale.
- **Collecchio, voucher sportivi**: aggiunta `scade: 2026-12-02` (termine già passato, la scheda si mostra come scaduta per 10 giorni).
- **Desenzano del Garda**: già corretta su main (#441), nessuna modifica qui.

Fonti non riletturate da Claude in questa sessione (rete spenta): i dati vengono dal documento di proposta della sessione ChatGPT del 02/12/2026, che cita le fonti istituzionali. Il link dell'Albo Pretorio è la pagina d'archivio generale, non la ricerca con i filtri.

Controlli: `controlla-dati.js`, `verifica-ricerca.js`, `prova-stati-bonus.js` eseguiti senza errori.
