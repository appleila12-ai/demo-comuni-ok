// «La mia pratica»: si capisce subito quale pratica si sta seguendo.
// Due ingressi, ciascuno collegato a una funzione che esiste davvero:
//  - il riconoscimento della disabilità → «Il percorso passo passo» e «Il mio verbale»
//  - il Progetto di Vita → le tappe qui sotto e «Il mio Progetto di Vita»
// Mostra SOLO ciò che la persona ha registrato su questo dispositivo (nessun avanzamento dedotto).

import React, { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useRouter } from "expo-router";

import { colors, radius, spacing } from "@/src/theme";
import { storage } from "@/src/utils/storage";
import { PROGETTO_KEY } from "@/src/lib/progetto";

const VERBALE_KEY = "tutelapp:verbale";

function leggi(raw: string | null | undefined): Record<string, any> | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw);
    return v && typeof v === "object" && !Array.isArray(v) ? v : null;
  } catch {
    return null;
  }
}

// Stessi criteri di src/lib/prossimoPasso.ts: conta solo ciò che la persona ha scritto
const haVerbale = (raw?: string | null) => {
  const v = leggi(raw);
  return !!v && Object.values(v).some((x) => x !== undefined && x !== null && x !== "");
};
const haDesideri = (raw?: string | null) => {
  const p = leggi(raw);
  const aree = p && p.aree && typeof p.aree === "object" ? (Object.values(p.aree) as any[]) : [];
  return aree.some((a) => a && ((Array.isArray(a.scelte) && a.scelte.length > 0) || String(a.libero ?? "").trim() !== ""));
};

export function QualePratica({ tappeSegnate, tappeTotali }: { tappeSegnate: number; tappeTotali: number }) {
  const router = useRouter();
  const [verbale, setVerbale] = useState(false);
  const [progetto, setProgetto] = useState(false);

  useEffect(() => {
    (async () => {
      const [v, p] = await Promise.all([
        storage.getItem<string>(VERBALE_KEY, ""),
        storage.getItem<string>(PROGETTO_KEY, ""),
      ]);
      setVerbale(haVerbale(v));
      setProgetto(haDesideri(p));
    })();
  }, []);

  const ingressi = [
    {
      id: "riconoscimento",
      icon: "document-text-outline" as const,
      titolo: "Il riconoscimento della disabilità",
      sub: "Dal certificato del medico alla visita INPS, fino al verbale",
      registrato: verbale ? "Hai salvato i dati del verbale" : null,
      azioni: [
        { label: "Il percorso passo passo", route: "/percorso" },
        { label: "Il mio verbale", route: "/verbale" },
      ],
    },
    {
      id: "progetto",
      icon: "sparkles-outline" as const,
      titolo: "Il Progetto di Vita",
      sub: "Le tappe qui sotto: dalla richiesta al Progetto attivo",
      registrato:
        tappeSegnate > 0
          ? `Tappe segnate da te: ${tappeSegnate} di ${tappeTotali}`
          : progetto
            ? "Hai iniziato a preparare il Progetto di Vita"
            : null,
      azioni: [{ label: "Il mio Progetto di Vita", route: "/progetto" }],
    },
  ];

  return (
    <View style={s.box} testID="tracker-quale-pratica">
      <Text style={s.titolo} accessibilityRole="header">Quale pratica stai seguendo?</Text>
      {ingressi.map((i) => (
        <View key={i.id} style={s.riga} testID={`tracker-pratica-${i.id}`}>
          <View style={s.testa}>
            <Ionicons name={i.icon} size={20} color={colors.brandPrimaryDark} />
            <View style={s.flex}>
              <Text style={s.nome}>{i.titolo}</Text>
              <Text style={s.sub}>{i.sub}</Text>
              {i.registrato ? <Text style={s.registrato}>{i.registrato}</Text> : null}
            </View>
          </View>
          <View style={s.azioni}>
            {i.azioni.map((a) => (
              <Pressable
                key={a.route}
                onPress={() => router.push(a.route as any)}
                style={({ pressed }) => [s.azione, pressed && { opacity: 0.85 }]}
                accessibilityRole="button"
                testID={`tracker-pratica-${i.id}-${a.route.slice(1)}`}
              >
                <Text style={s.azioneText}>{a.label}</Text>
                <Ionicons name="chevron-forward" size={14} color={colors.brandPrimaryDark} />
              </Pressable>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  flex: { flex: 1 },
  box: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  titolo: { fontSize: 16, fontWeight: "800", color: colors.onSurface },
  riga: { gap: spacing.sm },
  testa: { flexDirection: "row", gap: spacing.md, alignItems: "flex-start" },
  nome: { fontSize: 15, fontWeight: "700", color: colors.onSurface },
  sub: { fontSize: 12, lineHeight: 17, color: colors.onSurfaceTertiary, marginTop: 1 },
  registrato: { fontSize: 12, fontWeight: "700", color: colors.brandPrimaryDark, marginTop: 4 },
  azioni: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, paddingLeft: 32 },
  azione: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderColor: colors.brandPrimaryDark,
    borderRadius: radius.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    minHeight: 40,
  },
  azioneText: { fontSize: 13, fontWeight: "700", color: colors.brandPrimaryDark },
});
