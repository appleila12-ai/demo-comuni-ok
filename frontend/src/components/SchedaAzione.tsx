// Schede principali: l'azione utile viene prima.
// Ordine fisso: «Cosa puoi fare adesso» (con il bottone), «A chi rivolgerti», «Cosa preparare».
// Requisiti, eccezioni e fonti stanno più in basso, nella pagina che usa questo blocco.
// Contenuti: solo testi già presenti e verificati nell'app (nessun dato nuovo qui).

import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { ComponentProps } from "react";
import Ionicons from "@react-native-vector-icons/ionicons";

import { colors, radius, spacing } from "@/src/theme";
import { Bottone, paginaStili } from "@/src/components/Pagina";

export type AzioneScheda = {
  label: string;
  icon?: ComponentProps<typeof Ionicons>["name"];
  onPress: () => void;
  testID?: string;
  /** "pieno" (default) per l'azione principale, "vuoto" per le altre */
  variante?: "pieno" | "vuoto";
};

export function SchedaAzione({
  adesso,
  azioni,
  rivolgerti,
  preparare,
  preparareAzioni,
  testID,
}: {
  /** Una riga: cosa fare adesso e a cosa serve */
  adesso: string;
  azioni?: AzioneScheda[];
  rivolgerti: string[];
  preparare?: string[];
  preparareAzioni?: AzioneScheda[];
  testID?: string;
}) {
  return (
    <View testID={testID}>
      <View style={[paginaStili.card, s.adesso]}>
        <Text style={s.titolo} accessibilityRole="header">Cosa puoi fare adesso</Text>
        <Text style={[paginaStili.testo, s.testo]}>{adesso}</Text>
        {(azioni || []).map((a) => (
          <Bottone
            key={a.label}
            label={a.label}
            icon={a.icon}
            variante={a.variante}
            onPress={a.onPress}
            testID={a.testID}
          />
        ))}
      </View>

      <View style={paginaStili.card}>
        <Text style={s.titolo} accessibilityRole="header">A chi rivolgerti</Text>
        {rivolgerti.map((r) => (
          <Text key={r} style={[paginaStili.testo, s.riga]}>• {r}</Text>
        ))}
      </View>

      {preparare && preparare.length > 0 ? (
        <View style={paginaStili.card}>
          <Text style={s.titolo} accessibilityRole="header">Cosa preparare</Text>
          {preparare.map((r) => (
            <Text key={r} style={[paginaStili.testo, s.riga]}>• {r}</Text>
          ))}
          {(preparareAzioni || []).map((a) => (
            <Bottone key={a.label} label={a.label} icon={a.icon} variante={a.variante ?? "vuoto"} onPress={a.onPress} testID={a.testID} />
          ))}
        </View>
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  adesso: { borderColor: colors.brandPrimaryDark, borderWidth: 1.5, borderRadius: radius.lg },
  titolo: { fontSize: 15, fontWeight: "800", color: colors.brandPrimaryDark, marginBottom: spacing.sm },
  testo: { marginBottom: spacing.sm },
  riga: { marginBottom: spacing.xs },
});
