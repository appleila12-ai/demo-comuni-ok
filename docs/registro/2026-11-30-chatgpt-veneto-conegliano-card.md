# Conegliano — correzione voucher prima infanzia e recapiti dei Servizi Sociali

- Data: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423
- Classe prevista: A (dati di una scheda comunale)
- Stato: modifica applicativa verificata sul ramo; scheda ancora parziale.

## Cosa è cambiato

| Archivio | Voce (id / slug / nome) | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| Scheda Comune | `conegliano` — `frontend/src/config/comuni/demo/conegliano.ts` | Modifica del titolo e del testo della card voucher; correzione telefono e orari Servizi Sociali | https://www.comune.conegliano.tv.it/myportal/C_C957/api/content/download?id=69ca4fcdf00987008b10c9e6 | 30/11/2026 | Verificato su avviso capofila prot. 17017 del 30/03/2026 |

### Dati riportati nella card storica (non attiva)

- La misura è il voucher **anno 2025**, per servizi educativi 0–3 anni frequentati dal 01/09/2025 al 31/08/2026 per almeno due mesi, anche non consecutivi.
- Contributo da 900 a 1.500 euro per minore, in base all'applicazione delle scale di equivalenza DGR 1054/2025 all'ISEE minorenni.
- ISEE ordinario/corrente massimo 22.000 euro; valore ricalcolato dell'ISEE minorenni massimo 15.000 euro.
- Domande online dal 01/04/2026 al 15/05/2026: termine scaduto.
- Il budget di 138.649 euro è assegnato all'intero ATS VEN_07, non al solo Comune di Conegliano.

### Servizi Sociali

L'avviso conferma:
- telefono 0438 413447 e 0438 413210;
- orari lunedì–venerdì 9:00–13:00, lunedì e giovedì anche 15:00–17:00;
- email `servizisociali@comune.conegliano.tv.it`.

Il campo telefono, gli orari e il primo punto di supporto sono stati allineati. L'azione telefonica continua a usare 0438 413210.

## Rimozioni

Nessuna.

## Controlli

- Commit applicativo: https://github.com/appleila12-ai/demo-comuni-ok/commit/4544e65cee6e4dca2c7299b22c247eb693b61b2b
- La patch è stata riletta sul ramo e confrontata con il contenuto precedente: le sole differenze applicative riguardano i commenti di verifica, il recapito/orario dei Servizi Sociali e la card voucher.
- GitHub Actions sul commit applicativo: da verificare dopo il push; non dichiarato come superato in questo registro.
- Netlify preview del nuovo commit: da verificare; nessuna verifica visiva UI #270 dichiarata.
- I comandi Node locali non sono eseguibili nell'ambiente senza checkout; il precedente errore osservato è `MODULE_NOT_FOUND: /frontend/scripts/controlla-dati.js`. Non sono stati aggirati i controlli.

## Cosa manca

1. **Conegliano — destinatario «Scrivi al tuo Comune»:** verificare l'indirizzo generico dell'ente e la sua fonte prima di aggiungerlo in `destinatari.ts`; file condiviso da non modificare in questo intervento.
2. **Conegliano — misure comunali/Ambito 2026:** reperire l'avviso operativo locale DGR 1266/2026; la quota ATS non è un importo individuale né prova di un bando aperto.
3. **Conegliano — ticket:** la procedura ULSS 2 C01/C02 e L01–L04 è documentata in registri separati; non equivale alla verifica di tutte le possibili esenzioni.
4. **Conegliano — associazioni:** verificare l'elenco istituzionale, includendo realtà di volontariato, sportive e ricreative, prima di dichiarare la scheda pronta.
5. **UI #270:** aprire la pagina comunale nella preview Netlify e verificare a vista l'avviso accessibile per schede non complete.

La richiesta ai Servizi Sociali di Conegliano del 06/11/2026 risulta già inviata e senza risposta nel checkpoint Gmail del 30/11; non è stato inviato alcun nuovo messaggio. Lo stato di richiesta non rende completa la scheda.

## Stato finale del Comune

Conegliano resta **parziale**. La correzione di questa card e dei recapiti non certifica i cinque campi obbligatori. Nessun Comune completato con questo intervento. Nessuna email inviata, nessuna pubblicazione, nessun merge o deploy manuale.


## Esito controlli successivo — 30/11/2026

- GitHub Actions run **#599** sul commit head `babe67ee90210c2bc47e51dc105ec125fe4bfa15`: **success**.
- Netlify Deploy Preview del commit applicativo `4544e65cee6e4dca2c7299b22c247eb693b61b2b`: **ready**, deploy `6b0cd9b4b4654e9a3813c36f`.
- Netlify Deploy Preview del commit head `babe67ee90210c2bc47e51dc105ec125fe4bfa15`: **ready**, deploy `6b0cd9dbc0995a029cd9ad97`; alias `https://deploy-preview-423--tutelappcomuni.netlify.app`.
- Il tentativo di aprire `/conegliano` nella preview restituisce «URL non accessibile a questo strumento»: l'avviso visibile UI #270 non è stato verificato a vista.
- Il container non contiene il checkout (`pwd=/`, file `frontend/scripts/controlla-dati.js` assente); i controlli Node locali non sono stati eseguiti. GitHub Actions resta l'esito CI disponibile.
