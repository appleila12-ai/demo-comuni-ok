// Casella "Scrivi cosa ti serve": la risposta compare subito, con il bottone
// per la pagina giusta. Quello che si scrive non esce dal telefono.

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Linking, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useRouter } from "expo-router";

import { colors, fonts, radius, spacing } from "@/src/theme";
import { comune } from "@/src/config/comune";
import { ESEMPI, STRUMENTI, cerca, chiarimento, norm } from "@/src/lib/ricerca";
import { ricercaCaregiver } from "@/src/lib/ricercaCaregiver";
import { cercaLea } from "@/src/lib/ricercaLea2026";
import { BottoneSalva } from "@/src/components/BottoneSalva";
import { dimenticaRicerca, leggiRicerca, salvaRicerca } from "@/src/lib/riprendi";
import { useNomeUtente } from "@/src/lib/nomeUtente";

// Si mostrano solo gli esempi che portano davvero a qualcosa: se un contenuto cambia, l'esempio vecchio sparisce da solo
const ESEMPI_VALIDI = ESEMPI.filter((e) => cerca(e).length > 0);

export function CasellaRicerca({ testID = "casella-ricerca" }: { testID?: string }) {
  const router = useRouter();
  const nome = useNomeUtente();
  const [testo, setTesto] = useState("");
  const input = useRef<TextInput>(null);
  const [precedenteLea, setPrecedenteLea] = useState<string>();
  const caregiver = useMemo(() => ricercaCaregiver(norm(testo)), [testo]);
  const rispostaCaregiver = caregiver && "risposta" in caregiver ? caregiver.risposta : undefined;
  const domandaCaregiver = caregiver && "domanda" in caregiver ? caregiver.domanda : undefined;
  const mostraEmergenza = caregiver && "mostraEmergenza" in caregiver && caregiver.mostraEmergenza;
  const rispostaLea = useMemo(
    () => testo.trim().length >= 3 && !caregiver ? cercaLea(testo, precedenteLea) : undefined,
    [testo, precedenteLea, caregiver],
  );
  const risultati = useMemo(() => {
    if (rispostaCaregiver) return [rispostaCaregiver];
    if (testo.trim().length < 3 || domandaCaregiver) return [];
    const risultatiRicerca = cerca(testo);
    if (!rispostaLea) return risultatiRicerca;
    const routeLea = rispostaLea.route.split("?")[0];
    return [rispostaLea, ...risultatiRicerca.filter(({ route }) => route !== routeLea)].slice(0, 5);
  }, [testo, rispostaLea, rispostaCaregiver, domandaCaregiver]);
  const codiceLea = rispostaLea?.codiceLea;
  const preparaDomandaSuccessiva = () => {
    if (!codiceLea) return;
    setPrecedenteLea(codiceLea);
    setTesto("");
    input.current?.focus();
  };
  // Richiesta breve e ambigua: una sola domanda con poche opzioni, al posto dell'elenco
  const domanda = domandaCaregiver ?? (!rispostaCaregiver ? chiarimento(testo) : null);
  // L'ultima ricerca resta solo su questo telefono, per poterla riprendere
  const [ultima, setUltima] = useState<string | null>(null);

  useEffect(() => {
    leggiRicerca().then((r) => setUltima(r?.testo ?? null));
  }, []);

  useEffect(() => {
    if (testo.trim().length < 3) return;
    const t = setTimeout(() => salvaRicerca(testo), 1500);
    return () => clearTimeout(t);
  }, [testo]);
  const t = comune.theme;
  const vai = (route: string) => router.push(route as any);

  return (
    <View style={[styles.box, { borderColor: t.warm }]} testID={testID}>
      <Text style={styles.titolo} accessibilityRole="header">{nome ? `${nome}, di cosa hai bisogno?` : "Di cosa hai bisogno?"}</Text>
      <View style={styles.inputRiga}>
        <Ionicons name="search" size={20} color={colors.onSurfaceSecondary} />
        <TextInput
          ref={input}
          value={testo}
          onChangeText={setTesto}
          placeholder="Scrivi cosa ti serve…"
          placeholderTextColor="#8C8374"
          style={styles.input}
          returnKeyType="search"
          onSubmitEditing={() => {
            // Invio: se il bisogno è chiaro si apre subito la pagina giusta
            if (!domanda && risultati.length > 0) vai(risultati[0].route);
          }}
          accessibilityLabel="Scrivi cosa ti serve"
          testID={`${testID}-input`}
        />
        {testo ? (
          <Pressable accessibilityRole="button" onPress={() => {
            setTesto("");
            setPrecedenteLea(undefined);
          }} hitSlop={10} accessibilityLabel="Cancella">
            <Ionicons name="close-circle" size={20} color={colors.onSurfaceSecondary} />
          </Pressable>
        ) : null}
      </View>

      {/* Riprendi l'ultima ricerca */}
      {testo.trim().length < 3 && ultima && (
        <View style={styles.riprendi} testID={`${testID}-riprendi`}>
          <Pressable
            onPress={() => setTesto(ultima)}
            style={({ pressed }) => [styles.riprendiBtn, pressed && { opacity: 0.8 }]}
            accessibilityRole="button"
            accessibilityLabel={`Riprendi la ricerca: ${ultima}`}
          >
            <Ionicons name="arrow-undo-outline" size={16} color={colors.brandPrimaryDark} />
            <Text style={styles.riprendiText} numberOfLines={1}>
              Riprendi: «{ultima}»
            </Text>
          </Pressable>
          <Pressable
            onPress={() => {
              dimenticaRicerca();
              setUltima(null);
            }}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Dimentica l'ultima ricerca"
          >
            <Ionicons name="close" size={16} color={colors.onSurfaceSecondary} />
          </Pressable>
        </View>
      )}

      {precedenteLea && testo.trim().length < 3 ? (
        <View style={styles.riprendi} accessibilityLiveRegion="polite">
          <Text style={styles.riprendiText}>Altra domanda sull’esenzione {precedenteLea}</Text>
          <Pressable accessibilityRole="button" onPress={() => setPrecedenteLea(undefined)}>
            <Text style={styles.chipText}>Nuova ricerca</Text>
          </Pressable>
        </View>
      ) : null}

      {/* Esempi da toccare */}
      {testo.trim().length < 3 && (
        <View style={styles.esempi}>
          <Text style={styles.esempiLabel}>Bastano poche parole</Text>
          <View style={styles.chips}>
            {ESEMPI_VALIDI.map((e) => (
              <Pressable
                key={e}
                onPress={() => setTesto(e)}
                style={({ pressed }) => [styles.chip, pressed && { opacity: 0.8 }]}
                accessibilityRole="button"
              >
                <Text style={styles.chipText}>{e}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      )}

      {/* Richiesta ambigua: una sola domanda, poche opzioni */}
      {domanda && (
        <View style={styles.risultati} testID={`${testID}-domanda`}>
          <View style={[styles.risposta, { backgroundColor: t.warmSoft }]}>
            <Text style={styles.rispostaTitolo} accessibilityRole="header">{domanda.domanda}</Text>
            <View style={styles.opzioni}>
              {domanda.opzioni.map((o) => (
                <Pressable
                  key={o.label}
                  onPress={() => vai(o.route)}
                  style={({ pressed }) => [styles.opzione, pressed && { opacity: 0.85 }]}
                  accessibilityRole="button"
                  testID={`${testID}-opzione`}
                >
                  <Text style={styles.opzioneText}>{o.label}</Text>
                  <Ionicons name="arrow-forward" size={16} color={colors.brandPrimaryDark} />
                </Pressable>
              ))}
            </View>
            <Pressable
              onPress={() => vai("/territorio?bisogno=parlare")}
              style={styles.nonSo}
              accessibilityRole="link"
              testID={`${testID}-non-so`}
            >
              <Text style={styles.nonSoText}>Non so scegliere: parla con {comune.ente}</Text>
            </Pressable>
            <Pressable onPress={() => vai("/hub")} style={styles.nonSo} accessibilityRole="link" testID={`${testID}-mappa`}>
              <Text style={styles.nonSoText}>Vedi la mappa del percorso</Text>
            </Pressable>
          </View>
        </View>
      )}

      {/* Risposta */}
      {testo.trim().length >= 3 && !domanda && risultati.length > 0 && (
        <View style={styles.risultati} testID={`${testID}-risultati`}>
          <View style={[styles.risposta, { backgroundColor: t.warmSoft }]} accessibilityLiveRegion={rispostaLea || rispostaCaregiver ? "polite" : undefined}>
            <Text style={styles.rispostaTitolo}>{risultati[0].titolo}</Text>
            <Text style={styles.rispostaTesto}>{risultati[0].testo}</Text>
            <View style={styles.rigaBottoni}>
              {mostraEmergenza ? (
                <Pressable
                  onPress={() => Linking.openURL("tel:112").catch(() => {})}
                  style={[styles.btn, { marginTop: 0 }]}
                  accessibilityRole="button"
                >
                  <Text style={styles.btnText}>Chiama il 112 in emergenza</Text>
                </Pressable>
              ) : null}
              <Pressable
                onPress={() => vai(risultati[0].route)}
                style={({ pressed }) => [styles.btn, { marginTop: 0 }, pressed && { opacity: 0.85 }]}
                accessibilityRole="button"
              >
                <Text style={styles.btnText}>{risultati[0].bottone}</Text>
                <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
              </Pressable>
              {codiceLea ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={preparaDomandaSuccessiva}
                  style={[styles.chip, styles.domandaSuccessiva]}
                >
                  <Text style={styles.chipText}>Fai un’altra domanda su questa esenzione</Text>
                </Pressable>
              ) : null}
              <BottoneSalva
                conTesto
                elemento={{ id: `risposta:${risultati[0].id}`, titolo: risultati[0].titolo, sotto: risultati[0].testo, route: risultati[0].route }}
              />
            </View>
          </View>
          {risultati.length > 1 && <Text style={styles.anche}>Potrebbe interessarti anche</Text>}
          {risultati.slice(1).map((r) => (
            <Pressable
              key={r.id}
              onPress={() => vai(r.route)}
              style={({ pressed }) => [styles.altra, pressed && { opacity: 0.85 }]}
              accessibilityRole="button"
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.altraTitolo}>{r.titolo}</Text>
                <Text style={styles.altraTesto} numberOfLines={2}>{r.testo}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.onSurfaceTertiary} />
            </Pressable>
          ))}
        </View>
      )}

      {/* Nessuna risposta */}
      {testo.trim().length >= 3 && !domanda && risultati.length === 0 && (
        <View style={styles.risultati}>
          <Text style={styles.rispostaTesto}>
            Non ho trovato una risposta. Prova con altre parole, oppure chiedi ai{" "}
            {comune.ente} {comune.delEnte}: ti aiutano a capire da dove partire.
          </Text>
          <Pressable
            onPress={() => vai("/territorio")}
            style={({ pressed }) => [styles.btn, pressed && { opacity: 0.85 }]}
            accessibilityRole="button"
          >
            <Text style={styles.btnText}>Contatti del Comune</Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
          </Pressable>
          <Pressable onPress={() => vai("/hub")} style={styles.nonSo} accessibilityRole="link" testID={`${testID}-mappa-vuoto`}>
            <Text style={styles.nonSoText}>Vedi la mappa del percorso</Text>
          </Pressable>
          {/* Se la ricerca non trova nulla, tutti gli strumenti restano a un tocco */}
          <View style={styles.esempi}>
            <Text style={styles.esempiLabel}>Oppure scegli da qui:</Text>
            <View style={styles.chips}>
              {STRUMENTI.map((s) => (
                <Pressable
                  key={s.route}
                  onPress={() => vai(s.route)}
                  style={({ pressed }) => [styles.chip, pressed && { opacity: 0.8 }]}
                  accessibilityRole="button"
                >
                  <Text style={styles.chipText}>{s.titolo}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      )}

      <Text style={styles.privacy}>Quello che scrivi e il tuo nome restano sul tuo telefono.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  opzioni: { gap: spacing.sm, marginTop: spacing.sm },
  opzione: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    minHeight: 48,
  },
  opzioneText: { flex: 1, fontSize: 15, fontWeight: "700", color: colors.onSurface },
  nonSo: { paddingVertical: spacing.sm, marginTop: 2 },
  nonSoText: { fontSize: 13, color: colors.brandPrimaryDark, textDecorationLine: "underline" },
  box: {
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  titolo: { fontFamily: fonts.serif, fontSize: 28, lineHeight: 34, fontWeight: "700", color: colors.onSurface, marginBottom: spacing.md },
  inputRiga: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    minHeight: 58,
  },
  input: { flex: 1, fontSize: 18, color: colors.onSurface, paddingVertical: 12 },
  riprendi: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginTop: spacing.sm },
  riprendiBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceSecondary,
  },
  riprendiText: { flex: 1, fontSize: 14, fontWeight: "700", color: colors.brandPrimaryDark },
  esempi: { marginTop: spacing.sm },
  esempiLabel: { fontSize: 12, color: colors.onSurfaceSecondary, marginBottom: 6 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  chip: {
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  domandaSuccessiva: { maxWidth: "100%", flexShrink: 1 },
  chipText: { fontSize: 13, color: colors.onSurface, fontWeight: "600" },
  risultati: { marginTop: spacing.md, gap: spacing.sm },
  risposta: { borderRadius: radius.md, padding: spacing.md },
  rispostaTitolo: { fontSize: 16, fontWeight: "800", color: colors.onSurface, marginBottom: 4 },
  rispostaTesto: { fontSize: 14, lineHeight: 20, color: colors.onSurface },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    backgroundColor: colors.brandPrimaryDark,
    borderRadius: radius.pill,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginTop: spacing.sm,
  },
  btnText: { color: "#FFFFFF", fontSize: 14, fontWeight: "800" },
  rigaBottoni: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 8, marginTop: spacing.sm },
  anche: { fontSize: 11, fontWeight: "800", letterSpacing: 0.8, textTransform: "uppercase", color: colors.onSurfaceSecondary, marginTop: 4 },
  altra: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.sm,
    backgroundColor: "#FFFFFF",
  },
  altraTitolo: { fontSize: 14, fontWeight: "800", color: colors.onSurface },
  altraTesto: { fontSize: 12.5, lineHeight: 17, color: colors.onSurfaceSecondary, marginTop: 2 },
  privacy: { fontSize: 11.5, color: colors.onSurfaceSecondary, marginTop: spacing.sm },
});
