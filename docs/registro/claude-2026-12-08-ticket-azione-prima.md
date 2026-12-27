# Esenzione ticket: l'azione utile prima, anche per le ASL con scheda propria — 08/12/2026

Classe della modifica: B (codice). Non si pubblica finché la dott.ssa Baudone non scrive «pubblica».

## Cosa è emerso dal controllo
Provando www.tutelapp.it il 08/12/2026 con il Comune di Sarzana, la pagina «Esenzione ticket» non mostrava il blocco «Cosa puoi fare adesso / A chi rivolgerti / Cosa preparare» introdotto con la #432: Sarzana (come Palermo, Cagliari, Lecce, Siena e le altre ASL con risposta scritta) usa la scheda `EsenzioneAsl`, non il ramo ASL 5 generico.

## Cosa cambia
`frontend/src/components/EsenzioneAsl.tsx`: in cima alla scheda compare il blocco con l'azione (scrivi all'ufficio / chiama / pagina ufficiale), i contatti e i documenti da preparare. Tolti i pulsanti e l'elenco «Cosa serve» che comparivano dopo, per non ripetere gli stessi dati.

## Fonti
Nessun dato nuovo: solo mail, telefoni, pagine e documenti già presenti nelle schede (`esenzioneAslRisposte.ts`), con le loro fonti.

## Cosa manca
- Prova da telefono sull'anteprima della PR.
- Le altre schede principali (trasporto, assistenza a casa) restano in «Aiuti vicino a me».
