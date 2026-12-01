import { comune } from "@/src/config/comune";
import { norm, type Risposta } from "@/src/lib/ricerca";
import {
  CODICE_RCG084,
  CODICI_RARI_DI_GRUPPO,
  COME_SI_OTTIENE_RARA,
  COSA_CAMBIA_GIA,
  DECORRENZA_LEA_2026,
  MALATTIE_RARE_2026,
  NON_AUTOMATICA,
  NOTE_REGIONALI_LEA_2026,
  NOTA_ESENZIONE_PRESTAZIONI,
  NOTA_GRUPPO_RARO,
  NUOVE_ESENZIONI,
  PRESTAZIONI_RARE,
  PROSSIMO_PASSO_AUSILI,
  type CasoLea2026,
} from "@/src/lib/lea2026";
import { NUORO_COSA_PORTARE, NUORO_ORARIO_PATOLOGIA, NUORO_TELEFONI, NUORO_UFFICIO } from "@/src/lib/esenzioneNuoro";

type RispostaLea = Risposta & { codiceLea?: string };

const NOMI_LEA: Record<string, RegExp> = {
  "068.729.0": /\b(?:fibromialgi[ac]\w*|fibromialga|fibromialiga|fibromalgia)\b/,
  "069.705.83": /\b(?:idrosadenit[ei]|idrosadente|idrosadenitte|acne inversa)\b/,
  "070.031.0": /\b(?:micobatteri non tubercolari|micobatteriosi polmonare|malattia polmonare da micobatteri)\b/,
  RN0071: /\b(?:spina bifida|mielomeningocele|meningocele)\b/,
  RG0130: /\b(?:clarkson|aumentata permeabilita capillare|iperpermeabilita capillare)\b/,
  RFG102: /\b(?:encefalopati[ae] (?:dello |di )?sviluppo ed epilettich[ae]|dravet|lennox gastaut|landau kleffner|sindrome di west)\b/,
  RIG030: /\b(?:malatti[ae] autoimmun[ei] del fegato|epatite autoimmune|colangite (?:biliare|sclerosante) primitiva)\b/,
  RNG140: /\b(?:dermatos[ei] acantolitich[ae]|hailey hailey|darier)\b/,
  RG0041: /\bkawasaki\b/,
  RI0090: /\b(?:insufficienza intestinale cronica benigna|iicb)\b/,
};

function haCodice(testo: string, codice: string): boolean {
  return new RegExp(`(?:^| )${norm(codice).replace(/ /g, " *")}(?: |$)`).test(testo);
}

function rispondiLea(titolo: string, testo: string, caso?: CasoLea2026, codice?: string): RispostaLea {
  return {
    id: `lea-2026-${codice ?? caso ?? "orientamento"}`,
    titolo,
    testo,
    route: caso === "ausili" ? "/ausili" : caso ? `/esenzione-ticket?lea=${caso}` : "/esenzione-ticket",
    bottone: caso === "ausili" ? "Apri Ausili e protesi" : "Apri Esenzione ticket",
    chiavi: [],
    codiceLea: codice === "RCG084" ? undefined : codice,
  };
}

/** Usa il codice della domanda precedente solo per una domanda che lo richiama. */
export function cercaLea(testo: string, precedente?: string): RispostaLea | undefined {
  const q = norm(testo);
  if (/\b(?:112|118|pronto soccorso|emergenza|ambulanza)\b/.test(q)) return;
  const ticket = /\b(?:esenzion[ei]|esent[ei]|ticket)\b/.test(q);
  const lea = /\blea\b|livelli essenziali di assistenza/.test(q);
  const accertamento = /\b(?:invalidita|104|accompagnamento|inps)\b/.test(q);
  if (accertamento && !ticket && !lea) return;
  const ausili = /\b(?:ausili[oi]|protesi|carrozzin[ae]|deambulatore)\b/.test(q);
  if ((lea || ticket || /\b(?:ottenere|otterrei|richiedere|chiedere)\b/.test(q)) && ausili) {
    return rispondiLea("Ausili e protesi nei LEA", PROSSIMO_PASSO_AUSILI, "ausili");
  }

  if (haCodice(q, "RCG084") || /\bmalattie perossisomiali\b/.test(q)) {
    return rispondiLea("Esenzione RCG084 già rilasciata", CODICE_RCG084, "gia", "RCG084");
  }

  const seguito = /^(?:e |ma |quindi )?(?:quali (?:visite|esami|prestazioni)|quanto (?:vale|dura)|(?:devo )?(?:rinnovarl[oa]|rifare il certificato)|(?:che|quali) documenti)(?: |$)/.test(q);
  const codici = Object.keys(NOMI_LEA);
  let corrispondenze = codici.filter((codice) => haCodice(q, codice) || NOMI_LEA[codice].test(q));
  if (!corrispondenze.length) {
    corrispondenze = NUOVE_ESENZIONI.filter(({ codice }) =>
      (ticket || lea || q === codice.slice(0, 3)) && haCodice(q, codice.slice(0, 3)),
    ).map(({ codice }) => codice);
  }
  if (corrispondenze.length > 1) {
    return rispondiLea("Quale patologia vuoi verificare?", "Scrivi una diagnosi o un codice per volta. Le prestazioni e le procedure di esenzione dipendono dalla patologia.");
  }
  const codice = corrispondenze[0] ?? (seguito && !ticket ? precedente : undefined);
  const cronica = NUOVE_ESENZIONI.find((voceLea) => voceLea.codice === codice);
  const rinnovo = /\b(?:gia|vecchio|rinnov\w*|scadenza|scade|dura|rifare|ancora valido)\b/.test(q);
  const documenti = /\b(?:document[io]|certificat[oi]|certificazione|sportello|rivolgermi|rivolgere|portare)\b/.test(q);
  const prestazioni = /\b(?:visit[ae]|esam[ei]|prestazion[ei]|medicazion[ei]|sedut[ae]|compres[ei])\b/.test(q);

  if (cronica) {
    let dettaglio = NON_AUTOMATICA;
    if (prestazioni) dettaglio = `${cronica.prestazioni.join(". ")}. ${NOTA_ESENZIONE_PRESTAZIONI}`;
    if (rinnovo || prestazioni) dettaglio += ` ${cronica.durata}`;
    if (rinnovo && !prestazioni) dettaglio += ` ${COSA_CAMBIA_GIA[1]}.`;
    return rispondiLea(`${cronica.nome} · ${cronica.codice}`, `${cronica.requisito} ${dettaglio}`, "nuove", codice);
  }
  const rara = MALATTIE_RARE_2026.find((voceLea) => voceLea.codice === codice);
  if (rara) {
    const passo = prestazioni ? PRESTAZIONI_RARE : `${COME_SI_OTTIENE_RARA[0]}. ${COME_SI_OTTIENE_RARA[1]}.`;
    const nota = rara.nota ? ` ${rara.nota[0].toUpperCase() + rara.nota.slice(1)}.` : "";
    const gruppo = CODICI_RARI_DI_GRUPPO.includes(rara.codice) ? ` ${NOTA_GRUPPO_RARO}` : "";
    return rispondiLea(`${rara.nome} · ${rara.codice}`, `${passo}${nota}${gruppo}`, "rara", codice);
  }

  if (ticket && rinnovo) {
    return rispondiLea("Ho già un’esenzione", `${COSA_CAMBIA_GIA[0]}. ${COSA_CAMBIA_GIA[1]}.`, "gia");
  }
  if ((ticket || lea) && documenti && comune.slug === "nuoro" && !accertamento && !/\brar[aeio]\b/.test(q)) {
    return rispondiLea(
      "Esenzione per patologia cronica a Nuoro",
      `Contatta l’${NUORO_UFFICIO} al ${NUORO_TELEFONI[0]}. ${NUORO_ORARIO_PATOLOGIA}. Porta ${NUORO_COSA_PORTARE.map((voceLea) => voceLea.toLowerCase()).join(", ")}. Se ti manca il certificato, chiedilo allo specialista.`,
    );
  }
  if (/\bmalatti[ae] rar[ae]\b/.test(q)) {
    return rispondiLea("Esenzione per malattia rara", `${COME_SI_OTTIENE_RARA[0]}. ${COME_SI_OTTIENE_RARA[2]}.`, "rara");
  }
  if (ticket && documenti && !accertamento) {
    return rispondiLea("Documenti per l’esenzione per patologia", NON_AUTOMATICA, "nuove");
  }
  if (ticket && prestazioni) {
    return rispondiLea("Quali prestazioni copre la tua esenzione?", "Per orientarti, scrivi il nome della patologia oppure il codice sul tuo attestato. Il medico che prescrive può verificare se la visita o l’esame rientra nella tua esenzione.");
  }
  if (lea) {
    const esplicito = Object.entries(NOTE_REGIONALI_LEA_2026).find(([nome]) => ` ${q} `.includes(` ${nome} `));
    const locale = /\b(?:mio comune|mia regione|qui da me)\b/.test(q)
      ? NOTE_REGIONALI_LEA_2026[norm(comune.regione || "")]
      : undefined;
    const territorio = esplicito?.[1] ?? locale;
    return rispondiLea(
      "Novità LEA 2026",
      territorio?.testo ?? `Dal ${DECORRENZA_LEA_2026} sono cambiati i LEA. Per verificare una diagnosi precisa scrivi il nome riportato sulla certificazione o il codice dell’esenzione. La tua ASL può verificare il tuo caso.`,
    );
  }
}
