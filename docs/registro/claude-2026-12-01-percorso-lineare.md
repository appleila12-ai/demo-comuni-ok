# Percorso più lineare (bozza) — 01/12/2026

Classe della modifica: B (codice). Non si pubblica finché la dott.ssa Baudone non scrive «pubblica».
Partenza dalla versione di Sarzana; nessun dato nuovo: sono riorganizzati testi e contatti già presenti e verificati nell'app.
Nota: la skill «TutelApp | Contenuti e verifica sociosanitaria» non risulta tra le skill disponibili; usate «accompagnare disabilità», «intorno al bisogno» e la regola fonti istituzionali.

## Cosa cambia
1. **Home** (`CasellaRicerca`, `ricerca.ts`): sotto il campo «Bastano poche parole» e gli esempi «ticket», «trasporto», «verbale», «aiuto a casa» (stesso risultato che scrivendoli; si mostrano solo se portano a un risultato). Una sola domanda di chiarimento per le richieste brevi e ambigue: «trasporto», «104», «aiuto a casa» (anche con refusi). Con Invio si apre subito la scheda quando il bisogno è chiaro. Se la persona non sa scegliere: contatto del Comune e mappa del percorso.
2. **Hub**: una sola azione consigliata (dal bisogno cercato in Home, altrimenti il prossimo passo già esistente). Le sei tappe stanno sotto «Vedi tutto il percorso» e restano tutte raggiungibili; si ricorda l'ultima tappa aperta («ULTIMA APERTA») e al ritorno la mappa si riapre.
3. **Schede**: nuovo blocco `SchedaAzione` con ordine fisso «Cosa puoi fare adesso», «A chi rivolgerti», «Cosa preparare»; requisiti, eccezioni e fonti restano più in basso. Applicato a ticket (ASL 5) e ausili; trasporto e assistenza a casa in «Aiuti vicino a me».
4. **La mia pratica**: blocco «Quale pratica stai seguendo?» (riconoscimento → percorso e verbale; Progetto di Vita → tappe e Progetto). Mostra solo ciò che la persona ha registrato.
5. **Aiuti vicino a me**: «Aiuto a casa», «Trasporti», «Cure e riabilitazione», «Parlare con qualcuno», ciascuno con il primo contatto (Comune, medico curante, CUP). Si apre da solo il bisogno scelto in Home.

## Cosa manca
- Ticket per ASL diverse dalla 5 (Genova, Nuoro, Palermo, Cagliari, altre): blocco azione non ancora aggiunto.
- Prova da telefono (anteprima Netlify) e tsc/lint su GitHub Actions: in locale solo controllo di sintassi.
- Sovrapposizioni con PR aperte: #430/#424 (CasellaRicerca, ausili, esenzione-ticket), #209 (ricerca.ts, tracker.tsx). Possibile rebase.
- Altri Comuni oltre Sarzana: i contatti arrivano dai dati del Comune; dove mancano (telefono) il pulsante non compare.
