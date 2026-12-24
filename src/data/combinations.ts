// Leitura de 2 ou 3 cartas em conjunto. São 3.003 pares possíveis, então o texto é montado:
// 1) pares marcantes têm texto próprio (NOTABLE); 2) o resto vem de regras de naipe, número e tipo de carta.
import { Arcano, TarotCard } from '../types';

type Suit = Exclude<Arcano, 'maior'>;

export interface PickedCard {
  card: TarotCard;
  reversed: boolean;
}

export interface CombinationSection {
  title: string;
  text: string;
}

const key = (a: string, b: string) => [a, b].sort().join('+');

// Como os naipes conversam entre si
const SUIT_PAIRS: Record<string, string> = {
  [key('paus', 'paus')]: 'Fogo com Fogo: muita energia, iniciativa e pressa. Tudo anda rápido, e o cuidado é não se queimar nem começar mais do que dá para terminar.',
  [key('copas', 'copas')]: 'Água com Água: a emoção está no centro. Há sensibilidade e afeto, e falta talvez um olhar mais prático.',
  [key('espadas', 'espadas')]: 'Ar com Ar: a mente trabalha sem parar. Bom para decidir e esclarecer, cansativo se virar discussão ou preocupação.',
  [key('ouros', 'ouros')]: 'Terra com Terra: o assunto é concreto e pede constância. O resultado demora, mas tende a durar.',
  [key('paus', 'copas')]: 'Fogo e Água: paixão e sentimento. A vontade de agir encontra a emoção, com intensidade e alguma instabilidade. Pede equilíbrio entre impulso e cuidado.',
  [key('paus', 'espadas')]: 'Fogo e Ar: um alimenta o outro. Ideias viram ação depressa, e palavras também podem incendiar uma situação.',
  [key('paus', 'ouros')]: 'Fogo e Terra: a vontade encontra a realidade. O entusiasmo ganha forma quando aceita prazos, custos e paciência.',
  [key('copas', 'espadas')]: 'Água e Ar: coração e razão. O que se sente e o que se pensa podem discordar, e a resposta está em ouvir os dois.',
  [key('copas', 'ouros')]: 'Água e Terra: uma combinação fértil. O afeto se mostra em gestos concretos e constrói algo estável.',
  [key('espadas', 'ouros')]: 'Ar e Terra: planejamento e execução. A análise ajuda a decidir sobre trabalho, dinheiro e saúde, desde que a prudência não vire medo.',
};

const SUIT_AREA: Record<Suit, string> = {
  paus: 'da ação, da vontade e dos projetos',
  copas: 'dos sentimentos e das relações',
  espadas: 'dos pensamentos, das conversas e das decisões',
  ouros: 'do trabalho, do dinheiro e do corpo',
};

// O que significa um mesmo número aparecer mais de uma vez
const NUMBER_THEMES: Record<number, string> = {
  1: 'Mais de um Ás: começos em várias frentes. Há potencial novo, e é preciso escolher por onde começar.',
  2: 'O Dois se repete: escolhas, parcerias e equilíbrio entre lados.',
  3: 'O Três se repete: crescimento, colaboração e primeiros resultados.',
  4: 'O Quatro se repete: estabilidade e pausa. Bom para firmar a base, com atenção para não estagnar.',
  5: 'O Cinco se repete: conflito, perda ou instabilidade. É a parte difícil do caminho, e ela passa.',
  6: 'O Seis se repete: harmonia que volta, ajuda e transição para dias mais leves.',
  7: 'O Sete se repete: avaliação e desafio interior. Olhe bem antes de seguir.',
  8: 'O Oito se repete: movimento, esforço e mudança de ritmo.',
  9: 'O Nove se repete: algo está perto de se completar. Falta pouco, e o cansaço ou a ansiedade podem aparecer.',
  10: 'O Dez se repete: fim de ciclo, com plenitude ou excesso. Algo se encerra para outro começo.',
  11: 'Mais de um Pajem: notícias, aprendizado e gente jovem de idade ou de espírito.',
  12: 'Mais de um Cavaleiro: movimento e decisões rápidas. Várias coisas, ou pessoas, seguem em direções próprias.',
  13: 'Mais de uma Rainha: maturidade, influência e apoio, ou opiniões fortes de quem cuida.',
  14: 'Mais de um Rei: autoridade e poder de decisão, com possível disputa pelo comando.',
};

// Pares com leitura própria. A ordem das cartas não importa.
const NOTABLE_ROWS: [string, string, string][] = [
  // entre Arcanos Maiores
  ['maior-0', 'maior-1', 'A coragem de começar encontra a habilidade de realizar. É um ótimo sinal para tirar uma ideia do papel.'],
  ['maior-0', 'maior-13', 'Um fim abre caminho para um começo total. Você segue leve porque deixou para trás o que já tinha acabado.'],
  ['maior-0', 'maior-21', 'O primeiro e o último passo da jornada juntos: um ciclo se completa e outro começa logo em seguida.'],
  ['maior-0', 'maior-4', 'Liberdade e estrutura. O sonho precisa de um plano, e o plano precisa de um pouco de risco.'],
  ['maior-1', 'maior-2', 'Ação e intuição se completam. Saiba quando fazer e quando esperar em silêncio.'],
  ['maior-1', 'maior-15', 'Muito poder de convencer. Observe se o talento está a serviço de algo bom ou de uma manipulação, sua ou de alguém.'],
  ['maior-1', 'maior-7', 'Habilidade com determinação: você tem as ferramentas e a direção. Bom momento para avançar.'],
  ['maior-2', 'maior-18', 'O invisível está em primeiro plano. Sonhos e pressentimentos falam alto, e algo ainda não foi revelado.'],
  ['maior-2', 'maior-5', 'Sabedoria interior e tradição lado a lado. Aprenda com quem sabe, sem deixar de ouvir a própria voz.'],
  ['maior-3', 'maior-4', 'Cuidado e estrutura: o par que constrói. Fala de família, parceria sólida ou de um projeto que recebe carinho e disciplina.'],
  ['maior-3', 'maior-19', 'Fertilidade e alegria. Fase criativa e generosa, em que o que é cuidado floresce.'],
  ['maior-3', 'maior-6', 'Afeto que nutre. Uma relação ou escolha que faz crescer quem está nela.'],
  ['maior-4', 'maior-16', 'Uma estrutura rígida é abalada. O que caiu mostra onde o controle era só aparência de segurança.'],
  ['maior-4', 'maior-11', 'Ordem e justiça: assuntos legais, contratos e decisões que pedem ética e firmeza.'],
  ['maior-5', 'maior-6', 'Compromisso e valores. Pode indicar uma união formal ou uma escolha entre a tradição e o coração.'],
  ['maior-5', 'maior-15', 'Regras e desejos em choque. Pergunte se a culpa vem de um valor seu ou de um que lhe impuseram.'],
  ['maior-6', 'maior-15', 'Atração intensa que pode virar prisão. Diferencie o amor da dependência e a escolha do vício.'],
  ['maior-6', 'maior-16', 'Uma relação ou escolha passa por um abalo. A verdade aparece e mostra o que é sólido.'],
  ['maior-6', 'maior-11', 'Uma decisão do coração com consequências. Honestidade com o outro e consigo é o que equilibra.'],
  ['maior-7', 'maior-16', 'O avanço encontra um choque inesperado. Reveja a rota antes de acelerar de novo.'],
  ['maior-7', 'maior-12', 'A vontade de avançar encontra um tempo de espera. Forçar atrasa, e parar mostra outro ângulo.'],
  ['maior-8', 'maior-15', 'A coragem gentil diante dos próprios instintos. Você pode lidar com a tentação sem se odiar por ela.'],
  ['maior-8', 'maior-7', 'Força por dentro e por fora. A vitória vem do domínio de si, e não da imposição.'],
  ['maior-9', 'maior-18', 'Uma busca solitária no escuro. Vá devagar, com a luz que você tem, e evite conclusões na madrugada.'],
  ['maior-9', 'maior-19', 'Depois do recolhimento, a clareza. O que foi compreendido a sós pode agora ser partilhado.'],
  ['maior-9', 'maior-2', 'Silêncio e profundidade. A resposta não está nos outros: é tempo de recolhimento e escuta.'],
  ['maior-10', 'maior-13', 'Uma mudança inevitável e profunda. A roda girou, e resistir só torna a passagem mais longa.'],
  ['maior-10', 'maior-19', 'A sorte sorri. Uma virada positiva traz leveza e bons resultados.'],
  ['maior-10', 'maior-11', 'Destino e responsabilidade. O que chega agora tem relação com o que foi feito antes.'],
  ['maior-12', 'maior-13', 'Primeiro soltar, depois transformar. A entrega prepara um fim necessário.'],
  ['maior-13', 'maior-16', 'Transformação dupla e intensa: o velho não volta. É duro, mas limpa o terreno por completo.'],
  ['maior-13', 'maior-17', 'Depois do fim, a esperança. A perda abre espaço para a cura.'],
  ['maior-13', 'maior-20', 'Fim e renascimento. Você deixa de ser quem era e responde a um novo chamado.'],
  ['maior-14', 'maior-15', 'Medida e excesso se encaram. O caminho está na moderação, não na proibição.'],
  ['maior-14', 'maior-17', 'Cura serena. Paciência e fé trabalham juntas, e a melhora vem aos poucos.'],
  ['maior-15', 'maior-16', 'As correntes se quebram de repente. Um vício, um segredo ou uma relação de posse chega ao limite, e a libertação vem com susto.'],
  ['maior-15', 'maior-17', 'Há luz para sair do que prende. A esperança fica mais forte quando a dependência é reconhecida.'],
  ['maior-15', 'maior-18', 'Medos e desejos escondidos se misturam. Cuidado com enganos, principalmente os que você conta a si.'],
  ['maior-16', 'maior-17', 'A calma depois da tempestade. O pior já passou e a renovação começa.'],
  ['maior-16', 'maior-19', 'A verdade que derruba também ilumina. Depois do choque, tudo fica mais claro.'],
  ['maior-17', 'maior-18', 'Esperança em terreno incerto. Siga a intuição, mas confirme o que for importante.'],
  ['maior-17', 'maior-19', 'Fé e alegria. Uma das combinações mais luminosas do baralho: confie e aproveite.'],
  ['maior-18', 'maior-19', 'Da dúvida à clareza. O que parecia confuso se revela, e o medo perde força.'],
  ['maior-19', 'maior-21', 'Sucesso e plenitude. Uma conquista completa, para ser celebrada.'],
  ['maior-20', 'maior-21', 'O chamado foi atendido e o ciclo se fecha. Hora de reconhecer o caminho percorrido.'],
  ['maior-11', 'maior-20', 'Prestação de contas. Uma decisão importante pede verdade, perdão e responsabilidade.'],
  // Maiores com Menores
  ['maior-6', 'copas-2', 'O amor em dose dupla: atração, escolha e reciprocidade. Forte sinal de união.'],
  ['maior-3', 'copas-1', 'Coração fértil: um novo afeto, uma criação ou uma família que cresce.'],
  ['maior-16', 'espadas-10', 'Um fim completo, sem volta. Aceite a queda e cuide de si, porque a partir daqui só resta reconstruir.'],
  ['maior-13', 'copas-5', 'Um luto profundo. A dor da perda faz parte da transformação, e há algo que ficou de pé.'],
  ['maior-9', 'copas-8', 'Partida em busca de sentido. Afastar-se agora é uma forma de se encontrar.'],
  ['maior-19', 'copas-10', 'Felicidade em família. Alegria simples, visível e partilhada.'],
  ['maior-15', 'copas-7', 'Tentações e fantasias. O que brilha pode prender, então desconfie do que parece perfeito.'],
  ['maior-18', 'espadas-7', 'Algo está sendo escondido. Observe com calma e confirme antes de acusar.'],
  ['maior-18', 'espadas-9', 'Ansiedade alimentada pela imaginação. Espere o dia clarear antes de decidir.'],
  ['maior-10', 'ouros-1', 'Uma virada de sorte com efeito prático: dinheiro, trabalho ou uma chance concreta.'],
  ['maior-1', 'paus-1', 'Inspiração nas mãos de quem sabe usá-la. Comece já.'],
  ['maior-4', 'ouros-14', 'Autoridade e prosperidade: liderança sólida, negócios e responsabilidade com o que se constrói.'],
  ['maior-5', 'paus-4', 'Celebração com compromisso. Combinação tradicional de casamento ou de ritual em família.'],
  ['maior-11', 'espadas-1', 'A verdade vem à tona e permite uma decisão justa. Bom para assuntos legais e conversas francas.'],
  ['maior-14', 'espadas-4', 'O corpo e a mente pedem repouso. A cura acontece no ritmo lento.'],
  ['maior-7', 'espadas-6', 'Uma mudança com direção: viagem, transferência ou decisão de seguir em frente.'],
  // entre Menores
  ['copas-2', 'copas-10', 'Do encontro ao lar: uma relação com futuro e afeto dos dois lados.'],
  ['copas-2', 'espadas-3', 'Uma união passa por uma ferida. O que machucou precisa ser dito para que o laço se refaça ou termine com respeito.'],
  ['copas-1', 'paus-1', 'Paixão e sentimento nascem juntos. Um começo intenso, no amor ou na criação.'],
  ['copas-3', 'espadas-3', 'Dor ligada a amigos, a uma traição ou a uma terceira pessoa. Procure quem é de confiança.'],
  ['copas-5', 'copas-6', 'A saudade prende ao que passou. Honre a lembrança e olhe para as taças que ficaram.'],
  ['copas-9', 'copas-10', 'Desejo realizado e felicidade dividida. Um dos pares mais felizes dos Arcanos Menores.'],
  ['espadas-9', 'espadas-10', 'A angústia chega ao limite e termina. Peça apoio: a noite está acabando.'],
  ['espadas-2', 'espadas-8', 'Indecisão que vira prisão. Tirar a venda é o primeiro movimento.'],
  ['espadas-7', 'copas-12', 'Encanto com segredo. Veja se as atitudes confirmam as palavras.'],
  ['ouros-3', 'ouros-8', 'Aprimoramento e trabalho em equipe. A competência será reconhecida.'],
  ['ouros-9', 'ouros-10', 'Do sucesso pessoal ao legado. Segurança que se estende à família.'],
  ['ouros-5', 'ouros-6', 'Da dificuldade à ajuda. O apoio existe, e aceitá-lo muda a situação.'],
  ['ouros-1', 'paus-1', 'Ideia e recurso ao mesmo tempo: ótima base para começar um projeto ou negócio.'],
  ['paus-8', 'copas-1', 'Uma notícia afetiva chega depressa. O coração se abre rápido.'],
  ['paus-10', 'espadas-4', 'Sobrecarga que exige descanso. Solte um peso antes que o corpo peça.'],
  ['paus-6', 'paus-7', 'Vitória que desperta concorrência. Celebre e continue atento.'],
];

export const NOTABLE: Record<string, string> = Object.fromEntries(NOTABLE_ROWS.map(([a, b, text]) => [key(a, b), text]));

const list = (names: string[]) =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} e ${names[names.length - 1]}`;

export function combine(picked: PickedCard[]): CombinationSection[] {
  if (picked.length < 2) return [];
  const out: CombinationSection[] = [];
  const cards = picked.map((p) => p.card);
  const majors = cards.filter((c) => c.arcano === 'maior');
  const minors = cards.filter((c) => c.arcano !== 'maior');

  // pares marcantes (com três cartas, pode haver mais de um)
  cards.forEach((a, i) =>
    cards.slice(i + 1).forEach((b) => {
      const text = NOTABLE[key(a.id, b.id)];
      if (text) out.push({ title: `${a.name} e ${b.name}`, text });
    })
  );

  // peso dos Arcanos Maiores
  if (majors.length === cards.length) {
    out.push({
      title: 'Só Arcanos Maiores',
      text: 'O assunto é importante e fala de uma lição de vida, mais do que de um fato do dia. As escolhas de agora têm efeito longo.',
    });
  } else if (majors.length > 0) {
    const areas = [...new Set(minors.map((c) => SUIT_AREA[c.arcano as Suit]))];
    const one = majors.length === 1;
    out.push({
      title: 'O tema e onde ele aparece',
      text: `${list(majors.map((c) => c.name))} ${one ? 'traz' : 'trazem'} o tema principal. ${list(minors.map((c) => c.name))} ${minors.length === 1 ? 'mostra' : 'mostram'} onde ele se manifesta: no campo ${areas.join(' e ')}.`,
    });
  } else {
    out.push({
      title: 'Só Arcanos Menores',
      text: 'A situação é do dia a dia e está mais nas suas mãos. Pequenas atitudes já mudam o resultado.',
    });
  }

  // conversa entre os naipes
  const seen = new Set<string>();
  minors.forEach((a, i) =>
    minors.slice(i + 1).forEach((b) => {
      const k = key(a.arcano, b.arcano);
      if (seen.has(k)) return;
      seen.add(k);
      out.push({ title: a.arcano === b.arcano ? 'O mesmo naipe' : 'O encontro dos naipes', text: SUIT_PAIRS[k] });
    })
  );

  // números repetidos
  const counts = new Map<number, number>();
  minors.forEach((c) => counts.set(c.number, (counts.get(c.number) ?? 0) + 1));
  counts.forEach((n, number) => {
    if (n > 1) out.push({ title: 'O número que se repete', text: NUMBER_THEMES[number] });
  });

  // cartas da corte
  const courts = minors.filter((c) => c.number > 10);
  if (courts.length > 0) {
    out.push({
      title: courts.length === 1 ? 'Uma carta da corte' : 'Cartas da corte',
      text:
        courts.length === 1
          ? `${courts[0].name} pode ser uma pessoa envolvida ou a atitude que a situação pede de você. Veja qual das duas leituras combina com a pergunta.`
          : 'Várias figuras na mesma leitura: a situação envolve outras pessoas, e cada uma tem o seu jeito de agir.',
    });
  }

  // posição normal ou invertida
  const reversed = picked.filter((p) => p.reversed);
  if (reversed.length === picked.length) {
    out.push({ title: 'Todas invertidas', text: 'A energia está bloqueada ou voltada para dentro. Antes de agir, entenda o que precisa ser resolvido em você.' });
  } else if (reversed.length > 0) {
    const one = reversed.length === 1;
    out.push({
      title: one ? 'Uma carta invertida' : 'Cartas invertidas',
      text: `${list(reversed.map((p) => p.card.name))} ${one ? 'mostra' : 'mostram'} o ponto que pede atenção: é ali que a situação trava ou que a energia precisa de cuidado. ${picked.length - reversed.length === 1 ? 'A outra carta indica' : 'As outras indicam'} por onde destravar.`,
    });
  }
  return out;
}
