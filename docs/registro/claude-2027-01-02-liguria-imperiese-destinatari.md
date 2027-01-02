# Liguria, Imperiese: indirizzi per «Scrivi al tuo Comune» (5 Comuni)

- Data: 02/01/2027
- Autore: Claude
- Ramo / PR: dati/2027-01-01-claude-liguria-destinatari / (bozza)
- Classe (da `--classifica origin/main`): A

## Cosa è cambiato

| Archivio | Voce | Azione | Fonte (URL) | Data controllo | Stato verifica |
|---|---|---|---|---|---|
| destinatari.ts | badalucco | aggiunta (info@, ordinaria) | https://www.comune.badalucco.im.it/Uffici?IDUfficio=24235 | 02/01/2027 | verificato (scheda URP e Protocollo) |
| destinatari.ts | castellaro | aggiunta (info@, ordinaria) | https://www.comune.castellaro.im.it/Uffici?IDUfficio=27839 | 02/01/2027 | verificato (scheda URP) |
| destinatari.ts | ceriana | aggiunta (info@, ordinaria) | https://www.comune.ceriana.im.it/it-it/home | 02/01/2027 | verificato (sezione Contatti) |
| destinatari.ts | ospedaletti | aggiunta (PEC) | https://www.comune.ospedaletti.im.it | 02/01/2027 | verificato (sezione Contatti) |
| destinatari.ts | triora | aggiunta (URP e Protocollo, ordinaria) | https://www.comune.triora.im.it/Uffici?IDUfficio=22008 | 02/01/2027 | verificato (scheda URP e Protocollo) |

## Rimozioni

nessuna

## Controlli

- `controlla-dati.js` (completo): zero errori; Comuni senza indirizzo in coda da 20 a 15
- `controlla-dati.js --confronta origin/main`: zero errori; destinatari 352 → 357 (5 aggiunte, 0 tolte)
- Controllo su GitHub: in attesa della PR
- Anteprima Netlify: in attesa della PR

## Cosa manca

Non inseriti perché l'indirizzo compare solo nel modulo «Segnala disservizio» del sito, non tra i contatti né in una scheda ufficio: un dato dubbio non entra nell'app.

1. bajardo · indirizzo trovato solo nel modulo di segnalazione · sito del Comune, sezione Contatti (vuota) · URP / Segreteria del Comune, tel. 0184 673054
2. molini-di-triora · idem · scheda URP e Protocollo sul sito del Comune · URP del Comune
3. montalto-carpasio · idem · scheda URP e Protocollo · URP del Comune
4. santo-stefano-al-mare · idem · scheda URP e Protocollo · URP del Comune
5. taggia · idem · scheda «Sportello Ascolto - URP» · URP del Comune
6. pompeiana, riva-ligure · il sito non si è potuto leggere (robots.txt non raggiungibile) · riprovare; in alternativa IndicePA · URP del Comune
7. Altri Comuni della coda: garbagnate-milanese, san-giuliano-milanese (MI), grugliasco (TO), modugno, mola-di-bari (BA): di ChatGPT, non toccati. portovenere (SP), san-felice-circeo (LT), sarno (SA): non ancora cercati.

## Mail da inviare (bozze)

Nessuna bozza preparata in questo giro.
