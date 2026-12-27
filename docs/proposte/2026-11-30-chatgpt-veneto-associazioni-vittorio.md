# Proposta di integrazione — associazioni di Vittorio Veneto

- Data verifica: 30/11/2026
- Autore: ChatGPT
- Ramo / PR: `dati/2026-11-29-chatgpt-veneto-misure-vittorio` / #423 (draft)
- Comune: Vittorio Veneto (TV)
- Stato: tre associazioni presenti nell'Albo comunale aggiornato al 01/11/2026 e verificate sui rispettivi siti; proposta non ancora applicata.
- File previsto: `frontend/src/lib/associazioni.ts` (archivio grande; integrazione chirurgica da eseguire in ambiente con patch parziale).

## Fonti e verifiche

### Albo comunale

Il Comune pubblica l'«Albo comunale dell'associazionismo e del volontariato» e collega un PDF «Elenco Iscritti al 01/11/2026»:
https://www.comune.vittorio-veneto.tv.it/home/amministrazione/documenti/Documento-51.html

PDF:
https://www.comune.vittorio-veneto.tv.it/dam/jcr%3A01e523f3-d844-4d1c-9196-89a40351a148/elenco%20al%2001_11_26.pdf

Consultati il 30/11/2026. L'elenco include ANFFAS Sinistra Piave, CAI Sezione di Vittorio Veneto e Pro Loco Vittorio Veneto.

### 1. Anffas Sinistra Piave APS

Sito ufficiale:
https://www.anffassinistrapiave.org/

La pagina descrive l'associazione come realtà di familiari di persone con disabilità intellettiva e/o relazionale; riporta progetti di autonomia, attività sportive inclusive (Basket.In e Touch Rugby), iniziative e contatti. La pagina contatti/home indica:
- sede: Via San Gottardo 91, 31029 Vittorio Veneto (TV);
- telefono: 375 6951070;
- cellulare: 345 7391160;
- email: info@anffassinistrapiave.org.

Pagina istituzionale Anffas Veneto che conferma la sede locale:
https://www.anffasveneto.org/associazioni/treviso/index.html

Consultate il 30/11/2026. Per l'app si usano i recapiti attuali del sito dell'associazione, non i numeri meno recenti presenti in elenchi storici.

### 2. CAI — Sezione di Vittorio Veneto APS

Sito ufficiale:
https://www.caivv.it/

La pagina descrive la sezione come associazione di promozione sociale, con escursioni, attività sociali, corsi di alpinismo, sci, speleologia ed educazione ambientale. La pagina tesseramento 2026 conferma:
- sede: Via della Seta 25, 31029 Vittorio Veneto (TV);
- telefono: 0438 500799;
- email: info@caivv.it.

Pagine consultate il 30/11/2026:
- https://www.caivv.it/
- https://www.caivv.it/tesseramento/

La proposta lo colloca nella categoria sport per le attività outdoor; non afferma che le attività siano adattate o accessibili a ogni tipo di disabilità.

### 3. Pro Loco Vittorio Veneto

Sito ufficiale:
https://www.prolocovittorioveneto.it/

La pagina storica descrive l'organizzazione di manifestazioni culturali, artistiche e teatrali, feste, escursioni e iniziative per la vita cittadina. La pagina contatti conferma:
- sede: Viale della Vittoria 110, 31029 Vittorio Veneto (TV);
- email: info@prolocovittorioveneto.it.

Pagine consultate il 30/11/2026:
- https://www.prolocovittorioveneto.it/storia
- https://www.prolocovittorioveneto.it/contatti

La voce è proposta come realtà culturale e ricreativa locale; non è presentata come servizio sociale o sanitario.

## Patch proposta

Inserire il blocco seguente nella sezione `PER_PROVINCIA` di `associazioni.ts`, senza riscrivere il file. La provincia TV renderà le associazioni visibili nei Comuni della provincia; `comuni` le identifica inoltre come realtà di casa a Vittorio Veneto e ne favorisce l'ordinamento locale.

```ts
PER_PROVINCIA["TV"] = PER_PROVINCIA["TV"] ?? { volontariato: [], sport: [] };
PER_PROVINCIA["TV"].volontariato.unshift(
  {
    nome: "Anffas Sinistra Piave APS",
    cosa: "Associazione di familiari di persone con disabilità intellettiva e/o relazionale. Promuove autonomia, inclusione e attività sportive inclusive, tra cui Basket.In e Touch Rugby.",
    dove: "Via San Gottardo 91, 31029 Vittorio Veneto (TV)",
    telefono: "375 6951070 / 345 7391160",
    email: "info@anffassinistrapiave.org",
    sito: "https://www.anffassinistrapiave.org/",
    comuni: ["vittorio-veneto"],
  },
  {
    nome: "Pro Loco Vittorio Veneto",
    cosa: "Associazione locale che organizza manifestazioni culturali, artistiche e ricreative, feste, escursioni e iniziative per la vita cittadina.",
    dove: "Viale della Vittoria 110, 31029 Vittorio Veneto (TV)",
    email: "info@prolocovittorioveneto.it",
    sito: "https://www.prolocovittorioveneto.it/",
    comuni: ["vittorio-veneto"],
  },
);
PER_PROVINCIA["TV"].sport.push({
  nome: "CAI — Sezione di Vittorio Veneto APS",
  cosa: "Associazione di promozione sociale che organizza escursioni, attività sociali, corsi di alpinismo, sci e speleologia ed educazione ambientale.",
  dove: "Via della Seta 25, 31029 Vittorio Veneto (TV)",
  telefono: "0438 500799",
  email: "info@caivv.it",
  sito: "https://www.caivv.it/",
  comuni: ["vittorio-veneto"],
});
```

## Limiti

- La proposta non modifica ancora `associazioni.ts`: il connettore disponibile crea o sostituisce file interi e non è sicuro usarlo per una patch chirurgica su questo archivio.
- Non sono stati verificati uno per uno tutti gli iscritti dell'Albo comunale: la selezione sopra è limitata a tre realtà con recapiti e attività confermati anche sui rispettivi siti.
- Non si attribuiscono a CAI o Pro Loco servizi specifici per persone con disabilità.
- Nessun logo: non è stata acquisita un'autorizzazione specifica all'uso.
- Nessuna email inviata.

## Stato della scheda e conteggio

Vittorio Veneto resta **parziale** ai sensi della issue #270. Questa proposta integra la rete associativa ma non completa i cinque requisiti della scheda né verifica l'avviso UI. Nessun Comune completato da questo intervento.
