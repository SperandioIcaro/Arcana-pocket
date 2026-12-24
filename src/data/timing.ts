// Marcação de tempo: o naipe dá a unidade e a estação, e o número dá a quantidade.
// É uma convenção entre várias; o app segue uma só, para a leitura ficar coerente.
import { Arcano, TarotCard } from '../types';

type Suit = Exclude<Arcano, 'maior'>;

export interface SuitTime {
  suit: Suit;
  name: string;
  element: string;
  unit: [string, string]; // singular, plural
  feminine?: boolean;
  label: string; // como aparece na tabela
  season: string;
  article: 'a' | 'o';
  months: string; // no Brasil (hemisfério sul)
  pace: string;
}

export const SUIT_TIMES: SuitTime[] = [
  { suit: 'paus', name: 'Paus', element: 'Fogo', unit: ['dia', 'dias'], label: 'Horas ou dias', season: 'Primavera', article: 'a', months: 'setembro a dezembro', pace: 'O mais rápido dos naipes: o que começa logo e pega fogo depressa.' },
  { suit: 'espadas', name: 'Espadas', element: 'Ar', unit: ['semana', 'semanas'], feminine: true, label: 'Semanas', season: 'Outono', article: 'o', months: 'março a junho', pace: 'Rápido como uma conversa ou uma decisão, mas precisa de algum tempo para assentar.' },
  { suit: 'copas', name: 'Copas', element: 'Água', unit: ['mês', 'meses'], label: 'Meses', season: 'Verão', article: 'o', months: 'dezembro a março', pace: 'O ritmo dos sentimentos, que amadurecem aos poucos.' },
  { suit: 'ouros', name: 'Ouros', element: 'Terra', unit: ['ano', 'anos'], label: 'Anos', season: 'Inverno', article: 'o', months: 'junho a setembro', pace: 'O mais lento: o que se constrói com paciência e dura.' },
];

export const COURT_TIMES: { number: number; name: string; text: string }[] = [
  { number: 11, name: 'Pajem', text: 'está só começando; espere um sinal ou uma notícia' },
  { number: 12, name: 'Cavaleiro', text: 'já está a caminho e chega mais rápido que o normal do naipe' },
  { number: 13, name: 'Rainha', text: 'está amadurecendo e pede cuidado e paciência' },
  { number: 14, name: 'Rei', text: 'está perto de se completar e depende de uma decisão' },
];

// Correspondência tradicional (Golden Dawn) entre arcanos e signos, com as datas aproximadas de cada signo.
export const ZODIAC_TIMES: { cardId: string; name: string; sign: string; dates: string }[] = [
  { cardId: 'maior-4', name: 'O Imperador', sign: 'Áries', dates: '21/3 a 20/4' },
  { cardId: 'maior-5', name: 'O Hierofante', sign: 'Touro', dates: '21/4 a 20/5' },
  { cardId: 'maior-6', name: 'Os Enamorados', sign: 'Gêmeos', dates: '21/5 a 20/6' },
  { cardId: 'maior-7', name: 'O Carro', sign: 'Câncer', dates: '21/6 a 22/7' },
  { cardId: 'maior-8', name: 'A Força', sign: 'Leão', dates: '23/7 a 22/8' },
  { cardId: 'maior-9', name: 'O Eremita', sign: 'Virgem', dates: '23/8 a 22/9' },
  { cardId: 'maior-11', name: 'A Justiça', sign: 'Libra', dates: '23/9 a 22/10' },
  { cardId: 'maior-13', name: 'A Morte', sign: 'Escorpião', dates: '23/10 a 21/11' },
  { cardId: 'maior-14', name: 'A Temperança', sign: 'Sagitário', dates: '22/11 a 21/12' },
  { cardId: 'maior-15', name: 'O Diabo', sign: 'Capricórnio', dates: '22/12 a 20/1' },
  { cardId: 'maior-17', name: 'A Estrela', sign: 'Aquário', dates: '21/1 a 18/2' },
  { cardId: 'maior-18', name: 'A Lua', sign: 'Peixes', dates: '19/2 a 20/3' },
];

const NUMBER_NAMES = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez'];

const count = (n: number, feminine?: boolean) =>
  feminine && n === 1 ? 'uma' : feminine && n === 2 ? 'duas' : NUMBER_NAMES[n];

export interface CardTime {
  short: string; // cabe numa linha, na tela da carta
  detail: string;
}

export function timeOf(card: Pick<TarotCard, 'id' | 'arcano' | 'number'>): CardTime {
  if (card.arcano === 'maior') {
    const z = ZODIAC_TIMES.find((t) => t.cardId === card.id);
    return z
      ? { short: `Período de ${z.sign} (${z.dates})`, detail: `Não marca uma quantidade de tempo. Se a pergunta pede uma época, ela corresponde ao período de ${z.sign}, de ${z.dates}.` }
      : { short: 'Sem prazo definido', detail: 'Não marca data. O tempo depende da lição que a carta traz: acontece quando o processo se completa.' };
  }
  const s = SUIT_TIMES.find((t) => t.suit === card.arcano)!;
  const season = `${s.article} ${s.season.toLowerCase()} (${s.months})`;
  const court = COURT_TIMES.find((c) => c.number === card.number);
  if (court) {
    return { short: `${s.label}, ou ${s.season.toLowerCase()}`, detail: `O ritmo é de ${s.label.toLowerCase()}: ${court.text}. Como época, aponta para ${season}.` };
  }
  const n = card.number;
  const unit = n === 1 ? s.unit[0] : s.unit[1];
  const amount = `${count(n, s.feminine)} ${unit}`;
  const cap = amount[0].toUpperCase() + amount.slice(1);
  const hours = s.suit === 'paus' ? ` Se o assunto for imediato, pode ser ${count(n, true)} ${n === 1 ? 'hora' : 'horas'}.` : '';
  return { short: `${cap}, ou ${s.season.toLowerCase()}`, detail: `Cerca de ${amount}.${hours} Como época, aponta para ${season}.` };
}
