# Veneto — DGR 1421/2026: contributo famiglie numerose in cinque ATS

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Classe prevista: B — proposta documentale; nessuna modifica applicativa.
- Fonte primaria: DGR Veneto n. 1421 del 26/11/2026, BUR n. 169 del 27/11/2026.
- Ambiti: VEN_09, VEN_26, VEN_06, VEN_12, VEN_08.

## Cosa è cambiato

| Archivio | Voce | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| documentazione regionale | DGR 1421/2026 | nuova proposta e registro; nessuna card in app | https://bur.regione.veneto.it/BurvServices/Pubblica/DettaglioDgr.aspx?id=597705 | 30/11/2026 | atto e allegati ufficiali verificati |
| documentazione regionale | Allegato B DGR 1421/2026 | registrate quote e importi per i cinque ATS | https://burv-be.regione.veneto.it/api/PublicAtti/597705/DownloadAttachmentAtto/Dgr_1421_26_AllegatoB.pdf | 30/11/2026 | verificato |

## Risultato

DGR 1421/2026: contributo forfettario di 500 euro per nucleo familiare con parto trigemellare o almeno quattro figli, ISEE non superiore a 40.000 euro, residente in uno dei cinque ATS individuati. Spese ammesse: trasporto pubblico/scolastico, mensa, doposcuola, testi scolastici e universitari, iscrizione ad associazioni o società sportive dilettantistiche. La graduatoria segue i criteri dell'art. 13 delle Linee di indirizzo DGR 1266/2026; il contributo non è cumulabile con contributi economici riconosciuti per il 2026 ai sensi della DGR 1266 e viene assegnato fino a esaurimento delle risorse.

Quote:
- VEN_09 Treviso: 50 quote, 25.000 euro;
- VEN_26 Verona: 40 quote, 20.000 euro;
- VEN_06 Vicenza: 38 quote, 19.000 euro;
- VEN_12 Venezia: 42 quote, 21.000 euro;
- VEN_08 Asolo: 30 quote, 15.000 euro.

La quota assegnata all'ATS non è un importo individuale. La DGR 1421 deroga alla DGR 1266 solo su soglia ISEE, importo e vincoli di erogazione; restano fermi gli altri criteri di accesso e priorità dell'art. 13. Per i nuclei con almeno quattro figli, la DGR 1266 prevede anche punteggi per la presenza di un figlio con handicap grave ex art. 3, c. 3, L. 104/1992 e per patologia cronica certificata dal SSR con esenzione ticket: si tratta di criteri di graduatoria, non di requisiti che garantiscono il contributo.

La ricerca del 30/11/2026 sui siti dei cinque Comuni capofila non ha individuato un avviso locale con domanda, documenti e scadenza. La misura resta documentata in proposta, **non pubblicabile come bonus attivo** finché l'ATS non pubblica la procedura.

Proposta completa:
`docs/proposte/2026-11-30-chatgpt-veneto-dgr1421-famiglie-numerose.md`.

## Rimozioni

Nessuna.

## Controlli

- Nessun file applicativo modificato.
- `bonus.ts` non toccato: è coinvolto nella PR aperta #427.
- GitHub Actions e Netlify: da verificare sul nuovo commit documentale.
- Nessuna anteprima visiva richiesta per la sola documentazione; la verifica UI #270 delle schede comunali resta separata.

## Cosa manca

1. Avvisi operativi dei cinque ATS, con termini, moduli, documenti e canali di domanda.
2. Elenchi ufficiali aggiornati dei Comuni appartenenti a ciascun ATS, per attribuire correttamente la misura.
3. Eventuali graduatorie o atti di assegnazione e aggiornamenti sull'esaurimento delle quote.
4. Nessuna modifica a `bonus.ts` finché il file è occupato dalla PR #427 e finché non esiste la procedura locale.

## Conteggio reale

- Comuni completati grazie a questa ricerca: 0.
- Comuni parziali/completi modificati da questa ricerca: 0.
- Nuova misura regionale documentata in proposta: 1.
- Email inviate: 0.
- Pubblicazioni o merge: 0.


## Aggiornamento controlli — 30/11/2026

- GitHub Actions run #670 sul commit `3775fe9f880deff0b6769a0af8f58558584fcc1a`: **success**. Il job ha completato il rapporto dati e il confronto con il ramo di destinazione. In questo run non compare un passaggio separato `--classifica`; non lo considero eseguito.
- Netlify deploy preview `6b0dd9e17c1c47c2d94b1b18` del commit documentale: annullato per `Canceled build due to no content change`. Il preview applicativo precedente `6b0dd8612b3c9b342a369183` sul commit `c5fa51d` resta `ready`.
- Il browser non apre né la home né la pagina `/treviso`: verifica visiva non eseguita. La sola documentazione DGR 1421 non modifica il bundle applicativo.
