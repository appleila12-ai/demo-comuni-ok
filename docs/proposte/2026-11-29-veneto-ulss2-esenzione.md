# Proposta dati: esenzione ticket per invalidità civile — ULSS 2

- Data verifica: 29/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-27-chatgpt-veneto-lotto-chiusura` / #417
- Classe prevista: A (testi informativi nelle schede comunali); proposta documentale, non ancora applicata.

## Fonte primaria

- ULSS 2 Marca trevigiana, [Richiedere l'esenzione per invalidità civile](https://www.aulss2.veneto.it/Richiedere-lesenzione-per-invalidit-civile), ultimo aggiornamento indicato dalla pagina: 03/02/2026; consultata il 29/11/2026.
- La pagina precisa che la procedura riguarda l'invalidità civile riconosciuta al 100% e distingue i codici C01 (senza indennità di accompagnamento) e C02 (con indennità di accompagnamento).
- Per chiedere la Tessera Sanitaria Regionale con esenzione: online con SPID o CIE, allegando il verbale della commissione medico-legale; in alternativa, presso gli sportelli amministrativi distrettuali, portando il verbale.
- L'esenzione viene applicata alla prestazione se il medico prescrittore indica il codice nell'impegnativa; non può essere aggiunto dopo l'emissione.

Fonti territoriali di supporto:
- [Sportelli amministrativi del Distretto Pieve di Soligo](https://www.aulss2.veneto.it/Sportelli-Amministrativi-di-Distretto-Pieve-di-Soligo), consultata il 29/11/2026: la pagina elenca gli sportelli di Conegliano e Vittorio Veneto.
- [Continuità assistenziale di Conegliano](https://www.aulss2.veneto.it/Continuit-Assistenziale-Conegliano), consultata il 29/11/2026: elenca Conegliano, Susegana e altri Comuni afferenti al servizio di Conegliano. Questo supporta il riferimento territoriale ULSS 2 per Susegana, ma non certifica da solo uno specifico sportello per l'esenzione ticket.

## Proposta chirurgica

Nei file:
- `frontend/src/config/comuni/demo/conegliano.ts`
- `frontend/src/config/comuni/demo/vittorio-veneto.ts`

Rendere più preciso il riquadro `puntiSupporto` già collegato alla pagina ULSS 2 sull'invalidità civile, usando titolo e testo seguenti; mantenere l'azione web sulla fonte primaria:

**Titolo**
`ULSS 2 · Esenzione per invalidità civile al 100%`

**Testo**
`Per invalidità civile riconosciuta al 100%: codice C01 senza indennità di accompagnamento, C02 con indennità. L’esenzione riguarda prestazioni specialistiche ambulatoriali e assistenza farmaceutica. Puoi chiedere la Tessera Sanitaria Regionale con esenzione online con SPID o CIE, allegando il verbale della commissione medico-legale, oppure agli sportelli amministrativi distrettuali. Il medico deve indicare il codice sull’impegnativa: non si può aggiungere dopo l’emissione.`

Non estendere questa informazione ad altre percentuali o condizioni non indicate dalla fonte. Conservare separatamente il collegamento già presente per l'esenzione per patologia e quello per invalidità/infortunio sul lavoro.

## Susegana

Susegana è ancora solo anagrafica nella scheda pubblica: non aggiungere una scheda comunale né dichiararla completa in questo intervento. La fonte ULSS 2 è riutilizzabile quando si costruirà la scheda, dopo aver verificato gli altri quattro campi obbligatori e l'avviso visibile previsto dalla issue #270.

## Limiti della verifica

La ricerca ha restituito il testo delle pagine ufficiali ULSS 2. Il tentativo di apertura diretta delle tre pagine il 29/11/2026 ha restituito HTTP 403 nell'ambiente di consultazione; non sono stati verificati moduli scaricabili o ulteriori recapiti oltre a quelli riportati nelle pagine indicizzate. Nessuna email inviata.
