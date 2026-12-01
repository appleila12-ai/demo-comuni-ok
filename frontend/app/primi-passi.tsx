// Primi passi dopo una diagnosi — per chi non ha (ancora) un riconoscimento.
import { ESENZIONE_ASL } from "@/src/lib/esenzioneAslRisposte";
import { useState } from "react";
import {
  Linking,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Ionicons from "@react-native-vector-icons/ionicons";

import { SezioniBar } from "@/src/components/SezioniBar";
import { colors, fonts, radius, spacing, topics } from "@/src/theme";
import { comune } from "@/src/config/comune";
import { useSezione } from "@/src/lib/statistiche";
import { HeaderComune } from "@/src/components/HeaderComune";
import { AvantiTappa } from "@/src/components/AvantiTappa";

function buildPrimiPassi() {
  return [
  {
    id: "esenzione",
    icon: "medkit-outline" as const,
    title: "Esenzione ticket per patologia",
    body:
      "Esenzione per patologia: con una malattia cronica o rara riconosciuta puoi non pagare il ticket per visite ed esami legati a quella patologia. Il codice esenzione (es. 048 per patologie oncologiche) è indicato nell'elenco del Ministero della Salute. Si richiede alla ASL con il certificato dello specialista di una struttura pubblica.\n\nEsenzione per invalidità: si chiede con la copia del verbale rilasciato dalla commissione medica.",
    link: comune.esenzioneTicket,
    // Per i Comuni della provincia della Spezia (ASL 5) c'è la scheda con cosa portare
    ...(comune.provincia === "SP" || comune.slug === "genova" || comune.slug === "nuoro" || comune.slug in ESENZIONE_ASL ? { route: "/esenzione-ticket" as const } : {}),
    color: topics.salute,
  },
  {
    id: "ausili",
    icon: "accessibility-outline" as const,
    title: "Ausili e protesi",
    body:
      "Carrozzina, deambulatore, protesi, ortesi: se ne hai diritto li fornisce il Servizio sanitario, su prescrizione dello specialista e con l'autorizzazione dell'ASL. Qui trovi chi ha diritto e come funziona.",
    route: "/ausili" as const,
    color: topics.salute,
  },
  {
    id: "trasporto",
    icon: "car-outline" as const,
    title: "Trasporto per visite e terapie",
    body: comune.trasporto,
    ...(comune.telefono
      ? { link: { label: `Chiama ${comune.ente} · ${comune.telefono}`, url: `tel:${comune.telefono.replace(/\s+/g, "")}` } }
      : { link: { label: comune.soloElenco ? "Sito del Comune" : "Sito dei servizi sociali", url: comune.sitoWeb } }),
    color: topics.patronato,
  },
  {
    id: "amministratore",
    icon: "hand-left-outline" as const,
    title: "Amministratore di sostegno",
    body:
      "Se tu o un tuo familiare non riuscite a occuparvi da soli di pratiche, firme o spese per una malattia o una menomazione, il giudice può nominare un amministratore di sostegno. Qui trovi chi può chiederlo e come si fa.",
    route: "/amministratore-sostegno" as const,
    color: topics.patronato,
  },
  {
    id: "malattia",
    icon: "calendar-outline" as const,
    title: "Malattia e permessi Legge 104",
    body:
      "Assenza per malattia: si usa quando non riesci a lavorare per la tua salute. Il medico curante trasmette il certificato di malattia. Verifica le regole del tuo contratto, anche per la durata della tutela del posto di lavoro.\n\nPermessi Legge 104: sono assenze retribuite che puoi chiedere se hai i requisiti. L'INPS spiega come richiederle per te o per assistere un familiare. In alcuni casi l'INPS ammette una certificazione provvisoria: guarda la scheda ufficiale INPS sui permessi.",
    link: {
      label: "INPS · Permessi legge 104/1992",
      url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.50098.indennit-per-permessi-fruiti-dai-lavoratori-per-assistere-familiari-disabili-in-situazione-di-gravit-o-fruiti-dai-lavoratori-disabili.html",
    },
    color: topics.lavoro,
  },
  {
    id: "sportello",
    icon: "business-outline" as const,
    title: `Sportello sociale ${comune.delEnte}`,
    body: `${[comune.ente, comune.indirizzo].filter(Boolean).join(" · ")}.${comune.orari ? ` Orari: ${comune.orari}.` : ""} ${comune.sportelloTesto ?? "Un primo ascolto gratuito per capire di cosa hai bisogno e quali servizi puoi attivare subito, anche senza verbale."}${comune.telefono ? "" : comune.soloElenco ? " I recapiti di questo Comune non sono ancora in TutelApp." : " I recapiti li trovi sul sito del Comune."}`,
    link: comune.telefono
      ? { label: `Chiama ${comune.ente} · ${comune.telefono}`, url: `tel:${comune.telefono.replace(/\s+/g, "")}` }
      : { label: comune.soloElenco ? "Sito del Comune" : "Sito dei servizi sociali", url: comune.sitoWeb },
    color: topics.patronato,
  },
  {
    id: "supporto",
    icon: "people-outline" as const,
    title: "Aiuti e contatti",
    body: `Numeri e link ufficiali INPS e i servizi ${comune.delEnte}: primo ascolto, assistenza domiciliare, amministratore di sostegno.`,
    route: "/territorio" as const,
    color: topics.percorso,
  },
  ];
}

export default function PrimiPassiScreen() {
  useSezione("primi-passi");
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [openPasso, setOpenPasso] = useState<string | null>(null);
  const PRIMI_PASSI = buildPrimiPassi();

  return (
    <SafeAreaView style={styles.safe} edges={["top"]} testID="primi-passi-screen">
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <View style={styles.header}>
        <Pressable accessibilityRole="button"
          onPress={() => router.back()}
          style={styles.iconBtn}
          hitSlop={12}
          accessibilityLabel="Indietro"
          testID="primi-passi-back-btn"
        >
          <Ionicons name="chevron-back" size={22} color={colors.onSurface} />
        </Pressable>
        <Text style={styles.headerTitle}>Primi passi dopo una diagnosi</Text>
        <HeaderComune />
      </View>

      <ScrollView
        style={styles.flex}
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + spacing.xxl }]}
        showsVerticalScrollIndicator={false}
      >
        <View testID="home-primi-passi">
          {PRIMI_PASSI.map((p) => {
            const open = openPasso === p.id;
            return (
              <View
                key={p.id}
                style={[styles.passoCard, open && { borderColor: p.color.main }]}
                testID={`home-passo-${p.id}`}
              >
                <Pressable
                  onPress={() =>
                    "route" in p && p.route
                      ? router.push(p.route)
                      : setOpenPasso(open ? null : p.id)
                  }
                  style={styles.passoHead}
                  accessibilityRole="button"
                  accessibilityLabel={p.title}
                  testID={`home-passo-toggle-${p.id}`}
                >
                  <View style={[styles.passoIcon, { backgroundColor: p.color.soft }]}>
                    <Ionicons name={p.icon} size={22} color={p.color.main} />
                  </View>
                  <Text style={styles.passoTitle}>{p.title}</Text>
                  <Ionicons
                    name={"route" in p ? "chevron-forward" : open ? "chevron-up" : "chevron-down"}
                    size={18}
                    color={colors.borderStrong}
                  />
                </Pressable>
                {open && !("route" in p) && (
                  <View style={styles.passoBody}>
                    <Text style={styles.passoText}>{p.body}</Text>
                    {!!p.link.url && (
                    <Pressable
                      onPress={() => Linking.openURL(p.link.url).catch(() => {})}
                      style={styles.passoLink}
                      accessibilityRole="link"
                      testID={`home-passo-link-${p.id}`}
                    >
                      <Ionicons
                        name={p.link.url.startsWith("tel:") ? "call-outline" : "open-outline"}
                        size={14}
                        color={p.color.dark}
                      />
                      <Text style={[styles.passoLinkText, { color: p.color.dark }]}>
                        {p.link.label}
                      </Text>
                    </Pressable>
                    )}
                  </View>
                )}
              </View>
            );
          })}
          {/* Il passo dopo: dai primi passi al riconoscimento */}
          <Pressable
            onPress={() => router.push("/percorso" as any)}
            style={({ pressed }) => [styles.avantiBtn, pressed && { opacity: 0.85 }]}
            accessibilityRole="button"
            testID="primi-passi-avanti"
          >
            <View style={styles.flex}>
              <Text style={styles.avantiTitolo}>Avanti: come ottenere il riconoscimento</Text>
              <Text style={styles.avantiSub}>Dal certificato del medico al verbale, un passo alla volta</Text>
            </View>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </Pressable>
          <Text style={styles.primiIntro} testID="home-primi-intro">
            Se in futuro la tua condizione dovesse comportare un&apos;invalidità
            riconosciuta, qui trovi tutto il percorso.
          </Text>
          <Pressable
            onPress={() => router.push("/hub")}
            style={[styles.passoCard, styles.passoHead, styles.orientarsiCard]}
            accessibilityRole="button"
            accessibilityLabel="Orientarsi insieme"
            testID="primi-passi-orientarsi-card"
          >
            <View style={[styles.passoIcon, { backgroundColor: topics.percorso.soft }]}>
              <Ionicons name="compass-outline" size={22} color={topics.percorso.main} />
            </View>
            <Text style={styles.passoTitle}>Orientarsi insieme</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.borderStrong} />
          </Pressable>
        </View>

        <AvantiTappa corrente="diagnosi" />
        <SezioniBar />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontFamily: fonts.serif,
    flex: 1,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "700",
    color: colors.onSurface,
  },
  scroll: { paddingHorizontal: spacing.lg, paddingTop: spacing.sm },
  passoCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 0.5,
    borderColor: colors.border,
    marginBottom: spacing.sm,
    overflow: "hidden",
  },
  passoHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.md,
    minHeight: 64,
  },
  passoIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  passoTitle: {
    flex: 1,
    fontFamily: fonts.serif,
    fontSize: 16,
    fontWeight: "700",
    color: colors.onSurface,
  },
  passoBody: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingTop: spacing.md,
    gap: spacing.sm,
  },
  passoText: { fontSize: 14, lineHeight: 21, color: colors.onSurfaceSecondary },
  passoLink: { flexDirection: "row", alignItems: "center", gap: 6, minHeight: 40 },
  passoLinkText: { fontSize: 13, fontWeight: "800", textDecorationLine: "underline" },
  primiIntro: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.onSurfaceSecondary,
    marginTop: spacing.md,
    fontStyle: "italic",
  },
  orientarsiCard: { marginTop: spacing.md },
  avantiBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    minHeight: 56,
    backgroundColor: colors.brandPrimaryDark,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  avantiTitolo: { color: "#FFFFFF", fontSize: 16, fontWeight: "800" },
  avantiSub: { color: "#FFFFFF", fontSize: 14, lineHeight: 19, marginTop: 2 },
});
