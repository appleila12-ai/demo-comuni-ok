# Avviso informazioni territoriali — 24/12/2026

Responsabile: ChatGPT. Ambito: UI trasversale autorizzata dalla fondatrice il 24/12/2026; classe B.
Riferimenti: https://github.com/appleila12-ai/demo-comuni-ok/issues/270 e https://github.com/appleila12-ai/demo-comuni-ok/issues/267 (letti 24/12/2026).

## Intervento
- Layout condiviso: avviso separato dalla versione dimostrativa, in Home, Aiuti e contatti, Bonus, Salute, Associazioni, Diritti e Hub. Per soloElenco e daVerificare il testo indica espressamente la raccolta in corso; negli altri casi avverte prudentemente che la copertura può essere incompleta.
- Elenco Comuni: stato rosso solo anagrafica, giallo per scheda dedicata. L'elenco storico completezza-comuni.json non è prova di audit dei cinque requisiti; sospesa l'etichetta verde fino a un registro di verifiche documentate.
- Nessun dato, diritto, bonus, contatto, file protetto o impostazione di pubblicazione modificato. Home index.tsx non toccata perché interessata dalla PR #365. Non modifica il significato di dimostrativo.

## Controlli
- Controllo statico: modifica circoscritta a _layout.tsx e comuni.tsx. CI e anteprima Netlify da verificare sulla PR; nessun esito locale dichiarato.
- Prova a vista richiesta: Comune solo anagrafica; Finale Ligure (parziale); Comune con scheda non marcato daVerificare; scelta Comune; Home, territorio e bonus; schermo piccolo/tastiera e ingrandimento testo. Controllare che ricerca, navigazione e dati restino funzionanti.
- Nessuna rimozione.

## Cosa manca
- Certificazione di completezza per i cinque requisiti della issue #270, inclusi casi richiesta inviata ma nessuna risposta; il giallo è prudenziale, non una certificazione che ogni scheda sia parziale.
- Verificare anteprima a vista prima dell'unione, attendere «pubblica» esplicito. Riprendere le ricerche indipendenti per Comuni e bonus dai checkpoint condivisi.

## Verifica e riallineamento del 27/12/2026
- Anteprima del commit `aba89bca`: verificata nel browser desktop. Conselve (solo anagrafica) risulta «Pochi dati», con avviso di raccolta in corso; Finale Ligure (parziale) risulta «Informazioni da verificare», con avviso anche su Aiuti e contatti e Bonus, che restano consultabili; Sarzana (aderente, non marcata daVerificare) ha avviso prudenziale separato dall'adesione. Scelta Comune, navigazione ed etichette accessibili funzionanti. Nessuna certificazione di completezza.
- Ramo riallineato a `main` (`decd7e3`): controlli locali superati, classe B, nessuna variazione degli archivi (119 bonus, 438 schede, 352 destinatari, 286 associazioni), zero errori strutturali.
- Restano CI, verifica della nuova anteprima e collaudo con schermo piccolo / ingrandimento testo; nessuna pubblicazione automatica.
