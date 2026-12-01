import { useCallback, useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useFocusEffect, useRouter } from "expo-router";

import { colors, fonts, radius, spacing, topics } from "@/src/theme";
import { storage } from "@/src/utils/storage";
import { Wordmark } from "@/src/components/Brand";
import { EtichettaComune, HeaderComune } from "@/src/components/HeaderComune";
import { formatDate, listReports, Report } from "@/src/lib/reports";
import { comune } from "@/src/config/comune";
import { registra, useSezione } from "@/src/lib/statistiche";
import { HA_BACKEND } from "@/src/config/servizi";
import { prossimoPasso, type Suggerimento } from "@/src/lib/prossimoPasso";
import { PROGETTO_KEY } from "@/src/lib/progetto";
import { useNomeUtente } from "@/src/lib/nomeUtente";
import { leggiRicerca } from "@/src/lib/riprendi";
import { cerca, chiarimento } from "@/src/lib/ricerca";

const MOMENTO_KEY = "tutelapp:hub:momento";
// Ultima tappa aperta dalla mappa: serve per ritrovare il punto a cui si era arrivati. Resta solo su questo dispositivo.
const ULTIMA_TAPPA_KEY = "tutelapp:hub:ultima-tappa";
// Chiavi già usate da La mia pratica e Il mio verbale (qui si leggono soltanto, mai si scrivono).
// `storage` aggiunge da solo il suffisso del Comune attivo (@slug): i dati restano separati.
const TRACKER_KEY = "tutelapp:tracker";
const VERBALE_KEY = "tutelapp:verbale";

type Momento = "diagnosi" | "iter" | "diritti" | null;

const MOMENTI: { id: Exclude<Momento, null>; label: string; sub: string; icon: any }[] = [
  {
    id: "diagnosi",
    label: "Ho appena ricevuto una diagnosi",
    sub: "Ti mostriamo i primi passi e come ottenere il riconoscimento",
    icon: "leaf-outline",
  },
  {
    id: "iter",
    label: "Ho già avviato una pratica",
    sub: "Segui le tappe, le scadenze e cosa preparare",
    icon: "footsteps-outline",
  },
  {
    id: "diritti",
    label: "Ho il verbale: cosa mi spetta?",
    sub: "Copia i dati del verbale e scopri aiuti, agevolazioni e permessi",
    icon: "shield-checkmark-outline",
  },
];

type Link = { label: string; route: string };
type Tappa = {
  id: string;
  titolo: string;
  testo: string;
  icon: any;
  color: { main: string; soft: string };
  principale: Link;
  altri: Link[];
};

// Tutte le sezioni dell'app, messe in ordine come un percorso
const TAPPE: Tappa[] = [
  {
    id: "diagnosi",
    titolo: "Dopo la diagnosi",
    testo: "Esenzione dal ticket, malattia e permessi Legge 104, sportello sociale: le prime cose da sapere.",
    icon: "leaf-outline",
    color: topics.percorso,
    principale: { label: "Primi passi", route: "/primi-passi" },
    altri: [],
  },
  {
    id: "riconoscimento",
    titolo: "Il riconoscimento",
    testo: "Dal certificato del medico alla visita INPS, fino al verbale.",
    icon: "document-text-outline",
    color: topics.invalidita,
    principale: { label: "Il percorso passo passo", route: "/percorso" },
    altri: [{ label: "Cosa cambia con la riforma", route: "/riforma" }],
  },
  {
    id: "pratica",
    titolo: "Segui la tua pratica",
    testo: "Segna le tappe e ricevi un promemoria per le scadenze importanti.",
    icon: "footsteps-outline",
    color: topics.salute,
    principale: { label: "La mia pratica", route: "/tracker" },
    altri: [
      { label: "Le mie scadenze", route: "/scadenze" },
      { label: "Il mio cassetto", route: "/cassetto" },
    ],
  },
  {
    id: "diritti",
    titolo: "Cosa ti spetta",
    testo: "Aiuti economici, permessi, agevolazioni e le lettere per chiederli.",
    icon: "shield-checkmark-outline",
    color: topics.esenzioni,
    principale: { label: "Il mio verbale", route: "/verbale" },
    altri: [
      { label: "Bonus e agevolazioni", route: "/agevolazioni" },
      { label: "Lettere pronte", route: "/lettere" },
      { label: "Importi aggiornati", route: "/importi" },
    ],
  },
  {
    id: "progetto",
    titolo: "Il Progetto di Vita",
    testo: "Prepara i tuoi desideri da portare all'équipe che valuta (UVM) e al Comune.",
    icon: "sparkles-outline",
    color: topics.lavoro,
    principale: { label: "Il mio Progetto di Vita", route: "/progetto" },
    altri: [],
  },
  {
    id: "territorio",
    titolo: "Gli aiuti vicino a te",
    testo: "Assistenza a casa, trasporti, prenotazioni, farmacie di turno e i contatti del territorio.",
    icon: "home-outline",
    color: topics.patronato,
    principale: { label: "Aiuti e contatti", route: "/territorio" },
    altri: [
      { label: "Bonus e contributi", route: "/bonus" },
      { label: "Salute vicino a te", route: "/salute" },
      { label: "Associazioni e sport", route: "/associazioni" },
    ],
  },
];

/** Da quale tappa partire in base al momento scelto */
const PARTENZA: Record<Exclude<Momento, null>, string> = {
  diagnosi: "diagnosi",
  iter: "pratica",
  diritti: "diritti",
};

export default function Hub() {
  useSezione("orientarsi");
  const router = useRouter();
  const nome = useNomeUtente();

  const [history, setHistory] = useState<Report[]>([]);
  const [momento, setMomento] = useState<Momento>(null);
  const [guidaOpen, setGuidaOpen] = useState(false);
  const [suggerimento, setSuggerimento] = useState<Suggerimento | null>(null);
  // Solo in memoria: non viene salvato nulla di nuovo
  const [ignorato, setIgnorato] = useState(false);
  const [nonSo, setNonSo] = useState(false);
  const [tappaAperta, setTappaAperta] = useState<string | null>(null);
  // «Vedi tutto il percorso»: la mappa delle sei tappe, chiusa finché non serve
  const [percorsoAperto, setPercorsoAperto] = useState(false);
  const [ultimaTappa, setUltimaTappa] = useState<string | null>(null);
  // Il bisogno detto in Home («Di cosa hai bisogno?»): una sola azione consigliata
  const [bisogno, setBisogno] = useState<{ titolo: string; riga: string; route: string; bottone: string } | null>(null);

  useEffect(() => {
    (async () => {
      const m = await storage.getItem<string>(MOMENTO_KEY, "");
      if (m === "diagnosi" || m === "iter" || m === "diritti") setMomento(m);
    })();
  }, []);

  // Prossimo passo utile: solo da dati già salvati su questo dispositivo, per questo Comune.
  // Si ricalcola ogni volta che si torna qui, così segue le modifiche fatte nelle altre pagine.
  useFocusEffect(
    useCallback(() => {
      let active = true;
      (async () => {
        const [tracker, verbale, progetto] = await Promise.all([
          storage.getItem<string>(TRACKER_KEY, ""),
          storage.getItem<string>(VERBALE_KEY, ""),
          storage.getItem<string>(PROGETTO_KEY, ""),
        ]);
        if (active) setSuggerimento(prossimoPasso({ tracker, verbale, progetto }));
        const ultima = await storage.getItem<string>(ULTIMA_TAPPA_KEY, "");
        const ric = await leggiRicerca();
        let b: typeof bisogno = null;
        if (ric) {
          const r = cerca(ric.testo)[0];
          // Se la richiesta era ambigua non si sceglie al posto della persona: resta la mappa
          if (r && !chiarimento(ric.testo)) {
            const prima = r.testo.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? r.testo;
            b = { titolo: r.titolo, riga: prima, route: r.route, bottone: r.bottone };
          }
        }
        if (active) {
          const valida = TAPPE.some((t) => t.id === ultima) ? ultima : null;
          setUltimaTappa(valida);
          // Al ritorno da una scheda la mappa si riapre dov'era
          if (valida) setPercorsoAperto(true);
          setBisogno(b);
        }
      })();
      return () => {
        active = false;
      };
    }, []),
  );

  // Storico valutazioni: si aggiorna ogni volta che si torna qui
  useFocusEffect(
    useCallback(() => {
      let active = true;
      (async () => {
        const list = await listReports();
        if (active) setHistory(list.slice(0, 3));
      })();
      return () => {
        active = false;
      };
    }, []),
  );

  // La risposta porta direttamente alla pagina giusta
  const pickMomento = async (m: Exclude<Momento, null>) => {
    setNonSo(false);
    setMomento(m);
    storage.setItem(MOMENTO_KEY, m);
    registra("momento", m);
    if (m === "diagnosi") return router.push("/primi-passi" as any);
    if (m === "iter") return router.push("/tracker");
    router.push("/verbale" as any);
  };

  // Toglie la tappa evidenziata ("SEI QUI"): non cancella nient'altro
  const togliScelta = () => {
    setMomento(null);
    storage.removeItem(MOMENTO_KEY);
  };

  // "Non so da dove cominciare": nessuna pagina si apre da sola, resta il suggerimento
  const nonSoDaDove = () => {
    togliScelta();
    setIgnorato(false);
    setNonSo(true);
    setPercorsoAperto(true);
  };

  const partenza = ultimaTappa ?? (momento ? PARTENZA[momento] : null);
  const vai = (route: string) => router.push(route as any);
  // Dalla mappa: si ricorda da quale tappa si è partiti, così al ritorno la si ritrova
  const vaiTappa = (idTappa: string, route: string) => {
    setUltimaTappa(idTappa);
    storage.setItem(ULTIMA_TAPPA_KEY, idTappa);
    vai(route);
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Top bar: indietro + logo + stemma */}
        <View style={styles.topBar} testID="home-topbar">
          <Pressable accessibilityRole="button"
            onPress={() => router.back()}
            hitSlop={12}
            style={styles.hubBackBtn}
            accessibilityLabel="Indietro"
            testID="hub-back-btn"
          >
            <Ionicons name="chevron-back" size={20} color={colors.onSurface} />
          </Pressable>
          <Wordmark size="sm" showLogo={true} logoVariant="soft" />
          <View style={styles.topRight}>
            <HeaderComune />
          </View>
        </View>

        <View style={styles.pageTitleBox} testID="home-title">
          <Text style={styles.pageTitle}>Orientarsi insieme</Text>
          <Text style={styles.pageSub}>
            {nome ? `${nome}, qui vedi dove` : "Dove"} sei adesso e qual è il prossimo passo, con le regole della Riforma
            della disabilità (D.Lgs. 62/2024).
          </Text>
          <View style={{ marginTop: 10 }}>
            <EtichettaComune testID="hub-comune" />
          </View>
          <Text style={styles.regioneNota} testID="hub-regione">
            Informazioni per la Regione {comune.regione}
          </Text>
        </View>

        {/* 1 — Il prossimo passo utile (uno solo, mai obbligatorio) */}
        {/* 0 — Se conosciamo il bisogno, una sola azione consigliata */}
        {bisogno && (!suggerimento || suggerimento.predefinito || suggerimento.tipo === "neutro") && !ignorato && (
          <View style={styles.passoBox} testID="hub-bisogno">
            <Text style={styles.passoEtichetta}>PER QUELLO CHE HAI CERCATO</Text>
            <Text style={styles.passoTitolo} accessibilityRole="header" testID="hub-bisogno-titolo">
              {bisogno.titolo}
            </Text>
            <Text style={styles.passoMotivo}>{bisogno.riga}</Text>
            <Pressable
              onPress={() => vai(bisogno.route)}
              style={({ pressed }) => [styles.passoVai, pressed && { opacity: 0.85 }]}
              accessibilityRole="button"
              accessibilityLabel={bisogno.bottone}
              testID="hub-bisogno-vai"
            >
              <Text style={styles.passoVaiText}>{bisogno.bottone}</Text>
              <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
            </Pressable>
            <Pressable
              onPress={() => setIgnorato(true)}
              hitSlop={8}
              style={styles.passoIgnora}
              accessibilityRole="button"
              accessibilityLabel="Nascondi il suggerimento e scegli tu"
              testID="hub-bisogno-ignora"
            >
              <Text style={styles.passoIgnoraText}>Non adesso, scelgo io</Text>
            </Pressable>
          </View>
        )}

        {suggerimento && !ignorato && !(bisogno && (suggerimento.predefinito || suggerimento.tipo === "neutro")) && (
          <View
            style={[styles.passoBox, suggerimento.tipo === "neutro" && styles.passoBoxNeutro]}
            testID="hub-prossimo-passo"
          >
            <Text style={styles.passoEtichetta}>
              {suggerimento.predefinito
                ? "UN PUNTO DI PARTENZA"
                : suggerimento.tipo === "neutro"
                  ? "A TE LA SCELTA"
                  : "IL PROSSIMO PASSO UTILE"}
            </Text>
            <Text style={styles.passoTitolo} accessibilityRole="header" testID="hub-prossimo-passo-titolo">
              {suggerimento.titolo}
            </Text>
            <Text style={styles.passoMotivo}>{suggerimento.motivo}</Text>
            {suggerimento.route && (
              <Pressable
                onPress={() => vai(suggerimento.route!)}
                style={({ pressed }) => [styles.passoVai, pressed && { opacity: 0.85 }]}
                accessibilityRole="button"
                accessibilityLabel={suggerimento.bottone}
                testID="hub-prossimo-passo-vai"
              >
                <Text style={styles.passoVaiText}>{suggerimento.bottone}</Text>
                <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
              </Pressable>
            )}
            <Pressable
              onPress={() => setIgnorato(true)}
              hitSlop={8}
              style={styles.passoIgnora}
              accessibilityRole="button"
              accessibilityLabel="Nascondi il suggerimento e scegli tu"
              testID="hub-prossimo-passo-ignora"
            >
              <Text style={styles.passoIgnoraText}>Non adesso, scelgo io</Text>
            </Pressable>
          </View>
        )}

        {/* 2 — Se preferisci, scegli tu da dove partire (facoltativo) */}
        <Pressable
          onPress={() => setPercorsoAperto((o) => !o)}
          style={({ pressed }) => [styles.tuttoPercorso, pressed && { opacity: 0.9 }]}
          accessibilityRole="button"
          accessibilityState={{ expanded: percorsoAperto }}
          accessibilityLabel="Vedi tutto il percorso: le sei tappe"
          testID="hub-vedi-tutto"
        >
          <Ionicons name="map-outline" size={20} color={colors.brandPrimaryDark} />
          <View style={styles.flex}>
            <Text style={styles.tuttoPercorsoTitolo}>Vedi tutto il percorso</Text>
            <Text style={styles.tuttoPercorsoSub}>Le sei tappe, nell&apos;ordine che preferisci</Text>
          </View>
          <Ionicons name={percorsoAperto ? "chevron-up" : "chevron-down"} size={18} color={colors.brandPrimaryDark} />
        </Pressable>

        {percorsoAperto && (
          <View testID="hub-percorso">
        <Text style={styles.sectionLabel}>SE PREFERISCI, SCEGLI TU DA DOVE PARTIRE</Text>
        <View style={styles.momenti} testID="hub-filter-card">
          {MOMENTI.map((m) => {
            const on = momento === m.id;
            return (
              <Pressable
                key={m.id}
                onPress={() => pickMomento(m.id)}
                style={({ pressed }) => [
                  styles.momento,
                  on && styles.momentoOn,
                  pressed && { opacity: 0.9 },
                ]}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
                testID={`hub-momento-${m.id}`}
              >
                <View style={[styles.momentoIcon, on && { backgroundColor: colors.surface }]}>
                  <Ionicons name={m.icon} size={20} color={colors.brandPrimaryDark} />
                </View>
                <View style={styles.flex}>
                  <Text style={styles.momentoTitle}>{m.label}</Text>
                  <Text style={styles.momentoSub}>{m.sub}</Text>
                </View>
                <Ionicons name="arrow-forward" size={18} color={colors.brandPrimaryDark} />
              </Pressable>
            );
          })}
          <Pressable
            onPress={nonSoDaDove}
            style={({ pressed }) => [styles.momento, styles.momentoNonSo, pressed && { opacity: 0.9 }]}
            accessibilityRole="button"
            testID="hub-momento-nonso"
          >
            <View style={styles.momentoIcon}>
              <Ionicons name="help-outline" size={20} color={colors.brandPrimaryDark} />
            </View>
            <View style={styles.flex}>
              <Text style={styles.momentoTitle}>Non so da dove cominciare</Text>
              <Text style={styles.momentoSub}>Va bene: non devi scegliere subito</Text>
            </View>
          </Pressable>
          {nonSo && (
            <Text style={styles.nonSoNota} accessibilityLiveRegion="polite" testID="hub-nonso-nota">
              Nessun problema. Puoi partire dal punto qui sopra, oppure aprire una qualsiasi delle sei
              tappe qui sotto, nell&apos;ordine che preferisci.
            </Text>
          )}
          {momento && (
            <Pressable
              onPress={togliScelta}
              hitSlop={8}
              style={styles.togliScelta}
              accessibilityRole="button"
              accessibilityLabel="Togli la scelta evidenziata"
              testID="hub-momento-rimuovi"
            >
              <Ionicons name="close-circle-outline" size={16} color={colors.brandPrimaryDark} />
              <Text style={styles.togliSceltaText}>Togli la scelta evidenziata</Text>
            </Pressable>
          )}
        </View>

        {/* 3 — Le sei tappe: la mappa, sempre visibile e libera */}
        <Text style={styles.sectionLabel}>LE SEI TAPPE, IN QUALSIASI ORDINE</Text>
        <View style={styles.tappe} testID="hub-tappe">
          {TAPPE.map((t, i) => {
            const qui = partenza === t.id;
            const ultima = i === TAPPE.length - 1;
            const aperta = tappaAperta === t.id;
            return (
              <View key={t.id} style={styles.tappaRiga} testID={`hub-tappa-${t.id}`}>
                <View style={styles.tappaSx}>
                  <View style={[styles.tappaNum, { backgroundColor: qui ? colors.brandPrimaryDark : t.color.soft }]}>
                    <Text style={[styles.tappaNumText, qui && { color: "#FFFFFF" }]}>{i + 1}</Text>
                  </View>
                  {!ultima && <View style={styles.tappaLinea} />}
                </View>
                <View style={[styles.tappaCard, qui && styles.tappaCardQui]}>
                  <Pressable
                    onPress={() => vaiTappa(t.id, t.principale.route)}
                    style={({ pressed }) => pressed && { opacity: 0.85 }}
                    accessibilityRole="button"
                    accessibilityLabel={`Tappa ${i + 1}: ${t.titolo}. ${t.principale.label}`}
                    testID={`hub-card-${t.id}`}
                  >
                    {qui && <Text style={styles.tappaQui}>{ultimaTappa === t.id ? "ULTIMA APERTA" : "SEI QUI"}</Text>}
                    <View style={styles.tappaHead}>
                      <Ionicons name={t.icon} size={18} color={t.color.main} />
                      <Text style={styles.tappaTitolo}>{t.titolo}</Text>
                      <Ionicons name="arrow-forward" size={16} color={colors.brandPrimaryDark} />
                    </View>
                    <Text style={styles.tappaTesto}>{t.testo}</Text>
                    <Text style={styles.tappaPrincipale}>{t.principale.label}</Text>
                  </Pressable>
                  {t.altri.length > 0 && (
                    <>
                      <Pressable
                        onPress={() => setTappaAperta(aperta ? null : t.id)}
                        hitSlop={6}
                        style={styles.tappaAltriToggle}
                        accessibilityRole="button"
                        accessibilityState={{ expanded: aperta }}
                        accessibilityLabel={`Altre pagine di ${t.titolo}`}
                        testID={`hub-tappa-altri-${t.id}`}
                      >
                        <Text style={styles.tappaLinkText}>
                          {aperta ? "Meno pagine" : `Altre pagine (${t.altri.length})`}
                        </Text>
                        <Ionicons
                          name={aperta ? "chevron-up" : "chevron-down"}
                          size={13}
                          color={colors.brandPrimaryDark}
                        />
                      </Pressable>
                      {aperta && (
                        <View style={styles.tappaAltri}>
                          {t.altri.map((l) => (
                            <Pressable
                              key={l.route}
                              onPress={() => vaiTappa(t.id, l.route)}
                              hitSlop={6}
                              accessibilityRole="link"
                              style={styles.tappaLink}
                            >
                              <Text style={styles.tappaLinkText}>{l.label}</Text>
                              <Ionicons name="chevron-forward" size={13} color={colors.brandPrimaryDark} />
                            </Pressable>
                          ))}
                        </View>
                      )}
                    </>
                  )}
                </View>
              </View>
            );
          })}
        </View>

          </View>
        )}

        {/* Valutazioni già fatte */}
        {history.length > 0 && (
          <View style={styles.historyBox} testID="home-history">
            <Text style={styles.historyLabel}>LE TUE VALUTAZIONI</Text>
            {history.map((r) => (
              <Pressable
                key={r.id}
                onPress={() => router.push(`/risultati/${r.id}`)}
                style={({ pressed }) => [styles.historyRow, pressed && { opacity: 0.8 }]}
                accessibilityRole="button"
                testID={`home-history-item-${r.id}`}
              >
                <View style={styles.historyIcon}>
                  <Ionicons name="document-text-outline" size={16} color={colors.brandPrimary} />
                </View>
                <View style={styles.flex}>
                  <Text style={styles.historyTitle} numberOfLines={1}>
                    {r.answers.who} · {r.answers.work}
                  </Text>
                  <Text style={styles.historyDate}>{formatDate(r.createdAt)}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={colors.borderStrong} />
              </Pressable>
            ))}
          </View>
        )}

        {/* Domande e parole difficili */}
        <View style={styles.quickRow}>
          <Pressable
            onPress={() => router.push("/faq")}
            style={({ pressed }) => [styles.quickCard, pressed && { opacity: 0.9 }]}
            accessibilityRole="button"
            testID="home-faq-link"
          >
            <Ionicons name="help-circle-outline" size={22} color={colors.brandPrimary} />
            <Text style={styles.quickTitle}>Domande frequenti</Text>
            <Text style={styles.quickSub}>Risposte chiare</Text>
          </Pressable>
          <Pressable
            onPress={() => router.push("/faq?sezione=glossario" as any)}
            style={({ pressed }) => [styles.quickCard, pressed && { opacity: 0.9 }]}
            accessibilityRole="button"
            testID="home-glossario-link"
          >
            <Ionicons name="book-outline" size={22} color={colors.brandPrimary} />
            <Text style={styles.quickTitle}>Glossario</Text>
            <Text style={styles.quickSub}>Le parole difficili</Text>
          </Pressable>
        </View>

        {/* Questa guida fa per te? */}
        <View style={styles.guidaBox} testID="hub-guida-box">
          <Pressable
            onPress={() => setGuidaOpen((o) => !o)}
            style={styles.guidaHead}
            accessibilityRole="button"
            accessibilityState={{ expanded: guidaOpen }}
            testID="hub-guida-toggle"
          >
            <Ionicons name="help-circle-outline" size={20} color={colors.brandPrimary} />
            <Text style={styles.guidaTitle}>Questa guida fa per te?</Text>
            <Ionicons
              name={guidaOpen ? "chevron-up" : "chevron-down"}
              size={18}
              color={colors.borderStrong}
            />
          </Pressable>
          {guidaOpen && (
            <Text style={styles.guidaText} testID="hub-guida-text">
              Questa guida copre invalidità civile, cecità e sordità civile e
              Legge 104, ora unificate nello stesso accertamento INPS
              (Valutazione di Base). Se la tua condizione deriva da un
              infortunio sul lavoro o una malattia professionale, il percorso è
              gestito da INAIL, non da INPS. Se sei un dipendente pubblico e la
              tua invalidità è per causa di servizio, il percorso è diverso e va
              seguito con il tuo ente di appartenenza.
            </Text>
          )}
        </View>

        <View style={styles.datiRiga} testID="hub-dati-locali">
          <Ionicons name="phone-portrait-outline" size={16} color={colors.onSurfaceSecondary} />
          <Text style={styles.datiText}>
            {HA_BACKEND
              ? "Nessun account. Date, note, verbale e Progetto di Vita restano su questo dispositivo. Solo se scegli «Condividi Famiglia» su una valutazione, ne viene inviata una copia al server del servizio per creare il link."
              : "Nessun account: i tuoi dati restano salvati solo su questo dispositivo."}
          </Text>
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  regioneNota: { fontSize: 12, color: colors.onSurfaceSecondary, marginTop: 6 },
  momenti: { gap: spacing.sm, marginBottom: spacing.lg },
  momento: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 56,
  },
  momentoNonSo: { borderStyle: "dashed" },
  nonSoNota: { fontSize: 13, lineHeight: 19, color: colors.onSurfaceSecondary, paddingHorizontal: 4 },
  togliScelta: { flexDirection: "row", alignItems: "center", gap: 6, alignSelf: "flex-start", minHeight: 36, paddingHorizontal: 4 },
  togliSceltaText: { fontSize: 13, fontWeight: "700", color: colors.brandPrimaryDark, textDecorationLine: "underline" },

  // Prossimo passo utile
  passoBox: {
    backgroundColor: colors.brandSecondary,
    borderWidth: 1.5,
    borderColor: colors.brandPrimaryDark,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  passoBoxNeutro: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 },
  passoEtichetta: { fontSize: 10, fontWeight: "800", letterSpacing: 1.1, color: colors.brandPrimaryDark, marginBottom: 6 },
  passoTitolo: { fontFamily: fonts.serif, fontSize: 19, lineHeight: 25, fontWeight: "700", color: colors.onSurface },
  passoMotivo: { fontSize: 13.5, lineHeight: 20, color: colors.onSurfaceSecondary, marginTop: 6 },
  passoVai: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 8,
    backgroundColor: colors.brandPrimaryDark,
    borderRadius: radius.pill,
    paddingHorizontal: 18,
    minHeight: 48,
    marginTop: spacing.md,
  },
  passoVaiText: { color: "#FFFFFF", fontSize: 15, fontWeight: "800" },
  passoIgnora: { alignSelf: "flex-start", minHeight: 40, justifyContent: "center", marginTop: spacing.xs },
  passoIgnoraText: { fontSize: 13, fontWeight: "700", color: colors.onSurfaceSecondary, textDecorationLine: "underline" },
  momentoOn: { borderColor: colors.brandPrimaryDark, borderWidth: 1.5, backgroundColor: colors.brandSecondary },
  momentoIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.brandSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  momentoTitle: { fontSize: 15.5, fontWeight: "800", color: colors.onSurface, lineHeight: 20 },
  momentoSub: { fontSize: 12.5, lineHeight: 17, color: colors.onSurfaceSecondary, marginTop: 2 },
  tappe: { marginBottom: spacing.lg },
  tuttoPercorso: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    minHeight: 60,
    marginBottom: spacing.md,
  },
  tuttoPercorsoTitolo: { fontFamily: fonts.serif, fontSize: 16, fontWeight: "700", color: colors.onSurface },
  tuttoPercorsoSub: { fontSize: 12, lineHeight: 17, color: colors.onSurfaceTertiary, marginTop: 1 },
  tappaRiga: { flexDirection: "row", gap: spacing.md },
  tappaSx: { alignItems: "center", width: 30 },
  tappaNum: { width: 30, height: 30, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  tappaNumText: { fontSize: 14, fontWeight: "800", color: colors.onSurface },
  tappaLinea: { flex: 1, width: 2, backgroundColor: colors.border, marginVertical: 4 },
  tappaCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  tappaCardQui: { borderColor: colors.brandPrimaryDark, borderWidth: 1.5 },
  tappaQui: { fontSize: 10, fontWeight: "800", letterSpacing: 1, color: colors.brandPrimaryDark, marginBottom: 4 },
  tappaHead: { flexDirection: "row", alignItems: "center", gap: 8 },
  tappaTitolo: { fontFamily: fonts.serif, fontSize: 17, fontWeight: "700", color: colors.onSurface, flex: 1 },
  tappaTesto: { fontSize: 13.5, lineHeight: 19, color: colors.onSurfaceSecondary, marginTop: 4 },
  tappaPrincipale: { fontSize: 13, fontWeight: "800", color: colors.brandPrimaryDark, marginTop: 6 },
  tappaAltriToggle: { flexDirection: "row", alignItems: "center", gap: 4, alignSelf: "flex-start", minHeight: 36, marginTop: 4 },
  tappaBtn: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    backgroundColor: colors.brandPrimaryDark,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 9,
    marginTop: spacing.sm,
  },
  tappaBtnText: { color: "#FFFFFF", fontSize: 14, fontWeight: "800" },
  tappaAltri: { flexDirection: "row", flexWrap: "wrap", gap: 14, marginTop: 4, marginBottom: 4 },
  tappaLink: { flexDirection: "row", alignItems: "center", gap: 2 },
  tappaLinkText: { fontSize: 13, fontWeight: "700", color: colors.brandPrimaryDark, textDecorationLine: "underline" },
  datiRiga: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: spacing.md, paddingHorizontal: 4 },
  datiText: { flex: 1, fontSize: 12, lineHeight: 17, color: colors.onSurfaceSecondary },
  flex: { flex: 1 },
  container: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    alignItems: "stretch",
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.lg,
    minHeight: 36,
  },
  hubBackBtn: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    marginRight: -4,
  },
  topRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  pageTitleBox: {
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  pageTitle: {
    fontFamily: fonts.serif,
    fontSize: 26,
    lineHeight: 32,
    fontWeight: "600",
    color: colors.onSurface,
    letterSpacing: -0.4,
  },
  pageSub: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.onSurfaceSecondary,
    marginTop: spacing.xs,
  },

  // Domanda filtro
  filterCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  filterQuestion: {
    fontFamily: fonts.serif,
    fontSize: 17,
    lineHeight: 24,
    fontWeight: "700",
    color: colors.onSurface,
    marginBottom: spacing.md,
  },
  filterCol: { gap: spacing.sm },
  filterBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    minHeight: 48,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.brandPrimary,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
  },
  filterBtnOn: { backgroundColor: colors.brandPrimary },
  filterBtnText: { fontSize: 14, fontWeight: "800", color: colors.brandPrimary },
  filterBtnTextOn: { color: colors.onBrandPrimary },

  // Sezioni principali (griglia 2x2)
  sectionLabel: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.1,
    color: colors.onSurfaceTertiary,
    marginBottom: spacing.sm,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  gridCard: {
    width: "47.5%",
    flexGrow: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 0.5,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: 6,
    minHeight: 150,
  },
  gridIcon: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  gridTitle: {
    fontFamily: fonts.serif,
    fontSize: 16,
    lineHeight: 21,
    fontWeight: "700",
    color: colors.onSurface,
  },
  gridSub: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.onSurfaceTertiary,
  },

  // Bottoni che aprono le pagine dedicate
  navCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    minHeight: 72,
  },
  navIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  navTitle: {
    fontFamily: fonts.serif,
    fontSize: 16,
    fontWeight: "700",
    color: colors.onSurface,
  },
  navSub: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.onSurfaceTertiary,
    marginTop: 2,
  },

  // Bottoni che aprono le pagine dedicate
  quickRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  quickCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: 4,
    minHeight: 88,
  },
  quickTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: colors.onSurface,
    marginTop: 2,
  },
  quickSub: {
    fontSize: 11,
    color: colors.onSurfaceTertiary,
    lineHeight: 15,
  },

  spacer: { flex: 1, minHeight: spacing.lg },

  accountBox: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginTop: spacing.lg,
  },
  accountLabel: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.1,
    color: colors.onSurfaceTertiary,
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
  },
  accountRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    minHeight: 56,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  accountRowTitle: { fontSize: 14, fontWeight: "700", color: colors.onSurface },
  accountRowSub: { fontSize: 12, color: colors.onSurfaceTertiary, marginTop: 1 },

  guidaBox: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    marginTop: spacing.lg,
  },
  guidaHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    minHeight: 52,
  },
  guidaTitle: {
    flex: 1,
    fontFamily: fonts.serif,
    fontSize: 15,
    fontWeight: "700",
    color: colors.onSurface,
  },
  guidaText: {
    fontSize: 13,
    lineHeight: 20,
    color: colors.onSurfaceSecondary,
    paddingBottom: spacing.md,
  },

  historyBox: {
    marginBottom: spacing.md,
  },
  historyLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: colors.onSurfaceTertiary,
    letterSpacing: 1.1,
    marginBottom: spacing.sm,
  },
  historyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.xs,
    minHeight: 48,
  },
  historyIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.brandSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  historyTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.onSurface,
  },
  historyDate: {
    fontSize: 11,
    color: colors.onSurfaceTertiary,
    marginTop: 1,
  },

  // Modals
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(51,47,38,0.42)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceTertiary,
    alignSelf: "center",
    marginBottom: spacing.md,
  },
  sheetTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: colors.onSurface,
    marginBottom: spacing.sm,
  },
  sheetScroll: {
    maxHeight: 420,
  },
  sheetItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  sheetItemText: {
    fontSize: 15,
    color: colors.onSurfaceSecondary,
    fontWeight: "600",
  },
  sheetItemTextSelected: {
    color: colors.onSurface,
    fontWeight: "800",
  },

  // User card
});
