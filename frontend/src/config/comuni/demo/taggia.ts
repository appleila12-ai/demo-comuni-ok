import type { ComuneConfig } from "../types";

// Comune di Taggia (IM) — VERSIONE DIMOSTRATIVA, SCHEDA SNELLA (31 dicembre 2026).
// Il Comune NON ha aderito a TutelApp: l'app lo segnala ai cittadini con un avviso.
// Sportello di segretariato sociale: sede e orari dalla risposta dell'ATS 2 Sanremese (Ambito sociale) del 31/12/2026.
// Sito del Comune: indirizzo dell'Indice PA (AgID). Nessun telefono né email in scheda: i recapiti ricevuti sono di singoli operatori o caselle non dedicate e non si pubblicano.
// Trasporto sociale «L'Ambito che si muove»: avvio annunciato a gennaio 2027, NON ancora confermato operativo.
// Da fare: telefono e email dello sportello, se l'accesso è libero o su appuntamento, bonus del Comune, associazioni, sport e tempo libero.
export const taggia: ComuneConfig = {
  slug: "taggia",
  tipo: "comune",
  nome: "Comune di Taggia",
  nomeBreve: "Taggia",
  delEnte: "del Comune di Taggia",
  soggetto: "Il Comune",
  provincia: "IM",
  regione: "Liguria",

  ente: "Sportello di segretariato sociale (ATS 2 Sanremese)",
  responsabile: "",
  indirizzo: "Via S. Francesco, Taggia (civico da confermare)",
  telefono: "",
  email: "",
  pec: "",
  orari: "Lunedì, mercoledì e venerdì 8:30–13:00; giovedì 15:30–17:00 (sportello ATS 2 Sanremese; indicativi, possono cambiare: conferma all'ufficio prima di andare)",
  sitoWeb: "https://www.comune.taggia.im.it",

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
      title: "Segretariato sociale · Taggia",
      subtitle: "Via S. Francesco, Taggia (civico da confermare). Sportello di segretariato sociale dell'ATS 2 Sanremese. Lunedì, mercoledì e venerdì 8:30–13:00; giovedì 15:30–17:00. Orari indicativi, possono cambiare: conferma all'ufficio prima di andare. Non è ancora confermato se l'accesso sia libero o su appuntamento. Fonte: risposta dell'ATS 2 Sanremese, 31/12/2026.",
      action: { type: "web", value: "https://www.comune.taggia.im.it" },
    },
    {
      icon: "medkit-outline",
      title: "PUA Taggia · Casa della Comunità ASL1",
      subtitle: "Via Brigate Partigiane, nuova stazione RFI. Lunedì–venerdì 8:00–13:00, accesso libero senza prenotazione; tel. 0184 534518; email ta.casadicomunita@asl1.liguria.it. È una sede del distretto sanitario: serve più Comuni, non solo Taggia. Fonte: risposta dell'ATS 2 Sanremese del 31/12/2026 e pagina ASL1. Orari indicativi, possono cambiare: conferma all'ufficio prima di andare.",
      action: { type: "tel", value: "0184534518" },
    },
    {
      icon: "people-outline",
      title: "Assistente sociale al PUA Taggia · ultimo martedì del mese",
      subtitle: "Presente nella sede PUA di Taggia l'ultimo martedì del mese, 9:00–12:00 (ATS 2 Sanremese, 31/12/2026). La pagina ASL1 indica l'assistente sociale su prenotazione: conferma prima di andare.",
      action: { type: "tel", value: "0184534518" },
    },
  ],

  trasporto: "L'ATS 2 Sanremese ha comunicato il 31/12/2026 che il servizio «L'Ambito che si muove» è previsto in avvio a gennaio 2027 per i 14 Comuni dell'Ambito: non è ancora confermato come attivo e non c'è una data certa. Sono previsti l'accompagnamento protetto di anziani, anche con disabilità, in grado di camminare; il trasporto di persone con disabilità, anche minorenni, verso centri della provincia di Imperia; il trasporto degli studenti delle superiori nelle zone poco servite dal trasporto pubblico al rientro da scuola. Si accede con domanda individuale ai servizi sociali del territorio: non prenotare direttamente a chi gestisce il servizio. Costi e condizioni non sono ancora definitivi: chiedi conferma ai Servizi Sociali. Puoi rivolgerti anche alle associazioni di volontariato della zona (Croce Rossa, Pubbliche Assistenze, Misericordie).",

  esenzioneTicket: {
    label: "ASL 1 Imperiese · Esenzioni ticket",
    url: "https://www.asl1.liguria.it",
  },

  daVerificare: true,
  dimostrativo: true,
};
