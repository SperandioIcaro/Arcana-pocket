import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CardImage from '../components/CardImage';
import { getCard } from '../data/cards';
import { COURT_TIMES, SUIT_TIMES, ZODIAC_TIMES, timeOf } from '../data/timing';
import { colors, radius } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Time'>;

const NUMBERS = [
  ...['Ás', '2', '3', '4', '5', '6', '7', '8', '9', '10'].map((label, i) => ({ n: i + 1, label })),
  ...COURT_TIMES.map((c) => ({ n: c.number, label: c.name })),
];

export default function TimeScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const [suit, setSuit] = useState(SUIT_TIMES[0].suit);
  const [number, setNumber] = useState(3);
  const card = getCard(`${suit}-${number}`);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 32 }}>
      <Text style={styles.body}>
        Para perguntas de "quando", o naipe da carta dá a unidade de tempo e o número dá a quantidade. Três de Copas, por
        exemplo, fala em cerca de três meses.
      </Text>

      <Text style={styles.h}>O tempo de cada naipe</Text>
      {SUIT_TIMES.map((s) => (
        <View key={s.suit} style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.name}>{s.name}</Text>
            <Text style={styles.element}>{s.element}</Text>
          </View>
          <Text style={styles.big}>{s.label}</Text>
          <Text style={styles.season}>{s.season} · {s.months}</Text>
          <Text style={styles.muted}>{s.pace}</Text>
        </View>
      ))}
      <Text style={styles.note}>As estações seguem o calendário do Brasil (hemisfério sul).</Text>

      <Text style={styles.h}>Consulte uma carta</Text>
      <View style={styles.chips}>
        {SUIT_TIMES.map((s) => (
          <Chip key={s.suit} label={s.name} on={suit === s.suit} onPress={() => setSuit(s.suit)} />
        ))}
      </View>
      <View style={styles.chips}>
        {NUMBERS.map((x) => (
          <Chip key={x.n} label={x.label} on={number === x.n} onPress={() => setNumber(x.n)} />
        ))}
      </View>
      {card && (
        <Pressable
          accessibilityRole="button"
          style={[styles.card, styles.result]}
          onPress={() => navigation.navigate('CardDetail', { cardId: card.id })}
        >
          <CardImage uri={card.image} style={styles.image} />
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{card.name}</Text>
            <Text style={[styles.body, { marginTop: 6 }]}>{timeOf(card).detail}</Text>
          </View>
        </Pressable>
      )}

      <Text style={styles.h}>Cartas da corte</Text>
      <Text style={styles.body}>
        Pajem, Cavaleiro, Rainha e Rei não têm número. Eles mostram em que ponto do caminho a situação está, no ritmo do
        naipe.
      </Text>
      <View style={styles.card}>
        {COURT_TIMES.map((c) => (
          <Text key={c.number} style={styles.line}>
            <Text style={styles.strong}>{c.name}: </Text>{c.text}.
          </Text>
        ))}
      </View>

      <Text style={styles.h}>Arcanos Maiores</Text>
      <Text style={styles.body}>
        Não marcam quantidade de tempo: falam de processos que terminam quando a lição se completa. Doze deles têm ligação
        tradicional com um signo e podem indicar uma época do ano.
      </Text>
      <View style={styles.card}>
        {ZODIAC_TIMES.map((z) => (
          <View key={z.cardId} style={styles.zodiac}>
            <Text style={[styles.strong, { flex: 1 }]}>{z.name}</Text>
            <Text style={styles.zodiacText}>{z.sign} · {z.dates}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.h}>Como ler o tempo</Text>
      <View style={styles.card}>
        <Text style={styles.line}><Text style={styles.strong}>Combine antes: </Text>defina o limite da pergunta, como "nos próximos seis meses". Se sair um prazo maior, leia como "não dentro desse período".</Text>
        <Text style={styles.line}><Text style={styles.strong}>Escolha um jeito: </Text>decida antes de tirar se a carta vai mostrar quantidade ou estação do ano.</Text>
        <Text style={styles.line}><Text style={styles.strong}>Carta invertida: </Text>o prazo tende a atrasar, ou algo precisa ser resolvido primeiro.</Text>
        <Text style={styles.line}><Text style={styles.strong}>Use o bom senso: </Text>Dez de Ouros não precisa ser dez anos. Pode ser só o prazo mais longo possível para aquele assunto.</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        style={styles.button}
        onPress={() => navigation.navigate('SpreadDetail', { spreadId: 'quando-vai-acontecer' })}
      >
        <Text style={styles.buttonText}>Ver a tiragem "Quando vai acontecer?"</Text>
      </Pressable>
      <Text style={styles.note}>
        Esta é uma convenção entre várias: outros livros trocam os naipes ou as estações. O tempo no tarot é uma estimativa,
        e as suas escolhas mudam o ritmo.
      </Text>
    </ScrollView>
  );
}

function Chip({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: on }}
      onPress={onPress}
      style={[styles.chip, on && styles.chipOn]}
    >
      <Text style={[styles.chipText, on && styles.chipTextOn]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  h: { color: colors.text, fontSize: 18, fontWeight: '700', marginTop: 28, marginBottom: 10 },
  body: { color: colors.text, fontSize: 15, lineHeight: 23 },
  muted: { color: colors.muted, lineHeight: 20, marginTop: 6 },
  card: { backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 16, marginTop: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  name: { color: colors.text, fontSize: 16, fontWeight: '700' },
  element: { color: colors.muted },
  big: { color: colors.saffron, fontSize: 22, fontWeight: '700', marginTop: 4 },
  season: { color: colors.rose, marginTop: 4 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  chip: { minWidth: 44, minHeight: 44, paddingHorizontal: 14, alignItems: 'center', justifyContent: 'center', borderRadius: 999, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  chipOn: { backgroundColor: colors.saffron, borderColor: colors.saffron },
  chipText: { color: colors.muted },
  chipTextOn: { color: colors.bg, fontWeight: '700' },
  result: { flexDirection: 'row', gap: 14, borderColor: colors.saffron, marginTop: 0 },
  image: { width: 70, height: 121, borderRadius: radius.sm },
  line: { color: colors.muted, fontSize: 15, lineHeight: 23, marginVertical: 5 },
  strong: { color: colors.text, fontWeight: '600' },
  zodiac: { flexDirection: 'row', gap: 10, paddingVertical: 6 },
  zodiacText: { color: colors.muted },
  button: { backgroundColor: colors.saffron, borderRadius: radius.md, minHeight: 48, padding: 12, alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  buttonText: { color: colors.bg, fontWeight: '700', fontSize: 15, textAlign: 'center' },
  note: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 14 },
});
