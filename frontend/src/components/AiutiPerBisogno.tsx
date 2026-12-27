// «Aiuti vicino a me»: quattro bisogni con etichette concrete, ciascuno con il primo contatto pertinente.
// Si apre da solo il bisogno scelto in Home (parametro `bisogno` della pagina).
// Contenuti: solo testi già presenti nelle schede del territorio e nei dati del Comune.

import React, { useState } from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";
import type { ComponentProps } from "react";
import { useRouter } from "expo-router";

import { colors, radius, spacing } from "@/src/theme";
import { comune } from "@/src/config/comune";
import { SchedaAzione, type AzioneScheda } from "@/src/components/SchedaAzione";

type IconName = ComponentProps<typeof Ionicons>["name"];
export type IdBisogno = "casa" | "trasporto" | "cure" | "parlare";

const apri = (url: string) => Linking.openURL(url).catch(() => {});

export function AiutiPerBisogno({ aperto }: { aperto?: string | null }) {
  const router = useRouter();
  const [su, setSu] = useState<string | null>(aperto ?? null);
  const casaAperta = su === "cure-domicilio" ? "casa" : su;
  const sezioneAperta = su === "trasporto-sociale" ? "trasporto" : casaAperta;
  const tel = comune.telefono ? comune.telefono.replace(/\s+/g, "") : "";
  const chiamaComune: AzioneScheda[] = tel
    ? [{ label: `Chiama ${comune.ente}`, icon: "call-outline", onPress: () => apri(`tel:${tel}`), testID: "bisogno-chiama" }]
    : comune.email
      ? [{ label: `Scrivi a ${comune.ente}`, icon: "mail-outline", onPress: () => apri(`mailto:${comune.email}`), testID: "bisogno-scrivi" }]
      : [];
  const contattoComune = [comune.ente, comune.telefono ? `Tel. ${comune.telefono}` : "", comune.orari || ""].filter(Boolean).join(" · ");

  const bisogni: { id: IdBisogno; titolo: string; sub: string; icon: IconName; corpo: React.ReactNode }[] = [
    {
      id: "casa",
      titolo: "Aiuto a casa",
      sub: su === "cure-domicilio" ? "Cure a domicilio" : "Vita quotidiana e cure a domicilio",
      icon: "home-outline",
      corpo: (
        <View>
          {su !== "cure-domicilio" && (
            <View>
              <Text style={s.sotto}>Aiuto nella vita quotidiana (SAD)</Text>
              <SchedaAzione
                testID="bisogno-casa-sad"
                adesso="Chiedi un colloquio ai Servizi Sociali: ti aiutano nell'igiene e nella cura della persona e della casa."
                azioni={chiamaComune}
                rivolgerti={[`Servizi Sociali: ${contattoComune}`]}
                preparare={["L'ISEE: il contributo per il servizio dipende dall'ISEE"]}
                preparareAzioni={[{ label: "Le mie scadenze (ISEE)", icon: "alarm-outline", onPress: () => router.push("/scadenze" as any) }]}
              />
            </View>
          )}
          <Text style={s.sotto}>Cure a domicilio (ADI)</Text>
          <SchedaAzione
            testID="bisogno-casa-adi"
            adesso="Parla con il medico di famiglia o con il pediatra per capire se è opportuno richiedere cure a casa."
            rivolgerti={["Per informazioni sul percorso, chiedi al tuo distretto sanitario."]}
          />
        </View>
      ),
    },
    {
      id: "trasporto",
      titolo: "Trasporti",
      sub: "Visite, terapie e spostamenti di tutti i giorni",
      icon: "car-outline",
      corpo: (
        <View>
          {su !== "trasporto-sociale" && <>
            <Text style={s.sotto}>Trasporto per visite e terapie</Text>
            <SchedaAzione
              testID="bisogno-trasporto"
              adesso="Chiedi al medico di famiglia o al distretto sanitario quale trasporto è adatto alla visita o alla terapia."
              rivolgerti={["Medico di famiglia o distretto sanitario"]}
            />
          </>}
          <Text style={s.sotto}>Spostamenti di tutti i giorni</Text>
          <SchedaAzione
            testID="bisogno-trasporto-sociale"
            adesso="Chiedi ai Servizi sociali quali opzioni di trasporto sono disponibili e come fare richiesta."
            azioni={chiamaComune}
            rivolgerti={[contattoComune]}
          />
        </View>
      ),
    },
    {
      id: "cure",
      titolo: "Cure e riabilitazione",
      sub: "Fisioterapia, riabilitazione, ricoveri di sollievo",
      icon: "fitness-outline",
      corpo: (
        <SchedaAzione
          testID="bisogno-cure"
          adesso="Chiedi la prescrizione allo specialista (fisiatra) e prenota il ciclo riabilitativo."
          azioni={[{ label: "Prenota: Salute vicino a te", icon: "medkit-outline", onPress: () => router.push("/salute" as any), testID: "bisogno-cure-salute" }]}
          rivolgerti={["Medico curante o fisiatra", "Centri convenzionati, o a domicilio se non puoi spostarti"]}
          preparare={["La prescrizione dello specialista su ricettario SSN", "Controlla se hai diritto all'esenzione ticket: in molti casi i cicli sono gratuiti"]}
          preparareAzioni={[{ label: "Esenzione ticket: cosa portare", icon: "document-text-outline", onPress: () => router.push("/esenzione-ticket" as any) }]}
        />
      ),
    },
    {
      id: "parlare",
      titolo: "Parlare con qualcuno",
      sub: `Un colloquio con ${comune.ente}`,
      icon: "chatbubbles-outline",
      corpo: (
        <SchedaAzione
          testID="bisogno-parlare"
          adesso="Se non sai da dove partire, chiedi un colloquio: l'assistente sociale ti ascolta e ti orienta."
          azioni={chiamaComune}
          rivolgerti={[contattoComune]}
          preparare={["Niente di obbligatorio: racconta la tua situazione. Se vuoi, puoi scrivere prima la richiesta con una lettera pronta"]}
          preparareAzioni={[{ label: "Lettere pronte", icon: "create-outline", onPress: () => router.push("/lettere" as any) }]}
        />
      ),
    },
  ];

  return (
    <View testID="territorio-bisogni">
      <Text style={s.titolo} accessibilityRole="header">Di cosa hai bisogno?</Text>
      {bisogni.map((b) => {
        const open = sezioneAperta === b.id;
        return (
          <View key={b.id} style={s.box} testID={`bisogno-${b.id}`}>
            <Pressable
              onPress={() => setSu(open ? null : b.id)}
              style={({ pressed }) => [s.testa, pressed && { opacity: 0.85 }]}
              accessibilityRole="button"
              accessibilityState={{ expanded: open }}
              accessibilityLabel={`${b.titolo}. ${b.sub}`}
              testID={`bisogno-${b.id}-titolo`}
            >
              <Ionicons name={b.icon} size={22} color={colors.brandPrimaryDark} />
              <View style={s.flex}>
                <Text style={s.nome}>{b.titolo}</Text>
                <Text style={s.sub}>{b.sub}</Text>
              </View>
              <Ionicons name={open ? "chevron-up" : "chevron-down"} size={18} color={colors.onSurfaceTertiary} />
            </Pressable>
            {open ? <View style={s.corpo}>{b.corpo}</View> : null}
          </View>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  flex: { flex: 1 },
  titolo: { fontSize: 18, fontWeight: "700", color: colors.onSurface, marginTop: spacing.md, marginBottom: spacing.sm },
  box: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
    overflow: "hidden",
  },
  testa: { flexDirection: "row", alignItems: "center", gap: spacing.md, padding: spacing.md, minHeight: 60 },
  nome: { fontSize: 16, fontWeight: "700", color: colors.onSurface },
  sub: { fontSize: 12, lineHeight: 17, color: colors.onSurfaceTertiary, marginTop: 1 },
  corpo: { paddingHorizontal: spacing.md, paddingBottom: spacing.md },
  sotto: { fontSize: 14, fontWeight: "800", color: colors.onSurface, marginTop: spacing.sm, marginBottom: spacing.sm },
});
