import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CardImage from '../components/CardImage';
import { ARCANO_LABEL, CARDS } from '../data/cards';
import { colors, radius } from '../theme';
import { Arcano, RootStackParamList, TarotCard } from '../types';
import { addAnswer, buildQuiz, DeckFilter, Question, Stats } from '../utils/learningQuiz';

const STATS_KEY = 'arcana:quiz-stats';
const FILTERS: { id: DeckFilter; label: string }[] = [
  { id: 'todas', label: 'Todas as cartas' },
  ...(Object.keys(ARCANO_LABEL) as Arcano[]).map((id) => ({ id, label: ARCANO_LABEL[id] })),
];

type Props = NativeStackScreenProps<RootStackParamList, 'Learn'>;

export default function LearnScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [filter, setFilter] = useState<DeckFilter>('todas');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [missed, setMissed] = useState<TarotCard[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(STATS_KEY)
      .then((raw) => {
        const saved = raw ? JSON.parse(raw) : null;
        setStats(saved && typeof saved === 'object' ? saved : {});
      })
      .catch(() => setStats({}));
  }, []);

  const toReview = useMemo(
    () => (stats ? CARDS.filter((c) => (stats[c.id]?.misses ?? 0) > (stats[c.id]?.hits ?? 0)).length : 0),
    [stats]
  );
  const seen = stats ? CARDS.filter((c) => stats[c.id]).length : 0;

  const top = () => scroll.current?.scrollTo({ y: 0, animated: false });
  const start = (f: DeckFilter) => {
    setFilter(f);
    setQuestions(buildQuiz(CARDS, f, stats ?? {}));
    setIndex(0);
    setChosen(null);
    setMissed([]);
    top();
  };
  const answer = (i: number) => {
    if (chosen !== null) return;
    const q = questions[index];
    const right = i === q.answer;
    setChosen(i);
    if (!right) setMissed((m) => [...m, q.card]);
    const next = addAnswer(stats ?? {}, q.card.id, right);
    setStats(next);
    AsyncStorage.setItem(STATS_KEY, JSON.stringify(next)).catch(() => {});
  };
  const advance = () => { setIndex((i) => i + 1); setChosen(null); top(); };
  const openCard = (c: TarotCard) => navigation.navigate('CardDetail', { cardId: c.id });

  const q = questions[index];
  const finished = questions.length > 0 && !q;
  const hits = questions.length - missed.length;

  return (
    <ScrollView ref={scroll} style={styles.container} contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 32 }}>
      {questions.length === 0 && stats && (
        <>
          <Text style={styles.title}>Quais cartas você quer treinar?</Text>
          <Text style={styles.intro}>São 10 perguntas sobre imagem, palavras-chave e significado.</Text>
          {FILTERS.map((f) => (
            <Pressable key={f.id} accessibilityRole="button" style={styles.opt} onPress={() => start(f.id)}>
              <Text style={styles.optText}>{f.label}</Text>
            </Pressable>
          ))}
          {seen > 0 && (
            <Text style={styles.progressText}>
              Você já treinou {seen} de {CARDS.length} cartas.
              {toReview === 1 && ' 1 carta pede revisão e vai aparecer mais.'}
              {toReview > 1 && ` ${toReview} cartas pedem revisão e vão aparecer mais.`}
            </Text>
          )}
        </>
      )}

      {q && (
        <>
          <Text style={styles.kicker}>Pergunta {index + 1} de {questions.length}</Text>
          <View style={styles.bar}><View style={[styles.barOn, { width: `${((index + 1) / questions.length) * 100}%` }]} /></View>
          <Text style={styles.title}>{q.prompt}</Text>
          {q.kind === 'imagem' && (
            // a moldura corta o rodapé, onde a carta traz o próprio nome em inglês
            <View style={styles.frame}>
              <CardImage key={q.card.id} uri={q.card.image} style={styles.image} />
            </View>
          )}
          {!!q.clue && <Text style={styles.clue}>{q.clue}</Text>}

          {q.options.map((o, i) => {
            const right = chosen !== null && i === q.answer;
            const wrong = chosen === i && i !== q.answer;
            return (
              <Pressable
                key={o}
                accessibilityRole="button"
                accessibilityLabel={right ? `${o}. Resposta certa` : wrong ? `${o}. Sua resposta, errada` : o}
                accessibilityState={{ disabled: chosen !== null, selected: chosen === i }}
                disabled={chosen !== null}
                onPress={() => answer(i)}
                style={[styles.opt, styles.answer, right && styles.right, wrong && styles.wrong]}
              >
                <Text style={[styles.optText, { flex: 1 }, q.kind === 'significado' && styles.optLong]}>{o}</Text>
                {right && <Ionicons name="checkmark-circle" size={22} color={colors.saffron} />}
                {wrong && <Ionicons name="close-circle" size={22} color={colors.rose} />}
              </Pressable>
            );
          })}

          {chosen !== null && (
            <View style={styles.feedback}>
              <Text style={styles.feedbackTitle} accessibilityLiveRegion="polite">
                {chosen === q.answer ? 'Isso mesmo!' : 'Ainda não'}
              </Text>
              <Text style={styles.feedbackText}>
                {q.card.name}{q.reversed ? ' (invertida)' : ''}: {(q.reversed ? q.card.reversed : q.card.upright).meaning}
              </Text>
              {chosen !== q.answer && (
                <Pressable accessibilityRole="button" onPress={() => openCard(q.card)} style={styles.linkBox}>
                  <Text style={styles.link}>Estudar esta carta</Text>
                </Pressable>
              )}
              <Pressable accessibilityRole="button" onPress={advance} style={styles.button}>
                <Text style={styles.buttonText}>{index + 1 < questions.length ? 'Próxima' : 'Ver resultado'}</Text>
              </Pressable>
            </View>
          )}
        </>
      )}

      {finished && (
        <>
          <Text style={styles.score}>{hits} de {questions.length}</Text>
          <Text style={styles.scoreText}>
            {hits === questions.length
              ? 'Você acertou todas!'
              : hits >= 7
                ? 'Muito bem. Falta pouco para dominar estas cartas.'
                : 'Cada erro mostra o que estudar. As cartas abaixo vão voltar mais vezes.'}
          </Text>
          {missed.length > 0 && <Text style={styles.h}>Para revisar</Text>}
          {missed.map((c) => (
            <Pressable key={c.id} accessibilityRole="button" style={[styles.opt, styles.answer]} onPress={() => openCard(c)}>
              <CardImage uri={c.image} style={styles.mini} />
              <View style={{ flex: 1 }}>
                <Text style={styles.optText}>{c.name}</Text>
                <Text style={styles.optSub}>{c.upright.keywords.join(' · ')}</Text>
              </View>
            </Pressable>
          ))}
          <Pressable accessibilityRole="button" onPress={() => start(filter)} style={styles.button}>
            <Text style={styles.buttonText}>Jogar de novo</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={() => { setQuestions([]); top(); }} style={styles.linkBox}>
            <Text style={styles.link}>Escolher outras cartas</Text>
          </Pressable>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  title: { color: colors.text, fontSize: 21, fontWeight: '700', marginTop: 12, marginBottom: 12 },
  intro: { color: colors.muted, fontSize: 15, lineHeight: 22, marginBottom: 16 },
  progressText: { color: colors.muted, fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 12 },
  kicker: { color: colors.rose, fontSize: 13, fontWeight: '600', marginTop: 4 },
  bar: { height: 4, borderRadius: 2, backgroundColor: colors.surface2, marginTop: 10, overflow: 'hidden' },
  barOn: { height: 4, backgroundColor: colors.saffron },
  frame: { width: 150, height: 228, borderRadius: radius.sm, overflow: 'hidden', alignSelf: 'center', marginBottom: 16 },
  image: { width: 150, height: 259 },
  clue: { color: colors.saffron, fontSize: 17, lineHeight: 25, marginBottom: 16 },
  opt: { backgroundColor: colors.surface, padding: 16, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, marginBottom: 10 },
  answer: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  right: { borderColor: colors.saffron, backgroundColor: colors.surface2 },
  wrong: { borderColor: colors.rose },
  optText: { color: colors.text, fontSize: 16, fontWeight: '600' },
  optLong: { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  optSub: { color: colors.muted, marginTop: 3 },
  mini: { width: 40, height: 69, borderRadius: 4 },
  feedback: { marginTop: 8 },
  feedbackTitle: { color: colors.saffron, fontSize: 17, fontWeight: '700' },
  feedbackText: { color: colors.text, fontSize: 15, lineHeight: 23, marginTop: 6 },
  h: { color: colors.text, fontSize: 18, fontWeight: '700', marginTop: 20, marginBottom: 10 },
  score: { color: colors.saffron, fontSize: 44, fontWeight: '700', textAlign: 'center', marginTop: 24 },
  scoreText: { color: colors.text, fontSize: 16, lineHeight: 23, textAlign: 'center', marginTop: 6, marginBottom: 12 },
  button: { backgroundColor: colors.saffron, borderRadius: radius.md, minHeight: 50, alignItems: 'center', justifyContent: 'center', marginTop: 16 },
  buttonText: { color: colors.bg, fontWeight: '700', fontSize: 16 },
  linkBox: { minHeight: 48, justifyContent: 'center', alignItems: 'center', marginTop: 6 },
  link: { color: colors.rose, fontSize: 15 },
});
