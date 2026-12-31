# Milano — punti di assistenza domiciliare (ADI)

- Data: 31/12/2026; autore ChatGPT; ramo dati/2026-12-31-chatgpt-lombardia-adi-milano.
- Fonte primaria ASST Melegnano e della Martesana, «Punti ADI e Comuni afferenti», documento senza data di aggiornamento visibile, letto il 31/12/2026: https://www.asst-melegnano-martesana.it/attachments/download/media/e0590a31-f99e-4302-a59c-f1ee3a38c3f3#page=1
- CONFERMATO: afferenza, sede, telefono e email pubblica dei punti ADI; nessuna deduzione su disponibilità individuale del servizio, PUA o ticket.

## Otto schede esistenti: patch pronta, non applicata al ramo

| Comuni | Punto ADI | Indirizzo | Telefono | Email |
|---|---|---|---|---|
| paullo, tribiano, pantigliate, peschiera-borromeo | Peschiera Borromeo | Via Matteotti 25, Peschiera Borromeo | 02 98118913 | adipeschiera@asst-melegnano-martesana.it |
| san-donato-milanese, san-giuliano-milanese | San Donato Milanese | Via Sergnano 2, San Donato Milanese | 02 98118122 | adisandonato@asst-melegnano-martesana.it |
| pioltello, segrate | Pioltello | Via S. Francesco 16, Pioltello | 02 98118305 | adipioltello@asst-melegnano-martesana.it |

Citazione breve dalla fonte: «PUNTI ADI E COMUNI AFFERENTI». Gli elenchi e recapiti sono riportati come dati fattuali.

## Altri dodici Comuni: anagrafica presente, scheda non presente

| Comuni | Punto ADI | Indirizzo | Telefono | Email |
|---|---|---|---|---|
| Melegnano, San Zenone al Lambro, Cerro al Lambro, Carpiano, Dresano, Colturano, Vizzolo Predabissi | Melegnano | Via VIII Giugno 69 | 02 98118609 | adimelegnano@asst-melegnano-martesana.it |
| Rodano, Vimodrone | Pioltello | Via S. Francesco 16 | 02 98118305 | adipioltello@asst-melegnano-martesana.it |
| Gorgonzola, Gessate, Bussero | Gorgonzola | Via Bellini 5 | 02 98054236 | adigorgonzola@asst-melegnano-martesana.it |

I 12 record ISTAT hanno flag scheda 0 su main. Non inserirli ora nell'indice: PR #471 occupa demo/index.ts e anagrafica. Mediglia, pur afferente al punto ADI Peschiera, esclusa da ogni modifica per vincolo del pilota.

## Controlli
- Nessuna delle 5 PR aperte prima dell'intervento tocca i file delle otto schede.
- Byte dei blob sorgente main verificati con git hash-object; git apply --check, applicazione e reverse-check su copia locale superati: 64 righe aggiunte / 0 rimosse, 8 file. Nessuna modifica applicativa remota finché il patch non viene applicato.
- Patch: docs/proposte/2026-12-31-chatgpt-lombardia-adi-milano.patch. Applicare da checkout autenticato, su ramo aggiornato, previa verifica assenza duplicati e conflitti; eseguire tutti i controlli previsti, CI, anteprima visuale.
- Rimozioni: nessuna. Classe prevista A.

## Lacune
Tutte le schede restano parziali: non verificati tutti servizi, associazioni, bonus, ticket. Ricerca Gmail 31/12 sul dominio ASST dal 15/11: trovata richiesta Mediglia inviata 17/11, nessuna risposta individuata con tale ricerca. Nessun sollecito/invio. Per i 12 Comuni da censire ricercare ufficio sociale, bonus, destinatario, ticket, associazioni e poi registrare correttamente la scheda; nessuna chiusura o pubblicazione ora.
