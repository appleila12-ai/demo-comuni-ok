// Esenzione ticket per patologia: schede costruite SOLO dalle risposte scritte degli URP delle ASL
// (richiesta TutelApp del 28/10/2026, risposte del 29/10/2026). Nessun dato oltre a quanto scritto.
// Indirizzi personali dei referenti: NON inseriti (solo quelli degli uffici).

export type SchedaEsenzioneAsl = {
  asl: string;
  intro: string;
  titoloPassi?: string;
  comeSiPresenta?: string[];
  documenti?: string[];
  importante?: string;
  pec?: string;
  mail?: string;
  telefoni: { etichetta: string; numero: string }[];
  paginaUrl?: string;
  paginaLabel?: string;
  /** Altri collegamenti ufficiali indicati dall'ente (oltre a paginaUrl) */
  altriLink?: { label: string; url: string }[];
  manca?: string;
  fonte: string;
};

export const ESENZIONE_ASL: Record<string, SchedaEsenzioneAsl> = {
  palermo: {
    asl: "ASP Palermo",
    intro:
      "Per avere l'attestato di esenzione aggiornato con il codice della tua patologia devi rivolgerti agli uffici di anagrafe sanitaria / esenzione ticket del tuo ambito di residenza.",
    comeSiPresenta: [
      "Presenta la richiesta all'ufficio anagrafe sanitaria / esenzione ticket dell'ambito in cui risiedi",
      "Oppure inviala per posta elettronica: dipende dal regolamento del tuo Distretto o PTA",
    ],
    telefoni: [{ etichetta: "Numero unico ASP Palermo", numero: "091 8286815" }],
    paginaUrl: "https://www.asppalermo.org/servizio/ticket-esenzione-per-patologia/",
    paginaLabel: "Pagina dell'ASP Palermo sull'esenzione per patologia",
    manca:
      "L'ASP non ha indicato l'elenco dei documenti, se serve l'appuntamento né i tempi di rilascio, e nemmeno gli indirizzi dei singoli uffici: chiedili al numero unico o sulla pagina qui sotto.",
    fonte: "ASP Palermo · risposta scritta dell'URP del 29/10/2026",
  },
  cagliari: {
    asl: "ASL Cagliari",
    intro: "L'URP dell'ASL Cagliari indica questo ufficio per le esenzioni per patologia.",
    mail: "esenzionipatologia.cagliari@aslcagliari.it",
    telefoni: [
      { etichetta: "Ufficio esenzioni", numero: "070 6094039" },
      { etichetta: "Ufficio esenzioni", numero: "070 6094040" },
    ],
    manca:
      "L'ASL non ha indicato come si presenta la richiesta, quali documenti servono, se serve l'appuntamento né i tempi: chiedili direttamente all'ufficio.",
    fonte: "ASL Cagliari · risposta scritta dell'URP del 29/10/2026",
  },
  "vibo-valentia": {
    asl: "ASP Vibo Valentia",
    intro:
      "La richiesta di esenzione per patologia si fa con il modulo dell'ASP, firmato da chi la presenta, e si invia per PEC al Distretto Sanitario Unico di Vibo Valentia, Ufficio Esenzione per Patologia (Via Moderata Durant).",
    documenti: [
      "Modulo di richiesta dell'ASP, firmato dal richiedente",
      "Carta d'identità, fronte e retro, in corso di validità",
      "Tessera sanitaria, fronte e retro, in corso di validità",
      "Certificazione dello specialista con il codice della patologia riscontrata",
    ],
    pec: "aspvibovalentia@pec.it",
    telefoni: [],
    manca:
      "L'ASP non ha indicato dove scaricare il modulo, se serve l'appuntamento né i tempi di rilascio: chiedili all'URP dell'ASP.",
    fonte: "ASP Vibo Valentia · risposta scritta dell'URP del 29/10/2026",
  },
};

ESENZIONE_ASL.lecce = {
  asl: "ASL Lecce",
  intro: "L'URP dell'ASL Lecce indica che l'ufficio competente a prendere in carico la richiesta è l'Anagrafe Assistiti del Distretto Socio Sanitario in cui risiedi.",
  titoloPassi: "Come trovare l'ufficio",
  comeSiPresenta: [
    "Apri la pagina dei Distretti socio sanitari dell'ASL Lecce (pulsante qui sotto) e scegli il tuo Distretto di residenza",
    "Nella pagina del Distretto clicca sulla sezione \"Uffici Amministrativi\"",
    "Scorri fino a \"Anagrafe Assistiti\": lì trovi i riferimenti dell'ufficio",
  ],
  telefoni: [],
  paginaUrl: "https://www.sanita.puglia.it/web/asl-lecce/distretti-socio-sanitari",
  paginaLabel: "Distretti socio sanitari dell'ASL Lecce",
  manca:
    "L'ASL non ha indicato come si presenta la richiesta, i documenti, l'appuntamento né i tempi: chiedili all'Anagrafe Assistiti del tuo Distretto.",
  fonte: "ASL Lecce · risposta scritta dell'URP del 29/10/2026",
};

// ASReM Molise: risposta scritta dell'URP (29/10/2026) sul RINNOVO dell'esenzione per patologia.
ESENZIONE_ASL.campobasso = {
  asl: "ASReM Molise",
  intro:
    "Secondo l'URP dell'ASReM, il rinnovo dell'esenzione per patologia non si può fare online: si fa solo agli sportelli ASReM, con la documentazione sanitaria.",
  titoloPassi: "Dove e quando",
  comeSiPresenta: [
    "Sportello ASReM, Via Ugo Petrella, Campobasso (presso gli sportelli di Medicina di Base)",
    "Dal lunedì al venerdì: 8:30 – 12:30",
    "Il lunedì e il mercoledì anche: 15:00 – 16:30",
  ],
  documenti: [
    "Documento d'identità",
    "Tessera sanitaria",
    "Documentazione sanitaria completa (obbligatoria per l'esenzione per patologia)",
    "Se va un'altra persona: delega con il documento del delegato",
  ],
  importante: "Con molta affluenza la distribuzione dei numeri può essere sospesa prima dell'orario di chiusura.",
  pec: "asrem@pec.it",
  telefoni: [{ etichetta: "ASReM · centralino", numero: "0874 4091" }],
  paginaUrl: "https://www.asrem.molise.it",
  paginaLabel: "Sito dell'ASReM Molise",
  manca:
    "La risposta riguarda il rinnovo: non dice come si fa la prima richiesta di esenzione, né se serve l'appuntamento o i tempi di rilascio. Chiedilo allo sportello.",
  fonte: "ASReM Molise · risposta scritta dell'URP del 29/10/2026",
};

// Azienda USL Toscana Sud Est: l'URP ha risposto "è spiegato tutto qui" indicando la pagina sulle esenzioni
// per patologia cronica o invalidante; i contenuti sono quelli di quella pagina (letta il 29/10/2026).
// Le mail degli uffici anagrafe cambiano per zona sociosanitaria: qui solo quella del Comune.
const SUDEST_PAGINA = "https://www.uslsudest.toscana.it/come-fare-per/esenzione-ticket/esenzioni-per-patologia-cronica-o-invalidante";
const sudest = (zona: string, mail: string): SchedaEsenzioneAsl => ({
  asl: "Azienda USL Toscana Sud Est",
  intro: `Il diritto all'esenzione è riconosciuto dall'Azienda sanitaria di residenza o di domicilio sanitario, sulla base della certificazione della malattia rilasciata dalle strutture del Servizio sanitario nazionale. Per te (${zona}) l'ufficio è l'anagrafe dell'ASL.`,
  comeSiPresenta: [
    "Di persona: agli Uffici anagrafe dei presidi ASL negli orari di apertura, con un documento d'identità in corso di validità e la tessera sanitaria",
    "Per mail: inviando il documento d'identità e il certificato medico che attesti la patologia all'indirizzo della tua zona",
  ],
  documenti: [
    "Documento d'identità in corso di validità",
    "Tessera sanitaria (se vai di persona)",
    "Certificato medico che attesti la patologia (rilasciato dal Servizio sanitario nazionale)",
  ],
  importante:
    "Il codice di esenzione deve essere inserito dal medico nella prescrizione: se manca, paghi il ticket anche se hai l'attestato, e la prescrizione non si può correggere dopo. Porta sempre con te l'attestato e controlla il codice.",
  mail,
  telefoni: [],
  paginaUrl: SUDEST_PAGINA,
  paginaLabel: "Pagina dell'ASL Toscana Sud Est sulle esenzioni per patologia",
  manca:
    "La pagina non indica se serve l'appuntamento, i tempi di rilascio né gli orari degli uffici: chiedili all'anagrafe della tua zona.",
  fonte: "Azienda USL Toscana Sud Est · pagina indicata dall'URP di Siena il 29/10/2026",
});

ESENZIONE_ASL.siena = sudest("zona Senese", "anagrafe.senese@uslsudest.toscana.it");
ESENZIONE_ASL.arezzo = sudest("zona Aretina", "anagrafe.aretina@uslsudest.toscana.it");
ESENZIONE_ASL.grosseto = sudest("zona Grossetana", "anagrafe.grossetana@uslsudest.toscana.it");

// ASL Gallura, Distretto di Olbia: risposta scritta dell'Ufficio Scelte e Revoche (29/10/2026).
// ASL Sassari (aggiunto il 12/11/2026): solo da pagine ufficiali dell'ASL (vedi "fonte"); nessuna risposta scritta dell'URP.
ESENZIONE_ASL.sassari = {
  asl: "ASL Sassari",
  intro:
    "A Sassari l'esenzione per patologia e per invalidità si richiede allo sportello Scelta e Revoca dell'ASL, che rilascia l'attestato. Gli sportelli sono undici, in tutto il territorio dell'ASL: sotto trovi sede, giorni e telefono di ciascuno.",
  titoloPassi: "Dove e quando",
  comeSiPresenta: [
    "Sassari, via Tempio 5, piano terra: per patologia e invalidità è aperto il giovedì dalle 8:30 alle 12:30 (telefono 079 2062469; informazioni per telefono dal lunedì al venerdì, dalle 12:30 alle 13:30)",
    "Alghero, Poliambulatorio, via degli Orti 93: lunedì–venerdì 8:30–12:30; martedì e giovedì anche 15:00–17:00. Telefono 079 9951678 / 079 9951618 / 079 9951605",
    "Bonorva, Poliambulatorio Manai, via Vittorio Emanuele III 138: lunedì–venerdì 8:15–12:15. Telefono 079 8659016",
    "Ittiri, Presidio sanitario, via Ospedale: lunedì–venerdì 8:30–12:30; martedì e giovedì anche 16:00–17:30. Telefono 079 4453138",
    "Thiesi, Presidio sanitario, viale Madonna di Seunis: lunedì–mercoledì 8:30–12:30. Telefono 079 8849423",
    "Ozieri, via Colle Cappuccini, palazzina amministrativi, piano terra: lunedì–venerdì 8:30–12:00; martedì anche 15:00–17:00. Telefono 079 779125",
    "Castelsardo, via Colombo 6: lunedì–venerdì 8:30–12:30; lunedì anche 15:00–17:00. Telefono 079 470375",
    "Nulvi, via Sassari: giovedì 9:00–13:00. Telefono 079 577048",
    "Perfugas, via Toti: lunedì–venerdì 8:30–12:30; lunedì e mercoledì anche 15:00–16:30. Telefono 079 564340",
    "Porto Torres, Regione Andreolu: lunedì–venerdì 8:00–12:30; martedì e giovedì anche 14:00–16:30. Telefono 079 5049611. Attenzione: la Carta dei servizi dell'ASL scrive «Località Andriolu» e indica solo il martedì pomeriggio. Le due versioni non coincidono: chiedi conferma all'ufficio",
    "Sorso, via Dessì: lunedì–venerdì 8:30–12:30; martedì e giovedì anche 15:00–16:30. Telefono 079 3550009. Attenzione: la Carta dei servizi dell'ASL indica solo il giovedì pomeriggio. Le due versioni non coincidono: chiedi conferma all'ufficio",
  ],
  documenti: [
    "Fotocopia della carta d'identità, tessera sanitaria ed eventuali certificati",
    "Per la patologia: certificato di un presidio pubblico del Servizio sanitario nazionale che attesti la malattia. L'ASL accetta anche, tra gli altri, la copia della cartella clinica di un ospedale pubblico, la copia del verbale di invalidità e le certificazioni sanitarie pubbliche dell'Unione europea",
    "Per l'invalidità: la pagina dell'ASL non elenca gli allegati per la relativa esenzione. Chiedi allo sportello quale certificazione portare",
    "Sono le indicazioni generali dell'ASL: non risultano elenchi diversi per ogni sportello",
  ],
  importante:
    "Orari indicativi, possono cambiare: conferma all'ufficio prima di andare. Gli orari vengono dalla pagina dell'ASL modificata l'ultima volta il 1 giugno 2023; quello di via Tempio dall'avviso del 6 giugno 2025.",
  telefoni: [
    { etichetta: "Sportello di via Tempio (informazioni)", numero: "079 2062469" },
    { etichetta: "URP dell'ASL (informazioni e segnalazioni, non rilascia le esenzioni)", numero: "079 2084477" },
    { etichetta: "URP dell'ASL (secondo numero)", numero: "079 2084490" },
  ],
  paginaUrl: "https://www.asl1sassari.it/gli-orari-degli-sportelli-di-scelta-e-revoca-dedicati-alle-esenzioni/",
  paginaLabel: "Pagina dell'ASL Sassari con gli orari degli sportelli",
  altriLink: [
    { label: "ASL Sassari · Le esenzioni: chi ne ha diritto e come richiederle", url: "https://www.asl1sassari.it/le-esenzioni-chi-ne-ha-diritto-e-come-richiederla/" },
    { label: "ASL Sassari · Avviso sull'orario dell'ufficio di via Tempio (06/06/2025)", url: "https://www.asl1sassari.it/ufficio-amministrativi-di-via-tempiomodifica-dellorario-di-apertura/" },
    { label: "ASL Sassari · Ufficio Relazioni con il Pubblico (via Enrico Costa 57)", url: "https://www.asl1sassari.it/azienda/ufficio-relazioni-con-il-pubblico-urp/" },
    { label: "ASL Sassari · Carta dei servizi (PDF)", url: "https://www.asl1sassari.it/wp-content/uploads/2024/09/PDEL-1303-Carta-dei-servizi-assl-ss-n.-1216-allegato.pdf" },
  ],
  manca:
    "L'ASL non pubblica un indirizzo e-mail degli sportelli (nella pagina è nascosto) né i tempi di rilascio. Per Porto Torres e Sorso la pagina del 2023 e la Carta dei servizi (di cui non è indicata la data di aggiornamento) non coincidono. Nessuna conferma diretta degli orari da parte dell'ufficio.",
  fonte: "ASL Sassari · pagine ufficiali (esenzioni, orari sportelli, avviso di via Tempio del 06/06/2025) lette l'11/11/2026; telefoni, pagina URP (ultima modifica 29/06/2026) e Carta dei servizi riletti il 12/11/2026",
};

ESENZIONE_ASL.olbia = {
  asl: "ASL Gallura · Distretto di Olbia",
  intro:
    "L'Ufficio Scelte e Revoche del Distretto di Olbia indica come presentare la richiesta di esenzione ticket per patologia cronica e per malattia rara.",
  titoloPassi: "Come si presenta la richiesta",
  comeSiPresenta: [
    "Allo sportello dell'Ufficio Scelte e Revoche: non serve l'appuntamento",
    "Oppure per e-mail, all'indirizzo dell'ufficio competente",
  ],
  documenti: [
    "Certificato specialistico ospedaliero",
    "Documento d'identità in corso di validità",
    "Tessera sanitaria",
    "Patologia cronica: il certificato è rilasciato da uno specialista ambulatoriale di una struttura ospedaliera pubblica e riporta i dati dell'interessato, il riferimento al D.M. 329/1999, il codice della patologia, il timbro e la firma dello specialista",
    "Malattia rara: il certificato è rilasciato dalla struttura ospedaliera competente e riporta i dati dell'interessato, il codice della malattia rara, il timbro e la firma della struttura o del medico",
  ],
  importante:
    "Per la malattia rara, l'attestato di esenzione viene rilasciato dopo l'autorizzazione del dirigente medico.",
  telefoni: [],
  paginaUrl: "https://www.aslgallura.it",
  paginaLabel: "Sito dell'ASL Gallura (orari e recapiti degli uffici)",
  manca:
    "L'ufficio non ha indicato l'indirizzo e-mail né i tempi di rilascio, e la risposta non riguarda l'esenzione per invalidità civile: orari e recapiti sono sul sito dell'ASL Gallura, nella sezione Uffici Scelte e Revoche.",
  fonte: "ASL Gallura · Ufficio Scelte e Revoche, Distretto di Olbia · risposta scritta del 29/10/2026",
};

// AST Ancona: l'URP ha risposto (29/10/2026) indicando due pagine ufficiali, lette lo stesso giorno.
// La procedura online descritta vale per il Distretto di Ancona (servizio avviato in via sperimentale dal 1/12/2025).
ESENZIONE_ASL.ancona = {
  asl: "AST Ancona · Distretto di Ancona",
  intro:
    "Per l'esenzione per patologia cronica o rara la richiesta si invia in modo telematico, con qualsiasi dispositivo. Chi ha bisogno della registrazione in presenza può andare in uno dei presìdi del Distretto negli orari indicati. Il servizio è gratuito.",
  comeSiPresenta: [
    "Online: entra nella piattaforma dell'AST Ancona, registrati (con SPID, CIE o email, con successivo cambio password), compila la domanda e carica i documenti",
    "In presenza: vai in uno dei presìdi del Distretto nei giorni e negli orari indicati qui sotto",
    "Puoi fare la richiesta per te o per un'altra persona, che deve essere residente in un Comune del Distretto di Ancona o di Jesi",
    "Il medico valuta la documentazione e, se l'esito è positivo, ti invia o consegna la copia della tessera sanitaria cartacea con il codice della patologia",
    "Se manca un documento, le richieste di integrazione arrivano direttamente nella piattaforma",
    "Poliambulatorio 2000 Ancona (Viale C. Colombo 106, palazzina 23, primo piano): mercoledì e giovedì 8:30 – 11:30",
    "Casa di Comunità «Giulia Bonarelli» (Largo Cappelli 1, Ancona): lunedì e venerdì 9:00 – 12:00",
    "Poliambulatorio di Falconara (Via F.lli Rosselli 11): martedì 9:30 – 12:30",
    "Poliambulatorio di Osimo (P.zza del Comune 4): venerdì 9:30 – 12:30",
    "Sede di Castelfidardo (Via XXV Aprile 61): mercoledì 12:30 – 13:30",
  ],
  documenti: [
    "Certificazione medica rilasciata da uno specialista del SSN (non in libera professione)",
    "Oppure richiesta del medico di famiglia / pediatra, solo per le patologie previste dall'Accordo Integrativo Regionale vigente",
  ],
  importante:
    "Questo servizio è solo per l'esenzione per patologia cronica o rara: non vale per altre esenzioni (reddito, invalidità civile, cause di servizio).",
  telefoni: [{ etichetta: "AST Ancona · numero verde", numero: "800 530724" }],
  paginaUrl: "https://teknecloud.it/SIOC-ASTANCONA/",
  paginaLabel: "Piattaforma per inviare la richiesta online",
  manca:
    "L'AST non indica i tempi di rilascio né un telefono dedicato alla richiesta online. Gli orari possono cambiare: controlla la pagina ufficiale del Distretto.",
  fonte:
    "AST Ancona · pagine «Esenzione ticket per patologia – Distretto Ancona» e «Richiesta esenzioni per patologia: nuova modalità telematica», indicate dall'URP il 29/10/2026; risposta scritta di U.O.C. Comunicazione Formazione e URP del 12/11/2026 (orario del Poliambulatorio 2000 e passi della richiesta online)",
};

// AUSL Reggio Emilia: dati letti il 05/11/2026 sulle pagine ufficiali dell'AUSL (scheda SAUB Santa Maria Nuova,
// prestazioni «esenzione per patologia» e «esenzione per invalidità») e sulla Guida ai Servizi della Regione Emilia-Romagna.
// Le schede non riportano una data di aggiornamento: la pagina generale SAUB è aggiornata al 16/10/2026.
ESENZIONE_ASL["reggio-emilia"] = {
  asl: "AUSL Reggio Emilia · Sportello SAUB di Santa Maria Nuova",
  intro:
    "Lo sportello SAUB di Santa Maria Nuova gestisce la richiesta di inserimento dell'esenzione per invalidità, patologia o reddito. L'accesso è solo su appuntamento.",
  comeSiPresenta: [
    "Sportello SAUB, Arcispedale Santa Maria Nuova, Viale Risorgimento 80, Reggio Emilia",
    "Aperto dalle 8:00 alle 13:00, dal lunedì al venerdì, solo su appuntamento",
    "Per fissare l'appuntamento puoi chiamare lo 0522 335508 (dalle 8:00 alle 12:30, dal lunedì al venerdì) o scrivere a info.saub@ausl.re.it",
  ],
  documenti: [
    "Per l'esenzione per patologia: la certificazione relativa alla patologia, rilasciata dallo specialista su apposito modulo",
    "Per l'esenzione per invalidità: la certificazione che documenta lo stato di invalidità e/o i requisiti che danno diritto all'esenzione",
  ],
  importante:
    "L'attestato di esenzione per patologia lo rilascia l'Azienda USL, non la Regione (risposta del Settore Assistenza territoriale della Regione Emilia-Romagna, 11/11/2026). Le modalità di richiesta dipendono dall'AUSL: quelle di questa scheda valgono per Reggio Emilia.",
  mail: "info.saub@ausl.re.it",
  telefoni: [{ etichetta: "SAUB Santa Maria Nuova (8:00 – 12:30, lun–ven)", numero: "0522 335508" }],
  paginaUrl: "https://www.ausl.re.it/ticket-ed-esenzioni",
  paginaLabel: "Pagina dell'AUSL su ticket ed esenzioni",
  manca:
    "Le pagine non elencano altri documenti oltre alle certificazioni indicate e non indicano i tempi di rilascio. Per gli sportelli degli altri distretti della provincia controlla la pagina dell'AUSL.",
  fonte:
    "AUSL Reggio Emilia · scheda «SAUB Santa Maria Nuova» e prestazioni «esenzione per patologia» e «esenzione per invalidità» (lette il 05/11/2026) · Guida ai Servizi, Regione Emilia-Romagna",
};

// ASST Ovest Milanese: l'URP (Prof. Marcello Crivellini) ha indicato la pagina «Attività Scelta e Revoca»
// e il documento allegato «Informazioni esenzioni ticket» (letti il 29/10/2026).
const OVEST_MILANESE: SchedaEsenzioneAsl = {
  asl: "ASST Ovest Milanese",
  intro:
    "Per l'esenzione per patologia cronica o malattia rara serve la certificazione specialistica con il codice della patologia (DM 329/99 e DPCM 12/01/2017). La richiesta si può fare in tre modi.",
  comeSiPresenta: [
    "Dal portale dell'ASST Ovest Milanese, nella sezione «Attività Scelta e Revoca»",
    "Consegnando i documenti ai Punti di Ritiro indicati dall'ASST (modalità riservata agli assistiti ultra65enni: controlla le condizioni nell'allegato «Punti di ritiro» sulla stessa pagina)",
    "Prenotando lo sportello con il sistema ZEROCODA",
  ],
  documenti: [
    "Certificazione specialistica che riporti il codice della patologia",
    "Per il rinnovo di esenzioni con validità limitata il certificato può essere rilasciato anche dal medico di famiglia, tranne per l'esenzione 048, che richiede sempre uno specialista",
  ],
  importante: "Se risiedi in un'altra Regione, l'esenzione va registrata presso l'ASL di residenza.",
  telefoni: [{ etichetta: "ASST Ovest Milanese · Legnano", numero: "0331 449111" }],
  paginaUrl: "https://www.asst-ovestmi.it/attivita-scelta-e-revoca",
  paginaLabel: "Pagina «Attività Scelta e Revoca» dell'ASST",
  manca:
    "Il documento non indica i tempi di rilascio. Per sedi e orari dei Punti di ritiro e degli uffici Scelta e Revoca usa il documento «Uffici Scelta e Revoca» sulla stessa pagina.",
  fonte:
    "ASST Ovest Milanese · risposta scritta dell'URP del 29/10/2026 e documento «Informazioni esenzioni ticket»",
};
for (const slug of ["legnano", "magenta", "parabiago", "abbiategrasso"]) ESENZIONE_ASL[slug] = OVEST_MILANESE;

// ASUGI (Trieste, Gorizia, Monfalcone): risposta scritta dell'URP di Trieste (29/10/2026), con rinvio alle pagine aziendali.
const ESENZIONE_ASUGI: SchedaEsenzioneAsl = {
  asl: "ASUGI · Azienda sanitaria universitaria Giuliano Isontina",
  intro:
    "Patologie croniche, patologie rare, malattie tumorali e trapianto d'organo danno diritto all'esenzione dal ticket per le prestazioni sanitarie inerenti la patologia. Il diritto è attestato dagli uffici amministrativi del Distretto sanitario competente e riportato sul tesserino sanitario.",
  titoloPassi: "Dove si presenta",
  comeSiPresenta: [
    "Agli sportelli amministrativi del Distretto: l'elenco delle sedi è nella pagina dei servizi amministrativi presso le sedi territoriali (pulsante qui sotto)",
    "La certificazione deve essere rilasciata da presidi delle aziende sanitarie, aziende ospedaliere, istituti e enti previsti dalla norma, o da istituzioni sanitarie pubbliche di Paesi dell'Unione europea",
  ],
  documenti: [
    "Dichiarazione del medico specialista di una struttura pubblica che certifichi la patologia",
    "Tessera sanitaria",
    "Codice fiscale",
  ],
  telefoni: [{ etichetta: "URP ASUGI Trieste (lun–ven 9:00–12:00)", numero: "040 399 4880" }],
  paginaUrl: "https://asugi.sanita.fvg.it/it/schede/s_dir_amm/go_esenzioni.html",
  paginaLabel: "Pagina ASUGI sulle esenzioni per patologia",
  manca:
    "L'URP non ha indicato se serve l'appuntamento né i tempi di rilascio. Altre modalità di registrazione sono nella pagina ASUGI sull'esenzione per malattie (indicata dall'URP).",
  fonte: "ASUGI · risposta scritta dell'URP di Trieste del 29/10/2026",
};
ESENZIONE_ASL.trieste = ESENZIONE_ASUGI;
ESENZIONE_ASL.gorizia = ESENZIONE_ASUGI;
ESENZIONE_ASL.monfalcone = ESENZIONE_ASUGI;

// ASP Siracusa: risposta scritta dell'URP (29/10/2026), solo l'indirizzo e-mail del Distretto di Siracusa.
ESENZIONE_ASL.siracusa = {
  asl: "ASP Siracusa · Distretto di Siracusa",
  intro: "L'URP dell'ASP di Siracusa indica questo indirizzo e-mail per le esenzioni ticket per patologia del Distretto di Siracusa.",
  mail: "ticketpatologia.distrettosiracusa@asp.sr.it",
  telefoni: [],
  manca:
    "L'ASP non ha indicato i documenti, se serve l'appuntamento né i tempi di rilascio: chiedili all'indirizzo qui sopra.",
  fonte: "ASP Siracusa · risposta scritta dell'URP del 29/10/2026",
};

// ASP Catania: risposta scritta dell'URP (29/10/2026).
const ASP_CATANIA: SchedaEsenzioneAsl = {
  asl: "ASP Catania",
  intro:
    "Secondo l'URP dell'ASP di Catania, la richiesta di esenzione ticket per patologia si può fare online, con la piattaforma «Asp Con Te – Servizi territoriali», oppure di persona.",
  comeSiPresenta: [
    "Online: dalla piattaforma «Asp Con Te – Servizi territoriali» dell'ASP di Catania",
    "Di persona: all'Ufficio Anagrafe assistiti del tuo Distretto",
  ],
  telefoni: [{ etichetta: "URP ASP Catania · numero verde (lun–ven 9:30–12:00, lun anche 15:00–16:30)", numero: "800 279761" }],
  paginaUrl: "https://www.aspct.it/aspconte/servizi-territoriali/",
  paginaLabel: "Piattaforma Asp Con Te – Servizi territoriali",
  manca:
    "L'ASP non ha indicato i documenti da presentare, i tempi di rilascio, né se serve l'appuntamento: chiedili al tuo Distretto o sulla piattaforma.",
  fonte: "ASP Catania · risposta scritta dell'URP del 29/10/2026",
};
for (const slug of ["catania", "acireale", "adrano", "mascalucia", "misterbianco", "paterno", "caltagirone"]) ESENZIONE_ASL[slug] = ASP_CATANIA;

// ASM Matera: risposta scritta dell'URP del 02/12/2026 (rif. interno 244/2026).
ESENZIONE_ASL.matera = {
  asl: "ASM Matera",
  intro:
    "Secondo l'URP dell'ASM Matera, la richiesta di esenzione ticket per patologia cronica o malattia rara si presenta agli sportelli di Scelta e Revoca oppure per mail.",
  comeSiPresenta: [
    "Di persona: agli sportelli di Scelta e Revoca dell'ASM Matera",
    "Per mail: scrivendo a sceltamedica@asmbasilicata.it, che è anche l'ufficio competente",
  ],
  documenti: [
    "Certificazione sanitaria con il codice della patologia",
    "Documento d'identità",
    "Tessera sanitaria o codice fiscale",
  ],
  mail: "sceltamedica@asmbasilicata.it",
  telefoni: [],
  paginaUrl: "https://www.asmbasilicata.it",
  paginaLabel: "Sito dell'ASM Matera",
  manca:
    "L'ASM non ha indicato i tempi di rilascio, se serve l'appuntamento né il link al modulo: chiedili agli sportelli di Scelta e Revoca o all'indirizzo qui sopra.",
  fonte: "ASM Matera · risposta scritta dell'URP del 02/12/2026",
};

// ASL VCO (Verbano Cusio Ossola): risposta scritta dell'Ufficio Comunicazione e URP del 09/12/2026 (prot. 91114/2026).
const ASL_VCO: SchedaEsenzioneAsl = {
  asl: "ASL VCO",
  intro:
    "Secondo l'URP dell'ASL VCO, per l'esenzione per patologia ti presenti di persona, senza prenotazione, a uno degli sportelli del Distretto Sanitario di Omegna, Verbania o Domodossola. La richiesta non si fa per mail: devi firmare l'inserimento dell'esenzione e ricevi subito l'attestato con il codice e l'elenco delle prestazioni esenti.",
  comeSiPresenta: [
    "Di persona, senza prenotazione, agli sportelli del Distretto Sanitario di Omegna, Verbania o Domodossola",
    "Se il codice è già stato assegnato dal medico specialista, la pratica è gestita dall'Ufficio Scelta e Revoca; altrimenti la valuta il Medico del Distretto e il certificato ti viene consegnato subito",
    "Se non puoi andare tu, può andare un familiare con delega scritta e firmata, con i documenti di chi delega e del delegato",
  ],
  documenti: [
    "Certificato medico recente che attesta la malattia, rilasciato da uno specialista di struttura pubblica o accreditata",
    "Copia della cartella clinica, valutata dal Medico del Distretto",
    "Copia del verbale di invalidità civile",
    "Copia della tessera sanitaria",
    "Copia di un documento d'identità non scaduto",
  ],
  importante:
    "Malattie rare: il certificato di diagnosi lo redige il Referente aziendale con il Gruppo di Lavoro dell'ASL VCO; poi l'attestato si registra agli sportelli dell'Ufficio Scelta e Revoca dei Distretti di Verbania, Omegna e Domodossola. A livello nazionale non sono comprese le prestazioni per la prima diagnosi né, di norma, l'assistenza farmaceutica.",
  mail: "urp@aslvco.it",
  telefoni: [{ etichetta: "URP ASL VCO (numero verde)", numero: "800 307114" }],
  paginaUrl: "https://www.aslvco.it",
  paginaLabel: "Sito dell'ASL VCO",
  manca:
    "L'ASL non ha indicato gli indirizzi e gli orari dei singoli sportelli dei tre Distretti: chiedili all'URP ai recapiti qui sopra.",
  fonte: "ASL VCO · risposta scritta dell'Ufficio Comunicazione e URP del 09/12/2026 (prot. 91114/2026)",
};
ESENZIONE_ASL.verbania = ASL_VCO;

// ASL Roma 5: risposta scritta dell'URP e Comunicazione (29/10/2026).
const ASL_ROMA5: SchedaEsenzioneAsl = {
  asl: "ASL Roma 5",
  intro:
    "Secondo l'URP della ASL Roma 5, l'esenzione per patologia cronica si ottiene presentando la certificazione medica che attesta la patologia, con i documenti che ti identificano, agli uffici del tuo Distretto.",
  comeSiPresenta: [
    "Presenta agli uffici distrettuali competenti la certificazione medica che attesta la patologia, insieme ai documenti identificativi",
    "Se nella certificazione manca il codice di esenzione, gli uffici lo assegnano dopo aver verificato i documenti",
    "L'esenzione viene poi registrata nei sistemi della ASL presso gli sportelli CUP del territorio",
  ],
  documenti: [
    "Certificazione medica che attesta la patologia",
    "Documenti identificativi dell'assistito",
    "Malattie rare: certificazione di uno specialista di un Centro della rete regionale riconosciuto",
  ],
  mail: "urp@aslroma5.it",
  telefoni: [],
  paginaUrl: "https://www.aslroma5.it",
  paginaLabel: "Sito della ASL Roma 5",
  manca:
    "La ASL non ha indicato indirizzi e orari degli uffici, l'elenco preciso dei documenti, il modulo, i tempi né le regole sull'appuntamento: rivolgiti agli uffici distrettuali, che variano per tipo di esenzione.",
  fonte: "ASL Roma 5 · risposta scritta dell'URP e Comunicazione del 29/10/2026",
};
for (const slug of ["fonte-nuova", "guidonia-montecelio", "monterotondo", "tivoli"]) ESENZIONE_ASL[slug] = ASL_ROMA5;

// ASL TO4: risposta scritta dell'URP (30/10/2026). Nessun dato oltre a quanto scritto.
const ASL_TO4: SchedaEsenzioneAsl = {
  asl: "ASL TO4",
  intro:
    "Secondo l'URP dell'ASL TO4, le esenzioni per patologia e i relativi rinnovi vengono presi in carico per e-mail dal Distretto sanitario di riferimento, allegando la documentazione.",
  comeSiPresenta: [
    "Per e-mail al Distretto sanitario di riferimento, allegando i documenti qui sotto",
    "Oppure di persona, su appuntamento, al tuo Distretto: l'accesso è dal lunedì al venerdì, dalle 10 alle 12",
    "Per l'appuntamento telefona al numero unico aziendale, dal lunedì al venerdì dalle 13 alle 15",
  ],
  documenti: [
    "Documentazione specialistica recente (non più vecchia di un anno), rilasciata da una struttura pubblica, che attesta la patologia, oppure certificazione rilasciata dall'INPS",
    "Documento d'identità",
    "Codice fiscale",
    "Recapito telefonico",
  ],
  importante:
    "Nel Distretto di Ciriè-Lanzo le esenzioni sono gestite dalla Medicina Legale, solo per e-mail (certificatimedleg@aslto4.piemonte.it): lì non si va allo sportello.",
  telefoni: [{ etichetta: "Appuntamenti · numero unico ASL TO4 (lun–ven 13–15)", numero: "011 9176012" }],
  paginaUrl: "https://www.aslto4.piemonte.it/pagamento-ticket-ed-esenzioni-ticket-visite-ed-esami-specialistici",
  paginaLabel: "Pagina dell'ASL TO4 su ticket ed esenzioni (con i contatti dei Distretti)",
  manca:
    "L'ASL non ha indicato il modulo né i tempi di rilascio. Gli indirizzi e-mail dei singoli Distretti li trovi sulla pagina dell'ASL qui sotto.",
  fonte: "ASL TO4 · risposta scritta dell'URP del 30/10/2026",
};
for (const slug of ["settimo-torinese"]) ESENZIONE_ASL[slug] = ASL_TO4;

// ASL TO5: pagina ufficiale «Esenzioni ticket» del sito dell'ASL (modificata il 07/10/2026). Nessun dato oltre a quanto scritto.
const ASL_TO5: SchedaEsenzioneAsl = {
  asl: "ASL TO5",
  intro:
    "Secondo la pagina dell'ASL TO5, l'esenzione per patologia e per malattie rare viene rilasciata dagli uffici distrettuali (CUP), sulla base della documentazione clinica. La richiesta è verificata dai medici del distretto.",
  titoloPassi: "Esenzione per patologia: come si chiede",
  comeSiPresenta: [
    "Compila il modulo «richiesta attestato di esenzione per patologia», che trovi sulla pagina dell'ASL",
    "Invialo per e-mail a esenzioni048@aslto5.piemonte.it, con gli allegati qui sotto",
    "Se la richiesta è accettata, il certificato di esenzione viene consegnato entro cinque giorni",
  ],
  documenti: [
    "Carta d'identità dell'interessato",
    "Documentazione clinica: lettera di dimissioni e referti ospedalieri, di strutture pubbliche o private accreditate",
  ],
  importante:
    "Con un'invalidità dal 67% al 100% (o certificati delle commissioni mediche degli ospedali militari) c'è l'esenzione per invalidità, che riguarda prestazioni diagnostiche e farmaci correlati alla patologia riconosciuta: la richiesta si presenta allo sportello del distretto, anche qui con consegna del certificato entro cinque giorni. Per alcune patologie serve la richiesta del medico curante; in generale non è obbligatoria. Il certificato va mostrato al medico a ogni visita.",
  pec: "protocollo@cert.aslto5.piemonte.it",
  mail: "urp@aslto5.piemonte.it",
  telefoni: [
    { etichetta: "ASL TO5 · Chieri", numero: "011 94291" },
    { etichetta: "ASL TO5 · Carmagnola", numero: "011 97191" },
    { etichetta: "ASL TO5 · Moncalieri", numero: "011 69301" },
    { etichetta: "ASL TO5 · Nichelino", numero: "011 6802011" },
  ],
  paginaUrl: "https://www.aslto5.piemonte.it",
  paginaLabel: "Sito dell'ASL TO5 (sezione «Come fare per» > «Esenzioni ticket»)",
  manca:
    "La pagina non indica indirizzi e orari degli sportelli distrettuali né come prenotare: chiedi all'URP (urp@aslto5.piemonte.it). I numeri sopra sono quelli riportati in cima alla pagina per le sedi di Chieri, Carmagnola, Moncalieri e Nichelino.",
  fonte: "ASL TO5 · pagina ufficiale «Esenzioni ticket», modificata il 07/10/2026",
};
for (const slug of ["chieri", "carmagnola", "moncalieri", "nichelino"]) ESENZIONE_ASL[slug] = ASL_TO5;

// ASP Agrigento: risposta scritta del Coordinatore della Casa della Comunità di Agrigento (29/10/2026).
// Mail e orari valgono per Agrigento; la regola generale è quella dichiarata dal Distretto.
ESENZIONE_ASL.agrigento = {
  asl: "ASP Agrigento · Casa della Comunità di Agrigento",
  intro:
    "Secondo il Coordinatore della Casa della Comunità di Agrigento, la richiesta si presenta allo sportello di medicina di base del tuo territorio, di persona o da un delegato (care giver). Se risiedi ad Agrigento puoi anche inviarla per mail.",
  comeSiPresenta: [
    "Allo sportello di medicina di base competente per la tua residenza (puoi andare tu o un delegato/care giver)",
    "Gli operatori ti rilasciano l'attestazione, che poi presenti al tuo medico di famiglia",
    "Se risiedi ad Agrigento: invia per mail la richiesta con la scansione di carta d'identità e tessera sanitaria; l'attestazione ti arriva allo stesso indirizzo",
    "Sportello di Agrigento (Casa della Comunità, via Giovanni XXIII): lunedì, giovedì e venerdì 8:15 – 13:00; martedì 8:15 – 13:00 e 15:00 – 17:00 (il mercoledì non è indicato)",
  ],
  documenti: [
    "Patologia cronica: richiesta redatta dal medico di famiglia",
    "Patologia rara: richiesta redatta da uno specialista del centro di riferimento per quella patologia",
    "Carta d'identità e tessera sanitaria (anche in scansione se invii la mail)",
  ],
  mail: "dsagrigento.agrigento@aspag.it",
  telefoni: [],
  paginaUrl: "https://www.aspag.it",
  paginaLabel: "Sito dell'ASP di Agrigento",
  manca:
    "L'ASP non ha indicato i tempi di rilascio né il modulo. Gli orari indicati sono quelli dello sportello di Agrigento; per altri sportelli rivolgiti al tuo Distretto.",
  fonte: "ASP Agrigento · risposta scritta del Coordinatore della Casa della Comunità di Agrigento, 29/10/2026",
};

// USL Umbria 1: risposta scritta dell'URP aziendale (29/10/2026).
const USL_UMBRIA1: SchedaEsenzioneAsl = {
  asl: "USL Umbria 1",
  intro:
    "Secondo l'URP della USL Umbria 1, per chiedere l'esenzione dal ticket per patologia cronica o malattia rara ci si rivolge agli Sportelli Anagrafe Assistibili del Distretto di appartenenza.",
  comeSiPresenta: ["Vai allo Sportello Anagrafe Assistibili del Distretto in cui rientri"],
  telefoni: [],
  paginaUrl: "https://www.uslumbria1.it/servizio/anagrafe-assistibili/",
  paginaLabel: "Pagina della USL Umbria 1 sull'Anagrafe Assistibili",
  manca:
    "L'URP non ha indicato i documenti, gli orari e le sedi degli sportelli, il modulo, l'appuntamento né i tempi di rilascio: consulta la pagina della USL o chiedi allo sportello.",
  fonte: "USL Umbria 1 · risposta scritta dell'URP aziendale del 29/10/2026",
};
for (const slug of ["perugia", "citta-di-castello", "gubbio"]) ESENZIONE_ASL[slug] = USL_UMBRIA1;

// ASP Reggio Calabria: risposta scritta dell'URP (29/10/2026). Mail e PEC dei singoli Distretti non indicate.
ESENZIONE_ASL["reggio-calabria"] = {
  asl: "ASP Reggio Calabria",
  intro:
    "Secondo l'URP dell'ASP, la richiesta di esenzione per patologia cronica o malattia rara si presenta agli sportelli Scelta/Revoca ed Esenzioni del Poliambulatorio o del Distretto Sanitario competente per la tua residenza o il tuo domicilio sanitario. In alternativa si può inviare in digitale, per PEC o mail ordinaria, al tuo Distretto o Poliambulatorio.",
  comeSiPresenta: [
    "Di persona, agli sportelli Scelta/Revoca ed Esenzioni del tuo Poliambulatorio o Distretto: non serve prenotare, ma contano gli orari di apertura di ogni sportello (per diverse sedi, martedì, giovedì e venerdì mattina)",
    "Da casa: per PEC o mail ordinaria ai contatti del tuo Distretto o Poliambulatorio, così eviti code e appuntamenti",
    "Allo sportello l'attestato di esenzione viene rilasciato subito, dopo la verifica dei requisiti",
  ],
  documenti: [
    "Copia del documento d'identità in corso di validità",
    "Copia della tessera sanitaria (TS-CNS)",
    "Certificazione medica di uno specialista di una struttura pubblica (o documentazione medico-legale) che attesti la patologia e indichi il codice",
    "Modulo di richiesta firmato, con la dichiarazione sostitutiva (DPR 445/2000) di conformità all'originale dei documenti allegati",
  ],
  telefoni: [],
  paginaUrl: "https://www.asprc.it",
  paginaLabel: "Sito dell'ASP Reggio Calabria (sezione Modulistica)",
  manca:
    "L'ASP non ha indicato le mail e le PEC dei singoli Distretti, gli orari di ogni sportello né i tempi di rilascio per l'invio digitale: chiedili al tuo Distretto o nella sezione Modulistica del sito.",
  fonte: "ASP Reggio Calabria · risposta scritta dell'URP del 29/10/2026",
};

// ASL TO4: risposta scritta dell'URP (30/10/2026).
ESENZIONE_ASL["settimo-torinese"] = {
  asl: "ASL TO4",
  intro:
    "All'ASL TO4 la richiesta di esenzione per patologia (e il rinnovo, se spetta) si presenta per e-mail al Distretto sanitario di riferimento. Per il Distretto di Ciriè-Lanzo la gestione è della Medicina Legale.",
  titoloPassi: "Come si presenta",
  comeSiPresenta: [
    "Per e-mail al tuo Distretto sanitario di riferimento (contatti delle sedi sulla pagina dell'ASL qui sotto)",
    "Distretto di Ciriè-Lanzo: solo per e-mail alla Medicina Legale, certificatimedleg@aslto4.piemonte.it",
    "In alternativa, di persona al tuo Distretto, dalle 10 alle 12 dal lunedì al venerdì, solo su appuntamento (non per Ciriè-Lanzo)",
    "Appuntamento e informazioni: numero unico aziendale 011 9176012, dal lunedì al venerdì dalle 13 alle 15",
  ],
  documenti: [
    "Documentazione specialistica recente (non più vecchia di un anno) di una struttura pubblica che attesti la patologia, oppure certificazione INPS",
    "Documento d'identità",
    "Codice fiscale",
    "Recapito telefonico",
  ],
  mail: "certificatimedleg@aslto4.piemonte.it",
  telefoni: [{ etichetta: "Numero unico aziendale (lun-ven 13-15)", numero: "011 9176012" }],
  paginaUrl: "https://www.aslto4.piemonte.it/pagamento-ticket-ed-esenzioni-ticket-visite-ed-esami-specialistici",
  paginaLabel: "Pagina dell'ASL TO4 su ticket ed esenzioni",
  manca:
    "L'indirizzo e-mail è quello della Medicina Legale per il solo Distretto di Ciriè-Lanzo. Gli indirizzi degli altri Distretti, i tempi di rilascio e il modulo non sono stati indicati: li trovi sulla pagina dell'ASL.",
  fonte: "ASL TO4 · risposta scritta dell'URP del 30/10/2026",
};

// ASL Bari: risposta scritta dell'URP (29/10/2026).
const ASL_BARI: SchedaEsenzioneAsl = {
  asl: "ASL Bari",
  intro:
    "Secondo l'URP dell'ASL Bari, la richiesta di esenzione per patologia o malattia rara si presenta all'ufficio anagrafe competente per la tua residenza.",
  documenti: [
    "Certificazione specialistica di una struttura pubblica, oppure cartella clinica",
    "Copia della tessera sanitaria",
    "Copia del documento d'identità",
  ],
  telefoni: [],
  paginaUrl: "https://www.sanita.puglia.it/web/asl-bari/distretti-socio-sanitari",
  paginaLabel: "Distretti socio-sanitari dell'ASL Bari (sezione Uffici amministrativi)",
  manca:
    "Le sedi degli sportelli anagrafe si trovano nella sezione \"Uffici amministrativi\" del tuo Distretto. L'ASL non ha indicato se serve l'appuntamento, né i tempi di rilascio o se si può inviare per mail.",
  fonte: "ASL Bari · risposta scritta dell'URP del 29/10/2026",
};
for (const slug of ["bari", "altamura", "bitonto", "corato", "gravina-in-puglia", "modugno", "mola-di-bari", "molfetta", "monopoli"]) ESENZIONE_ASL[slug] = ASL_BARI;

// ASL Città di Torino: https://www.aslcittaditorino.it/sportelli-per-pratiche-amministrative/ (aggiornata 04/09/2026, controllata 11/11/2026).
ESENZIONE_ASL.torino = {
  asl: "ASL Città di Torino",
  intro:
    "L'ASL Città di Torino indica che l'esenzione ticket per patologia (malattie croniche, malattie rare, malattie invalidanti, patologie oncologiche, attesa di trapianto) si chiede presso gli sportelli amministrativi del Distretto di competenza territoriale.",
  titoloPassi: "Come si chiede",
  comeSiPresenta: [
    "Agli sportelli amministrativi del Distretto di competenza per la tua residenza. Orario lun-ven 8:00-14:00, ultimo numero alle 13:30. Via Botticelli apre alle 10:00",
    "Circoscrizione 1: via Juvarra 19 (Presidio Oftalmico). Circoscrizione 8: corso Corsica 55",
    "Circoscrizione 2: via Farinelli 25 e via Gorizia 114. Circoscrizione 3: via Monginevro 130",
    "Circoscrizione 4: via Pacchiotti 4. Circoscrizione 5: Casa di Comunità Marco Antonetto, via Luzzatti 50",
    "Circoscrizione 6: via Montanaro 60, via Borgo Ticino 7 e via Botticelli 130 (10:00-14:00; ultimo numero 13:30)",
    "Circoscrizione 7: via Cigna 74, Lungo Dora Savona 26 e via Cavezzale 6",
  ],
  documenti: [
    "Per patologia: documentazione medica che attesti la patologia",
    "Per invalidità: verbale di invalidità",
    "Copia del codice fiscale / tessera sanitaria",
    "Copia del documento di identità",
  ],
  mail: "urp@aslcittaditorino.it",
  telefoni: [],
  paginaUrl: "https://www.aslcittaditorino.it/sportelli-per-pratiche-amministrative/",
  paginaLabel: "Sedi e orari degli sportelli · ASL Città di Torino",
  altriLink: [
    { label: "Esenzione per patologia", url: "https://www.aslcittaditorino.it/prestazioni/esenzione-ticket-per-patologia-malattia/" },
    { label: "Esenzione per invalidità", url: "https://www.aslcittaditorino.it/prestazioni/esenzione-per-invalidita/" },
  ],
  manca:
    "Le pagine non indicano se serve l'appuntamento, se si può inviare la domanda per email né i tempi di rilascio. Chiedi informazioni al Distretto o all'URP (urp@aslcittaditorino.it); questo indirizzo è per informazioni, non è indicato per presentare la domanda.",
  fonte: "ASL Città di Torino · sportelli per pratiche amministrative (aggiornata il 04/09/2026), pagine esenzione per patologia e invalidità; controllate il 11/11/2026. Risposta scritta URP del 29/10/2026",
};

// ATS Brescia: l'esenzione non è gestita dall'ATS ma dalle tre ASST (risposta scritta del 30/10/2026).
ESENZIONE_ASL.brescia = {
  asl: "ASST Spedali Civili di Brescia",
  intro:
    "L'ATS di Brescia ha precisato che le esenzioni non sono gestite dall'ATS ma dalle tre ASST del territorio: ASST Spedali Civili, ASST Garda e ASST Franciacorta. Per il Comune di Brescia fa riferimento l'ASST Spedali Civili. Secondo la Regione Lombardia, chi ha una patologia cronica presenta la richiesta agli sportelli territoriali «Scelta e Revoca» della ASST.",
  titoloPassi: "Dove si presenta",
  comeSiPresenta: [
    "Di persona allo sportello Scelta e Revoca, nella Casa di Comunità di viale Duca degli Abruzzi 13, Brescia (competente per Brescia e Collebeato)",
    "Orari: lunedì, martedì, giovedì e venerdì 8:30–13:30; mercoledì 8:30–16:00",
  ],
  documenti: [
    "Tessera sanitaria (TS-CNS)",
    "Certificazione rilasciata da un medico specialista di una struttura pubblica o privata accreditata",
  ],
  importante: "Per diabete e ipertensione la pagina dell'ASST dà precisazioni diverse sui documenti: leggile prima di andare.",
  mail: "frontoffice.bresciacentro@asst-spedalicivili.it",
  telefoni: [
    { etichetta: "Sportello Scelta e Revoca · rispondono lun, mar, gio e ven 14:30–15:30", numero: "030 3333730" },
    { etichetta: "Sportello Scelta e Revoca · stesso orario", numero: "030 3333731" },
  ],
  paginaUrl: "https://www.asst-spedalicivili.it/esenzione-dal-pagamento-ticket",
  paginaLabel: "Esenzione dal pagamento del ticket · ASST Spedali Civili",
  altriLink: [
    { label: "Ticket ed esenzioni · Regione Lombardia", url: "https://www.regione.lombardia.it/sanita/ticket-ed-esenzioni/ticket-esenzioni-prestazioni-ssr" },
  ],
  manca:
    "La pagina non indica se serve l'appuntamento né i tempi di rilascio: chiedili allo sportello. Per altri Comuni del Bresciano: ASST Garda (asst-garda.it/territori/assistenza-sanitaria-2) e ASST Franciacorta (asst-franciacorta.it, sezione Ticket ed esenzioni).",
  fonte:
    "ATS Brescia · risposta scritta dell'Ufficio Pubblica Tutela del 30/10/2026 · ASST Spedali Civili, pagina «Esenzione dal pagamento del ticket» (aggiornata il 21/10/2026, controllata il 05/11/2026) · Regione Lombardia, pagina «Ticket ed esenzioni»",
};

// ASST Lodi: risposta scritta del Direttore del Distretto Alto Lodigiano (30/10/2026).
ESENZIONE_ASL.lodi = {
  asl: "ASST di Lodi",
  intro:
    "L'ASST di Lodi indica che tutte le informazioni su come presentare la domanda di esenzione ticket sono sulla pagina dedicata del suo sito. Secondo la Regione Lombardia, chi ha una patologia cronica presenta la richiesta agli sportelli territoriali «Scelta e Revoca» della ASST.",
  titoloPassi: "Dove si presenta",
  comeSiPresenta: [
    "Di persona allo sportello Scelta e Revoca, nella Casa di Comunità di viale Savoia, palazzina ex Maternità, a Lodi (la pagina dell'ASST non indica il numero civico)",
    "Orari: dal lunedì al venerdì 8:30–12:30; il martedì e il giovedì anche 14:00–15:30",
    "Senza appuntamento: la pagina scrive «Accesso libero agli sportelli di scelta e revoca del medico»",
  ],
  documenti: [
    "Tessera sanitaria",
    "Certificazione rilasciata da un medico specialista di una struttura pubblica o privata accreditata (elenco della Regione Lombardia)",
  ],
  telefoni: [],
  paginaUrl: "https://www.asst-lodi.it/esenzioni-ticket",
  paginaLabel: "Esenzioni ticket · ASST di Lodi",
  altriLink: [
    { label: "Scelta e revoca · ASST di Lodi", url: "https://www.asst-lodi.it/scelta-revoca" },
    { label: "Ticket ed esenzioni · Regione Lombardia", url: "https://www.regione.lombardia.it/sanita/ticket-ed-esenzioni/ticket-esenzioni-prestazioni-ssr" },
  ],
  manca:
    "La pagina dello sportello non indica telefono né e-mail specifici, la data di aggiornamento, eventuali documenti oltre a quelli della Regione né i tempi di rilascio: chiedili all'ASST.",
  fonte:
    "ASST di Lodi · risposta scritta del Distretto Alto Lodigiano del 30/10/2026 · pagina «Scelta e revoca» (senza data di aggiornamento, controllata il 05/11/2026) · Regione Lombardia, pagina «Ticket ed esenzioni»",
};

// ASST Cremona: risposta scritta dell'Ufficio di Pubblica Tutela (18/11/2026).
ESENZIONE_ASL.cremona = {
  asl: "ASST Cremona",
  intro:
    "L'Ufficio di Pubblica Tutela dell'ASST Cremona indica la pagina della Regione Lombardia, valida per tutte le ASST lombarde, e come sportelli di riferimento gli Uffici di Scelta e Revoca. Secondo la Regione Lombardia, chi ha una patologia cronica presenta la richiesta agli sportelli territoriali «Scelta e Revoca» della ASST.",
  titoloPassi: "Dove si presenta",
  comeSiPresenta: [
    "Sportello Scelta e Revoca, via San Sebastiano 14, edificio B. Accesso senza appuntamento negli orari di apertura al pubblico: l’attestato di esenzione viene rilasciato subito",
    "Puoi anche inviare la richiesta per e-mail ordinaria (non serve la PEC): l’attestato ti viene mandato all’indirizzo e-mail che indichi",
    "Per malattia rara, porta la tessera sanitaria e il certificato del presidio ospedaliero abilitato",
    "Per reddito, puoi presentare l’autocertificazione allo sportello Scelta e Revoca o tramite il Fascicolo Sanitario Elettronico lombardo",
  ],
  documenti: [
    "Tessera sanitaria",
    "Certificazione rilasciata da un medico specialista di una struttura pubblica o privata accreditata",
  ],
  telefoni: [
    { etichetta: "Scelta e Revoca · lunedì–venerdì 9:00–12:30", numero: "0372 408635" },
    { etichetta: "Scelta e Revoca · secondo recapito", numero: "0372 408636" },
  ],
  paginaUrl: "https://www.regione.lombardia.it/sanita/ticket-ed-esenzioni/ticket-esenzioni-prestazioni-ssr",
  paginaLabel: "Ticket ed esenzioni · Regione Lombardia",
  altriLink: [
    { label: "Assistenza sanitaria ed esenzioni · ASST Cremona", url: "https://www.asst-cremona.it/strutture/gestione-cronicita-cremona-ex-cure-primarie" },
    { label: "Scelta e revoca · ASST Cremona", url: "https://www.asst-cremona.it/strutture/scelta-e-revoca" },
  ],
  manca:
    "Per l’invio per e-mail, l’ufficio non ha indicato i tempi di rilascio dell’attestato: chiedili allo sportello.",
  fonte:
    "ASST Cremona · risposta scritta dell'Ufficio di Pubblica Tutela del 18/11/2026 · Regione Lombardia, pagina «Ticket ed esenzioni» (controllata il 18/11/2026) · pagine ASST e Regione verificate il 23/11/2026 · seconda risposta scritta dell'UPT del 25/11/2026 (accesso senza appuntamento, presentazione di persona o per e-mail ordinaria)",
};

// ASST Franciacorta: risposta scritta dell'Ufficio Pubblica Tutela (11/12/2026). Distretti indicati: Chiari, Iseo, Palazzolo sull'Oglio, Orzinuovi.
const ASST_FRANCIACORTA: SchedaEsenzioneAsl = {
  asl: "ASST Franciacorta",
  intro:
    "Secondo l'Ufficio Pubblica Tutela dell'ASST Franciacorta, per l'esenzione per patologia cronica o malattia rara ti rivolgi all'ufficio Scelta e Revoca del Distretto in cui sei assistito. Puoi farlo di persona, online oppure con appuntamento.",
  titoloPassi: "Come si presenta",
  comeSiPresenta: [
    "Di persona all'ufficio Scelta e Revoca, dal lunedì al venerdì non festivo, 8:30–12:30",
    "Online sul sito dell'ASST (non con Internet Explorer): in primo piano, «Portale di Scelta e Revoca del Medico», «Pratiche di Scelta-Revoca», «Richiesta/Rinnovo/Revoca Esenzione per Patologia cronica/Patologia Rara»; inserisci i dati richiesti e invia dal portale",
    "Di persona con appuntamento preso online («Prenota con ZeroCoda»: «Scelta Revoca cambio del Medico», sede Chiari, poi scegli il Distretto: Chiari, Iseo, Palazzolo sull'Oglio o Orzinuovi)",
    "Per telefono al call center unico degli uffici Scelta e Revoca, 8:30–12:30, per prenotare l'appuntamento",
  ],
  mail: "upt@asst-franciacorta.it",
  telefoni: [
    { etichetta: "Call center unico Scelta e Revoca · 8:30–12:30", numero: "030 7103031" },
    { etichetta: "Ufficio Pubblica Tutela", numero: "030 7102313" },
  ],
  paginaUrl: "https://www.asst-franciacorta.it",
  paginaLabel: "Sito dell'ASST Franciacorta",
  manca:
    "L'ASST non ha indicato l'elenco dei documenti, il link al modulo né i tempi di rilascio dell'attestato: chiedili all'ufficio Scelta e Revoca del tuo Distretto o al call center.",
  fonte: "ASST Franciacorta · risposta scritta dell'Ufficio Pubblica Tutela dell'11/12/2026",
};
for (const slug of ["chiari", "iseo", "palazzolo-sull-oglio", "orzinuovi"]) ESENZIONE_ASL[slug] = ASST_FRANCIACORTA;

// Azienda ULSS 2 Marca Trevigiana: risposta scritta dell'URP (29/10/2026).
const ULSS2_TREVISO: SchedaEsenzioneAsl = {
  asl: "Azienda ULSS 2 Marca Trevigiana",
  intro:
    "L'URP dell'ULSS 2 indica la sezione \"Cittadino e famiglia\" del sito dell'Azienda, dove per ogni tipo di esenzione sono riportate le informazioni. Consiglia inoltre le FAQ sul Fascicolo Sanitario Elettronico (FSE), per sapere se si può chiedere l'esenzione per patologia e per verificare quella per reddito.",
  telefoni: [
    { etichetta: "URP Treviso", numero: "0422 322922" },
    { etichetta: "URP Asolo", numero: "0423 731994" },
    { etichetta: "URP Pieve di Soligo", numero: "0438 663608" },
  ],
  paginaUrl: "https://www.aulss2.veneto.it/cittadino-e-famiglia",
  paginaLabel: "Cittadino e famiglia · ULSS 2 Marca Trevigiana",
  manca:
    "L'URP non ha scritto i passaggi nella risposta ma rimanda alle pagine dell'Azienda e alle FAQ regionali sul FSE (salute.regione.veneto.it/lista-faq).",
  fonte: "Azienda ULSS 2 Marca Trevigiana · risposta scritta dell'URP del 29/10/2026",
};
for (const slug of ["treviso", "conegliano", "castelfranco-veneto", "montebelluna", "vittorio-veneto"]) ESENZIONE_ASL[slug] = ULSS2_TREVISO;

// ASL TO4: risposta scritta dell'URP (30/10/2026).
ESENZIONE_ASL["settimo-torinese"] = {
  asl: "ASL TO4",
  intro:
    "Secondo l'URP dell'ASL TO4, le esenzioni per patologia e i relativi rinnovi si chiedono per e-mail al Distretto sanitario di riferimento, oppure di persona su appuntamento.",
  comeSiPresenta: [
    "Per e-mail al tuo Distretto sanitario, allegando i documenti qui sotto (i contatti dei Distretti sono sulla pagina dell'ASL)",
    "Di persona, solo su appuntamento: dal lunedì al venerdì, 10:00 – 12:00",
    "L'appuntamento si prende al numero unico aziendale, dal lunedì al venerdì, 13:00 – 15:00",
    "Al Distretto di Ciriè-Lanzo le richieste vanno solo per e-mail alla Medicina Legale: certificatimedleg@aslto4.piemonte.it",
  ],
  documenti: [
    "Documentazione specialistica recente (non più vecchia di un anno) rilasciata da una struttura pubblica che attesta la patologia, oppure certificazione dell'INPS",
    "Documento d'identità",
    "Codice fiscale",
    "Recapito telefonico",
  ],
  telefoni: [{ etichetta: "Numero unico aziendale · appuntamenti e informazioni (lun–ven 13:00–15:00)", numero: "011 9176012" }],
  paginaUrl: "https://www.aslto4.piemonte.it/pagamento-ticket-ed-esenzioni-ticket-visite-ed-esami-specialistici",
  paginaLabel: "Pagina dell'ASL TO4 su ticket ed esenzioni",
  manca: "L'ASL non ha indicato i tempi di rilascio né il modulo. Gli indirizzi e-mail dei Distretti sono sulla pagina ufficiale.",
  fonte: "ASL TO4 · risposta scritta dell'URP del 30/10/2026",
};

// ASP Reggio Calabria: risposta scritta dell'URP (29/10/2026). Il logo dell'ASP non va usato senza autorizzazione.
ESENZIONE_ASL["reggio-calabria"] = {
  asl: "ASP Reggio Calabria",
  intro:
    "Secondo l'URP dell'ASP di Reggio Calabria, la richiesta di esenzione per patologia cronica o malattia rara si presenta agli sportelli Scelta/Revoca ed Esenzioni del Poliambulatorio o del Distretto sanitario di competenza, oppure si invia in digitale.",
  comeSiPresenta: [
    "Di persona: agli sportelli Scelta/Revoca ed Esenzioni del tuo Distretto o Poliambulatorio, in base alla residenza o al domicilio sanitario. Non serve prenotare",
    "Da casa: con PEC o e-mail ordinaria ai contatti del tuo Distretto o Poliambulatorio di riferimento",
    "Gli orari dei singoli sportelli sono sulla pagina dei Distretti sanitari dell'ASP (per esempio, in diverse sedi martedì, giovedì e venerdì mattina)",
    "Allo sportello l'attestato di esenzione viene rilasciato subito, dopo la verifica dei requisiti",
  ],
  documenti: [
    "Copia del documento d'identità in corso di validità",
    "Copia della tessera sanitaria",
    "Certificazione medica di uno specialista di una struttura pubblica (o idonea documentazione medico-legale) che attesta la patologia e indica il codice",
    "Se invii per PEC o e-mail: modulo di richiesta firmato, con dichiarazione sostitutiva (DPR 445/2000) di conformità all'originale dei documenti allegati",
  ],
  telefoni: [],
  paginaUrl: "https://www.asprc.it",
  paginaLabel: "Sito dell'ASP di Reggio Calabria (sezione Modulistica)",
  manca:
    "L'ASP non ha indicato i tempi di rilascio quando si invia per e-mail o PEC, né gli indirizzi dei singoli Distretti: li trovi sulla pagina dei Distretti sanitari.",
  fonte: "ASP Reggio Calabria · risposta scritta dell'URP del 29/10/2026",
};

// ASL 5 Liguria (Distretti 17, 18, 19): modulo ufficiale "Esenzione per patologia - invalidità" e avviso all'utenza del 30/09/2026.
function asl5(sportello: string, mail: string, telefono: string, orari: string): SchedaEsenzioneAsl {
  return {
    asl: "ASL 5 Liguria · Distretti 17, 18 e 19",
    intro:
      "Per far registrare sul libretto sanitario una patologia cronica o un'invalidità, ci si rivolge al presidio dell'anagrafe sanitaria competente per la propria residenza anagrafica (o domicilio sanitario).",
    titoloPassi: "Come si presenta la richiesta",
    comeSiPresenta: [
      "Per e-mail all'indirizzo del distretto di appartenenza, oppure con accesso libero nei giorni e negli orari del distretto (il modulo non richiede l'appuntamento)",
      `Sportello: ${sportello}. Orari (avviso ASL 5 del 30/09/2026): ${orari}`,
      "Si compila il modulo «Richiesta di riconoscimento esenzione ticket per patologia cronica o invalidità»",
    ],
    documenti: [
      "Per patologia cronica, copia di uno di questi: certificato recente con diagnosi e codice della patologia rilasciato da un medico specialista di una struttura pubblica; cartella clinica di una struttura ospedaliera pubblica; verbale di invalidità; cartella clinica di una struttura ospedaliera privata accreditata (previa valutazione del medico del Distretto); certificati delle Commissioni mediche degli Ospedali militari; certificazioni di istituzioni sanitarie pubbliche di Paesi dell'Unione europea",
      "Per invalidità, copia del verbale rilasciato dalla pertinente commissione medica",
      "Documento di riconoscimento del richiedente",
      "Codice fiscale / tessera sanitaria delle persone interessate",
      "Se serve delega: documento del delegato e del delegante. Con tutore o amministratore di sostegno: documento del tutore/amministratore e della persona tutelata. Per un minore: documenti di entrambi i genitori e delega del genitore non convivente",
    ],
    mail,
    telefoni: [{ etichetta: `Anagrafe sanitaria ${sportello}`, numero: telefono }],
    paginaUrl:
      "https://www.asl5.liguria.it/PerilCittadino/Serviziterritoriali/CurePrimarieeAttivit%C3%A0Distrettuali/Attivit%C3%A0dianagrafesanitaria-Moduli.aspx",
    paginaLabel: "Modulistica ASL 5 · Esenzione per patologia - invalidità",
    manca:
      "Le pagine ASL 5 non indicano i tempi di rilascio né una soglia di invalidità: il modulo parla di «invalidità» in generale.",
    fonte: "ASL 5 Liguria · modulo «Esenzione per patologia - invalidità» e avviso all'utenza del 30/09/2026",
  };
}
ESENZIONE_ASL.sarzana = asl5(
  "Sarzana, via Paci 1",
  "anagrafe.sz@asl5.liguria.it",
  "0187 604318 · 0187 604332 · 0187 604704",
  "dal lunedì al venerdì 8:00–12:00, martedì e giovedì 14:30–16:00",
);
ESENZIONE_ASL["la-spezia"] = asl5(
  "La Spezia, via XXIV Maggio 141",
  "anagrafe.sp@asl5.liguria.it",
  "0187 533580",
  "dal lunedì al venerdì 8:00–12:00, martedì e giovedì 14:00–16:00",
);

// AUSL della Romagna: pagina ufficiale «Esenzione dal ticket per patologia e malattia cronica» (aggiornata il 16/04/2024, letta il 30/10/2026).
// L'URP di Rimini ha rimandato a questa pagina per iscritto (30/10/2026). Imola ha un'altra azienda sanitaria.
const AUSL_ROMAGNA: SchedaEsenzioneAsl = {
  asl: "AUSL della Romagna",
  intro:
    "Il diritto all'esenzione è certificato da un promemoria di attestato di esenzione, rilasciato dallo sportello territoriale dell'AUSL di residenza. Lì devi presentare la certificazione della patologia.",
  titoloPassi: "Come si ottiene",
  comeSiPresenta: [
    "Allo sportello territoriale dell'AUSL (sportelli unici CUP) della tua residenza, con la certificazione della patologia",
    "La certificazione deve essere emessa dallo specialista di una struttura pubblica, durante una visita del Servizio sanitario nazionale (non in libera professione), sulla modulistica prevista",
    "L'esenzione viene registrata nell'Anagrafe Regionale degli Assistiti e inviata in automatico al tuo medico di famiglia o pediatra",
  ],
  importante:
    "Per usare l'esenzione, il medico di famiglia, il pediatra o lo specialista deve scrivere il codice della patologia nell'apposito campo dell'impegnativa, per visite, esami o farmaci. L'esenzione può valere solo per le prestazioni specifiche collegate alla malattia (allegati 8 e 8bis del DPCM 2017) oppure essere generica, a valutazione di chi prescrive. La tessera può avere scadenza illimitata o limitata, secondo la patologia (DM 23 novembre 2012 e circolare regionale n. 11 del 12 luglio 2013). Se risiedi in un'altra regione ma sei assistito in Romagna, presenta la certificazione alla tua AUSL di residenza e porta poi agli sportelli romagnoli l'attestato che ti rilasciano.",
  telefoni: [],
  paginaUrl: "https://www.auslromagna.it/servizi/ticket/esenzioni/per-patologia-e-malattia-cronica",
  paginaLabel: "Pagina dell'AUSL Romagna sull'esenzione per patologia",
  manca:
    "L'AUSL non indica l'elenco preciso dei documenti da portare oltre alla certificazione, se serve l'appuntamento, i tempi di rilascio né se si può inviare per mail. Gli orari e le sedi degli sportelli unici CUP sono sul sito dell'AUSL.",
  fonte: "AUSL della Romagna · pagina ufficiale sull'esenzione per patologia e risposta scritta dell'URP di Rimini del 30/10/2026",
};
for (const slug of ["rimini", "riccione", "ravenna", "faenza", "forli", "cesena"]) ESENZIONE_ASL[slug] = AUSL_ROMAGNA;

// Gorizia: risposta scritta dell'Ufficio Anagrafe Sanitaria di Gorizia (30/10/2026), che completa la scheda ASUGI.
ESENZIONE_ASL.gorizia = {
  ...ESENZIONE_ASUGI,
  intro:
    "L'Ufficio Anagrafe Sanitaria di Gorizia (ASUGI) indica come chiedere la registrazione dell'esenzione per malattie croniche e invalidanti o per malattie rare.",
  titoloPassi: "Come si presenta",
  comeSiPresenta: [
    "Allo sportello: puoi andare tu, una persona delegata oppure l'amministratore di sostegno o il tutore",
    "Per e-mail, oppure per PEC",
    "In ogni caso con la documentazione indicata sulla pagina ASUGI",
  ],
  telefoni: [{ etichetta: "Ufficio Anagrafe Sanitaria Gorizia", numero: "0481 592860" }],
  paginaUrl: "https://asugi.sanita.fvg.it/it/servizi/dist_amm_esenz_malattie_croniche.html",
  paginaLabel: "Pagina ASUGI: esenzione ticket per malattie croniche e invalidanti",
  manca:
    "L'ufficio non ha scritto l'indirizzo e-mail e la PEC, né se serve l'appuntamento o i tempi di rilascio: li trovi sulla pagina ASUGI o chiamando l'ufficio.",
  fonte: "ASUGI · risposta scritta dell'Ufficio Anagrafe Sanitaria di Gorizia del 30/10/2026",
};

// ASL Bari, Distretto unico di Bari: Guida ai Servizi del Distretto e pagine "Tipologia procedimenti amministrativi" e informativa
// dell'Anagrafe (sist.sanita.puglia.it), lette il 02/11/2026. I documenti non riportano una data di redazione.
ESENZIONE_ASL.bari = {
  asl: "ASL Bari · Distretto unico di Bari",
  intro:
    "L'attestato di esenzione per patologia è rilasciato dagli operatori dell'Anagrafe assistibili del Distretto, dopo la verifica del diritto da parte del medico dei servizi. Per l'esenzione per invalidità civile, di lavoro, di servizio o di guerra serve il verbale di invalidità.",
  titoloPassi: "Dove si presenta",
  comeSiPresenta: [
    "Per e-mail all'Anagrafe sanitaria del Distretto, indicando sempre un numero di telefono e un indirizzo e-mail per eventuali contatti",
    "Oppure consegnando l'istanza di persona, con fotocopie, in una delle sedi dell'Anagrafe: via Caduti di Via Fani 25 (Murat), via Aquilino 1 (Japigia), vico Traversa 11 (Santo Spirito), presso l'Ospedale Di Venere (Carbonara), via Cacudi 31 (San Paolo), via Giulio Petroni 47 (Carrassi)",
    "Orari di consegna: dal lunedì al venerdì 8:00–12:00. Più un pomeriggio 15:00–17:00: martedì a Murat, Santo Spirito e Carbonara; giovedì a Japigia e Carrassi; mercoledì a San Paolo",
    "Il rilascio è «in tempo reale salvo casi particolari»",
  ],
  documenti: [
    "Per patologia e malattia rara: certificazione specialistica di struttura pubblica oppure cartella clinica; copia della tessera sanitaria; copia del documento di identità",
    "Per invalidità civile, lavoro, servizio, guerra: verbale di invalidità; copia della tessera sanitaria; copia del documento di identità",
  ],
  mail: "anagrafesanitaria.dssbari@asl.bari.it",
  telefoni: [{ etichetta: "Anagrafe sanitaria · informazioni telefoniche", numero: "080 5842719" }],
  paginaUrl: "https://sist.sanita.puglia.it/de/web/asl-bari/distretti-socio-sanitari_det/-/journal_content/56/25619/dss-unico-bari",
  paginaLabel: "Pagina ASL Bari · Distretto unico di Bari",
  manca:
    "I documenti dell'ASL che descrivono la procedura non riportano una data di aggiornamento. Non sono indicati i tempi specifici per l'esenzione per invalidità né se serve l'appuntamento.",
  fonte: "ASL Bari · Guida ai Servizi del Distretto, procedimenti amministrativi e informativa dell'Anagrafe (sist.sanita.puglia.it)",
};

// ASL Salerno: pagina "Esenzione ticket" (aslsalerno.it), letta il 02/11/2026; la pagina non riporta una data di aggiornamento.
function aslSalerno(distretto: string, mail: string): SchedaEsenzioneAsl {
  return {
    asl: `ASL Salerno · Distretto di ${distretto}`,
    intro:
      "L'esenzione per malattie croniche si chiede al Servizio di medicina di base del Distretto di appartenenza, presentando una certificazione che attesti una o più malattie dell'elenco, rilasciata da una struttura ospedaliera o ambulatoriale pubblica. Con questa si ottiene un attestato di esenzione con il codice della malattia e le prestazioni esenti.",
    titoloPassi: "Come si presenta la richiesta",
    comeSiPresenta: [
      "Di persona agli Sportelli Esenzione del Distretto di appartenenza",
      `Oppure per e-mail ordinaria all'indirizzo del proprio distretto di residenza (${mail}), allegando in PDF carta di identità e tessera sanitaria (fronte e retro): la risposta con il certificato provvisorio di esenzione arriva sulla stessa casella. La pagina indica questa via per chi chiede l'autocertificazione per la prima volta per reddito o per patologia/condizione`,
    ],
    documenti: [
      "Certificazione di una o più malattie dell'elenco, rilasciata da una struttura ospedaliera o ambulatoriale pubblica. Sono validi anche: cartella clinica di una struttura ospedaliera pubblica; verbale di invalidità; cartella clinica di una struttura ospedaliera privata accreditata (previa valutazione del medico del Distretto sanitario); certificati delle Commissioni mediche degli Ospedali militari; certificazioni di istituzioni sanitarie pubbliche di Paesi dell'Unione europea",
      "Carta di identità e tessera sanitaria (fronte e retro) in PDF se si scrive per e-mail",
    ],
    mail,
    telefoni: [],
    paginaUrl: "https://www.aslsalerno.it/pagina2502_esenzione-ticket.html",
    paginaLabel: "Pagina ASL Salerno · Esenzione ticket",
    manca:
      "La pagina non indica indirizzo, telefono e orari degli Sportelli Esenzione, né l'appuntamento. Per l'esenzione per invalidità non descrive documenti né ufficio. La pagina non riporta la data di aggiornamento.",
    fonte: "ASL Salerno · pagina «Esenzione ticket» (aslsalerno.it)",
  };
}
ESENZIONE_ASL["nocera-inferiore"] = aslSalerno("Nocera Inferiore", "ds60.ticket@aslsalerno.it");
ESENZIONE_ASL.angri = aslSalerno("Angri/Scafati", "ds61.ticket@aslsalerno.it");
ESENZIONE_ASL.scafati = aslSalerno("Angri/Scafati", "ds61.ticket@aslsalerno.it");
ESENZIONE_ASL.sarno = aslSalerno("Sarno/Pagani", "ds62.ticket@aslsalerno.it");
ESENZIONE_ASL.pagani = aslSalerno("Sarno/Pagani", "ds62.ticket@aslsalerno.it");
ESENZIONE_ASL["cava-de-tirreni"] = aslSalerno("Cava de' Tirreni/Costa d'Amalfi", "ds63.ticket@aslsalerno.it");
ESENZIONE_ASL.eboli = aslSalerno("Eboli/Buccino", "ds64.ticket@aslsalerno.it");
ESENZIONE_ASL.battipaglia = aslSalerno("Battipaglia", "ds65.ticket@aslsalerno.it");
ESENZIONE_ASL.salerno = aslSalerno("Salerno", "ds66.ticket@aslsalerno.it");

// AUSL Ferrara: risposta scritta dell'URP del 02/11/2026, che riporta il testo della pagina ufficiale.
ESENZIONE_ASL.ferrara = {
  asl: "AUSL Ferrara",
  intro:
    "Hanno diritto all'esenzione per patologia i cittadini con malattie croniche tra quelle previste dal DPCM 12 gennaio 2017 (Nuovi LEA): cittadini italiani, comunitari e stranieri iscritti al Servizio sanitario nazionale, e cittadini comunitari con tessera sanitaria (TEAM).",
  titoloPassi: "Come si chiede",
  comeSiPresenta: [
    "A Ferrara: Sportello Unico CUP, Casa della Salute «Cittadella San Rocco», Corso della Giovecca 203, Settore 4. Aperto dal lunedì al venerdì dalle 8.00 alle 13.00 (il pomeriggio dalle 14.30 alle 16.30 lo sportello è aperto solo per i referti di laboratorio e per le pratiche di mancata disdetta)",
    "Gli altri Sportelli Unici CUP della provincia (Argenta, Codigoro, Comacchio, Copparo, Bondeno, Cento e altri) hanno indirizzi e orari sulla pagina ufficiale",
    "Agli Sportelli Unici CUP: la persona interessata, o chi ha una delega, presenta la certificazione della patologia, rilasciata su apposito modulo da uno specialista di una struttura pubblica",
    "Il diritto all'esenzione risulta sul documento di iscrizione al Servizio sanitario regionale che rilasciano gli Sportelli Unici CUP. L'AUSL registra l'esenzione e la comunica al tuo medico di famiglia o pediatra",
    "Malattia rara: ti rivolgi allo Sportello Unico CUP dell'AUSL di residenza con il certificato di diagnosi rilasciato da uno dei Centri accreditati della Rete nazionale malattie rare",
    "Puoi chiedere la registrazione dell’esenzione per invalidità anche dal Portale del Cittadino, con SPID, se risiedi in provincia di Ferrara o sei assistito dall’AUSL di Ferrara",
    "Invalidità: lo Sportello Unico CUP dell'AUSL di residenza rilascia la certificazione di esenzione a chi (o il suo delegato) presenta il documento che attesta lo stato di invalidità. Stato e grado di invalidità li accerta la Commissione medica dell'AUSL di residenza",
    "Hanno diritto all'esenzione per invalidità, tra gli altri, i cittadini con invalidità civile, di guerra o del lavoro, con cecità o sordomutismo, iscritti al Servizio sanitario nazionale. Per i cittadini comunitari con tessera TEAM, la certificazione di invalidità rilasciata all'estero la valuta un medico funzionario del Distretto",
  ],
  importante:
    "Per usare l'esenzione, il medico di famiglia, il pediatra o lo specialista deve scrivere il codice della patologia (o dell'invalidità riconosciuta) nell'apposito campo dell'impegnativa. L'esenzione può essere totale o parziale (solo le prestazioni legate alla patologia) e la tessera può avere scadenza limitata o illimitata.",
  telefoni: [{ etichetta: "Call center CUP", numero: "800 532 000" }],
  paginaUrl: "https://www.ausl.fe.it/come-fare-per/esenzioni-ticket",
  paginaLabel: "Esenzioni ticket · AUSL Ferrara",
  altriLink: [
    { label: "Portale del Cittadino · AUSL Ferrara", url: "https://www.ausl.fe.it/servizi-e-prestazioni/portalecittadino" },
    {
      label: "Sportelli Unici CUP · AUSL Ferrara",
      url: "https://www.ausl.fe.it/servizi-e-prestazioni/esami-e-analisi/c-u-p",
    },
    {
      label: "Malattie, codici e prestazioni esenti · Ministero della Salute",
      url: "http://www.salute.gov.it/portale/esenzioni/homeEsenzioni.jsp",
    },
  ],
  manca:
    "La pagina dello Sportello Unico CUP non dice se per le esenzioni serva l'appuntamento (lo indica solo per l'iscrizione al Servizio sanitario dei cittadini extracomunitari) né i tempi di rilascio e le regole sulla delega: chiedili allo Sportello Unico CUP.",
  fonte: "AUSL Ferrara · risposte scritte dell'URP del 02/11/2026 e del 16/11/2026 (che rimanda alla stessa pagina «Esenzioni ticket») e pagine ufficiali «Esenzioni ticket» (aggiornata l'11/06/2025) e «Sportello Unico - CUP» (aggiornata il 29/10/2026) · Portale del Cittadino verificato il 23/11/2026",
};

// AUSL di Imola: risposta scritta dell'URP del 18/11/2026 (solo indicazione delle pagine ufficiali; dettagli non inseriti).
ESENZIONE_ASL.imola = {
  asl: "AUSL di Imola",
  intro:
    "L'URP dell'AUSL di Imola indica che le esenzioni vengono registrate presso l'Anagrafe sanitaria dell'Azienda USL e che tutte le informazioni sono nelle due pagine ufficiali qui sotto.",
  comeSiPresenta: [
    "Sportello Unico distrettuale – Anagrafe sanitaria, piazzale Giovanni dalle Bande Nere 11. Orari: lunedì–venerdì 8:00–12:45, martedì anche 14:30–17:30, sabato 8:00–12:00",
    "Per patologia, presenta allo sportello il certificato dello specialista su apposito modulo",
    "Per reddito, controlla il Fascicolo Sanitario Elettronico. Se l’esenzione non risulta e hai i requisiti, consulta la procedura regionale di autocertificazione",
  ],
  telefoni: [{ etichetta: "Anagrafe sanitaria · 8:00–10:00", numero: "0542 604313" }, { etichetta: "URP · Azienda USL di Imola", numero: "0542 604121" }],
  paginaUrl: "https://www.ausl.imola.bo.it/flex/cm/pages/ServeBLOB.php/L/IT/IDPagina/5055",
  paginaLabel: "Esenzioni · pagina indicata dall'URP dell'AUSL di Imola",
  altriLink: [
    { label: "Anagrafe sanitaria e orari · Guida regionale", url: "https://guidaservizi.fascicolo-sanitario.it/dettaglio/luogo/3155530/3152788" },
    { label: "Esenzione per patologia · Guida regionale", url: "https://guidaservizi.fascicolo-sanitario.it/dettaglio/prestazione/3152780" },
    { label: "Esenzione per reddito · Regione Emilia-Romagna", url: "https://salute.regione.emilia-romagna.it/cure-primarie/ticket-esenzioni/esenzioni/esenzione-ticket-per-reddito" },
    {
      label: "Seconda pagina indicata dall'URP dell'AUSL di Imola",
      url: "https://www.ausl.imola.bo.it/flex/cm/pages/ServeBLOB.php/L/IT/IDPagina/30",
    },
  ],
  manca:
    "Per i tempi di rilascio puoi chiedere allo sportello.",
  fonte: "AUSL di Imola · risposta scritta dell'URP del 18/11/2026 · Guida ai servizi e Regione Emilia-Romagna, consultate il 23/11/2026",
};

// ASP Catanzaro: risposta scritta dell'URP del 02/11/2026 (distretti citati: Catanzaro e Lamezia Terme).
ESENZIONE_ASL.catanzaro = {
  asl: "ASP Catanzaro",
  intro:
    "La richiesta di esenzione per patologia si presenta agli sportelli del Servizio Cure Primarie – Assistenza Integrativa ed Esenzione Ticket dell'ASP di Catanzaro, oppure nei distretti sanitari territoriali, come quelli di Lamezia Terme e di Catanzaro.",
  titoloPassi: "Dove si presenta",
  comeSiPresenta: [
    "Agli sportelli del Servizio Cure Primarie – Assistenza Integrativa ed Esenzione Ticket, all'ASP o nel distretto sanitario territoriale (per esempio Lamezia Terme o Catanzaro)",
  ],
  documenti: [
    "Certificato medico che attesti la patologia cronica o rara, rilasciato da uno specialista di una struttura pubblica",
    "Tessera sanitaria (TS-CNS) in corso di validità",
    "Documento di identità valido",
    "Se la richiesta è collegata a un'invalidità riconosciuta: il verbale di invalidità civile rilasciato dalla commissione medica di prima istanza",
  ],
  telefoni: [{ etichetta: "URP ASP Catanzaro, Via Acri 24 (lun–ven 9–12)", numero: "0961 7033543" }],
  mail: "urp@asp.cz.it",
  manca:
    "L'ASP non ha indicato indirizzi e orari degli sportelli del Servizio, se serve l'appuntamento, se si può inviare per mail o PEC né i tempi di rilascio: chiedili all'URP dell'ASP o al tuo distretto.",
  fonte: "ASP Catanzaro · risposta scritta dell'URP del 02/11/2026",
};
// Lamezia Terme: in più i dati della pagina ufficiale del Servizio (aggiornata il 15/10/2026, letta il 02/11/2026).
ESENZIONE_ASL["lamezia-terme"] = {
  ...ESENZIONE_ASL.catanzaro,
  intro:
    "A Lamezia Terme la richiesta di esenzione per patologia si presenta agli sportelli del Servizio Assistenza Integrativa ed Esenzione Ticket del Distretto, in Piazza Borelli 12, piano terra.",
  comeSiPresenta: [
    "Di persona agli sportelli del Servizio Assistenza Integrativa ed Esenzione Ticket, Distretto Socio Sanitario di Lamezia Terme, Piazza Borelli 12, piano terra",
  ],
  telefoni: [
    { etichetta: "Segreteria del Servizio (11:30–12:30)", numero: "0968 208403" },
    { etichetta: "URP, sportello Ospedale di Lamezia (lun–ven 9–12)", numero: "0968 208919" },
  ],
  paginaUrl:
    "https://www.asp.cz.it/distretti-sanitari/distretto-socio-sanitario-di-lamezia-terme/cure-primarie-servizio-assistenza-integrativa-ed-esenzione-ticket/",
  paginaLabel: "Servizio Assistenza Integrativa ed Esenzione Ticket · ASP Catanzaro",
  manca:
    "La pagina dell'ASP non indica i giorni e gli orari di apertura al pubblico, se serve l'appuntamento, se si può inviare per mail o PEC né i tempi di rilascio: chiedili alla segreteria al telefono.",
  fonte:
    "ASP Catanzaro · risposta scritta dell'URP del 02/11/2026 e pagina ufficiale del Servizio (aggiornata il 15/10/2026)",
};

// ASST Lecco: l'Ufficio di Pubblica Tutela ha indicato solo la pagina ufficiale con l'elenco delle esenzioni (02/11/2026).
ESENZIONE_ASL.lecco = {
  asl: "ASST Lecco",
  intro:
    "L'URP dell'ASST Lecco indica che le richieste relative alle esenzioni non passano da lui: vanno presentate direttamente agli sportelli Scelta e Revoca presenti su tutto il territorio provinciale, oppure online dallo sportello SIOC (Servizio Istanze Online Cittadino), a cui ci si registra senza bisogno dello SPID.",
  titoloPassi: "Dove si presenta",
  comeSiPresenta: [
    "Di persona all'Ufficio Scelta e Revoca di Lecco, nella Casa di Comunità di Via Ghislanzoni 9. Sportelli aperti il lunedì e il mercoledì dalle 8.00 alle 13.00 e dalle 14.00 alle 15.50, il martedì, giovedì e venerdì dalle 8.00 alle 13.00",
    "Per informazioni telefoniche: 0341 253713, il martedì, giovedì e venerdì dalle 14.00 alle 15.30",
    "Gli altri sportelli della provincia (Bellano, Calolziocorte, Casatenovo, Merate, Mandello del Lario e altri) hanno indirizzi e orari sulla pagina ufficiale",
    "Online dallo sportello SIOC (serve registrarsi, non serve lo SPID)",
    "Per pratiche per conto di un'altra persona agli sportelli serve la delega: il modulo è sulla pagina ufficiale",
  ],
  documenti: [
    "Patologia cronica: certificazione rilasciata da un medico specialista di una struttura pubblica o privata accreditata, e tessera sanitaria. L'esenzione vale per le prestazioni correlate alla patologia",
    "Malattia rara: certificazione redatta su apposita modulistica dal Presidio ospedaliero abilitato a diagnosticare la malattia rara",
    "Invalidità civile riconosciuta dall'INPS: il verbale che attesta l'invalidità, da portare agli sportelli Scelta e Revoca",
  ],
  importante:
    "Gli orari possono cambiare durante festività, ponti ed estate: l'ASST invita a contattare lo sportello. Agli sportelli si pagano solo con carte o bancomat, non in contanti.",
  telefoni: [
    { etichetta: "Scelta e Revoca di Lecco (mar, gio, ven 14.00–15.30)", numero: "0341 253713" },
    { etichetta: "URP ASST Lecco", numero: "0341 489105" },
  ],
  paginaUrl: "https://www.asst-lecco.it/scelta-e-revoca/",
  paginaLabel: "Sportelli Scelta e Revoca · ASST Lecco",
  altriLink: [
    { label: "Sportello online SIOC · ASST Lecco", url: "https://sioc.asst-lecco.it/SIOC/" },
    { label: "Esenzioni · ASST Lecco", url: "https://www.asst-lecco.it/esenzioni/" },
  ],
  manca:
    "L'ASST non indica i tempi di rilascio: chiedili allo sportello Scelta e Revoca. La pagina non dice se per le esenzioni serva l'appuntamento: chiedilo allo sportello. L'elenco dei documenti viene dalla scheda informativa di Regione Lombardia, aggiornata al 22/08/2019: conferma allo sportello che sia ancora valido.",
  fonte:
    "ASST Lecco · risposta dell'Ufficio di Pubblica Tutela del 02/11/2026 e risposta dell'URP del 02/11/2026 · pagina ufficiale «Scelta e Revoca» (aggiornata il 24/08/2026) · Regione Lombardia, scheda informativa «Ticket ed Esenzioni» (aggiornata al 22/08/2019)",
};

// ASL Napoli 2 Nord, Distretto 39 (Villaricca, Qualiano, Calvizzano): pagine «Esenzioni per patologia» e «Centro Unico
// Prenotazioni (CUP)» (pubblicate il 12/03/2025, aggiornate al 20/03/2025) e scheda del Distretto (aggiornata al 16/04/2026)
// sul portale trasparenza.aslnapoli2nord.it, lette il 02/11/2026.
ESENZIONE_ASL.villaricca = {
  asl: "ASL Napoli 2 Nord · Distretto 39",
  intro:
    "Il Distretto 39 assiste i residenti dei Comuni di Villaricca, Qualiano e Calvizzano. Secondo la pagina dell'ASL, l'esenzione va richiesta all'ASL territorialmente competente. Il Centro Unico Prenotazioni (CUP) del Distretto gestisce le esenzioni per patologia con documentazione sanitaria e/o verbale di invalidità civile.",
  titoloPassi: "Dove si presenta",
  comeSiPresenta: [
    "Nella sede del Distretto 39 a Villaricca, in Corso Italia (adiacenze Carabinieri), dove si trovano gli sportelli del CUP",
    "Se non puoi andare di persona, serve una delega scritta e firmata, con il documento d'identità in corso di validità del delegato e del delegante",
  ],
  documenti: [
    "Documento di identità, tessera sanitaria e codice fiscale",
    "Certificato medico recente (massimo 3 mesi) che attesta la malattia, rilasciato da uno specialista di una struttura pubblica o accreditata",
    "Oppure copia della cartella clinica (la valuta un medico dell'ASL) rilasciata da un ospedale pubblico o da una struttura accreditata",
    "Copia del verbale di invalidità, se c'è",
  ],
  mail: "distretto39@aslnapoli2nord.it",
  pec: "distretto39@pec.aslnapoli2nord.it",
  telefoni: [{ etichetta: "Distretto 39 · attivo dal lunedì al venerdì, 9:00–13:00", numero: "081 18840135" }],
  paginaUrl: "https://trasparenza.aslnapoli2nord.it/index.php?id_cat=0&id_doc=19292&id_oggetto=13",
  paginaLabel: "Pagina ASL Napoli 2 Nord · Esenzioni per patologia",
  manca:
    "Le pagine non indicano gli orari degli sportelli del CUP, se serve la prenotazione né i tempi di rilascio. E-mail e PEC sono quelle generali del Distretto: le pagine non dicono che si possa presentare la richiesta per via telematica. Le pagine sono state aggiornate il 20/03/2025.",
  fonte: "ASL Napoli 2 Nord · portale trasparenza, pagine del Distretto 39 (lette il 02/11/2026)",
};

// ASL Biella: l'URP ha indicato per iscritto la pagina ufficiale (risposta del 02/11/2026).
ESENZIONE_ASL.biella = {
  asl: "ASL Biella",
  intro:
    "Per sapere come ottenere e rinnovare l'esenzione ticket, l'ASL Biella rimanda alla sua pagina ufficiale: la trovi con il pulsante qui sotto.",
  telefoni: [],
  paginaUrl: "https://aslbi.piemonte.it/come-fare-per/come-ottenere-e-rinnovare-lesenzione-ticket",
  paginaLabel: "Come ottenere e rinnovare l'esenzione ticket · ASL Biella",
  manca:
    "La risposta ricevuta dall'ASL non indica sedi, orari, appuntamento, documenti né tempi: consulta la pagina ufficiale o chiedi all'ASL.",
  fonte: "ASL Biella · risposta scritta dell'URP del 02/11/2026",
};

// Masserano (BI): rientra nell'ASL BI, stessa scheda di Biella.
ESENZIONE_ASL.masserano = ESENZIONE_ASL.biella;

// ASST Papa Giovanni XXIII (Bergamo): l'URP ha indicato per iscritto le pagine ufficiali (risposta del 02/11/2026).
ESENZIONE_ASL.bergamo = {
  asl: "ASST Papa Giovanni XXIII",
  intro:
    "L'URP dell'ASST Papa Giovanni XXIII indica che i cittadini che fanno capo all'ASST devono rivolgersi al proprio Distretto di residenza (Borgo Palazzo – Bergamo e Valli). Le pagine ufficiali sulle esenzioni ticket sono qui sotto.",
  comeSiPresenta: [
    "Di norma negli Uffici di scelta/revoca del Distretto di residenza: ti rilasciano l'attestato di esenzione se presenti la documentazione richiesta",
    "A Bergamo: Ufficio Scelta e Revoca di Borgo Palazzo, Via Borgo Palazzo 130, Padiglione 6B. Registra le esenzioni per patologia cronica, malattia rara e invalidità civile",
    "Accesso libero senza prenotazione dal lunedì al venerdì dalle 8.30 alle 12.00. Dal lunedì al giovedì dalle 14.00 alle 15.30 solo su appuntamento online dal sito ZeroCoda: se non puoi venire, cancella la prenotazione con lo stesso strumento",
    "Per le pratiche per conto di altri servono la delega e la copia del documento d'identità del delegante",
    "Per sapere se hai diritto all'esenzione, la pagina dell'ASST rimanda al sito di Regione Lombardia",
  ],
  importante:
    "Se risiedi in un'altra regione, l'ASST non può rilasciare l'attestato di esenzione (con l'avvio dell'Anagrafe Nazionale degli Assistiti): va chiesto all'ASL del tuo Comune di residenza.",
  mail: "sceltarevoca.bergamo@asst-pg23.it",
  telefoni: [{ etichetta: "URP ASST Papa Giovanni XXIII", numero: "035 2675010" }],
  paginaUrl: "https://www.asst-pg23.it/come-fare/pagamento-ticket/esenzioni",
  paginaLabel: "Esenzioni ticket · ASST Papa Giovanni XXIII",
  altriLink: [
    {
      label: "Case di Comunità: scelta e revoca, esenzioni · ASST Papa Giovanni XXIII",
      url: "https://www.asst-pg23.it/servizi-territoriali/case-comunita/scelta-revoca-del-medico-esenzioni-smarrimento-tessera-pinpuk-deleghe-FSE-assistenza-allestero",
    },
  ],
  manca:
    "L'ASST non indica l'elenco dei documenti per l'esenzione né i tempi di rilascio: chiedili all'Ufficio Scelta e Revoca. Gli sportelli per chi abita fuori Bergamo città sono sulla pagina delle Case di Comunità.",
  fonte: "ASST Papa Giovanni XXIII · risposta scritta dell'URP del 02/11/2026 e pagine ufficiali «Esenzioni» (aggiornata all'08/10/2026) e «Scelta e revoca – Borgo Palazzo» (aggiornata al 30/09/2026)",
};

// ASST Rhodense (Rho, Bollate, Garbagnate Milanese): risposta scritta dell'Area Accoglienza – CUP aziendali del
// 03/11/2026 e pagina ufficiale «Scelta e Revoca del medico» (sezione Esenzioni), letta il 03/11/2026.
const ESENZIONE_RHODENSE: SchedaEsenzioneAsl = {
  asl: "ASST Rhodense",
  intro:
    "L'esenzione per patologia o invalidità si può chiedere online dal portale SIOC (Sportello Istanze Online Cittadino, dopo la registrazione) oppure di persona nelle sedi di rilascio dell'ASST Rhodense.",
  titoloPassi: "Come si chiede",
  comeSiPresenta: [
    "Online dal portale SIOC: ti registri e fai la richiesta in autonomia",
    "Di persona, solo se non puoi usare il portale: nelle sedi di rilascio dell'ASST. Per l'appuntamento chiami il numero verde regionale 800 638638 (da fisso) o 02 999 599 (da cellulare), oppure usi prenotasalute.regione.lombardia.it o l'app Salutile",
    "L'ASST chiede di prenotare l'appuntamento solo se non riesci a usare i servizi online nemmeno con l'aiuto di un familiare o di chi ti assiste",
  ],
  documenti: [
    "Tessera sanitaria con microchip e documento di identità in corso di validità (obbligatori all'appuntamento). Senza tessera con microchip, ti presenti agli sportelli il giorno e all'ora dell'appuntamento",
    "Patologia cronica: certificazione di un medico specialista (struttura pubblica o privata accreditata). Il medico di famiglia può certificare solo alcune patologie, tra cui il diabete mellito e l'ipertensione",
    "Malattia rara: certificazione su apposita modulistica rilasciata dal Presidio ospedaliero abilitato alla diagnosi",
    "Invalidità civile: copia del verbale della Commissione di accertamento dell'invalidità",
    "Se la pratica è per conto di un'altra persona, anche dello stesso nucleo familiare: delega scritta e firmata e copia del documento di identità del delegato",
  ],
  importante:
    "Se risiedi in un'altra regione, l'ASST non può rilasciare l'attestato di esenzione (con l'avvio dell'Anagrafe Nazionale degli Assistiti): va chiesto all'ASL del tuo Comune di residenza.",
  telefoni: [
    { etichetta: "CUP / Scelta e Revoca · Casa di Comunità di Bollate", numero: "02 994305880" },
    { etichetta: "Appuntamento allo sportello (da fisso)", numero: "800 638638" },
    { etichetta: "Appuntamento allo sportello (da cellulare)", numero: "02 999 599" },
  ],
  paginaUrl: "https://www.asst-rhodense.it/v2/ambiti-territoriali/scelta-revoca.html",
  paginaLabel: "Scelta e Revoca · ASST Rhodense",
  altriLink: [{ label: "Portale SIOC · ASST Rhodense", url: "https://sioc.asst-rhodense.it/SIOC" }],
  manca:
    "L'ASST non indica gli orari di apertura degli sportelli né i tempi di rilascio: chiedili all'ASST.",
  fonte:
    "ASST Rhodense · risposta scritta dell'Area Accoglienza – CUP aziendali del 03/11/2026 e pagina ufficiale «Scelta e Revoca del medico» (letta il 03/11/2026)",
};
ESENZIONE_ASL.rho = {
  ...ESENZIONE_RHODENSE,
  comeSiPresenta: [
    ...(ESENZIONE_RHODENSE.comeSiPresenta ?? []),
    "Sedi per chi abita a Rho: sportello Scelta e Revoca di Rho (Via Legnano 22) e Casa di Comunità di Passirana di Rho (Via Settembrini 1)",
  ],
};
ESENZIONE_ASL.bollate = {
  ...ESENZIONE_RHODENSE,
  comeSiPresenta: [
    ...(ESENZIONE_RHODENSE.comeSiPresenta ?? []),
    "Sede per chi abita a Bollate: Casa di Comunità di Bollate (Via Piave 20)",
  ],
};
ESENZIONE_ASL["garbagnate-milanese"] = {
  ...ESENZIONE_RHODENSE,
  comeSiPresenta: [
    ...(ESENZIONE_RHODENSE.comeSiPresenta ?? []),
    "Sede per chi abita a Garbagnate Milanese: Casa di Comunità di Garbagnate Milanese (Via per Cesate 62)",
  ],
};

// ASST Bergamo Ovest (Treviglio): l'URP ha indicato per iscritto la pagina dei Distretti (risposta del 02/11/2026).
ESENZIONE_ASL.treviglio = {
  asl: "ASST Bergamo Ovest",
  intro:
    "A Treviglio le esenzioni ticket, compreso il rinnovo, si gestiscono all'Ufficio Scelta e Revoca del Distretto Pianura Occidentale, nella Casa di Comunità di Via Matteotti 4. Si può fare anche online dallo sportello telematico SIOC.",
  titoloPassi: "Dove si presenta",
  comeSiPresenta: [
    "Di persona, all'Ufficio Scelta e Revoca, Casa di Comunità, Via Matteotti 4, Treviglio",
    "Online dallo sportello telematico SIOC dell'ASST Bergamo Ovest",
    "Orari dal 1° settembre 2026: dal lunedì al venerdì dalle 9.30 alle 13.30 con appuntamento su Prenotami.Cloud; lunedì, martedì, giovedì e venerdì dalle 14.00 alle 15.50 accesso libero",
    "Se serve integrare i documenti, l'ufficio fissa un nuovo appuntamento. Per pratiche di più persone, ogni persona prenota il proprio appuntamento",
  ],
  documenti: [
    "Patologia cronica: certificazione rilasciata da un medico specialista di una struttura pubblica o privata accreditata e tessera sanitaria. L'esenzione vale per le prestazioni correlate alla patologia",
    "Malattia rara: certificazione su apposita modulistica rilasciata dal Presidio ospedaliero abilitato a diagnosticare la malattia rara",
    "Invalidità civile: il verbale che attesta l'invalidità, da portare agli sportelli Scelta e Revoca",
  ],
  telefoni: [
    { etichetta: "Ufficio Scelta e Revoca (lun, mer, ven 14.00–15.30)", numero: "0363 590902" },
    { etichetta: "Segreteria del Distretto (lun–ven 9–13, tasto 9)", numero: "0363 590960" },
    { etichetta: "URP ASST Bergamo Ovest", numero: "0363 424325" },
  ],
  mail: "distrettopianuraoccidentale@asst-bgovest.it",
  pec: "distretto_bassabergamasca@pec.asst-bgovest.it",
  paginaUrl: "https://www.asst-bgovest.it/491.asp",
  paginaLabel: "Distretto Pianura Occidentale · ASST Bergamo Ovest",
  altriLink: [
    { label: "Sportello telematico SIOC · ASST Bergamo Ovest", url: "https://teknecloud.it/SIOC-ASSTBGOVEST/" },
    { label: "Prenota l'appuntamento · Prenotami.Cloud", url: "https://webapp.prenotami.cloud/" },
  ],
  manca:
    "L'ASST non indica i tempi di rilascio né le regole sulla delega per le esenzioni: chiedili all'Ufficio Scelta e Revoca. L'elenco dei documenti viene dalle pagine di ATS Bergamo e Regione Lombardia.",
  fonte:
    "ASST Bergamo Ovest · risposta scritta dell'URP del 02/11/2026 e pagina ufficiale del Distretto Pianura Occidentale (aggiornata il 13/08/2026) · ATS Bergamo, pagina «Ticket ed esenzioni» (aggiornata il 19/11/2025)",
};

// Azienda ULSS 9 Scaligera (Verona): pagina «Esenzione per patologia» (datata 18/08/2026) e documento aziendale con gli
// sportelli amministrativi dei Distretti, controllati il 05/11/2026.
ESENZIONE_ASL.verona = {
  asl: "Azienda ULSS 9 Scaligera",
  intro:
    "Secondo la pagina dell'ULSS 9: «Per tutte le pratiche relative alla richiesta di esenzione ticket per patologia il punto di riferimento è il distretto socio-sanitario di residenza o di domicilio».",
  titoloPassi: "Dove si presenta",
  comeSiPresenta: [
    "Agli sportelli amministrativi del tuo Distretto. Per Verona città il documento dell'azienda elenca gli sportelli di via Poloni 1, via del Capitel 22 e via Campania 1",
    "Se la richiesta la presenta un'altra persona, servono il modulo di delega e i documenti d'identità di chi delega e di chi presenta",
  ],
  documenti: [
    "Documento d'identità",
    "Documentazione sanitaria che attesta la patologia: la pagina ammette diverse forme, comprese certificazioni specialistiche e cartelle cliniche",
  ],
  mail: "distretto1@aulss9.veneto.it",
  telefoni: [{ etichetta: "Distretto 1 · via Campania 1 (scheda del Comune di Verona, solo su appuntamento, lun–ven 8:00–12:30)", numero: "045 8157340" }],
  paginaUrl: "https://www.aulss9.veneto.it/per-patologia",
  paginaLabel: "Esenzione per patologia · ULSS 9 Scaligera",
  manca:
    "La pagina dell'ULSS non indica gli orari né il telefono degli sportelli per le esenzioni; il telefono e l'orario di via Campania 1 vengono dalla scheda del Distretto sul sito del Comune di Verona, che non indica la data né i tempi di rilascio: chiedili al tuo Distretto. L'e-mail indicata è quella del Distretto 1 (Verona città). Il documento con le sedi è senza data.",
  fonte:
    "ULSS 9 Scaligera · pagina «Esenzione per patologia» (18/08/2026) e documento aziendale sugli sportelli dei Distretti, controllati il 05/11/2026",
};

// ASP Catania: pagina «Esenzione per patologia» dell'Anagrafe (aggiornata il 12/05/2025), controllata il 05/11/2026.
ESENZIONE_ASL.catania = {
  asl: "ASP Catania",
  intro:
    "Secondo l'ASP di Catania, la pratica va presentata all'Ufficio esenzione ticket del Distretto di residenza o di domicilio. La pagina dell'ASP scrive anche: «Per richiedere l'esenzione ticket per patologia è possibile utilizzare il servizio digitale Asp Con Te».",
  telefoni: [],
  paginaUrl: "https://www.aspct.it/azienda/dipartimenti/dipartimenti-sanitari/dipartimento-delle-attivit-territoriali-integrazione-ospedal/anagrafe/patologia.aspx",
  paginaLabel: "Esenzione per patologia · ASP Catania",
  manca:
    "La pagina non indica gli indirizzi degli uffici, gli orari, i telefoni, le e-mail, se serve l'appuntamento né i tempi di rilascio. L'elenco dei documenti da portare non è confermato: chiedilo al Distretto di residenza. Pagina aggiornata il 12/05/2025.",
  fonte: "ASP Catania · pagina «Esenzione per patologia» dell'Anagrafe (aggiornata il 12/05/2025), controllata il 05/11/2026",
};

// Pisa: Azienda USL Toscana nord ovest. Contenuti dalle pagine ufficiali dell'azienda (consultate il 10/11/2026,
// data di aggiornamento non indicata). Nessun indirizzo di ufficio o e-mail indicati nelle pagine lette: non inseriti.
ESENZIONE_ASL.pisa = {
  asl: "Azienda USL Toscana nord ovest",
  intro:
    "L'esenzione per patologia cronica o invalidante si chiede all'Azienda USL Toscana nord ovest. Per l'invalidità serve il riconoscimento INPS.",
  titoloPassi: "Come si chiede",
  comeSiPresenta: [
    "Esenzione per patologia: agli uffici anagrafe dell'azienda, con documento d'identità e tessera sanitaria; oppure per e-mail, con il documento e la certificazione medica",
    "Esenzione per invalidità: allo sportello, oppure per e-mail con il modulo dell'azienda; serve il riconoscimento dell'invalidità da parte dell'INPS",
  ],
  documenti: [
    "Documento d'identità",
    "Tessera sanitaria",
    "Certificazione medica della patologia (per l'esenzione per patologia)",
    "Riconoscimento INPS dell'invalidità e modulo dell'azienda (per l'esenzione per invalidità)",
  ],
  telefoni: [],
  paginaUrl: "https://www.uslnordovest.toscana.it/come-fare-per/esenzioni-dal-pagamento-del-ticket",
  paginaLabel: "Esenzioni dal pagamento del ticket · Azienda USL Toscana nord ovest",
  altriLink: [
    {
      label: "Esenzione per patologia cronica o invalidante",
      url: "https://www.uslnordovest.toscana.it/come-fare-per/312-esenzioni/14290-esenzioni-per-patologia-cronica-o-invalidante",
    },
    {
      label: "Esenzione per invalidità",
      url: "https://www.uslnordovest.toscana.it/come-fare-per/esenzioni/esenzioni-per-invalidita",
    },
  ],
  manca:
    "Le pagine lette non indicano gli indirizzi degli uffici, gli orari, i telefoni, le e-mail, se serve l'appuntamento né i tempi di rilascio: chiedili all'ufficio anagrafe della tua zona.",
  fonte: "Azienda USL Toscana nord ovest · pagine «Esenzioni» consultate il 10/11/2026 (data di aggiornamento non indicata)",
};

// Massa e Pietrasanta: stessa Azienda USL Toscana nord ovest di Pisa. Pagina «Esenzioni per patologia cronica o invalidante»
// (https://www.uslnordovest.toscana.it/come-fare-per/esenzioni/esenzioni-per-patologia-cronica-o-invalidante), consultata il 10/11/2026.
// Sportelli locali di Massa e Pietrasanta non trovati: la scheda lo dice.
for (const slug of ["massa", "pietrasanta"]) ESENZIONE_ASL[slug] = ESENZIONE_ASL.pisa;

// Firenze: Azienda USL Toscana centro. Sportelli e procedura dalle pagine dell'azienda (consultate il 10/11/2026;
// pagina sportelli aggiornata il 10/07/2026, pagina procedura senza data).
ESENZIONE_ASL.firenze = {
  asl: "Azienda USL Toscana centro",
  intro:
    "L'esenzione per patologia cronica si chiede all'ASL, con la certificazione della malattia rilasciata da una struttura del Servizio sanitario nazionale.",
  comeSiPresenta: [
    "Agli sportelli dell'ASL di Firenze (elenco qui sotto), dal lunedì al venerdì dalle 8:00 alle 12:30",
    "Via Chiusi 4/2 · via D'Annunzio 29 · viale Europa 207/E · via Chiantigiana 37 · via dell'Osteria 18 · lungarno Santa Rosa 15",
  ],
  documenti: ["Certificazione della malattia rilasciata da una struttura del Servizio sanitario nazionale"],
  telefoni: [],
  paginaUrl: "https://www.uslcentro.toscana.it/guida-ai-servizi/servizi-amministrativi/esenzione-ticket/esenzioni-dal-ticket-per-patologia/zona-firenze",
  paginaLabel: "Sportelli dell'ASL Toscana centro a Firenze",
  altriLink: [
    {
      label: "Come richiedere l'esenzione",
      url: "https://www.uslcentro.toscana.it/guida-ai-servizi/servizi-amministrativi/esenzione-ticket/esenzioni-dal-ticket-per-patologia/come-richiedere-l-esenzione",
    },
  ],
  manca:
    "Le pagine lette non indicano se serve l'appuntamento, i tempi di rilascio né i telefoni degli sportelli, e non descrivono l'esenzione per invalidità: chiedili allo sportello.",
  fonte: "Azienda USL Toscana centro · pagine «Esenzioni dal ticket per patologia» (sportelli: aggiornata il 10/07/2026), consultate il 10/11/2026",
};

// Venezia: ULSS 3 Serenissima. Sportello amministrativo online, pagina consultata il 10/11/2026 (data di aggiornamento non indicata).
ESENZIONE_ASL.venezia = {
  asl: "ULSS 3 Serenissima",
  intro:
    "Per registrare l'esenzione per patologia o per invalidità civile l'ULSS 3 Serenissima mette a disposizione lo Sportello amministrativo online.",
  comeSiPresenta: ["Online, dallo Sportello amministrativo dell'ULSS 3, con la funzione «Richiesta registrazione esenzione per patologia o per invalidità civile»"],
  telefoni: [],
  paginaUrl: "https://www.aulss3.veneto.it/home/servizi-al-cittadino/sportello-amministrativo-online",
  paginaLabel: "Sportello amministrativo online · ULSS 3 Serenissima",
  manca:
    "La pagina letta non indica i documenti richiesti né gli sportelli fisici, i telefoni, gli orari o i tempi di rilascio: chiedili all'ULSS.",
  fonte: "ULSS 3 Serenissima · Sportello amministrativo online, consultato il 10/11/2026 (data di aggiornamento non indicata)",
};

// Fiumicino: ASL Roma 3. Pagina «Esenzioni ticket» consultata il 10/11/2026 (data di aggiornamento non indicata).
ESENZIONE_ASL.fiumicino = {
  asl: "ASL Roma 3",
  intro:
    "Per il rilascio e il rinnovo delle esenzioni dal ticket nel Comune di Fiumicino la ASL Roma 3 indica tre sedi.",
  comeSiPresenta: [
    "Fiumicino · via Coni Zugna 173",
    "Fregene · via della Pineta di Fregene 76",
    "Palidoro · Casa della Salute, via Aurelia km 30,600",
  ],
  documenti: [
    "Per rinnovare per email l'esenzione da reddito: modulo firmato, codice fiscale e documento d'identità",
  ],
  importante:
    "Gli orari e la procedura online indicati nella pagina valgono per l'esenzione da reddito 2026: non vanno applicati alle esenzioni per patologia o invalidità, che hanno percorsi distinti.",
  telefoni: [],
  paginaUrl: "https://www.aslroma3.it/servizi-dalla-a-alla-z/e/esenzioni-ticket/",
  paginaLabel: "Esenzioni ticket · ASL Roma 3",
  manca:
    "La pagina non dà un elenco unico di documenti per patologia e invalidità, né telefoni e orari per queste esenzioni: chiedili allo sportello o all'URP della ASL.",
  fonte: "ASL Roma 3 · pagina «Esenzioni ticket», consultata il 10/11/2026 (data di aggiornamento non indicata)",
};

// Padova: ULSS 6 Euganea. Documenti della ULSS consultati il 10/11/2026 (aggiornamento della guida non indicato).
ESENZIONE_ASL.padova = {
  asl: "ULSS 6 Euganea",
  intro:
    "Per richiedere le esenzioni dal ticket l'ULSS 6 Euganea indica lo Sportello Amministrativo Distrettuale Online, con accesso SPID. Restano possibili gli sportelli fisici.",
  comeSiPresenta: [
    "Online, dallo Sportello Amministrativo Distrettuale, con SPID",
    "Tra i servizi online ci sono le esenzioni per reddito, patologia e malattia rara",
    "Per le invalidità la guida elenca quelle sul lavoro, di servizio, di guerra e altre categorie specifiche",
  ],
  telefoni: [{ etichetta: "URP · lunedì–venerdì 8:30–14:00", numero: "800 201 301" }],
  paginaUrl: "https://www.aulss6.veneto.it/Sportello-amministrativo-distrettuale",
  paginaLabel: "Sportello amministrativo distrettuale · ULSS 6 Euganea",
  manca:
    "I documenti da allegare sono indicati solo nelle istruzioni di ogni richiesta, e la guida non chiarisce tutti i casi di invalidità civile. Non ho trovato gli orari degli sportelli fisici: chiedili all'URP.",
  altriLink: [
    { label: "Guida allo sportello online · ULSS 6 Euganea", url: "https://www.aulss6.veneto.it/mys/apridoc/iddoc/5659" },
    {
      label: "Medicina legale · ULSS 6 Euganea (visite per invalidità civile e L. 104)",
      url: "https://www.aulss6.veneto.it/servizio-di-medicina-legale",
    },
  ],
  fonte: "ULSS 6 Euganea · risposte scritte dell'URP del 19/11/2026 (pagina «Sportello amministrativo distrettuale», sezione «Esenzioni», e pagina «Servizio di medicina legale») · guida allo sportello online (aggiornamento non indicato) e Carta di accoglienza del Distretto Padova Bacchiglione (novembre 2025), consultate il 10/11/2026 · guida ricontrollata il 23/11/2026",
};

// ASL Latina: Carta dei servizi 2026 (rev. 25/03/2026) e pagine dei Distretti 2 (04/12/2025) e 4 (02/12/2025), controllate il 10/11/2026.
const DOCUMENTI_ASL_LATINA = [
  "Patologia cronica: certificazione su apposita modulistica di uno specialista pubblico (per diabete e ipertensione la Carta dei servizi ammette anche il medico curante)",
  "Invalidità civile: verbale di riconoscimento dell'invalidità civile",
  "Invalidità da lavoro: verbale INAIL con punteggio (sotto il 67% anche l'indicazione della patologia invalidante)",
  "Invalidità di guerra o di servizio: verbale con la categoria (dalla VI all'VIII anche la patologia invalidante)",
  "Vittime del dovere o del terrorismo: documentazione che comprova la condizione",
];
const FONTE_CARTA_LATINA = "https://www.ausl.latina.it/attachments/article/183/CARTA%20ASL%20Rev.%2011%20%20DEF%202025%20-%20Mod.%202026%20%28Agg.%2025.03.2026%29.pdf";

ESENZIONE_ASL.latina = {
  asl: "ASL Latina",
  intro: "L'esenzione dal ticket si chiede all'Ufficio esenzioni del Distretto di residenza. Per Latina è il Distretto 2.",
  comeSiPresenta: [
    "Distretto 2 · Piazza Celli 8 / via Cesare Battisti 50, Latina · lunedì–venerdì 8:30–12:30 (indicati per l'esenzione per patologia e per reddito)",
    "Per il rinnovo per patologia serve una nuova certificazione specialistica o una documentazione sanitaria recente",
  ],
  documenti: DOCUMENTI_ASL_LATINA,
  mail: "sceltamedico.distretto2@ausl.latina.it",
  telefoni: [{ etichetta: "Segreteria del Distretto 2", numero: "0773 6556022" }],
  paginaUrl: "https://www.ausl.latina.it/gs-servterritoriali/290-dis2-servizi?tmpl=component",
  paginaLabel: "Servizi del Distretto 2 · ASL Latina",
  altriLink: [{ label: "Carta dei servizi ASL Latina 2026 (sezione 3.1.2)", url: FONTE_CARTA_LATINA }],
  manca:
    "Non è indicato un telefono dedicato alle esenzioni, né se per l'invalidità valgono lo stesso sportello e lo stesso orario, né come presentare la domanda per email: chiedili al Distretto.",
  fonte: "ASL Latina · Carta dei servizi 2026 (rev. 25/03/2026) e pagina del Distretto 2 (aggiornata il 04/12/2025), controllate il 10/11/2026",
};

ESENZIONE_ASL.fondi = {
  asl: "ASL Latina",
  intro: "L'esenzione dal ticket si chiede all'Ufficio esenzioni del Distretto di residenza. Per Fondi è il Distretto 4.",
  documenti: DOCUMENTI_ASL_LATINA,
  telefoni: [],
  paginaUrl: "https://www.ausl.latina.it/gs-servterritoriali/294-dis4-servizi",
  paginaLabel: "Servizi del Distretto 4 · ASL Latina",
  altriLink: [{ label: "Carta dei servizi ASL Latina 2026 (sezione 3.1.2)", url: FONTE_CARTA_LATINA }],
  manca:
    "La pagina del Distretto 4 non indica lo sportello esenzioni di Fondi, né telefono e orari. Elenca un ufficio «Esenzione Ticket» a Terracina (Ospedale Fiorini, via Firenze, 1° piano, 0773 708315, lunedì–venerdì 8:30–12:30), ma non dice che i residenti di Fondi debbano andare lì: chiedi conferma al Distretto.",
  fonte: "ASL Latina · Carta dei servizi 2026 (rev. 25/03/2026) e pagina del Distretto 4 (aggiornata il 02/12/2025), controllate il 10/11/2026",
};

ESENZIONE_ASL.laquila = {
  asl: "ASL 1 Abruzzo",
  intro:
    "A L'Aquila (e per i cittadini di Ocre, a cui l'URP ha risposto nella stessa mail) l'esenzione per patologia o per invalidità si attiva allo sportello «Scelta e Revoca del Medico», senza appuntamento.",
  titoloPassi: "Come si fa",
  comeSiPresenta: [
    "Vai allo sportello «Scelta e Revoca del Medico», Via Capocroce 1, L'Aquila, dal lunedì al venerdì dalle 8:15 alle 13:00, senza appuntamento",
    "Oppure scrivi a sceltadelmedicoaq@asl1abruzzo.it allegando i documenti qui sotto, più documento d'identità e tessera sanitaria",
    "Per ristampare il tesserino di esenzione usa il portale Sanità Regione Abruzzo (link qui sotto)",
    "Non c'è un modulo da compilare: basta presentare la certificazione indicata qui sotto. Allo sportello la tessera si rilascia subito; se scrivi per email, i tempi sono da 3 a 5 giorni lavorativi",
    "I residenti a Ocre possono rivolgersi allo stesso sportello di Via Capocroce",
  ],
  documenti: [
    "Esenzione per patologia: certificato di «malattia cronico invalidante» con codice e sottocodice della patologia, rilasciato dal medico specialista ospedaliero o da una struttura sanitaria convenzionata",
    "Esenzione per invalidità: verbale INPS (invalidità civile)",
    "Se scrivi per email: anche documento d'identità e tessera sanitaria",
  ],
  importante: "Orari indicativi, possono cambiare: conferma all'ufficio prima di andare.",
  mail: "sceltadelmedicoaq@asl1abruzzo.it",
  telefoni: [
    { etichetta: "URP ASL 1 Abruzzo · lun–ven 8:30–13:30", numero: "0863 499943" },
    { etichetta: "Informazioni sportello · lun–ven 13:00–14:00, anche mar e gio 15:00–17:30", numero: "0862 368937" },
  ],
  paginaUrl: "https://trasparenza.asl1abruzzo.it/page/40/details/6627/u-o-s-d-cure-primarie-l-aquila.html",
  paginaLabel: "U.O.S.D. Cure Primarie L'Aquila · ASL 1 Abruzzo",
  altriLink: [{ label: "Ristampa del tesserino di esenzione · Sanità Regione Abruzzo", url: "https://sanitaonline.regione.abruzzo.it/portaleservizi/#/pages/listaservizi" }],
  fonte: "ASL 1 Abruzzo · risposte scritte dell'URP e dello sportello Scelta e Revoca del Medico del 16/11/2026 (richiesta del 10/11/2026) e pagina U.O.S.D. Cure Primarie L'Aquila (aggiornata il 28/10/2026)",
};

ESENZIONE_ASL.ocre = ESENZIONE_ASL.laquila;

// Milano — portale condiviso dalle tre ASST, per tutti i nove Municipi.
// Fonti istituzionali e limiti: docs/registro/chatgpt-2026-11-11-lombardia-milano-servizi.md.
ESENZIONE_ASL.milano = {
  asl: "ASST di Milano · sportello online condiviso",
  intro:
    "A Milano puoi chiedere il rilascio o il rinnovo dell'esenzione dal ticket sul portale condiviso da Fatebenefratelli Sacco, Santi Paolo e Carlo e Niguarda. Il servizio copre tutti i nove Municipi; per le esenzioni occorre essere residenti in Lombardia.",
  comeSiPresenta: [
    "Apri lo sportello online qui sotto. Servono un indirizzo email personale, un cellulare per il codice di sicurezza ricevuto via SMS e i documenti scansionati in PDF.",
    "Se non puoi fare la pratica online, prenota un appuntamento: Fatebenefratelli Sacco, 02 6363 4729 o 02 6363 4446 (lun–ven 14:00–15:30); Santi Paolo e Carlo, 02 8184 7900 (lun–ven 13:30–15:30).",
  ],
  documenti: [
    "Documento d'identità e tessera sanitaria, fronte e retro, per la richiesta online.",
    "Patologia cronica: certificazione dello specialista di una struttura pubblica o privata accreditata. Malattia rara: certificazione sul modulo del presidio abilitato alla diagnosi.",
    "Invalidità civile: verbale che attesta l'invalidità. Il verbale della legge 104 da solo non permette il rilascio dell'esenzione per invalidità.",
  ],
  telefoni: [
    { etichetta: "Fatebenefratelli Sacco · appuntamenti lun–ven 14:00–15:30", numero: "02 6363 4729" },
    { etichetta: "Santi Paolo e Carlo · appuntamenti lun–ven 13:30–15:30", numero: "02 8184 7900" },
    { etichetta: "Niguarda · appuntamenti lun–ven 13:30–15:15", numero: "02 6444 5743" },
  ],
  paginaUrl: "https://sr.asst-fbf-sacco.it/",
  paginaLabel: "Sportello online delle tre ASST di Milano",
  altriLink: [
    { label: "Fatebenefratelli Sacco · esenzioni e sportelli", url: "https://www.asst-fbf-sacco.it/servizi-territoriali/ticket-ed-esenzioni-8" },
    { label: "Santi Paolo e Carlo · sportello Monreale, via Monreale 13", url: "https://www.asst-santipaolocarlo.it/strutture/casa-comunita-monreale" },
    { label: "Niguarda · appuntamento allo sportello", url: "https://sportellovirtuale.ospedaleniguarda.it/#/queue/home" },
    { label: "Regione Lombardia · documenti e tipi di esenzione", url: "https://www.regione.lombardia.it/sanita/ticket-ed-esenzioni/ticket-esenzioni-prestazioni-ssr" },
  ],
  manca:
    "Per informazioni: sceltarevoca.info@asst-fbf-sacco.it (Fatebenefratelli Sacco) oppure sceltarevoca.bandenere@asst-santipaolocarlo.it (Santi Paolo e Carlo). Questi indirizzi sono per informazioni: presenta la pratica sullo sportello online o all'appuntamento.",
  fonte:
    "Portale delle tre ASST di Milano; pagine Fatebenefratelli Sacco, Monreale (aggiornata 08/10/2026), Regione Lombardia e volantino Scelta e Revoca (novembre 2025), letti l'11/11/2026. PDF: https://www.asst-santipaolocarlo.it/system/files/struttura/files/14466/36715/VOLANTINO%20SCELTA%20REVOCA%20con%20QRCode%20NOVEMBRE%202025.pdf",
};

// ATS Liguria · ASL 4: Carro, Maissana e Varese Ligure (in provincia della Spezia) fanno capo al Distretto 16 (Sestri Levante).
// Risposta scritta dell'Ufficio Anagrafe Sanitaria dell'ASL 4 del 12/11/2026 (in copia l'URP).
const ASL4_DISTRETTO16: SchedaEsenzioneAsl = {
  asl: "ASL 4 Liguria · Anagrafe Sanitaria del Distretto 16 (Sestri Levante)",
  intro:
    "I residenti di Carro, Maissana e Varese Ligure fanno capo al Distretto 16 di Sestri Levante: l'ufficio di Anagrafe Sanitaria di Sestri Levante è quello di riferimento.",
  comeSiPresenta: [
    "Di persona all'ufficio di Anagrafe Sanitaria, in Via Terzi 43 a Sestri Levante: non serve l'appuntamento",
    "Oppure per e-mail, inviando tutta la documentazione all'indirizzo dell'ufficio",
    "Le pratiche vengono espletate, se possibile, entro 5 giorni",
    "A Varese Ligure c'è lo sportello di Anagrafe Sanitaria il martedì dalle 9:00 alle 13:00 (salvo modifiche)",
  ],
  documenti: [
    "Certificato medico (modulo «Esenzione ticket per patologia» dell'ASL 4) compilato dal medico specialista di una struttura pubblica (ospedale), con i dati dell'assistito, il codice dell'esenzione, timbro e firma del medico",
    "Documento d'identità dell'assistito",
    "Se la documentazione è inviata da un indirizzo e-mail non personale, oppure se a presentarla è un'altra persona: il modulo di delega e i documenti d'identità di chi delega e di chi è delegato",
    "Gli stessi documenti servono se ti presenti allo sportello dell'Anagrafe Sanitaria",
  ],
  mail: "anagrafe.ds16@asl4.liguria.it",
  telefoni: [{ etichetta: "Anagrafe Sanitaria Distretto 16 · lunedì–venerdì 8:00–14:00", numero: "0185 329815" }],
  manca:
    "Il modulo del certificato e quello di delega sono sulla pagina della modulistica dell'ASL 4 (indicata dall'ufficio): in app non c'è ancora il collegamento diretto. Gli orari possono cambiare: conferma all'ufficio prima di andare.",
  fonte: "ASL 4 · Ufficio Anagrafe Sanitaria, risposte scritte del 12/11/2026 (in copia URP Chiavari), con i moduli allegati (certificato «Esenzione ticket per patologia» e delega)",
};
for (const slug of ["carro", "maissana", "varese-ligure"]) ESENZIONE_ASL[slug] = ASL4_DISTRETTO16;

// Lazio · ASL Latina Distretto 1 (Aprilia, Cisterna), ASL Roma 4 (Civitavecchia), ASL Roma 6 (Albano, Anzio, Ciampino).
// Pagine dei siti delle ASL, controllate il 14/11/2026. Orari spesso non aggiornati o su pagine datate: avviso fisso in app.
const AVVISO_ORARI = "Orari indicativi, possono cambiare: conferma all'ufficio prima di andare.";

ESENZIONE_ASL.aprilia = {
  asl: "ASL Latina · Distretto 1 (Aprilia)",
  intro: "L'esenzione per patologia si chiede allo sportello del Distretto 1 ad Aprilia, nella sede di via Giustiniano.",
  comeSiPresenta: [
    "Via Giustiniano snc, Aprilia · martedì e giovedì 8:30–12:00, su appuntamento",
    "Per l'appuntamento scrivi all'indirizzo dello sportello o chiama il centralino della sede",
    AVVISO_ORARI,
  ],
  mail: "d5.distretto1@ausl.latina.it",
  telefoni: [{ etichetta: "Centralino della sede di Aprilia", numero: "06 9286341" }],
  paginaUrl: "https://www.ausl.latina.it/gs-servterritoriali/288-dis1-servizi",
  paginaLabel: "Servizi del Distretto 1 · ASL Latina",
  altriLink: [{ label: "Carta dei servizi ASL Latina 2026", url: FONTE_CARTA_LATINA }],
  manca:
    "La pagina non indica un telefono diretto dello sportello esenzioni né i documenti da portare. Per i documenti vedi la Carta dei servizi o chiedi al Distretto.",
  fonte: "ASL Latina · pagina «Servizi – Distretto 1» (ultima modifica 29/09/2026), controllata il 14/11/2026",
};

ESENZIONE_ASL["cisterna-di-latina"] = {
  asl: "ASL Latina · Distretto 1 (Cisterna di Latina)",
  intro: "A Cisterna lo sportello del Distretto 1 si occupa di esenzione ticket e di tessere sanitarie.",
  comeSiPresenta: [
    "Cisterna di Latina · dal lunedì al venerdì 8:30–12:30",
    "La pagina scrive solo «Esenzione Ticket», senza distinguere tra patologia e reddito: chiedi allo sportello",
    AVVISO_ORARI,
  ],
  mail: "sceltamedico.cisterna@ausl.latina.it",
  telefoni: [{ etichetta: "Sportello Distretto 1 · Cisterna", numero: "06 96025305" }],
  paginaUrl: "https://www.ausl.latina.it/gs-servterritoriali/288-dis1-servizi",
  paginaLabel: "Servizi del Distretto 1 · ASL Latina",
  altriLink: [{ label: "Carta dei servizi ASL Latina 2026", url: FONTE_CARTA_LATINA }],
  manca:
    "La pagina non indica l'indirizzo preciso dello sportello né i documenti da portare. Chiedi al Distretto o vedi la Carta dei servizi.",
  fonte: "ASL Latina · pagina «Servizi – Distretto 1» (ultima modifica 29/09/2026), controllata il 14/11/2026",
};

ESENZIONE_ASL.civitavecchia = {
  asl: "ASL Roma 4 · Casa della Comunità di Civitavecchia",
  intro: "A Civitavecchia le esenzioni per reddito e per patologia si chiedono alla Casa della Comunità, in viale Lazio.",
  comeSiPresenta: [
    "Viale Lazio 34/B, Civitavecchia · dal lunedì al venerdì 8:30–11:30 e 14:30–16:30 (per italiani e stranieri)",
    AVVISO_ORARI,
  ],
  telefoni: [
    { etichetta: "Casa della Comunità di Civitavecchia", numero: "06 96669377" },
    { etichetta: "PUA (Punto Unico di Accesso)", numero: "06 96669353" },
  ],
  paginaUrl: "https://www.aslroma4.it/strutture-sanitarie/case-della-comunita/casa-della-comunita-civitavecchia",
  paginaLabel: "Casa della Comunità di Civitavecchia · ASL Roma 4",
  altriLink: [{ label: "Esenzione ticket · ASL Roma 4", url: "https://www.aslroma4.it/come-fare-per/come-fare-per-ticket-ed-esenzioni/esenzione-ticket" }],
  manca:
    "L'elenco dei documenti e la data di aggiornamento della pagina non sono indicati nella pagina della sede: vedi la pagina «Esenzione ticket» dell'ASL Roma 4 o chiedi allo sportello.",
  fonte: "ASL Roma 4 · pagina della Casa della Comunità di Civitavecchia, controllata il 14/11/2026",
};

ESENZIONE_ASL.ciampino = {
  asl: "ASL Roma 6 · Distretto 3 (Ciampino)",
  intro: "A Ciampino le esenzioni per patologia cronica, invalidità e malattie rare si chiedono agli sportelli Scelta e revoca del medico del Distretto, in via Mario Calò 5.",
  comeSiPresenta: [
    "Sportelli Scelta e revoca del medico: via Mario Calò 5, Ciampino, 1° piano, stanze 20-21 · gli orari degli sportelli non sono indicati sulla pagina",
    "La segreteria Cure Primarie (1° piano, stanza 9 / 12) risponde martedì, mercoledì e giovedì 8:00–10:00",
    "Nella sezione «Modulistica» della pagina del Distretto c'è il modulo per la richiesta di esenzione per patologia cronica e/o invalidità",
    AVVISO_ORARI,
  ],
  documenti: [
    "Certificato dello specialista di struttura pubblica o accreditata, con diagnosi, codice della malattia, timbro e firma",
    "Documento d'identità in corso di validità e tessera sanitaria (anche in fotocopia)",
    "Per il rinnovo: attestato di esenzione in scadenza e certificato con data di rilascio non oltre 6 mesi prima",
    "Se va un'altra persona: delega firmata, con documento e codice fiscale di chi delega e di chi ritira",
  ],
  mail: "cure.primarie.dh3@aslroma6.it",
  telefoni: [
    { etichetta: "Cure Primarie · Distretto 3", numero: "06 9327 2943" },
    { etichetta: "Cure Primarie · Distretto 3", numero: "06 9327 5423" },
    { etichetta: "Cure Primarie · Distretto 3", numero: "06 9327 5415" },
  ],
  paginaUrl: "https://www.aslroma6.it/distretti/dh3-ciampino/uos-cure-primarie",
  paginaLabel: "Cure Primarie · Distretto 3 Ciampino · ASL Roma 6",
  manca: "La pagina non indica gli orari degli sportelli né la data di aggiornamento: l'orario che si legge è quello della segreteria, chiedi conferma prima di andare.",
  fonte: "ASL Roma 6 · pagina Cure Primarie del Distretto 3, testo della pagina verificato il 14/11/2026 (data di aggiornamento non indicata)",
};

ESENZIONE_ASL["albano-laziale"] = {
  asl: "ASL Roma 6 · Distretto 2 (Albano Laziale)",
  intro: "Ad Albano Laziale le esenzioni si chiedono al Distretto 2; si possono presentare anche per email, con tutta la documentazione.",
  comeSiPresenta: [
    "Sportelli 4-5-6 al piano terra del Distretto · lunedì–venerdì 8:00–11:00; martedì e giovedì 14:30–16:00 (pagina non recente, il pomeriggio è a numero limitato)",
    "Oppure per email, allegando la documentazione richiesta",
    AVVISO_ORARI,
  ],
  documenti: [
    "Certificato dello specialista di struttura pubblica o accreditata, con diagnosi, codice della malattia, timbro e firma",
    "Documento d'identità in corso di validità e tessera sanitaria (anche in fotocopia)",
    "Per il rinnovo: attestato di esenzione in scadenza e certificato con data di rilascio non oltre 6 mesi prima",
    "Se va un'altra persona: delega firmata, con documento e codice fiscale di chi delega e di chi ritira",
  ],
  mail: "esenzioni.dh2@aslroma6.it",
  telefoni: [],
  paginaUrl: "https://www.aslroma6.it/distretti/dh2-albano-laziale/uos-cure-primarie",
  paginaLabel: "Cure Primarie · Distretto 2 Albano Laziale · ASL Roma 6",
  manca:
    "La pagina non indica l'indirizzo preciso né un telefono, e non è aggiornata di recente: conferma tutto con l'ufficio. L'elenco dei documenti è quello generale dell'ASL Roma 6.",
  fonte: "ASL Roma 6 · pagina Cure Primarie del Distretto 2, controllata il 14/11/2026 (pagina datata)",
};

ESENZIONE_ASL.anzio = {
  asl: "ASL Roma 6 · Distretto 6 (Anzio e Nettuno)",
  intro: "Ad Anzio le esenzioni per patologia sono indicate solo per le nuove richieste; per l'esenzione per reddito si va al Poliambulatorio Barberini di Nettuno.",
  comeSiPresenta: [
    "Esenzione per reddito: accesso diretto al Poliambulatorio Barberini, Nettuno · lunedì–venerdì 8:00–13:00; martedì e giovedì 14:30–16:30",
    "Esenzione per patologia (nuove richieste): per email a scelta.revoca@aslroma6.it oppure agli sportelli del Poliambulatorio Barberini, Nettuno, con gli stessi orari",
    AVVISO_ORARI,
  ],
  documenti: [
    "Certificato dello specialista di struttura pubblica o accreditata, con diagnosi, codice della malattia, timbro e firma",
    "Documento d'identità in corso di validità e tessera sanitaria (anche in fotocopia)",
    "Per il rinnovo: attestato di esenzione in scadenza e certificato con data di rilascio non oltre 6 mesi prima",
    "Se va un'altra persona: delega firmata, con documento e codice fiscale di chi delega e di chi ritira",
  ],
  mail: "scelta.revoca@aslroma6.it",
  telefoni: [{ etichetta: "Esenzioni ticket · Distretto 6", numero: "06 9327 2756" }],
  paginaUrl: "https://www.aslroma6.it/distretti/dh6-anzio/uos-cure-primarie",
  paginaLabel: "Cure Primarie · Distretto 6 Anzio · ASL Roma 6",
  manca:
    "L'elenco dei documenti è quello generale dell'ASL Roma 6: conferma con il Distretto prima di andare.",
  fonte: "ASL Roma 6 · pagina Cure Primarie del Distretto 6, controllata il 14/11/2026 (pagina datata)",
};

// Lazio · ASL Latina Distretto 4 (Campodimele). Pagine «Servizi – Distretto 4» e «Distretti» dell'ASL Latina, controllate il 14/11/2026.
ESENZIONE_ASL.campodimele = {
  asl: "ASL Latina · Distretto 4 (Campodimele)",
  intro:
    "Campodimele fa parte del Distretto 4 dell'ASL Latina, con Terracina, Fondi, Monte San Biagio, San Felice Circeo, Lenola e Sperlonga. L'esenzione ticket si chiede agli uffici del Distretto.",
  comeSiPresenta: [
    "Ufficio Esenzione ticket di Terracina · Ospedale «A. Fiorini», via Firenze, 1° piano · dal lunedì al venerdì 8:30–12:30",
    "Lo sportello di Fondi (Ospedale «S. Giovanni di Dio», via S. Magno, 4° piano) pubblica gli orari della scelta e revoca del medico: per le esenzioni chiedi prima di andare",
    AVVISO_ORARI,
  ],
  telefoni: [
    { etichetta: "Esenzione ticket · Terracina", numero: "0773 708315" },
    { etichetta: "Scelta e revoca medico · Fondi", numero: "0771 505808" },
  ],
  paginaUrl: "https://www.ausl.latina.it/gs-servterritoriali/294-dis4-servizi",
  paginaLabel: "Servizi del Distretto 4 · ASL Latina",
  manca:
    "L'ASL non indica se i residenti di Campodimele devono andare a Terracina o a Fondi, né l'elenco completo dei documenti da portare per l'esenzione per patologia: chiedilo al numero di Terracina qui sopra. Per una patologia cronica la Carta dei servizi ASL (par. 3.1.2, revisione del 25/03/2026) chiede la «certificazione rilasciata, su apposita modulistica, da un Medico Specialista pubblico», oppure quella del medico curante solo nei casi di diabete o ipertensione. In attesa della risposta, controlla anche la pagina «Esenzioni» dell'ASL Latina.",
  fonte: "ASL Latina · pagina «Servizi – Distretto 4» (ultima modifica 02/12/2025) e Carta dei servizi (revisione 25/03/2026), letti il 14/11/2026",
};

// Emilia-Romagna · AUSL di Piacenza. Risposta dell'URP del 16/11/2026 (con il link alla pagina ufficiale) e pagine ufficiali dell'AUSL.
ESENZIONE_ASL.piacenza = {
  asl: "AUSL di Piacenza",
  intro:
    "A Piacenza l'esenzione per patologia (malattie croniche e invalidanti, malattie rare) si chiede agli Sportelli unici dell'Azienda USL, con la certificazione di uno specialista di una struttura pubblica.",
  titoloPassi: "Come si fa",
  comeSiPresenta: [
    "Vai a uno degli Sportelli unici aziendali con la documentazione che attesta la malattia",
    "Allo Sportello unico di Piazzale Milano 2, Piacenza (Casa della Salute) serve prenotare l'appuntamento con Zerocoda; lo sportello è aperto dal lunedì al venerdì",
    "Se ti ha già codificato la malattia un reparto di una struttura pubblica, l'esenzione si registra subito allo sportello",
    "Puoi mandare una persona di fiducia con la delega e le copie dei documenti d'identità di chi delega e di chi ritira",
    "Se hai il Fascicolo sanitario elettronico non devi ripresentarti all'AUSL",
  ],
  documenti: [
    "Certificazione dello specialista di una struttura pubblica, con la malattia e il suo codice",
    "Oppure lettere di dimissioni, cartelle cliniche e simili, in fotocopia: l'AUSL non trattiene gli originali, ma un medico dell'Azienda valuta i documenti e la registrazione avviene dopo",
    "Se va un'altra persona: modulo di delega e copie dei documenti d'identità",
  ],
  importante:
    "Se i documenti vanno valutati da un medico, l'esenzione si ritira al punto informativo dopo una settimana dalla consegna. Se sei residente fuori regione ma hai il medico a Piacenza, registra prima l'esenzione nella tua AUSL di residenza. Per usarla, il medico deve scrivere il codice della malattia sull'impegnativa.",
  telefoni: [
    { etichetta: "Centralino unico AUSL di Piacenza", numero: "0523 301111" },
    { etichetta: "URP AUSL di Piacenza · dalle 8:30 alle 12:30", numero: "0523 404616" },
  ],
  paginaUrl: "https://www.ausl.pc.it/it/come-fare-per/esenzioni-e-contributi/esenzione-per-patologia",
  paginaLabel: "Esenzione per patologia · AUSL di Piacenza",
  altriLink: [
    { label: "Prenotare allo Sportello unico di Piazzale Milano · Zerocoda", url: "https://auslpiacenza.zerocoda.it/" },
    { label: "Sportelli unici aziendali · AUSL di Piacenza", url: "https://www.ausl.pc.it/it/prestazioni-e-percorsi-di-cura/rete-territoriale/sportello-unico" },
  ],
  manca:
    "L'URP ha risposto solo con il link alla pagina ufficiale: gli orari degli sportelli non sono pubblicati sulla pagina (si vedono in Zerocoda), né l'indirizzo di posta o PEC per mandare la richiesta a distanza né un modulo ufficiale. Chiedi all'URP, tel. 0523 404616.",
  fonte:
    "AUSL di Piacenza · risposta dell'URP del 16/11/2026, pagina «Esenzione per patologia» (aggiornata il 15/04/2025) e pagina Sportello unico di Piazzale Milano (aggiornata il 21/08/2026), controllate il 16/11/2026",
};

// AUSL di Parma, Distretto Sud-Est: risposta scritta dell'URP del 18/11/2026 (Collecchio, Langhirano, Traversetolo).
const AUSL_PARMA_SUDEST: SchedaEsenzioneAsl = {
  asl: "AUSL di Parma · Distretto Sud-Est",
  intro:
    "L'URP del Distretto Sud-Est indica come chiedere l'esenzione per patologia e per invalidità agli Sportelli unici–CUP di Collecchio, Langhirano e Traversetolo.",
  titoloPassi: "Come si fa",
  comeSiPresenta: [
    "Allo Sportello unico–CUP di Collecchio, Langhirano o Traversetolo: non serve l'appuntamento, l'accesso è libero",
    "Oppure per posta elettronica all'indirizzo indicato qui sotto: l'ufficio riceve anche da e-mail non PEC",
    "La risposta via e-mail arriva entro 30 giorni",
  ],
  documenti: [
    "Per l'esenzione per patologia: un documento d'identità e la copia di uno di questi documenti",
    "Un certificato recente con la diagnosi e il codice della patologia cronica, rilasciato da un medico specialista di una struttura pubblica",
    "Oppure la cartella clinica di una struttura ospedaliera pubblica, oppure il verbale di invalidità",
    "Oppure la cartella clinica di una struttura ospedaliera privata accreditata, previa valutazione del medico del Distretto sanitario dell'Azienda sanitaria locale di residenza",
    "Oppure i certificati delle Commissioni mediche degli Ospedali militari, oppure le certificazioni di Istituzioni sanitarie pubbliche di Paesi dell'Unione europea",
    "Per l'esenzione per invalidità: un documento d'identità e la copia del verbale rilasciato dalla commissione medica competente",
  ],
  pec: "autocertificazionisudest@pec.ausl.pr.it",
  telefoni: [{ etichetta: "URP Distretto Sud-Est (Langhirano)", numero: "0521 865324" }],
  paginaUrl: "https://www.ausl.pr.it/servizi_online/esenzioni/default.aspx",
  paginaLabel: "Esenzioni · AUSL di Parma",
  manca:
    "L'URP non ha indicato gli orari degli sportelli né il modulo ufficiale. Per gli orari chiedi all'URP, tel. 0521 865324.",
  fonte: "AUSL di Parma · risposta scritta dell'URP del Distretto Sud-Est del 18/11/2026",
};
for (const slug of ["collecchio", "langhirano", "traversetolo"]) ESENZIONE_ASL[slug] = AUSL_PARMA_SUDEST;

// ASL 1 Liguria (Imperiese): risposta scritta dell'URP del 14/12/2026 (richiesta TutelApp del 29/10/2026).
// Nessun indirizzo personale: solo l'ufficio. Slug assegnati: i Comuni in app di competenza ASL 1.
const ASL1_LIGURIA: SchedaEsenzioneAsl = {
  asl: "ASL 1 Liguria",
  intro:
    "L'URP dell'ASL 1 indica che la domanda di esenzione dal ticket per patologia si presenta allo sportello del Distretto sanitario di appartenenza.",
  titoloPassi: "Come si fa",
  comeSiPresenta: [
    "Vai allo sportello del Distretto sanitario di appartenenza: non serve fissare un appuntamento",
    "Può andare la persona interessata oppure un suo delegato",
    "Le sedi degli sportelli sono nella pagina dell'ASL 1 sugli sportelli polifunzionali (pulsante qui sotto)",
  ],
  documenti: [
    "Documentazione sanitaria che attesta la patologia, rilasciata da uno specialista",
    "Se la documentazione è di uno specialista che non rilascia in automatico il codice di esenzione (per esempio strutture fuori regione), oppure se la domanda è dubbia o incompleta, la documentazione è valutata dal Direttore",
  ],
  importante:
    "Con il codice di esenzione non paghi il ticket per le prestazioni di specialistica ambulatoriale collegate alla patologia riconosciuta.",
  telefoni: [{ etichetta: "URP ASL 1", numero: "0184 536656" }],
  paginaUrl: "https://www.asl1.liguria.it/servizi-dalla-a-alla-z/2243-sportelli-polifunzionali.html?highlight=WyJzcG9ydGVsbGkiXQ==",
  paginaLabel: "Sportelli polifunzionali dell'ASL 1",
  altriLink: [
    { label: "ASL 1 · Esenzione ticket per reddito (pagina indicata dall'URP per le informazioni sulle esenzioni)", url: "https://www.asl1.liguria.it/prenotazioni-e-ticket/esenzione-ticket-per-reddito.html" },
  ],
  manca:
    "L'URP non ha indicato gli orari degli sportelli, il modulo ufficiale, l'elenco completo dei documenti né i tempi di rilascio: per i dettagli rivolgiti a uno sportello del tuo Distretto, come indica l'URP.",
  fonte: "ASL 1 Liguria · risposta scritta dell'URP del 14/12/2026",
};
for (const slug of ["imperia", "sanremo"]) ESENZIONE_ASL[slug] = ASL1_LIGURIA;

// ASL VCO (Verbano-Cusio-Ossola): risposta scritta dell'Ufficio Comunicazione e URP del 09/12/2026 (richiesta TutelApp del 28-29/10/2026).
// Nessun indirizzo personale: solo l'ufficio. Slug assegnati: i Comuni in app di competenza ASL VCO.
const ASL_VCO: SchedaEsenzioneAsl = {
  asl: "ASL VCO",
  intro:
    "L'URP dell'ASL VCO indica che per avere il codice di esenzione per patologia devi andare di persona, senza prenotazione, a uno degli sportelli del Distretto sanitario di Omegna, Verbania o Domodossola. La richiesta non si fa per email, perché devi firmare l'inserimento dell'esenzione e ricevi subito l'attestato con il codice e l'elenco delle prestazioni esenti.",
  titoloPassi: "Come si fa",
  comeSiPresenta: [
    "Vai di persona, senza prenotazione, allo sportello del Distretto di Omegna, Verbania o Domodossola",
    "Porta un documento d'identità e la tessera sanitaria, con la documentazione medica specialistica di una struttura pubblica che attesta la patologia (D.M. 329/1999 o D.M. 279/2001)",
    "Se il codice di esenzione è già stato assegnato dallo specialista, la pratica la gestisce l'Ufficio Scelta e Revoca. Altrimenti la valuta il medico del Distretto e il certificato ti viene consegnato subito",
    "Se non puoi andare, puoi delegare un familiare con una delega scritta e firmata",
  ],
  documenti: [
    "Certificato medico recente che attesta la malattia, rilasciato da uno specialista di struttura pubblica o accreditata",
    "Copia della cartella clinica, che viene valutata dal medico del Distretto",
    "Copia del verbale di invalidità civile",
    "Copia della tessera sanitaria",
    "Copia del documento d'identità non scaduto",
    "Per la delega: delega scritta e firmata, con copia del documento d'identità e della tessera sanitaria o del codice fiscale di chi delega e del delegato, più la documentazione clinica",
  ],
  importante:
    "L'esenzione per patologie croniche e invalidanti non fa pagare il ticket per le prestazioni collegate alla malattia. A livello nazionale non sono comprese le prestazioni per la prima diagnosi né, di norma, l'assistenza farmaceutica. Per le malattie rare il certificato di diagnosi lo redige il Referente aziendale con il gruppo di lavoro dell'ASL VCO e l'attestato si registra agli sportelli dell'Ufficio Scelta e Revoca di Verbania, Omegna e Domodossola.",
  telefoni: [{ etichetta: "URP ASL VCO (numero verde)", numero: "800 307114" }],
  manca:
    "L'URP non ha indicato gli orari degli sportelli, il modulo di delega né i tempi di rilascio: per i dettagli rivolgiti a uno sportello del tuo Distretto.",
  fonte: "ASL VCO · risposta scritta dell'URP del 09/12/2026",
};
for (const slug of ["verbania"]) ESENZIONE_ASL[slug] = ASL_VCO;
