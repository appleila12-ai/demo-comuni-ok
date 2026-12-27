import type { ComuneConfig, PuntoSupporto } from "../types";

// Voci usate sia in "Punti di supporto" sia nei passi del percorso (stesse fonti della scheda).
const POLO_DISABILITA: PuntoSupporto = {
  icon: "accessibility-outline",
  title: "Polo cittadino per le disabilità (Comune di Genova)",
  subtitle: "Colloquio gratuito di informazione e orientamento su servizi, prestazioni e agevolazioni, per persone con disabilità e caregiver. Matitone, Via di Francia 1, 6° piano · Tel. 010 5577444 · polodisabilita@comune.genova.it",
  action: { type: "tel", value: "0105577444" },
};

const DISTRETTO_8: PuntoSupporto = {
  icon: "medkit-outline",
  title: "Distretto 8 Ponente (Municipio VII: Pegli, Prà, Voltri)",
  subtitle: "Via Camozzini 15, Voltri · URP tel. 010 849 9674 / 9677 (lun–ven 8:30–12:30) · urp.piazzaodicini@asl3.liguria.it. Sportello unico: servizi sanitari, invalidità civile e Legge 104",
  action: { type: "tel", value: "0108499674" },
};

const ASSISTENZA_DISABILI_ASL3: PuntoSupporto = {
  icon: "medkit-outline",
  title: "ASL3 · Assistenza disabili (anche per familiari e caregiver)",
  subtitle:
    "Servizio in ogni Distretto, rivolto anche a familiari e caregiver di persone con disabilità. Si accede direttamente o su segnalazione dei servizi del territorio. Distretto 8 (Voltri, Piazza Odicini 4): 010 849 7949, martedì e mercoledì 8–13 · Distretto 9 (Fiumara, Via Operai 80): 010 849 7350, martedì–venerdì 8–13 · Distretto 10 (Via Bonghi 6): 010 849 9466, lunedì–giovedì 8–13 · Distretto 11 (Via Assarotti 35): 010 849 6879, martedì, giovedì e venerdì 8–13 · Distretto 12 (Via Archimede 30A): 331 4666746, martedì, giovedì e venerdì 8–13 · Distretto 13 (Via Bainsizza 42, 4° piano): 010 849 6274, lunedì–venerdì 8–13. Pagina ASL3 del 06/05/2026",
  action: {
    type: "web",
    value: "https://www.asl3.liguria.it/azienda/dipartimenti/dipartimenti-direzione-sociosanitaria/cure-primarie/541-assistenza-disabili.html",
  },
};

const PUA_ASL3: PuntoSupporto = {
  icon: "medkit-outline",
  title: "ASL3 · Punto Unico di Accesso (PUA) e sportelli dei Distretti",
  subtitle: "Il PUA accoglie le richieste sociosanitarie (cure domiciliari, valutazioni, Dopo di Noi). Cerca il Distretto del tuo Municipio qui sotto. Centralino ASL3: 010 84911",
  action: { type: "tel", value: "01084911" },
};

// Versioni per il percorso: stessi dati della scheda, senza rimandi a "qui sotto".
const ASCOLTO_PERCORSO: PuntoSupporto = {
  icon: "people-outline",
  title: "Ascolto e orientamento sociale (Segretariato Sociale)",
  subtitle:
    "Un assistente sociale ascolta persone e famiglie, gratuito. Si chiama il servizio del proprio Municipio: telefono martedì 9:00–12:30 e giovedì 14:00–16:30, colloqui su prenotazione · Numero unico del Comune 010 1010",
  action: { type: "web", value: "https://www.comune.genova.it/servizi/salute-benessere-e-assistenza/servizio-di-ascolto-e-orientamento-sociale-segretariato" },
};

const PUA_PERCORSO: PuntoSupporto = {
  icon: "medkit-outline",
  title: "ASL3 · Punto Unico di Accesso (PUA)",
  subtitle:
    "Il PUA accoglie le richieste sociosanitarie (cure domiciliari, valutazioni, Dopo di Noi) · Centralino ASL3: 010 84911 · Lo sportello del tuo Distretto lo trovi in \"Aiuti e contatti\"",
  action: { type: "tel", value: "01084911" },
};

const ASL3_CENTRALINO: PuntoSupporto = {
  icon: "call-outline",
  title: "ASL3 Genovese · Centralino",
  subtitle: "Tel. 010 84911",
  action: { type: "tel", value: "01084911" },
};

// Aggiornamento 29/10/2026 — passi 1, 2 e 3 del percorso (fonti: messaggio INPS n. 2600 del 05/09/2025;
// pagina ASL3 "Invalidità e handicap" per i telefoni; avviso ASL3 del 22/06/2026 per la sede di Bolzaneto;
// pagina del Distretto 12 ASL3 aggiornata al 21/07/2026 per l'esenzione). Distretti 9, 11, 12 (telefoni Struppa) e 13: non ancora verificati, fonti discordanti.
const INPS_CERTIFICATO: PuntoSupporto = {
  icon: "document-text-outline",
  title: "Certificato medico introduttivo (INPS)",
  subtitle:
    "Il medico di famiglia o un altro medico abilitato compila e invia all'INPS il certificato medico introduttivo. A Genova la nuova procedura è in corso dal 30 settembre 2025: il certificato avvia la richiesta, senza una domanda separata",
  action: {
    type: "web",
    value:
      "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.certificato-medico-introduttivo---invalidit--civile.html",
  },
};

const MEDLEG_VOLTRI: PuntoSupporto = {
  icon: "call-outline",
  title: "Invalidità civile · Voltri (Distretto 8 Ponente)",
  subtitle:
    "Casa della Comunità, via Camozzini 15, 4° piano · Informazioni telefoniche lunedì 9–12 e venerdì 10–12 · Tel. 010 849 8751",
  action: { type: "tel", value: "0108498751" },
};

const MEDLEG_BOLZANETO: PuntoSupporto = {
  icon: "call-outline",
  title: "Invalidità civile · Bolzaneto (Distretto 10 Val Polcevera)",
  subtitle:
    "Casa della Comunità, via P. Pastorino 32, 3° piano (sede dal 23/06/2026) · Informazioni telefoniche lunedì 9–12 e venerdì 10–12 · Tel. 010 849 8931 / 8959 / 9629 / 8970 / 8935",
  action: { type: "tel", value: "0108498931" },
};

// Due pagine ASL3 attribuiscono questi telefoni a sedi diverse (Struppa / Distretto 13): si indica solo il servizio, senza sede.
const MEDLEG_INFO_TELEFONICHE: PuntoSupporto = {
  icon: "call-outline",
  title: "Invalidità civile · segreteria invalidi (ASL3)",
  subtitle:
    "Informazioni telefoniche lunedì 9–12 e venerdì 10–12 · Tel. 010 849 6618 / 5246",
  action: { type: "tel", value: "0108496618" },
};

const SOSPENSIONE_COMMISSIONI: PuntoSupporto = {
  icon: "alert-circle-outline",
  title: "Visite delle commissioni: controlla prima di andare",
  subtitle:
    "La pagina ufficiale dell'ASL3 «Invalidità e handicap» indica che le visite delle Commissioni Minorazioni Invalidi Civili sono sospese fino a nuove disposizioni. La sospensione risulta ancora indicata: prima di recarti a una visita, conferma con l'azienda ai telefoni qui sopra",
  action: {
    type: "web",
    value: "https://www.asl3.liguria.it/territorio/servizi/medicina-legale/465-invalidit%C3%A0-e-handicap.html",
  },
};

const ESENZIONE_D12: PuntoSupporto = {
  icon: "document-text-outline",
  title: "Esenzione ticket per invalidità dal 67% (Distretto 12 Valbisagno e Valtrebbia)",
  subtitle:
    "Servono: verbale INPS con le pagine dei nominativi della commissione, documento d'identità, tessera sanitaria e modulo di richiesta. La richiesta si invia per e-mail: l'indirizzo è sulla pagina del Distretto 12",
  action: {
    type: "web",
    value: "https://www.asl3.liguria.it/territorio/distretti/distretto-12-valbisagno-e-valtrebbia.html",
  },
};

// Comune di Genova (GE) — VERSIONE DIMOSTRATIVA (completata il 14 ottobre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Fonte: pagina del Comune "Servizio di ascolto e orientamento sociale (Segretariato Sociale Professionale)", aggiornata il 20/03/2026 e controllata il 14/10/2026.
// Sono riportati sedi, telefoni, email e orari scritti nella pagina.
// Aggiornamento 25/10/2026: numero unico 010 1010 (sito del Comune), Area Disabilità ricontrollata,
// inserimenti lavorativi (UCIL), PUA e sportelli dei Distretti ASL3 8-13 (pagine ASL3 dei distretti),
// servizi del Comune per la disabilità in bonus.ts, associazioni della provincia in associazioni.ts.
// Aggiornamento 26/10/2026: testo del trasporto sociale con Mobility Bus e trasporto lavorativo/riabilitativo (pagine del Comune del 19/08/2026).
export const genova: ComuneConfig = {
  slug: "genova",
  tipo: "comune",
  nome: "Comune di Genova",
  nomeBreve: "Genova",
  delEnte: "del Comune di Genova",
  soggetto: "Il Comune",
  provincia: "GE",
  regione: "Liguria",

  ente: "Servizi Sociali",
  responsabile: "",
  indirizzo: "",
  telefono: "010 1010",
  // Settore Servizi Sociali Territoriali: https://www.comune.genova.it/amministrazione/settore/settore-servizi-sociali-territoriali (pagina del 13/02/2026, consultata il 10/11/2026); telefono del settore non indicato nella pagina
  email: "servsociali@comune.genova.it",
  pec: "",
  orari: "Numero unico del Comune 010 1010, numero verde URP 800 085 324. Ascolto per telefono: martedì 9:00–12:30 e giovedì 14:00–16:30 (si prenota al telefono). Sportelli senza prenotazione: orari diversi per ogni sede",
  sitoWeb: "https://www.comune.genova.it/tutti-gli-argomenti/questioni-sociali",

  logo: null,

  theme: {
    warm: "#E6A07C",
    warmSoft: "#F8E4D8",
    warmDark: "#9A4A25",
    cream: "#F8F3EC",
  },

  puntiSupporto: [
    {
      icon: "people-outline",
      title: "Ascolto e orientamento sociale (Segretariato Sociale)",
      subtitle: "Un assistente sociale ascolta persone e famiglie in difficoltà, anche temporanea, ed è gratuito. Si chiama il servizio del proprio Municipio: telefono martedì 9:00–12:30 e giovedì 14:00–16:30, colloqui su prenotazione. Qui sotto trovi i recapiti dei 9 Municipi",
      action: { type: "web", value: "https://www.comune.genova.it/servizi/salute-benessere-e-assistenza/servizio-di-ascolto-e-orientamento-sociale-segretariato" },
    },
    POLO_DISABILITA,
    {
      icon: "home-outline",
      title: "Assistenza domiciliare DO.GE. · Requisiti di accesso",
      subtitle:
        "L’ISEE deve essere inferiore a 12.000 euro per accedere al servizio e al buono servizio. Dai 18 ai 64 anni serve il riconoscimento ai sensi dell’art. 3, comma 3, della Legge 104/1992 (sostegno intensivo), oppure il riconoscimento ai sensi del comma 1 (sostegno) insieme a un’invalidità civile superiore al 75%. Valgono anche i verbali rilasciati secondo la formulazione precedente della legge. Dai 65 anni si può accedere senza queste certificazioni.",
      action: { type: "web", value: "https://www.comune.genova.it/servizi/salute-benessere-e-assistenza/servizio-di-ascolto-e-orientamento-sociale-segretariato" },
    },
    {
      icon: "people-outline",
      title: "DO.GE. · Primo colloquio e orientamento sociale",
      subtitle:
        "Il primo passo è un appuntamento con il segretariato sociale del proprio Municipio. Per il colloquio, l’ISEE e le eventuali certificazioni sanitarie sono utili ma facoltativi. Con ISEE superiore a 12.000 euro puoi ricevere orientamento, chiedere una valutazione dei tuoi bisogni ed eventualmente essere affiancato da un assistente sociale per un progetto individuale.",
      action: { type: "web", value: "https://www.comune.genova.it/servizi/salute-benessere-e-assistenza/servizio-di-ascolto-e-orientamento-sociale-segretariato" },
    },
    {
      icon: "time-outline",
      title: "DO.GE. · I tempi di attivazione dipendono dal budget del Comune",
      subtitle:
        "Dopo il colloquio si valuta se avviare un affiancamento con un assistente sociale. Se previsto, l’affiancamento avviene di norma entro 60 giorni e può portare a un progetto individuale di assistenza domiciliare. Fonte: risposta del Comune di Genova, Area Disabilità, del 20/11/2026.",
    },
    {
      icon: "people-outline",
      title: "ATS 42 · Municipio I Centro Est",
      subtitle: "Via San Giorgio 1, int. 7 · Tel. 010 5574534 · senza prenotazione lun, mer, ven 9:00–11:00 · municipio1servizisociali@comune.genova.it",
      action: { type: "tel", value: "0105574534" },
    },
    {
      icon: "people-outline",
      title: "Municipio II Centro Ovest",
      subtitle: "Via San Pier d'Arena 34, 4° piano · Tel. 010 5578729 · senza prenotazione lun, mer, ven 9:00–11:00 · municipio2servizisociali@comune.genova.it",
      action: { type: "tel", value: "0105578729" },
    },
    {
      icon: "people-outline",
      title: "Municipio III Bassa Valbisagno",
      subtitle: "Piazza Manzoni 1, piano terra · Tel. 010 5579789 · senza prenotazione lun, mer, ven 9:00–11:00 · municipio3servizisociali@comune.genova.it",
      action: { type: "tel", value: "0105579789" },
    },
    {
      icon: "people-outline",
      title: "Municipio IV Media Valbisagno",
      subtitle: "Via Antonio Sertoli 11B · Tel. 010 5574400 · senza prenotazione lun, mer, ven 9:00–11:00 · municipio4servizisociali@comune.genova.it",
      action: { type: "tel", value: "0105574400" },
    },
    {
      icon: "people-outline",
      title: "Municipio V Valpolcevera",
      subtitle: "Passo Torbella 12 · Tel. 010 5575340 · senza prenotazione lun, mer, ven 9:00–11:00 · municipio5servsociali@comune.genova.it",
      action: { type: "tel", value: "0105575340" },
    },
    {
      icon: "people-outline",
      title: "Municipio VI Medio Ponente",
      subtitle: "Via Filippo Emanuele Bottino 9 (ex Manifattura Tabacchi) · Tel. 010 5578231 · senza prenotazione lun, mer, ven 9:00–11:00 · municipio6servizisociali@comune.genova.it",
      action: { type: "tel", value: "0105578231" },
    },
    {
      icon: "people-outline",
      title: "Municipio VII Ponente (Pegli, Prà, Voltri)",
      subtitle: "Pegli: via Teodoro Secondo di Monferrato 3r, tel. 010 6982866 (ven 9:00–11:00). Prà: via Sapello 4r, tel. 010 6970729 (mer 9:00–11:00). Voltri: piazza Gaggero 2, 1° piano, tel. 010 5578865 (lun 9:00–11:00). Email: municipio7servizisociali@comune.genova.it",
      action: { type: "tel", value: "0106982866" },
    },
    {
      icon: "people-outline",
      title: "Municipio VIII Medio Levante",
      subtitle: "Salita Superiore della Noce 39B · Tel. 010 8994400 · senza prenotazione lun, mer, ven 9:00–12:00 · municipio8servizisociali@comune.genova.it",
      action: { type: "tel", value: "0108994400" },
    },
    {
      icon: "people-outline",
      title: "Municipio IX Levante",
      subtitle: "Via Giovanni Maggio 6 · Tel. 010 5574360 · senza prenotazione lun, mer, ven 9:00–11:00 · municipio9servizisociali@comune.genova.it",
      action: { type: "tel", value: "0105574360" },
    },
    {
      icon: "briefcase-outline",
      title: "Inserimenti lavorativi (UCIL)",
      subtitle: "Percorsi di avvicinamento al lavoro per persone fragili, su segnalazione dei servizi sociali. Via Fiasella 3, 1° piano · Tel. 010 5578464 (lun–gio 8:00–18:00, ven 8:00–13:00) · ucil@comune.genova.it",
      action: { type: "tel", value: "0105578464" },
    },
    PUA_ASL3,
    ASSISTENZA_DISABILI_ASL3,
    DISTRETTO_8,
    {
      icon: "medkit-outline",
      title: "Distretto 9 Medio Ponente (Municipi II e VI)",
      subtitle: "Casa della Comunità Fiumara (Sampierdarena) · PUA tel. 010 849 7066 / 7045 (lun–ven 8:00–14:00). Casa della Comunità di Sestri Ponente: reception tel. 010 849 7991",
      action: { type: "tel", value: "0108497066" },
    },
    {
      icon: "medkit-outline",
      title: "Distretto 10 Valpolcevera (Municipio V)",
      subtitle: "Segreteria: Via Bonghi 6, Bolzaneto · Tel. 010 849 9439 / 9486 / 9463 (lun–ven 8:30–12:30) · segreteria.distrettoss10@asl3.liguria.it. Casa della Comunità Valpolcevera: Via Pastorino 32",
      action: { type: "tel", value: "0108499439" },
    },
    {
      icon: "medkit-outline",
      title: "Distretto 11 Centro (Municipi I e VIII)",
      subtitle: "Poliambulatorio Via Assarotti 35 · Sportello Unico Distrettuale tel. 010 849 6099 · Cure domiciliari tel. 010 849 4531 / 4547",
      action: { type: "tel", value: "0108496099" },
    },
    {
      icon: "medkit-outline",
      title: "Distretto 12 Valbisagno (Municipi III e IV)",
      subtitle: "Casa della Comunità Via Archimede 30A (San Fruttuoso) e Casa della Comunità Struppa · PUA tel. 010 849 4087 / 4918 · Cure domiciliari tel. 010 849 4831 / 4825",
      action: { type: "tel", value: "0108494087" },
    },
    {
      icon: "medkit-outline",
      title: "Distretto 13 Levante (Municipio IX)",
      subtitle: "Casa della Comunità di Quarto, Largo Cattanei 4 · PUA tel. 010 849 6431 · Cure domiciliari tel. 010 849 6738 (lun–ven 8:30–12:30) · sportellounicodistrettuale.distretto13@asl3.liguria.it",
      action: { type: "tel", value: "0108496431" },
    },
  ],

  // Passi di "Come ottenere il riconoscimento" (1 = medico, 2 = valutazione di base,
  // 3 = verbale, 4 = valutazione multidimensionale, 5 = Progetto di Vita).
  // Solo voci già presenti nella scheda, con fonte. Passo 1 e 3 senza voci: nessun recapito verificato.
  percorsoTerritorio: {
    1: [INPS_CERTIFICATO],
    2: [MEDLEG_VOLTRI, MEDLEG_BOLZANETO, MEDLEG_INFO_TELEFONICHE, SOSPENSIONE_COMMISSIONI, POLO_DISABILITA, ASL3_CENTRALINO],
    3: [ESENZIONE_D12],
    4: [ASCOLTO_PERCORSO, POLO_DISABILITA, PUA_PERCORSO],
    5: [POLO_DISABILITA, ASCOLTO_PERCORSO],
  },

  trasporto:
    "Il Comune di Genova ha il Mobility Bus per il tempo libero (prenotazioni AMT: numero verde 800 085 302) e il trasporto per andare al lavoro o in riabilitazione: i requisiti e come chiederli sono nella sezione Bonus. Per informazioni: U.O. Area Disabilità, tel. 010 5577444, polodisabilita@comune.genova.it. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie) e alle associazioni che trovi nella sezione Associazioni.",

  esenzioneTicket: {
    label: "ASL3 Genovese · Esenzioni ticket",
    url: "https://www.asl3.liguria.it",
  },

  daVerificare: true,
  dimostrativo: true,
};
