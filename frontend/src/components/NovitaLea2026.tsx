// Novità dei LEA 2026 (in vigore dal 30/10/2026): risposte per caso, dentro le pagine "Esenzione ticket" e "Ausili".
// Dati e fonti: src/lib/lea2026.ts

import React, { useState } from "react";
import { Linking, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";

import { colors, spacing } from "@/src/theme";
import { comune } from "@/src/config/comune";
import { Avviso, Bottone, Intro, Scelte, paginaStili } from "@/src/components/Pagina";
import {
  ALTRE_MODIFICHE_RARE,
  AUSILI_LEA_2026,
  CASI_LEA_2026,
  CODICI_RARI_CONSERVATI,
  COME_SI_OTTIENE_RARA,
  COSA_CAMBIA_GIA,
  DATA_VERIFICA_LEA_2026,
  FONTI_LEA_2026,
  INTRO_LEA_2026,
  MALATTIE_RARE_2026,
  MODIFICHE_ESENZIONI_CRONICHE,
  NON_AUTOMATICA,
  NOTA_GRUPPO_RARO,
  PRESTAZIONI_RARE,
  PROSSIMO_PASSO_AUSILI,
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
  const { lea } = useLocalSearchParams<{ lea?: string }>();
  const [scelta, setScelta] = useState<CasoLea2026>();
  const caso = solo ?? scelta ?? CASI_LEA_2026.find(({ id }) => id === lea)?.id;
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
              onScegli={setScelta}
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
              <Text style={paginaStili.testo}>{e.durata}</Text>
              <Text style={[paginaStili.testo, { marginTop: spacing.sm }]}>Visite ed esami esenti:</Text>
              <Punti voci={e.prestazioni} />
            </View>
          ))}
          <Avviso>{NOTA_ESENZIONE_PRESTAZIONI}</Avviso>
          <Avviso>{NON_AUTOMATICA}</Avviso>
          <Bottone
            label={FONTI_LEA_2026.confrontoDpcm.label}
            variante="vuoto"
            icon="open-outline"
            onPress={() => apri(FONTI_LEA_2026.confrontoDpcm.url)}
          />
        </View>
      ) : null}

      {caso === "rara" ? (
        <View testID="lea-2026-rara">
          <View style={paginaStili.card}>
            <Text style={paginaStili.testo}>
              L’Allegato R introduce questi codici per malattie e gruppi di malattie rare.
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
              Diagnosi che conservano il proprio codice
            </Text>
            <Punti voci={CODICI_RARI_CONSERVATI.map((m) => `${m.nome} · ${m.codice} (gruppo ${m.gruppo})`)} />
          </View>
          <View style={paginaStili.card}>
            <Text style={paginaStili.titoloSezione} accessibilityRole="header">
              Denominazioni, esempi e sinonimi aggiornati
            </Text>
            <Punti voci={ALTRE_MODIFICHE_RARE.map((m) => `${m.nome} · ${m.codice} (${m.nota})`)} />
          </View>
          <View style={paginaStili.card}>
            <Text style={paginaStili.titoloSezione} accessibilityRole="header">
              Come si ottiene
            </Text>
            <Punti voci={COME_SI_OTTIENE_RARA} />
          </View>
          <Avviso>
            {PRESTAZIONI_RARE}
          </Avviso>
          <Avviso>{NOTA_GRUPPO_RARO}</Avviso>
          <Bottone
            label={FONTI_LEA_2026.confrontoRare.label}
            variante="vuoto"
            icon="open-outline"
            onPress={() => apri(FONTI_LEA_2026.confrontoRare.url)}
          />
          <Bottone
            label="Portale delle Malattie Rare (Ministero e ISS)"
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
          <Punti voci={MODIFICHE_ESENZIONI_CRONICHE} />
          <Bottone
            label={FONTI_LEA_2026.umbria2.label}
            variante="vuoto"
            icon="open-outline"
            onPress={() => apri(FONTI_LEA_2026.umbria2.url)}
          />
        </View>
      ) : null}

      {caso === "ausili" ? (
        <View testID="lea-2026-ausili">
          <View style={paginaStili.card}>
            <Punti voci={AUSILI_LEA_2026} />
          </View>
          <Avviso>{PROSSIMO_PASSO_AUSILI}</Avviso>
          <Bottone
            label={FONTI_LEA_2026.confrontoDpcm.label}
            variante="vuoto"
            icon="open-outline"
            onPress={() => apri(FONTI_LEA_2026.confrontoDpcm.url)}
          />
        </View>
      ) : null}

      {caso ? (
        <>
          {notaRegione ? (
            <>
              <Avviso>{notaRegione.testo}</Avviso>
              <Bottone
                label={notaRegione.label}
                variante="vuoto"
                icon="open-outline"
                onPress={() => apri(notaRegione.url)}
              />
            </>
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
