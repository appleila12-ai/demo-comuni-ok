// Novità dei LEA 2026 (in vigore dal 30/10/2026): risposte per caso, dentro le pagine "Esenzione ticket" e "Ausili".
// Dati e fonti: src/lib/lea2026.ts

import React, { useState } from "react";
import { Linking, StyleSheet, Text, View } from "react-native";

import { colors, spacing } from "@/src/theme";
import { comune } from "@/src/config/comune";
import { Avviso, Bottone, Intro, Scelte, paginaStili } from "@/src/components/Pagina";
import {
  AUSILI_LEA_2026,
  CASI_LEA_2026,
  COME_SI_OTTIENE_RARA,
  COSA_CAMBIA_GIA,
  DATA_VERIFICA_LEA_2026,
  FONTI_LEA_2026,
  INTRO_LEA_2026,
  MALATTIE_RARE_2026,
  NON_AUTOMATICA,
  NOTA_AUSILI_NON_VERIFICATO,
  NOTA_ESENZIONE_PRESTAZIONI,
  NOTA_TERRITORIO_LEA_2026,
  NOTE_REGIONALI_LEA_2026,
  NUOVE_ESENZIONI,
  type CasoLea2026,
} from "@/src/lib/lea2026";

const apri = (url: string) => Linking.openURL(url).catch(() => {});

function Punti({ voci }: { voci: string[] }) {
  return (
    <View>
      {voci.map((v) => (
        <View key={v} style={st.riga}>
          <Text style={[paginaStili.testo, st.punto]}>•</Text>
          <Text style={[paginaStili.testo, st.flex]}>{v}</Text>
        </View>
      ))}
    </View>
  );
}

export function NovitaLea2026({ solo }: { solo?: CasoLea2026 }) {
  const [caso, setCaso] = useState<CasoLea2026 | undefined>(solo);
  const regione = (comune.regione || "").toLowerCase();
  const notaRegione = NOTE_REGIONALI_LEA_2026[regione];

  return (
    <View testID="novita-lea-2026">
      <Text style={paginaStili.titoloSezione} accessibilityRole="header">
        Cosa cambia con i nuovi LEA (dal 30 ottobre 2026)
      </Text>
      {!solo ? (
        <>
          <Intro>{INTRO_LEA_2026}</Intro>
          <View style={paginaStili.card}>
            <Scelte<CasoLea2026>
              domanda="Qual è il tuo caso?"
              opzioni={CASI_LEA_2026}
              valore={caso}
              onScegli={setCaso}
              testID="lea-2026-caso"
            />
          </View>
        </>
      ) : null}

      {caso === "nuove" ? (
        <View testID="lea-2026-nuove">
          {NUOVE_ESENZIONI.map((e) => (
            <View key={e.codice} style={paginaStili.card}>
              <Text style={paginaStili.titoloSezione} accessibilityRole="header">
                {e.nome} · codice {e.codice}
              </Text>
              <Text style={paginaStili.testo}>{e.requisito}</Text>
              <Text style={[paginaStili.testo, { marginTop: spacing.sm }]}>Visite ed esami esenti:</Text>
              <Punti voci={e.prestazioni} />
            </View>
          ))}
          <Avviso>{NOTA_ESENZIONE_PRESTAZIONI}</Avviso>
          <Avviso>{NON_AUTOMATICA}</Avviso>
        </View>
      ) : null}

      {caso === "rara" ? (
        <View testID="lea-2026-rara">
          <View style={paginaStili.card}>
            <Text style={paginaStili.testo}>
              Le malattie rare esenti sono nell'elenco ministeriale aggiornato (Allegato 7). Tra le voci dell'elenco:
            </Text>
            {MALATTIE_RARE_2026.map((m) => (
              <View key={m.codice} style={st.riga}>
                <Text style={[paginaStili.testo, st.punto]}>•</Text>
                <Text style={[paginaStili.testo, st.flex]}>
                  {m.codice}: {m.nome}
                  {m.nota ? ` (${m.nota})` : ""}
                </Text>
              </View>
            ))}
          </View>
          <View style={paginaStili.card}>
            <Text style={paginaStili.titoloSezione} accessibilityRole="header">
              Come si ottiene
            </Text>
            <Punti voci={COME_SI_OTTIENE_RARA} />
          </View>
          <Avviso>
            Per le malattie rare le prestazioni esenti non sono elencate una per una: comprendono quelle appropriate per
            diagnosi, cura e controllo della malattia accertata.
          </Avviso>
          <Bottone
            label="Elenco malattie rare (Ministero della Salute)"
            variante="vuoto"
            icon="open-outline"
            onPress={() => apri(FONTI_LEA_2026.malattieRare.url)}
            testID="lea-2026-rare-link"
          />
        </View>
      ) : null}

      {caso === "gia" ? (
        <View style={paginaStili.card} testID="lea-2026-gia">
          <Punti voci={COSA_CAMBIA_GIA} />
        </View>
      ) : null}

      {caso === "ausili" ? (
        <View testID="lea-2026-ausili">
          <View style={paginaStili.card}>
            <Punti voci={AUSILI_LEA_2026} />
          </View>
          <Avviso>{NOTA_AUSILI_NON_VERIFICATO}</Avviso>
        </View>
      ) : null}

      {caso ? (
        <>
          {notaRegione ? (
            <Avviso>
              {notaRegione.testo}
            </Avviso>
          ) : null}
          <Text style={paginaStili.testo}>{NOTA_TERRITORIO_LEA_2026}</Text>
          <Bottone
            label="Testo ufficiale in Gazzetta Ufficiale"
            variante="vuoto"
            icon="open-outline"
            onPress={() => apri(FONTI_LEA_2026.gazzetta.url)}
            testID="lea-2026-fonte-gu"
          />
          <Bottone
            label="Elenchi aggiornati (Ministero della Salute)"
            variante="vuoto"
            icon="open-outline"
            onPress={() => apri(FONTI_LEA_2026.ministero.url)}
            testID="lea-2026-fonte-ministero"
          />
          <Text style={[paginaStili.testo, st.fonte]}>
            Fonti: {FONTI_LEA_2026.gazzetta.label}; {FONTI_LEA_2026.ministero.label}. Controllato il {DATA_VERIFICA_LEA_2026}.
          </Text>
        </>
      ) : null}
    </View>
  );
}

const st = StyleSheet.create({
  flex: { flex: 1 },
  riga: { flexDirection: "row", alignItems: "flex-start", gap: spacing.sm, marginBottom: spacing.sm },
  punto: { width: 14 },
  fonte: { marginTop: spacing.lg, color: colors.onSurfaceSecondary },
});
