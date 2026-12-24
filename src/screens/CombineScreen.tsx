import React, { useMemo, useState } from 'react';
import { FlatList, Keyboard, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CardImage from '../components/CardImage';
import { CARDS, getCard } from '../data/cards';
import { combine, PickedCard } from '../data/combinations';
import { colors, radius } from '../theme';
import { RootStackParamList } from '../types';
import { matchesQuery } from '../utils/search';

type Props = NativeStackScreenProps<RootStackParamList, 'Combine'>;
const MAX = 3;

export default function CombineScreen({ route, navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [picked, setPicked] = useState<PickedCard[]>(() => {
    const first = route.params?.cardId ? getCard(route.params.cardId) : undefined;
    return first ? [{ card: first, reversed: !!route.params?.reversed }] : [];
  });
  const [choosing, setChoosing] = useState(false);
  const [query, setQuery] = useState('');

  const sections = useMemo(() => combine(picked), [picked]);
  const options = useMemo(
    () => CARDS.filter((c) => !picked.some((p) => p.card.id === c.id) && matchesQuery(c, query)),
    [picked, query]
  );

  const slotW = Math.min((width - 32 - 20) / 3, 130);
  const cols = Math.max(4, Math.floor((width - 32) / 120));
  const itemW = (width - 32 - 8 * (cols - 1)) / cols;

  const closePicker = () => { setChoosing(false); setQuery(''); Keyboard.dismiss(); };
  const add = (id: string) => {
    const card = getCard(id);
    if (card) setPicked((p) => (p.length < MAX ? [...p, { card, reversed: false }] : p));
    closePicker();
  };
  const flip = (id: string) =>
    setPicked((p) => p.map((x) => (x.card.id === id ? { ...x, reversed: !x.reversed } : x)));
  const remove = (id: string) => setPicked((p) => p.filter((x) => x.card.id !== id));

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 32 }}>
        <Text style={styles.intro}>Escolha 2 ou 3 cartas da sua mesa. Toque numa carta para virar.</Text>

        <View style={styles.slots}>
          {picked.map(({ card, reversed }) => (
            <View key={card.id} style={{ width: slotW }}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${card.name}, ${reversed ? 'invertida' : 'normal'}. Toque para virar`}
                onPress={() => flip(card.id)}
              >
                <CardImage uri={card.image} reversed={reversed} style={{ width: slotW, height: slotW / 0.58, borderRadius: radius.sm }} />
              </Pressable>
              <Text style={styles.slotName}>{card.name}</Text>
              <Text style={styles.slotSide}>{reversed ? 'Invertida' : 'Normal'}</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Tirar ${card.name}`}
                onPress={() => remove(card.id)}
                style={styles.remove}
              >
                <Ionicons name="close" size={20} color={colors.rose} />
              </Pressable>
            </View>
          ))}
          {picked.length < MAX && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Escolher uma carta"
              onPress={() => setChoosing(true)}
              style={[styles.empty, { width: slotW, height: slotW / 0.58 }]}
            >
              <Ionicons name="add" size={30} color={colors.saffron} />
              <Text style={styles.emptyText}>Escolher</Text>
            </Pressable>
          )}
        </View>

        {picked.length === 1 && <Text style={styles.hint}>Falta mais uma carta para ler o conjunto.</Text>}

        {sections.length > 0 && (
          <>
            <Text style={styles.h}>O que elas dizem juntas</Text>
            {sections.map((s, i) => (
              <View key={`${s.title}-${i}`} style={[styles.card, i === 0 && styles.cardMain]}>
                <Text style={styles.cardTitle}>{s.title}</Text>
                <Text style={styles.body}>{s.text}</Text>
              </View>
            ))}

            <Text style={styles.h}>Cada carta</Text>
            {picked.map(({ card, reversed }) => {
              const side = reversed ? card.reversed : card.upright;
              return (
                <Pressable
                  key={card.id}
                  accessibilityRole="button"
                  style={styles.card}
                  onPress={() => navigation.navigate('CardDetail', { cardId: card.id })}
                >
                  <Text style={styles.cardTitle}>{card.name}{reversed ? ' (invertida)' : ''}</Text>
                  <Text style={styles.keywords}>{side.keywords.join(' · ')}</Text>
                  <Text style={styles.body}>{side.meaning}</Text>
                </Pressable>
              );
            })}
            <Text style={styles.note}>
              É uma sugestão de leitura, e não um significado fixo. A pergunta e a posição de cada carta na tiragem mudam o sentido.
            </Text>
          </>
        )}
      </ScrollView>

      <Modal visible={choosing} animationType="slide" onRequestClose={closePicker} statusBarTranslucent navigationBarTranslucent>
        <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
          <View style={styles.pickerHead}>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Buscar carta"
              accessibilityLabel="Buscar carta"
              placeholderTextColor={colors.muted}
              style={styles.search}
            />
            <Pressable accessibilityRole="button" accessibilityLabel="Fechar" onPress={closePicker} style={styles.close}>
              <Ionicons name="close" size={26} color={colors.text} />
            </Pressable>
          </View>
          <FlatList
            key={cols}
            data={options}
            keyExtractor={(c) => c.id}
            numColumns={cols}
            initialNumToRender={20}
            windowSize={7}
            keyboardShouldPersistTaps="handled"
            columnWrapperStyle={{ gap: 8 }}
            contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: insets.bottom + 24 }}
            ListEmptyComponent={<Text style={styles.hint}>Nenhuma carta encontrada.</Text>}
            renderItem={({ item }) => (
              <Pressable accessibilityRole="button" accessibilityLabel={item.name} style={{ width: itemW }} onPress={() => add(item.id)}>
                <CardImage uri={item.image} style={{ width: itemW, height: itemW / 0.58, borderRadius: radius.sm }} />
                <Text style={styles.pickName} numberOfLines={2}>{item.name}</Text>
              </Pressable>
            )}
          />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  intro: { color: colors.muted, fontSize: 15, lineHeight: 22, marginBottom: 16 },
  slots: { flexDirection: 'row', gap: 10, justifyContent: 'center' },
  slotName: { color: colors.text, fontSize: 13, fontWeight: '600', textAlign: 'center', marginTop: 8 },
  slotSide: { color: colors.rose, fontSize: 12, textAlign: 'center', marginTop: 2 },
  remove: { alignSelf: 'center', width: 48, height: 44, alignItems: 'center', justifyContent: 'center' },
  empty: { borderRadius: radius.sm, borderWidth: 1.5, borderStyle: 'dashed', borderColor: colors.saffron, alignItems: 'center', justifyContent: 'center', gap: 4 },
  emptyText: { color: colors.saffron, fontSize: 13 },
  hint: { color: colors.muted, textAlign: 'center', marginTop: 20 },
  h: { color: colors.text, fontSize: 18, fontWeight: '700', marginTop: 24, marginBottom: 4 },
  card: { backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 16, marginTop: 10 },
  cardMain: { borderColor: colors.saffron },
  cardTitle: { color: colors.saffron, fontSize: 14, fontWeight: '700', marginBottom: 6 },
  keywords: { color: colors.rose, fontSize: 13, marginBottom: 6 },
  body: { color: colors.text, fontSize: 15, lineHeight: 23 },
  note: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 16 },
  pickerHead: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16 },
  search: { flex: 1, minHeight: 48, paddingHorizontal: 14, backgroundColor: colors.surface, borderRadius: radius.md, color: colors.text, borderWidth: 1, borderColor: colors.border },
  close: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  pickName: { color: colors.text, fontSize: 11.5, marginTop: 4, textAlign: 'center' },
});
