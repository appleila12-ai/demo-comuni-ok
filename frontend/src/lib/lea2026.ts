// Aggiornamento LEA 2026: solo ciò che è scritto nei testi ufficiali letti il 30/11/2026.
// Fonti primarie: Gazzetta Ufficiale n. 227 del 30/09/2026 (DPCM 7 agosto 2026, DM 3 agosto 2026) e
// allegati consolidati pubblicati dal Ministero della Salute (Allegato 7 malattie rare, Allegato 8 malattie croniche).
// Cosa NON c'è qui (non verificato, mai da inserire senza fonte): durata degli attestati, procedure delle singole
// Regioni, elenco dei nuovi ausili (allegato C), nuove modalità di erogazione (allegato V). Vedi docs/proposte/.

export const DATA_VERIFICA_LEA_2026 = "30/11/2026";
export const DECORRENZA_LEA_2026 = "30 ottobre 2026";

export const FONTI_LEA_2026 = {
  gazzetta: {
    label: "Gazzetta Ufficiale n. 227 del 30/09/2026: DPCM 7 agosto 2026 e DM 3 agosto 2026",
    url: "https://www.gazzettaufficiale.it/eli/gu/2026/09/30/227/SG/html",
  },
  ministero: {
    label: "Ministero della Salute: il DPCM 12 gennaio 2017 aggiornato e gli allegati",
    url: "https://www.salute.gov.it/new/it/tema/livelli-essenziali-di-assistenza/il-dpcm-e-gli-allegati/",
  },
  comunicato: {
    label: "Ministero della Salute: comunicato del 01/10/2026",
    url: "https://www.salute.gov.it/new/it/news-e-media/notizie/lea-pubblicati-gu-i-decreti-di-aggiornamento/",
  },
  malattieRare: {
    label: "Ministero della Salute: esenzioni per malattie rare",
    url: "https://www.salute.gov.it/new/it/tema/esenzioni-dal-ticket/esenzioni-malattie-rare/",
  },
} as const;

export type CasoLea2026 = "nuove" | "rara" | "gia" | "ausili";

export const CASI_LEA_2026: { id: CasoLea2026; label: string }[] = [
  { id: "nuove", label: "Ho fibromialgia, idrosadenite o una malattia polmonare da micobatteri" },
  { id: "rara", label: "Ho una malattia rara" },
  { id: "gia", label: "Ho già un'esenzione" },
  { id: "ausili", label: "Mi serve un ausilio" },
];

export const INTRO_LEA_2026 =
  "Dal 30 ottobre 2026 sono in vigore due decreti che aggiornano i livelli essenziali di assistenza (LEA), cioè le prestazioni che il Servizio sanitario deve garantire: il DPCM 7 agosto 2026 e il decreto del Ministro della Salute 3 agosto 2026. La tua diagnosi può essere la stessa di prima, ma i tuoi diritti possono essere cambiati. Scegli il tuo caso.";

export type NuovaEsenzione = {
  codice: string;
  nome: string;
  requisito: string;
  prestazioni: string[];
};

// Allegato 8 (malattie croniche e invalidanti) consolidato dal Ministero, letto il 30/11/2026.
export const NUOVE_ESENZIONI: NuovaEsenzione[] = [
  {
    codice: "068.729.0",
    nome: "Sindrome fibromialgica",
    requisito: "Solo le forme molto severe, con punteggio FIQR superiore a 82. Non vale per ogni diagnosi di fibromialgia.",
    prestazioni: [
      "Visita di controllo, ogni 12 mesi",
      "Rieducazione motoria in gruppo: un ciclo di 10 sedute, ogni 12 mesi",
      "Visita psichiatrica di controllo, ogni 12 mesi (nell'allegato è collegata alla presenza di una condizione psichiatrica)",
    ],
  },
  {
    codice: "069.705.83",
    nome: "Idrosadenite cronica suppurativa",
    requisito: "Solo lo stadio III della malattia (classificazione di Hurley).",
    prestazioni: [
      "Visita di controllo, 3 volte l'anno",
      "Medicazioni avanzate, ogni 12 mesi: fino a 16 per ogni ferita semplice, oppure fino a 40 per ogni ferita complessa",
    ],
  },
  {
    codice: "070.031.0",
    nome: "Malattia polmonare da micobatteri non tubercolari",
    requisito: "Nell'allegato non sono indicati limiti di gravità.",
    prestazioni: [
      "Visita di controllo, ogni 6 mesi",
      "Esami del sangue e microbiologici elencati nell'allegato, ogni 6 mesi",
    ],
  },
];

export const NOTA_ESENZIONE_PRESTAZIONI =
  "L'esenzione copre solo le visite e gli esami elencati per quella malattia, non tutte le cure. Il medico o lo specialista deve scrivere il codice di esenzione sull'impegnativa.";

export const NON_AUTOMATICA =
  "Il riconoscimento non è automatico: la diagnosi non basta. Il diritto all'esenzione si fa registrare presso la tua azienda sanitaria, con la certificazione di uno specialista, come per le altre malattie croniche (vedi sotto per il tuo territorio).";

export type MalattiaRara = { codice: string; nome: string; nota?: string };

// Allegato 7 (malattie rare) consolidato dal Ministero, letto il 30/11/2026.
export const MALATTIE_RARE_2026: MalattiaRara[] = [
  { codice: "RN0071", nome: "Spina bifida, nelle forme cliniche di meningocele e mielomeningocele" },
  { codice: "RG0041", nome: "Malattia di Kawasaki, limitatamente alle classi di rischio AHA III-IV-V", nota: "esenzione da riconfermare dopo 5 anni" },
  { codice: "RG0130", nome: "Sindrome sistemica da aumentata permeabilità capillare (malattia di Clarkson)" },
  { codice: "RFG102", nome: "Encefalopatie di sviluppo ed epilettiche (gruppo di malattie, tra cui Dravet, West, Lennox-Gastaut, Landau-Kleffner)" },
  { codice: "RIG030", nome: "Malattie autoimmuni del fegato (gruppo di malattie: colangite biliare primitiva, colangite sclerosante primitiva, epatite autoimmune)" },
  { codice: "RNG140", nome: "Dermatosi acantolitiche autosomiche dominanti del calcio-ATPasi (gruppo: Hailey-Hailey, Darier)" },
  { codice: "RI0090", nome: "Insufficienza intestinale cronica benigna, limitatamente alle forme cliniche di tipo II e III", nota: "esenzione da riconfermare dopo 2 anni per le forme irreversibili" },
];

export const COME_SI_OTTIENE_RARA = [
  "Il diritto all'esenzione lo riconosce l'ASL di residenza, sulla base della diagnosi certificata da un Centro di riferimento della Rete nazionale per le malattie rare esperto di quella malattia o del suo gruppo",
  "Il codice dell'esenzione per le malattie rare comincia con la lettera R",
  "Se il nome sul certificato non coincide con quello dell'elenco, chiedi al Centro che ha fatto la diagnosi a quale voce o gruppo corrisponde la tua malattia",
];

export const COSA_CAMBIA_GIA = [
  "I testi dei decreti non prevedono regole transitorie: dicono solo che entrano in vigore il 30° giorno dopo la pubblicazione, cioè il 30 ottobre 2026",
  "Nei testi letti non c'è scritto che le esenzioni già rilasciate decadano o che vadano rifatte, né che si aggiornino da sole",
  "Per alcune malattie già esenti le visite e gli esami coperti sono cambiati: ne sono state aggiunte e ne sono state tolte, secondo gli elenchi dell'Allegato 8 (fogli D3 e D4)",
  "Cosa vale per il tuo attestato (scadenza, aggiornamento del codice) lo decide la tua Regione con la tua ASL: prima di rifarlo, chiedi allo sportello o al medico di famiglia",
];

export const AUSILI_LEA_2026 = [
  "Il decreto del 3 agosto 2026 aggiorna l'elenco degli ausili forniti dal Servizio sanitario: ne inserisce di nuovi (elenco 1 e elenco 2B), cambia nomi, descrizioni e codici di altri ed elimina alcune voci",
  "Cambia la definizione di ausilio «su misura» (riferimento al regolamento europeo sui dispositivi medici) e cambiano le modalità con cui l'ASL fornisce gli ausili",
  "Gli ausili monouso (ad esempio per incontinenza e stomie) hanno correzioni a nomi e descrizioni",
  "Chi ha diritto agli ausili e come si chiedono resta quanto spiegato in questa pagina; gli elenchi aggiornati sono negli allegati del Ministero",
];

export const NOTA_AUSILI_NON_VERIFICATO =
  "Non abbiamo ancora controllato voce per voce quali ausili sono nuovi o cambiati, né le nuove modalità di fornitura. Prima di comprare qualcosa, chiedi al medico specialista che prescrive se l'ausilio che ti serve è nell'elenco aggiornato e all'ASL come si chiede.";

// Fonti regionali istituzionali che confermano la decorrenza. Altre Regioni: nessuna scheda verificata.
export const NOTE_REGIONALI_LEA_2026: Record<string, { testo: string; label: string; url: string }> = {
  toscana: {
    testo: "La Regione Toscana indica che dal 30 ottobre 2026 si applicano le nuove esenzioni ed è in vigore il nuovo nomenclatore regionale delle prestazioni specialistiche.",
    label: "Regione Toscana: esenzioni",
    url: "https://www.regione.toscana.it/-/esenzioni",
  },
  lombardia: {
    testo: "Regione Lombardia indica che le nuove disposizioni sui LEA entrano in vigore dal 30 ottobre 2026.",
    label: "Regione Lombardia: ticket ed esenzioni",
    url: "https://www.regione.lombardia.it/wps/portal/istituzionale/HP/DettaglioRedazionale/servizi-e-informazioni/cittadini/salute-e-prevenzione/prenotazioni-ticket-e-tempi-di-attesa/ticket-ed-esenzioni1/ticket-ed-esenzioni1",
  },
};

export const NOTA_TERRITORIO_LEA_2026 =
  "Il decreto è nazionale. Come si registra l'esenzione, a quale sportello e con quali moduli lo stabilisce la tua azienda sanitaria: li trovi nella scheda del tuo territorio qui sotto, dove è stata verificata.";
