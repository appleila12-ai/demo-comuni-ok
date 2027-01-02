# Friuli Centrale — contributo caregiver 2026–2027 (proposta per applicazione chirurgica)
Data verifica: 02/01/2027 · Responsabile: ChatGPT · Base main: 19aa6bc22edd8f8693a1b5d65217e410e2ef4c91 · stato: VERIFICATO, non integrato.
 
## Modifica da applicare
File vivo: `frontend/src/lib/bonus.ts`. Dopo la voce `fvg-contributo-caregiver-familiari`, inserire l'oggetto sotto e sostituire esclusivamente la nota della voce regionale con:
```ts
    nota: "Pagina della Regione aggiornata il 16/11/2026. Per le date e la disponibilità dei fondi, consulta il bando del tuo Ambito o il Servizio sociale del tuo Comune. Per l’Ambito Friuli Centrale (Comune di Udine, ente gestore), il bando è stato pubblicato: domande dall’11 dicembre 2026 all’8 febbraio 2027 inclusi (determina 1891 del 09/12/2026; vedi la scheda locale).",
```
```ts
  {
    id: "friuli-centrale-caregiver-2026-2027",
    regione: "Friuli-Venezia Giulia",
    comuni: ["campoformido", "martignacco", "pagnacco", "pasian-di-prato", "pavia-di-udine", "pozzuolo-del-friuli", "pradamano", "tavagnacco", "udine"],
    titolo: "Ambito Friuli Centrale: contributo ai caregiver familiari 2026–2027",
    perChi:
      "Caregiver residenti in Friuli-Venezia Giulia che assistono a casa il coniuge, partner di unione civile, convivente di fatto, familiare o affine entro il secondo grado (familiare entro il terzo grado solo nei casi dell’art. 33, comma 3, della legge 104/1992). ISEE del nucleo del caregiver non superiore a 30.000 euro, valido al momento della domanda. La persona assistita deve essere consenziente e residente in uno dei nove Comuni dell’Ambito; deve inoltre avere almeno una di queste condizioni: non autosufficienza (almeno profilo C Val.Graf.FVG o equivalente), riconoscimento di gravità della legge 104, articolo 3, comma 3, oppure indennità di accompagnamento. Un solo caregiver per una sola persona assistita; escluso chi ha già ricevuto il contributo nei bandi precedenti.",
    cosa:
      "300 euro al mese, per un massimo di 12 mesi, secondo un progetto personalizzato. Il contributo viene pagato mensilmente dopo il mese di riferimento, non richiede rendicontazione e concorre al calcolo dell’ISEE. La concessione dipende dalla graduatoria e dalle risorse disponibili.",
    stato: "aperto",
    scade: "2027-02-08",
    quando: "Domande dall’11 dicembre 2026 all’8 febbraio 2027 inclusi; le domande prima o dopo questo periodo non saranno considerate.",
    comeSiChiede:
      "Online sul sito del Comune di Udine, con SPID, CNS abilitata o CIE; allegare i verbali di accompagnamento e/o legge 104, articolo 3, comma 3, secondo il bando. Se non è possibile compilare online, scaricare il modello e consegnarlo con documento d’identità valido e documentazione prevista al Protocollo del Comune di Udine, via Lionello 1: lun–ven 8:45–12:15, lun e gio anche 15:15–16:45. Per informazioni: assistente sociale di riferimento oppure 0432 1273511 / 0432 1273540, mar e gio 9–12.",
    fonte: {
      label: "Comune di Udine · Determina 1891 del 09/12/2026, Allegato A – Bando caregiver familiari 2026–2027",
      url: "https://www.comune.udine.it/Amministrazione/Documenti-e-dati/Modulistica/Bando-per-la-concessione-di-risorse-destinate-al-ruolo-di-cura-e-assistenza-del-Caregiver-familiare-2026-2027",
    },
    verificatoIl: "02/01/2027",
    nota: "È una misura dell’Ambito, non un nuovo contributo nazionale. La graduatoria considera disabilità gravissima, progetti di rientro a domicilio, carico assistenziale, ISEE e situazione rispetto al FAP. Se il requisito è il profilo di non autosufficienza e non hai i verbali indicati, chiedi all’Ambito quale documento allegare.",
  },
```

## Verifica delle fonti
- Comune di Udine, determina 1891 del 09/12/2026 e Allegato A, pubblicati 10/12/2026: https://www.comune.udine.it/Amministrazione/Documenti-e-dati/Modulistica/Bando-per-la-concessione-di-risorse-destinate-al-ruolo-di-cura-e-assistenza-del-Caregiver-familiare-2026-2027
- Allegato A (7 pagine), fonte primaria: https://www.comune.udine.it/ocmultibinary/download/20707/412425/1/6fe325e5326157558d5500af3f06da92.pdf/file/Allegato%2BA%2529%2Bbando%2BDad%2B1891%2Bdel%2B09%2Bdicembre%2B.pdf — p.1 «dall’ 11 dicembre 2026 al 08 febbraio 2027 inclusi», p.2 «inferiore o uguale a 30.000,00 euro», p.3 «€ 300,00 mensili», pp.4–6 graduatoria, p.7 domanda e recapiti. Tutti letti 02/01/2027.
- Avviso 11/12/2026: https://www.comune.udine.it/Novita/Avvisi/Bando-Caregiver-Familiari-al-via-le-domande-per-il-contributo-economico2 — conferma apertura, termine e importo. DISCORDANTE: nella sezione domanda riporta ancora 11 luglio 2025, mentre l'Allegato A p.7 indica 11/12/2026; prevale il bando. Recapito generale avviso 0432 1273507; nel testo proposto usati i recapiti informativi dell'Allegato A. La pagina web menziona anche condizioni di cittadinanza/soggiorno non elencate nell'Allegato A: non aggiungere requisiti al bando senza conferma dal SSC.
- Regione FVG (fonte della misura regionale già presente): https://www.regione.fvg.it/rafvg/cms/RAFVG/salute-sociale/interventi-socio-sanitari/FOGLIA23/; la vecchia nota riportava correttamente la risposta del 09/12/2026 al tempo della verifica (registro `claude-2026-12-15-asl-vco-udine-caregiver.md`), ora superata dalla pubblicazione dell'atto. Lasciare inalterata la data di controllo della fonte regionale fino a nuova lettura.
- Anagrafica ISTAT su main: tutti i nove slug validi; 8 solo anagrafica e Udine con scheda. Nessun Comune dichiarato completo.

## Controlli e prossimo passo
Patch proposta nel ramo, non applicata all'app: 119 ID di archivio letti, simulazione testuale 120 ID, nessuna rimozione o duplicazione. I controlli Node/CI/anteprima non sono stati eseguiti. Applicare solo dopo nuovo confronto main, aggiornare registro, eseguire i tre controlli Node, aprire PR in bozza quando liberato uno slot (attualmente #480 e #365), verificare il caso Udine e un Comune solo anagrafica. Non pubblicare senza autorizzazione. L'orario di chiusura dell'8 febbraio non è specificato. Non è confermata la documentazione alternativa per profilo C senza verbali, né la reale disponibilità dei fondi residui: rinviare all'ufficio. Non presentare il bando come cumulabile con quello regionale.
