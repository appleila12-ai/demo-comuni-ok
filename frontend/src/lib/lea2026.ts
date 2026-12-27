// Aggiornamento LEA 2026: testi ufficiali e riscontri territoriali verificati il 02/12/2026.
// Fonti primarie: Gazzetta Ufficiale n. 227 del 30/09/2026 (DPCM 7 agosto 2026, DM 3 agosto 2026) e
// allegati consolidati pubblicati dal Ministero della Salute (Allegato 7 malattie rare, Allegato 8 malattie croniche).

export const DATA_VERIFICA_LEA_2026 = "02/12/2026";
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
    label: "Ministero della Salute e ISS: Portale delle Malattie Rare",
    url: "https://www.malattierare.gov.it/esenzioni",
  },
  confrontoRare: {
    label: "Allegato R del DM 3 agosto 2026 (fogli R1–R6, copia collegata dal Portale delle Malattie Rare)",
    url: "https://storagehub.homnya.net/cmsimage/2026/10/dm-lea.pdf#page=94",
  },
  confrontoDpcm: {
    label: "DPCM 7 agosto 2026 e allegati comparativi (Regione Calabria)",
    url: "https://www.regione.calabria.it/wp-content/uploads/2026/11/Allegato_B_-DPCM_Lea_07.08.26.pdf",
  },
  umbria2: {
    label: "USL Umbria 2: aggiornamento dei codici e delle prestazioni",
    url: "https://www.uslumbria2.it/notizie/esenzioni-per-patologia-aggiornamento-codici-e-prestazioni-informazioni-alla-cittadinanza",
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
  durata: string;
  prestazioni: string[];
};

// Allegato 8 (malattie croniche e invalidanti) consolidato dal Ministero, letto il 30/11/2026.
export const NUOVE_ESENZIONI: NuovaEsenzione[] = [
  {
    codice: "068.729.0",
    nome: "Sindrome fibromialgica",
    requisito: "L’esenzione riguarda le forme molto severe, con punteggio FIQR superiore a 82.",
    durata: "Durata minima dell’attestato: 2 anni.",
    prestazioni: [
      "Visita di controllo, ogni 12 mesi",
      "Rieducazione motoria in gruppo: un ciclo di 10 sedute da 60 minuti, fino a 6 persone per gruppo, ogni 12 mesi",
      "Visita psichiatrica di controllo, ogni 12 mesi (in presenza di una condizione psichiatrica concomitante)",
    ],
  },
  {
    codice: "069.705.83",
    nome: "Idrosadenite cronica suppurativa",
    requisito: "L’esenzione riguarda lo stadio III della classificazione di Hurley.",
    durata: "Attestato a durata illimitata.",
    prestazioni: [
      "Visita di controllo, 3 volte l'anno",
      "Medicazioni avanzate, ogni 12 mesi: fino a 16 per ferita sotto i 10 cm² e/o superficiale (96.59.1), oppure fino a 40 per ferita da 10 a 25 cm² e/o con profondità limitata al derma (96.59.2)",
    ],
  },
  {
    codice: "070.031.0",
    nome: "Malattia polmonare da micobatteri non tubercolari",
    requisito: "Chiedi allo specialista di certificare la diagnosi per l’ASL.",
    durata: "Durata minima dell’attestato: 2 anni.",
    prestazioni: [
      "Visita di controllo, ogni 6 mesi",
      "Esami del sangue ogni 6 mesi: ALT, AST, bilirubina reflex, creatinina, gamma GT, elettroforesi delle proteine, emocromo con formula, urea, proteina C reattiva e VES",
      "Esami microbiologici ogni 6 mesi: antibiogramma dei micobatteri da coltura, ricerca dei micobatteri su campioni biologici, identificazione della specie da coltura ed esami colturali dell’espettorato e del broncolavaggio",
      "Prelievo venoso e prelievo microbiologico, ogni 6 mesi",
      "Ogni 6 mesi, se il medico le ritiene appropriate: TC del torace, spirometria globale, prelievo bronchiale in broncoscopia, elettrocardiogramma, agobiopsia linfonodale ecoguidata, esame audiometrico tonale, visita dermatologica o allergologica e visita oculistica di controllo",
    ],
  },
];

export const NOTA_ESENZIONE_PRESTAZIONI =
  "L'esenzione copre solo le visite e gli esami elencati per quella malattia, non tutte le cure. Il medico o lo specialista deve scrivere il codice di esenzione sull'impegnativa.";

export const NON_AUTOMATICA =
  "Il riconoscimento non è automatico: la diagnosi non basta. Il diritto all'esenzione si fa registrare presso la tua azienda sanitaria, con la certificazione di uno specialista, come per le altre malattie croniche (vedi sotto per il tuo territorio).";

export type MalattiaRara = { codice: string; nome: string; nota?: string; gruppo?: string };

// Allegato 7 (malattie rare) consolidato dal Ministero, letto il 30/11/2026.
export const MALATTIE_RARE_2026: MalattiaRara[] = [
  { codice: "RN0071", nome: "Spina bifida, nelle forme cliniche di meningocele e mielomeningocele" },
  { codice: "RG0041", nome: "Malattia di Kawasaki, limitatamente alle classi di rischio AHA III-IV-V", nota: "l’Allegato R prevede una riconferma dopo 5 anni" },
  { codice: "RG0130", nome: "Sindrome sistemica da aumentata permeabilità capillare (malattia di Clarkson)" },
  { codice: "RFG102", nome: "Encefalopatie di sviluppo ed epilettiche", nota: "tra gli esempi compare la sindrome di Allan-Herndon-Dudley" },
  { codice: "RIG030", nome: "Malattie autoimmuni del fegato", nota: "tra gli esempi compaiono la colangite biliare primitiva e l’epatite autoimmune" },
  { codice: "RNG140", nome: "Dermatosi acantolitiche autosomiche dominanti del calcio-ATPasi", nota: "tra gli esempi compare la malattia di Hailey-Hailey" },
  { codice: "RI0090", nome: "Insufficienza intestinale cronica benigna, limitatamente alle forme cliniche di tipo II e III", nota: "l’Allegato R prevede una riconferma dopo 2 anni per le forme irreversibili" },
];

// Il foglio R4 cambia la collocazione e mantiene i codici specifici indicati fra parentesi.
export const CODICI_RARI_CONSERVATI: MalattiaRara[] = [
  { codice: "RF0061", nome: "Sindrome di Dravet", gruppo: "RFG102" },
  { codice: "RF0140", nome: "Sindrome di West", gruppo: "RFG102" },
  { codice: "RN1520", nome: "Sindrome di Landau-Kleffner", gruppo: "RFG102" },
  { codice: "RF0130", nome: "Sindrome di Lennox-Gastaut", gruppo: "RFG102" },
  { codice: "RI0050", nome: "Colangite sclerosante primitiva", gruppo: "RIG030" },
  { codice: "RN0550", nome: "Malattia di Darier", gruppo: "RNG140" },
];

export const ALTRE_MODIFICHE_RARE: MalattiaRara[] = [
  { codice: "RC0040", nome: "Pubertà precoce idiopatica", nota: "l’esenzione arriva fino ai 14 anni compiuti per le femmine e ai 15 per i maschi" },
  { codice: "RC0080", nome: "Sindromi lipodistrofiche", nota: "la denominazione sostituisce lipodistrofia totale. Le forme secondarie localizzate e quelle correlate all’HIV sono escluse" },
  { codice: "RDG010", nome: "Anemie ereditarie", nota: "l’Allegato R esclude il deficit di G6PD con attività enzimatica superiore al 10%. Aggiunge come esempio l’anemia emolitica cronica non sferocitica da deficit di G6PD con attività inferiore al 10%" },
  { codice: "RBG010", nome: "Neurofibromatosi", nota: "l’Allegato R aggiunge come esempi la neurofibromatosi tipo 1 (von Recklinghausen), il tipo 2 (NF2) e il tipo 3 (schwannomatosi)" },
  { codice: "RNG121", nome: "Sindrome di Pitt-Hopkins", nota: "è indicata come esempio nel gruppo delle sindromi malformative con alterazione della faccia come segno principale" },
  { codice: "RNG264", nome: "Sindrome di Mayer-Rokitansky-Küster-Hauser", nota: "è indicata come esempio nel gruppo delle malformazioni congenite gravi e invalidanti dell’apparato genito-urinario" },
  { codice: "RNG090", nome: "Sindrome di Phelan-McDermid", nota: "è indicata come esempio nel gruppo delle sindromi da riarrangiamenti strutturali cromosomici e genomici sbilanciati" },
  { codice: "RNG093", nome: "Macrodattilia correlata a PIK3CA", nota: "è indicata come esempio nel gruppo delle malformazioni congenite gravi con accrescimento precoce eccessivo" },
  { codice: "RFG060", nome: "Neuropatia ereditaria sensoriale e autonomica di tipo 3", nota: "l’Allegato R aggiunge il sinonimo disautonomia familiare" },
  { codice: "RI0080", nome: "Linfangectasia intestinale primitiva", nota: "l’Allegato R aggiunge il sinonimo malattia di Waldmann, che conserva il codice specifico RC0140" },
  { codice: "RC0140", nome: "Malattia di Waldmann", gruppo: "RI0080" },
];

export const COME_SI_OTTIENE_RARA = [
  "Il diritto all'esenzione lo riconosce l'ASL di residenza, sulla base della diagnosi certificata da un Centro di riferimento della Rete nazionale per le malattie rare esperto di quella malattia o del suo gruppo",
  "Puoi cercare il centro competente sul Portale delle Malattie Rare o chiamare il Telefono Verde Malattie Rare dell’ISS all’800 89 69 49",
  "Anche una malattia non nominata nell’elenco può rientrare in un gruppo esente. Il Centro della Rete verifica se è il tuo caso",
  "Se il nome sul certificato non coincide con quello dell'elenco, chiedi al Centro che ha fatto la diagnosi a quale voce o gruppo corrisponde la tua malattia",
];

export const CODICI_RARI_DI_GRUPPO = ["RFG102", "RIG030", "RNG140"];
export const NOTA_GRUPPO_RARO =
  "Se hai già un codice per la stessa diagnosi, chiedi al Centro della Rete e alla tua ASL quale codice usare. Il nuovo gruppo può includere condizioni già coperte da un altro codice.";

export const PRESTAZIONI_RARE =
  "L’esenzione copre le prestazioni appropriate per cura, monitoraggio e prevenzione degli aggravamenti. Se uno specialista del SSN formula un sospetto, copre anche gli accertamenti diagnostici eseguiti nella Rete nazionale.";

export const CODICE_RCG084 =
  "Dal 30 ottobre 2026 l’Allegato R nazionale toglie l’adrenoleucodistrofia neonatale e quella legata all’X dagli esempi del gruppo RCG084. La USL Umbria 2 segnala la chiusura del record nel proprio catalogo. Se hai questo codice sull’attestato, chiedi al Centro malattie rare e alla tua ASL di verificare la diagnosi registrata, il codice da usare e se serve aggiornare l’attestato.";

export const COSA_CAMBIA_GIA = [
  "Dal 30 ottobre 2026 possono cambiare le prestazioni coperte anche se hai già un’esenzione. Il medico che le prescrive può controllare quali rientrano nel tuo codice",
  "Prima di rifare il certificato, comunica il codice e la scadenza del tuo attestato allo sportello esenzioni della tua ASL. Chiedi se l’attestato è ancora utilizzabile, se serve una ristampa o se occorre un aggiornamento",
  CODICE_RCG084,
];

export const MODIFICHE_ESENZIONE_009 =
  "009 (colite ulcerosa e malattia di Crohn): dall’elenco delle prestazioni per questo codice sono stati tolti il clisma del colon con doppio contrasto (87.65.2), il clisma del tenue con doppio contrasto (87.65.3), l’alfa-1 glicoproteina acida (90.06.1) e la densitometria ossea DXA ultradistale (88.99.8)";

export const MODIFICHE_ESENZIONI_CRONICHE = [
  "039: la denominazione aggiornata è deficit di ormone della crescita (GH)",
  "051: la denominazione include esplicitamente le condizioni di grave deficit del neurosviluppo dalla nascita",
  MODIFICHE_ESENZIONE_009,
];

export const OROLOGI_LEA_2026 =
  "Due nuovi orologi entrano nel nomenclatore: da polso con lettura tramite vibrazione (22.27.12.012) e tattile da taschino (22.27.12.015).";

export const AUSILI_LEA_2026 = [
  "I decreti del 2026 aggiornano il nomenclatore degli ausili del Servizio sanitario. Aggiungono voci negli elenchi 1 e 2B e modificano o eliminano alcune voci esistenti",
  "Cambia la definizione di ausilio «su misura» (riferimento al regolamento europeo sui dispositivi medici) e cambiano le modalità con cui l'ASL fornisce gli ausili",
  "Gli ausili monouso (ad esempio per incontinenza e stomie) hanno correzioni a nomi e descrizioni",
  OROLOGI_LEA_2026,
  "Per le protesi funzionali di arto superiore si aggiungono due ganci, ricambi e riparazioni. Per le protesi per disarticolazione di ginocchio si aggiungono il rifacimento dell’invasatura flessibile e la sostituzione di un tipo di ginocchio protesico (06.24.92.427 e 06.24.92.430)",
  "Per il tuo ausilio, chiedi allo specialista prescrittore di verificare insieme a te l’indicazione clinica e il codice del nomenclatore aggiornato",
];

export const PROSSIMO_PASSO_AUSILI =
  "Prima di acquistare l’ausilio, chiedi allo specialista prescrittore di verificare se è nel nomenclatore aggiornato e all’ufficio di assistenza protesica della tua ASL come ottenerlo.";

// Fonti regionali istituzionali che confermano la decorrenza. Altre Regioni: nessuna scheda verificata.
export const NOTE_REGIONALI_LEA_2026: Record<string, { testo: string; label: string; url: string }> = {
  veneto: {
    testo: "Il Veneto ha aggiornato il nomenclatore regionale di specialistica ambulatoriale dal 30 ottobre 2026. Per sapere se una prestazione è esente, chiedi al medico di verificare prescrizione e codice di esenzione.",
    label: "Regione Veneto: aggiornamento del nomenclatore",
    url: "https://bur.regione.veneto.it/BurvServices/pubblica/DettaglioDgr.aspx?id=595159",
  },
  toscana: {
    testo: "In Toscana le nuove esenzioni si applicano dal 30 ottobre 2026. Per visite ed esami vale l’elenco in vigore alla prescrizione. Restano le integrazioni regionali per diabete e ipercolesterolemia familiare e le indagini genetiche per la celiachia in esenzione anche per i familiari di primo grado.",
    label: "Regione Toscana: delibera 1307 del 28/10/2026",
    url: "https://www301.regione.toscana.it/bancadati/atti/Contenuto.xml?id=5536413&nomeFile=Delibera_n.1307_del_28-10-2026",
  },
  lombardia: {
    testo: "Regione Lombardia indica che le nuove disposizioni sui LEA entrano in vigore dal 30 ottobre 2026.",
    label: "Regione Lombardia: ticket ed esenzioni",
    url: "https://www.regione.lombardia.it/sanita/ticket-ed-esenzioni/ticket-esenzioni-prestazioni-ssr",
  },
};

export const NOTA_TERRITORIO_LEA_2026 =
  "Le disposizioni LEA valgono in Italia. La tua azienda sanitaria indica sportello, documenti e modalità per la richiesta.";
