import type { ComuneConfig, PuntoSupporto } from "./types";
import { INPS_TERZA_FASE } from "./percorso";
import { ASL5_CENTRALINO, ASL5_ESENZIONE, ASL5_INVALIDITA } from "./percorso";

// Voci del territorio usate sia in "Punti di supporto" sia nei passi del percorso.
const SEGRETARIATO: PuntoSupporto = {
  icon: "people-outline",
  title: "Servizi sociali · Segretariato sociale",
  subtitle:
    "Ti orienta tra servizi e pratiche, anche se non hai ancora un verbale.",
  action: { type: "tel", value: "0187614454" },
};

const DISTRETTO_19: PuntoSupporto = {
  icon: "call-outline",
  title: "Distretto Sociosanitario 19 \"Val di Magra\"",
  subtitle:
    "Per progetti di vita indipendente e custodi sociali (su segnalazione del medico di famiglia) · Tel. 0187 614507 / 0187 604933",
  action: { type: "tel", value: "0187614507" },
};

// Comune pilota. Dati già usati nella versione precedente dell'app.
export const sarzana: ComuneConfig = {
  slug: "sarzana",
  tipo: "comune",
  nome: "Comune di Sarzana",
  nomeBreve: "Sarzana",
  delEnte: "del Comune di Sarzana",
  soggetto: "Il Comune",
  provincia: "SP",
  regione: "Liguria",

  ente: "Servizi sociali",
  responsabile: "",
  // Sede e telefono verificati il 01/12/2026 nella scheda dell'ufficio:
  // https://comune.sarzana.sp.it/amministrazione/uffici/servizi-sociali-welfare.html
  indirizzo: "ex Tribunale, Piazza Don Dino Ricchetti, 19038 Sarzana (SP)",
  telefono: "0187 614 454",
  // Telefono ed email: pagina «Welfare» del Comune, https://www.comune.sarzana.sp.it/punti-di-contatto/welfare.html (consultata il 10/11/2026; data di aggiornamento non indicata)
  email: "servizi.sociali@comune.sarzana.sp.it",
  orari: "",
  sitoWeb: "https://comune.sarzana.sp.it/amministrazione/uffici/servizi-sociali-welfare.html",

  logo: null,

  theme: {
    warm: "#E3A94A", // ambra
    warmSoft: "#F7E7C6",
    warmDark: "#A86F1F",
    cream: "#F7F3EA",
  },

  puntiSupporto: [
    SEGRETARIATO,
    DISTRETTO_19,
    {
      icon: "medkit-outline",
      title: "Servizio di Assistenza Domiciliare (SAD)",
      subtitle:
        "Aiuto a casa per cura della persona e vita quotidiana · Si richiede ai Servizi sociali tramite il Segretariato sociale (Istanza unica + ISEE) · Tel. 0187 614 454",
      action: {
        type: "web",
        value:
          "https://www.comune.sarzana.sp.it/servizi/salute-benessere-e-assistenza/assistenza-domiciliare.html",
      },
    },
  ],

  // Passi di "Come ottenere il riconoscimento" (1 = medico, 2 = valutazione di base,
  // 3 = verbale, 4 = valutazione multidimensionale, 5 = Progetto di Vita).
  // Il passo 1 resta senza voci: nessun recapito verificato.
  percorsoTerritorio: {
    2: [ASL5_INVALIDITA, ASL5_CENTRALINO],
    3: [ASL5_ESENZIONE],
    4: [SEGRETARIATO, DISTRETTO_19],
    5: [DISTRETTO_19, SEGRETARIATO],
  },

  trasporto:
    "Se hai difficoltà a spostarti, chiedi ai Servizi sociali quali servizi di trasporto sociale sono disponibili e come fare richiesta.",

  // Testo del primo ascolto (passo «Sportello sociale» di Primi passi): per chi ha appena ricevuto una diagnosi.
  sportelloTesto:
    "Hai appena ricevuto una diagnosi e non sai da dove cominciare? Il Segretariato sociale può orientarti anche se non hai ancora un verbale. Per esempio, se fai fatica a raggiungere il luogo delle terapie, può aiutarti a capire quali trasporti sono disponibili e come fare richiesta.",

  esenzioneTicket: {
    label: "ASL 5 Spezzino · Esenzione ticket",
    url: "https://www.asl5.liguria.it/PerilCittadino/Prenotazioniticketesenzioni/Esenzioneticket.aspx",
  },
};

// Passo 1: provincia nella terza fase della sperimentazione INPS (dal 1° marzo 2026).
sarzana.percorsoTerritorio = { ...sarzana.percorsoTerritorio, 1: [INPS_TERZA_FASE] };
