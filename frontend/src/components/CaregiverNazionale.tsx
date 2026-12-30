import { useState } from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";
import { colors, radius, spacing } from "@/src/theme";
import { paginaStili } from "@/src/components/Pagina";
import {
  CAREGIVER_FONTE, CAREGIVER_NAZIONALE, CAREGIVER_STATO, CAREGIVER_VERIFICATO_IL,
  type CaregiverScheda,
} from "@/src/lib/caregiverNazionale";

function Fonte({ url, label }: { url: string; label: string }) {
  return (
    <Pressable onPress={() => Linking.openURL(url).catch(() => {})}
      accessibilityRole="link" style={s.link}>
      <Ionicons name="open-outline" size={18} color={colors.brandPrimaryDark} />
      <Text style={s.linkText}>{label}</Text>
    </Pressable>
  );
}

function Scheda({ scheda }: { scheda: CaregiverScheda }) {
  const [aperta, setAperta] = useState(false);
  return (
    <View style={paginaStili.card} testID={scheda.id}>
      <Text style={s.title} accessibilityRole="header">{scheda.title}</Text>
      <Text style={s.body}>{scheda.body}</Text>
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: aperta }}
        accessibilityLabel={`${aperta ? "Chiudi" : "Leggi"}: ${scheda.title}`}
        onPress={() => setAperta(v => !v)} style={s.link}>
        <Ionicons name={aperta ? "chevron-up" : "chevron-down"} size={20} color={colors.brandPrimaryDark} />
        <Text style={s.linkText}>{aperta ? "Chiudi i dettagli" : "Requisiti e prossimo passo"}</Text>
      </Pressable>
      {aperta && scheda.rows.map(r => (
        <View key={r.label} style={s.row}>
          <Text style={s.rowTitle}>{r.label}</Text>
          <Text style={s.body}>{r.text}</Text>
        </View>
      ))}
      <Fonte url={scheda.fonte} label={scheda.riferimenti} />
    </View>
  );
}

export function CaregiverNazionale() {
  return (
    <View style={s.section} testID="caregiver-nazionale">
      <Text style={paginaStili.titoloSezione} accessibilityRole="header">Nuova legge nazionale per chi assiste un familiare</Text>
      <View style={s.status}>
        <Text style={s.body}>{CAREGIVER_STATO}</Text>
      </View>
      {CAREGIVER_NAZIONALE.map(c => <Scheda key={c.id} scheda={c} />)}
      <Fonte url={CAREGIVER_FONTE} label="Leggi la legge in Gazzetta Ufficiale" />
      <Text style={s.verified}>Fonte pubblicata il 29/12/2026 · Verificata il {CAREGIVER_VERIFICATO_IL}.</Text>
    </View>
  );
}

const s = StyleSheet.create({
  section: { gap: spacing.sm },
  status: { backgroundColor: colors.warningSoft, padding: spacing.md, borderRadius: radius.md },
  title: { fontSize: 19, lineHeight: 25, fontWeight: "700", color: colors.onSurface },
  body: { fontSize: 16, lineHeight: 24, color: colors.onSurface },
  row: { gap: 4, paddingTop: spacing.sm },
  rowTitle: { fontSize: 16, fontWeight: "700", color: colors.onSurface },
  link: { minHeight: 44, flexDirection: "row", alignItems: "center", gap: spacing.sm },
  linkText: { flex: 1, fontSize: 16, lineHeight: 23, fontWeight: "600", color: colors.brandPrimaryDark },
  verified: { fontSize: 13, lineHeight: 19, color: colors.onSurface },
});
