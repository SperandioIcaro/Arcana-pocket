import { CardDepth } from '../majorDepth';

export interface MinorDepth extends CardDepth {
  meaning: { n: string; i: string }; // significado principal, logo abaixo das palavras-chave
}

// Cada campo é escrito como 'normal|invertida'; símbolos é um texto só.
interface Row {
  meaning: string;
  extra: string;
  geral: string;
  amor: string;
  trabalho: string;
  espiritual: string;
  simbolos: string;
  reflexao: string;
}

const pair = (s: string) => {
  const [n, i] = s.split('|');
  return { n, i };
};

export function build(rows: Record<string, Row>): Record<string, MinorDepth> {
  return Object.fromEntries(
    Object.entries(rows).map(([id, r]) => {
      const extra = pair(r.extra);
      return [
        id,
        {
          meaning: pair(r.meaning),
          extra: { n: extra.n.split(', '), i: extra.i.split(', ') },
          geral: pair(r.geral),
          amor: pair(r.amor),
          trabalho: pair(r.trabalho),
          espiritual: pair(r.espiritual),
          simbolos: r.simbolos,
          reflexao: pair(r.reflexao),
        },
      ];
    })
  );
}
