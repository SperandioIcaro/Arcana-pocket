import React, { useCallback, useMemo, useRef, useState } from 'react';
import { BackHandler, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import SpreadThumb from '../components/SpreadThumb';
import {
  ExperienceId, QUIZ_EXPERIENCE, QUIZ_SIZES, QUIZ_TOPICS, QuizFocus, QuizTopic, SizeId, recommend,
} from '../data/spreadQuiz';
import { colors, radius } from '../theme';
import { RootStackParamList } from '../types';

type Step = 'hub' | 'topic' | 'focus' | 'size' | 'experience' | 'result';
const PREVIOUS: Record<Step, Step> = {
  hub: 'hub', topic: 'hub', focus: 'topic', size: 'focus', experience: 'size', result: 'experience',
};
const QUESTION_STEPS: Step[] = ['topic', 'focus', 'size', 'experience'];

export default function QuizScreen() {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [step, setStep] = useState<Step>('hub');
  const [topic, setTopic] = useState<QuizTopic | null>(null);
  const [focus, setFocus] = useState<QuizFocus | null>(null);
  const [size, setSize] = useState<SizeId>('tanto-faz');
  const [experience, setExperience] = useState<ExperienceId>('comecando');

  const go = useCallback((next: Step) => {
    setStep(next);
    scroll.current?.scrollTo({ y: 0, animated: false });
  }, []);

  // o voltar do Android volta uma pergunta, em vez de sair do quiz
  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener('hardwareBackPress', () => {
        if (step === 'hub') return false;
        go(PREVIOUS[step]);
        return true;
      });
      return () => sub.remove();
    }, [step, go])
  );

  const results = useMemo(
    () => (step === 'result' && focus ? recommend(focus, size, experience) : []),
    [step, focus, size, experience]
  );
  const n = QUESTION_STEPS.indexOf(step) + 1;

  return (
    <ScrollView ref={scroll} style={styles.container} contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
      {step === 'hub' && (
        <>
          <Text style={styles.q}>Quizzes</Text>
          <Option
            label="Qual tiragem fazer?"
            hint="Responda quatro perguntas e descubra a tiragem ideal para o seu momento."
            onPress={() => go('topic')}
          />
          <Option
            label="Quiz de aprendizado"
            hint="Teste o que você já sabe das cartas. As que você errar voltam mais vezes."
            onPress={() => nav.navigate('Learn')}
          />
        </>
      )}

      {n > 0 && (
        <>
          <Text style={styles.kicker}>Qual tiragem fazer? · Pergunta {n} de {QUESTION_STEPS.length}</Text>
          <View style={styles.progress}>
            {QUESTION_STEPS.map((s, i) => <View key={s} style={[styles.dot, i < n && styles.dotOn]} />)}
          </View>
        </>
      )}

      {step === 'topic' && (
        <>
          <Text style={styles.q}>Sobre o que é a sua pergunta?</Text>
          {QUIZ_TOPICS.map((t) => (
            <Option key={t.id} label={t.label} hint={t.hint} onPress={() => { setTopic(t); go('focus'); }} />
          ))}
        </>
      )}

      {step === 'focus' && topic && (
        <>
          <Text style={styles.q}>{topic.question}</Text>
          {topic.focuses.map((f) => (
            <Option key={f.id} label={f.label} onPress={() => { setFocus(f); go('size'); }} />
          ))}
        </>
      )}

      {step === 'size' && (
        <>
          <Text style={styles.q}>Quanto tempo você tem para esta leitura?</Text>
          {QUIZ_SIZES.map((s) => (
            <Option key={s.id} label={s.label} hint={s.hint} onPress={() => { setSize(s.id); go('experience'); }} />
          ))}
        </>
      )}

      {step === 'experience' && (
        <>
          <Text style={styles.q}>Como está a sua prática com o tarot?</Text>
          {QUIZ_EXPERIENCE.map((e) => (
            <Option key={e.id} label={e.label} hint={e.hint} onPress={() => { setExperience(e.id); go('result'); }} />
          ))}
        </>
      )}

      {step === 'result' && topic && focus && (
        <>
          <Text style={styles.kicker}>{topic.label} · {focus.label}</Text>
          <Text style={styles.q}>A tiragem para o seu momento</Text>
          {results.map((r, i) => (
            <React.Fragment key={r.spread.id}>
              {i === 1 && <Text style={styles.others}>Outras opções</Text>}
              <Pressable
                accessibilityRole="button"
                style={[styles.opt, styles.result, i === 0 && styles.best]}
                onPress={() => nav.navigate('SpreadDetail', { spreadId: r.spread.id })}
              >
                <SpreadThumb spread={r.spread} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.optText}>{r.spread.name}</Text>
                  <Text style={styles.level}>{r.spread.count === 1 ? '1 carta' : `${r.spread.count} cartas`} · {r.spread.level}</Text>
                  <Text style={styles.optSub}>{r.why}</Text>
                  {(!r.fitsSize || r.aboveLevel) && (
                    <Text style={styles.warn}>
                      {[
                        !r.fitsSize && (r.spread.count > (QUIZ_SIZES.find((s) => s.id === size)?.max ?? 99)
                          ? 'Mais longa do que você pediu'
                          : 'Mais curta do que você pediu'),
                        r.aboveLevel && 'pede um pouco mais de prática',
                      ].filter(Boolean).join(' · ')}
                    </Text>
                  )}
                </View>
              </Pressable>
            </React.Fragment>
          ))}
          <Pressable accessibilityRole="button" onPress={() => go('topic')}><Text style={styles.link}>Refazer o questionário</Text></Pressable>
        </>
      )}

      {step !== 'hub' && (
        <Pressable accessibilityRole="button" onPress={() => go(step === 'result' ? 'hub' : PREVIOUS[step])}>
          <Text style={styles.link}>{step === 'topic' || step === 'result' ? 'Voltar aos quizzes' : 'Voltar à pergunta anterior'}</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

function Option({ label, hint, onPress }: { label: string; hint?: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" style={({ pressed }) => [styles.opt, pressed && { opacity: 0.75 }]} onPress={onPress}>
      <Text style={styles.optText}>{label}</Text>
      {!!hint && <Text style={styles.optSub}>{hint}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  kicker: { color: colors.rose, fontSize: 13, fontWeight: '600', marginTop: 8 },
  progress: { flexDirection: 'row', gap: 6, marginTop: 10 },
  dot: { flex: 1, height: 4, borderRadius: 2, backgroundColor: colors.surface2 },
  dotOn: { backgroundColor: colors.saffron },
  q: { color: colors.text, fontSize: 22, fontWeight: '700', marginBottom: 16, marginTop: 12 },
  opt: { backgroundColor: colors.surface, padding: 16, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, marginBottom: 10 },
  result: { flexDirection: 'row', gap: 14 },
  best: { borderColor: colors.saffron },
  others: { color: colors.text, fontSize: 16, fontWeight: '700', marginTop: 14, marginBottom: 10 },
  optText: { color: colors.text, fontSize: 16, fontWeight: '600' },
  optSub: { color: colors.muted, marginTop: 4, lineHeight: 20 },
  level: { color: colors.rose, fontSize: 13, marginTop: 2 },
  warn: { color: colors.saffron, fontSize: 12.5, marginTop: 6 },
  link: { color: colors.rose, marginTop: 8, textAlign: 'center', padding: 14 },
});
