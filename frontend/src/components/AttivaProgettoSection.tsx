// Come attivare il Progetto di Vita — sezione interna a "Il mio Progetto di Vita".
// Le due strade ufficiali (SISDA online / ATS in forma libera) + bottone INPS.

import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";

import { colors, fonts, radius, spacing } from "@/src/theme";
import { comune } from "@/src/config/comune";
import {
  INPS_PRIMA_FASE,
  INPS_SPERIMENTAZIONE,
  INPS_TERZA_FASE,
} from "@/src/config/comuni/percorso";
import { NOTA_CONTROLLA, riformaInTuttaItalia } from "@/src/lib/riformaDisabilita";

const SISDA_URL =
  "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.sisda-trasmissione-istanze-per-il-progetto-di-vita.html";

const FASI_SPERIMENTAZIONE = [INPS_PRIMA_FASE, INPS_SPERIMENTAZIONE, INPS_TERZA_FASE];

// La provincia è «in sperimentazione» se il passo 1 del percorso del Comune usa uno dei tre
// blocchi INPS già verificati in `percorso.ts`. Se il Comune non ha il dato, non lo dichiariamo.
function provinciaInSperimentazione(): boolean {
  const passo1 = comune.percorsoTerritorio?.[1] ?? [];
  return passo1.some((p) => FASI_SPERIMENTAZIONE.includes(p));
}

function avvisoTerritorio(): { titolo: string; testo: string; fonte: string } {
  if (riformaInTuttaItalia()) {
    return {
      titolo: "Dal 1° gennaio 2027 la riforma vale in tutta Italia",
      testo: `Le regole per presentare la richiesta possono essere cambiate rispetto alla sperimentazione: ${NOTA_CONTROLLA}.`,
      fonte: "Fonte: INPS, scheda del Certificato medico introduttivo.",
    };
  }
  if (provinciaInSperimentazione()) {
    return {
      titolo: "Nella tua provincia puoi chiederlo online",
      testo:
        "La tua provincia è tra quelle della sperimentazione della riforma: chi ci risiede può presentare la richiesta con il servizio online dell'INPS.",
      fonte: "Fonte: INPS, scheda del servizio SISDA. Controllata il 13/12/2026.",
    };
  }
  return {
    titolo: "Il servizio online è per le province della sperimentazione",
    testo:
      "Per ora nei nostri dati la tua provincia non risulta tra queste: controlla la scheda INPS. Dal 1° gennaio 2027 la riforma vale in tutta Italia; nel frattempo chiedi all'ATS del tuo Comune come fare.",
    fonte: "Fonte: INPS, scheda del servizio SISDA. Controllata il 13/12/2026.",
  };
}

export function AttivaProgettoSection() {
  const territorio = avvisoTerritorio();
  return (
    <View style={styles.wrap} testID="attiva-progetto-section">
      <Text style={styles.sectionLabel}>COME ATTIVARE IL PROGETTO DI VITA</Text>

      <View style={styles.okCard}>
        <View style={styles.okHead}>
          <Ionicons name="checkmark-circle" size={22} color={colors.success} />
          <Text style={styles.okTitle}>Puoi chiedere il Progetto di Vita</Text>
        </View>
        <Text style={styles.okText}>
          È un piano personalizzato, costruito con te, che mette insieme
          sostegni sanitari, sociali, scuola, lavoro e vita indipendente. Lo
          chiedi tu, quando vuoi. I requisiti minimi sono elencati dall&apos;INPS
          nella scheda del servizio: puoi leggerli con il pulsante qui sotto.
        </Text>
      </View>

      <View style={styles.stradaCard} testID="progetto-territorio">
        <View style={styles.stradaIcon}>
          <Ionicons name="location-outline" size={20} color={colors.brandPrimary} />
        </View>
        <View style={styles.flex}>
          <Text style={styles.stradaTitle}>{territorio.titolo}</Text>
          <Text style={styles.stradaText}>{territorio.testo}</Text>
          <Text style={styles.fonteText}>{territorio.fonte}</Text>
        </View>
      </View>

      <Text style={styles.sezTitle}>Le due strade ufficiali</Text>
      <View style={styles.stradaCard}>
        <View style={styles.stradaIcon}>
          <Ionicons name="laptop-outline" size={20} color={colors.brandPrimary} />
        </View>
        <View style={styles.flex}>
          <Text style={styles.stradaTitle}>1 · Online, sul portale INPS (servizio SISDA)</Text>
          <Text style={styles.stradaText}>
            Entra con SPID (almeno di livello 2), CIE 3.0 o CNS. Segui il
            percorso &quot;Sostegni, Sussidi e Indennità&quot; →
            &quot;Per disabili/invalidi/inabili&quot; e invia la richiesta:
            l&apos;INPS la trasmette all&apos;ATS del tuo territorio.
          </Text>
        </View>
      </View>
      <View style={styles.stradaCard}>
        <View style={styles.stradaIcon}>
          <Ionicons name="business-outline" size={20} color={colors.brandPrimary} />
        </View>
        <View style={styles.flex}>
          <Text style={styles.stradaTitle}>2 · Di persona, in forma libera</Text>
          <Text style={styles.stradaText}>
            Rivolgiti direttamente all&apos;ATS (Ambito Territoriale Sociale)
            del tuo Comune: puoi presentare la richiesta anche senza moduli
            particolari. Per {comune.nomeBreve}: {comune.ente}, {comune.telefono}.
          </Text>
        </View>
      </View>

      <Text style={styles.sezTitle}>Dopo la richiesta</Text>
      <View style={styles.stradaCard} testID="progetto-dopo-richiesta">
        <View style={styles.stradaIcon}>
          <Ionicons name="time-outline" size={20} color={colors.brandPrimary} />
        </View>
        <View style={styles.flex}>
          <Text style={styles.stradaTitle}>Cosa succede, un passo alla volta</Text>
          <Text style={styles.stradaText}>
            1. L&apos;INPS passa all&apos;ATS (Ambito Territoriale Sociale) il tuo
            certificato di disabilità, il questionario WHODAS e i recapiti che
            hai indicato.{"\n"}
            2. L&apos;ATS ti contatta per avviare la valutazione e il Progetto di
            Vita: se non ti chiamano, chiedi tu all&apos;ATS.{"\n"}
            3. Non sei obbligato a farlo subito: scegli tu il momento.{"\n"}
            4. Se decidi di non chiederlo, non cambiano le prestazioni
            economiche legate al riconoscimento e i servizi del territorio
            restano accessibili.
          </Text>
          <Text style={styles.fonteText}>
            Fonte: INPS, scheda del servizio SISDA e FAQ del servizio.
            Controllata il 13/12/2026.
          </Text>
        </View>
      </View>

      <Pressable
        onPress={() => Linking.openURL(SISDA_URL).catch(() => {})}
        style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.9 }]}
        accessibilityRole="link"
        accessibilityLabel="Vai al portale INPS, servizio SISDA"
        testID="hub-sisda-btn"
      >
        <Ionicons name="open-outline" size={20} color={colors.onBrandPrimary} />
        <Text style={styles.primaryBtnText}>Vai al portale INPS</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: spacing.xl },
  flex: { flex: 1 },
  sectionLabel: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.1,
    color: colors.onSurfaceTertiary,
    marginBottom: spacing.sm,
  },
  okCard: {
    backgroundColor: colors.successSoft,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  okHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  okTitle: {
    fontFamily: fonts.serif,
    fontSize: 17,
    fontWeight: "700",
    color: colors.onSurface,
    flex: 1,
  },
  okText: { fontSize: 14, lineHeight: 21, color: colors.onSurface, fontWeight: "500" },
  sezTitle: {
    fontFamily: fonts.serif,
    fontSize: 18,
    fontWeight: "700",
    color: colors.onSurface,
    marginBottom: spacing.md,
  },
  stradaCard: {
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "flex-start",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  stradaIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.brandSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  stradaTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: colors.onSurface,
    marginBottom: 4,
  },
  stradaText: { fontSize: 13, lineHeight: 19, color: colors.onSurfaceSecondary },
  fonteText: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.onSurfaceTertiary,
    marginTop: spacing.sm,
  },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    backgroundColor: colors.brandPrimary,
    minHeight: 60,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.xl,
    marginTop: spacing.lg,
  },
  primaryBtnText: { color: colors.onBrandPrimary, fontSize: 16, fontWeight: "800" },
});
