// Quiz de aprendizado: monta perguntas de múltipla escolha com os dados das cartas.
import { Arcano, TarotCard } from '../types';

export type DeckFilter = 'todas' | Arcano;
export type QuestionKind = 'imagem' | 'palavras' | 'significado' | 'posicao';

export interface Question {
  kind: QuestionKind;
  card: TarotCard;
  reversed: boolean;
  prompt: string;
  clue?: string; // palavras-chave ou frase que acompanha a pergunta
  options: string[];
  answer: number; // índice em options
}

export interface CardStat {
  hits: number;
  misses: number;
}
export type Stats = Record<string, CardStat>;

export const QUIZ_LENGTH = 10;

function shuffle<T>(list: T[], rnd: () => number): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Quanto mais erros, mais a carta volta; quanto mais acertos, menos.
export const weight = (s?: CardStat) => (s ? Math.max(0.3, 1 + s.misses * 1.5 - s.hits * 0.4) : 1);

function pickCards(pool: TarotCard[], stats: Stats, n: number, rnd: () => number): TarotCard[] {
  const left = [...pool];
  const out: TarotCard[] = [];
  while (out.length < n && left.length > 0) {
    const total = left.reduce((a, c) => a + weight(stats[c.id]), 0);
    let r = rnd() * total;
    let i = left.findIndex((c) => (r -= weight(stats[c.id])) <= 0);
    if (i < 0) i = left.length - 1;
    out.push(left.splice(i, 1)[0]);
  }
  return out;
}

// Palavras-chave como pista, sem as que aparecem no nome da carta ("justiça" entregaria A Justiça)
const clueOf = (c: TarotCard, reversed: boolean) => {
  const name = c.name.toLowerCase();
  return sideOf(c, reversed).keywords.filter((k) => !name.includes(k.toLowerCase())).join(' · ');
};

const sideOf = (c: TarotCard, reversed: boolean) => (reversed ? c.reversed : c.upright);

// Três respostas erradas, parecidas com a certa (mesmo naipe ou número primeiro),
// mas sem palavra-chave em comum, para nunca haver duas respostas certas.
function distractors(card: TarotCard, all: TarotCard[], rnd: () => number): TarotCard[] {
  const words = new Set([...card.upright.keywords, ...card.reversed.keywords]);
  const ok = all.filter(
    (c) => c.id !== card.id && ![...c.upright.keywords, ...c.reversed.keywords].some((k) => words.has(k))
  );
  const near = (c: TarotCard) =>
    c.arcano === card.arcano || (c.arcano !== 'maior' && card.arcano !== 'maior' && c.number === card.number);
  return [...shuffle(ok.filter(near), rnd), ...shuffle(ok.filter((c) => !near(c)), rnd)].slice(0, 3);
}

function makeQuestion(card: TarotCard, all: TarotCard[], kind: QuestionKind, rnd: () => number): Question {
  const reversed = kind === 'imagem' ? false : rnd() < 0.4;
  if (kind === 'posicao') {
    return {
      kind, card, reversed,
      prompt: `${card.name}: de qual posição são estas palavras?`,
      clue: sideOf(card, reversed).keywords.join(' · '),
      options: ['Normal', 'Invertida'],
      answer: reversed ? 1 : 0,
    };
  }
  const cards = shuffle([card, ...distractors(card, all, rnd)], rnd);
  const answer = cards.indexOf(card);
  const suffix = reversed ? ' na posição invertida' : '';
  if (kind === 'imagem') {
    return { kind, card, reversed, prompt: 'Que carta é esta?', options: cards.map((c) => c.name), answer };
  }
  if (kind === 'palavras') {
    return {
      kind, card, reversed,
      prompt: `Que carta${suffix} combina com estas palavras?`,
      clue: clueOf(card, reversed),
      options: cards.map((c) => c.name),
      answer,
    };
  }
  return {
    kind, card, reversed,
    prompt: `O que quer dizer ${card.name}${suffix}?`,
    options: cards.map((c) => sideOf(c, reversed).meaning),
    answer,
  };
}

export function buildQuiz(all: TarotCard[], filter: DeckFilter, stats: Stats, rnd: () => number = Math.random): Question[] {
  const pool = all.filter((c) => filter === 'todas' || c.arcano === filter);
  const kinds = shuffle<QuestionKind>(
    ['palavras', 'palavras', 'palavras', 'significado', 'significado', 'significado', 'imagem', 'imagem', 'posicao', 'posicao'], rnd
  );
  return pickCards(pool, stats, QUIZ_LENGTH, rnd).map((card, i) => makeQuestion(card, all, kinds[i], rnd));
}

export const addAnswer = (stats: Stats, cardId: string, right: boolean): Stats => {
  const s = stats[cardId] ?? { hits: 0, misses: 0 };
  return { ...stats, [cardId]: { hits: s.hits + (right ? 1 : 0), misses: s.misses + (right ? 0 : 1) } };
};
