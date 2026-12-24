// Quiz "Qual tiragem fazer?": o tema abre uma segunda pergunta, e cada resposta dela
// aponta para as tiragens que servem, da mais indicada para a menos indicada.
import { Spread, Topic } from '../types';
import { getSpread } from './spreads';

export interface QuizPick {
  id: string; // id em spreads.ts
  why: string; // por que esta tiragem combina com a resposta
}

export interface QuizFocus {
  id: string;
  label: string;
  picks: QuizPick[];
}

export interface QuizTopic {
  id: Topic;
  label: string;
  hint: string;
  question: string;
  focuses: QuizFocus[];
}

const p = (id: string, why: string): QuizPick => ({ id, why });

export const QUIZ_TOPICS: QuizTopic[] = [
  {
    id: 'amor',
    label: 'Amor e relacionamentos',
    hint: 'Uma relação atual, passada ou que ainda vai chegar',
    question: 'Qual destas situações se parece mais com a sua?',
    focuses: [
      {
        id: 'novo',
        label: 'Não tenho par e quero me abrir para um novo amor',
        picks: [
          p('novo-amor', 'Foi feita para quem está só: olha para o seu coração antes de olhar para quem vai chegar.'),
          p('carta-do-dia', 'Uma carta basta para perceber como está a sua abertura afetiva hoje.'),
          p('reconhecimento-de-alma', 'Ajuda a separar o que você deseja do que realmente precisa numa relação.'),
        ],
      },
      {
        id: 'sentimentos',
        label: 'Quero saber o que a outra pessoa pensa e sente',
        picks: [
          p('templo-de-afrodite', 'Compara pensamentos, sentimentos e intenções dos dois, lado a lado.'),
          p('relacionamento', 'Mostra como cada um está na relação e o que existe entre vocês.'),
          p('passado-presente-futuro', 'Uma versão curta: como começou, como está e para onde tende a ir.'),
        ],
      },
      {
        id: 'relacao',
        label: 'Estou numa relação e quero cuidar dela',
        picks: [
          p('taca-do-amor', 'Mostra a relação por inteiro, com o que favorece, o que atrapalha e um conselho.'),
          p('relacionamento', 'Coloca os dois lados na mesa e aponta o desafio a trabalhar.'),
          p('ferradura', 'Inclui as influências ocultas e as pessoas ao redor.'),
          p('passado-presente-futuro', 'Em três cartas, situa o momento de vocês.'),
        ],
      },
      {
        id: 'ex',
        label: 'A relação terminou e ainda penso nela',
        picks: [
          p('leitura-do-ex', 'Responde às dúvidas de quem viveu um término e termina com um conselho para você.'),
          p('passado-presente-futuro', 'Ajuda a dar lugar ao que passou e a olhar para a frente.'),
          p('novo-amor', 'Se a ideia é seguir em frente, mostra o que você ainda carrega.'),
        ],
      },
      {
        id: 'desconfianca',
        label: 'Estou com desconfiança ou ciúme',
        picks: [
          p('templo-do-diabo', 'Organiza as dúvidas sobre confiança. Leia como indícios para conversar, nunca como prova.'),
          p('templo-de-afrodite', 'Mostra se os dois estão na mesma sintonia.'),
          p('situacao-desafio-conselho', 'Uma leitura curta e prática para decidir como agir.'),
        ],
      },
      {
        id: 'triangulo',
        label: 'Existe uma terceira pessoa na história',
        picks: [
          p('triangulo-de-venus', 'Foi feita para triângulos amorosos e olha para os três lados.'),
          p('templo-do-diabo', 'Seis perguntas diretas sobre confiança.'),
          p('ficar-ou-partir', 'Quando a questão já é o que você vai fazer.'),
        ],
      },
      {
        id: 'familia',
        label: 'É sobre família ou amizade',
        picks: [
          p('relacionamento', 'Serve para qualquer laço: mostra os dois lados, o desafio e um conselho.'),
          p('ferradura', 'Mostra as outras pessoas envolvidas e o que age nos bastidores.'),
          p('situacao-desafio-conselho', 'Curta e prática, para uma conversa que precisa acontecer.'),
        ],
      },
      {
        id: 'ficar',
        label: 'Não sei se fico ou se vou embora',
        picks: [
          p('ficar-ou-partir', 'Compara os dois caminhos e como você tende a se sentir em cada um.'),
          p('taca-do-amor', 'Mostra para onde a relação caminha antes de você decidir.'),
          p('cruz-celta', 'Para ir fundo, com tempo para relacionar as cartas.'),
          p('situacao-desafio-conselho', 'Uma orientação rápida para o próximo passo.'),
        ],
      },
    ],
  },
  {
    id: 'carreira',
    label: 'Trabalho e dinheiro',
    hint: 'Carreira, emprego, projetos e finanças',
    question: 'O que você quer olhar na vida profissional?',
    focuses: [
      {
        id: 'panorama',
        label: 'Como está a minha carreira de forma geral',
        picks: [
          p('metodo-da-ancora', 'É a análise profissional mais completa do app, da situação atual ao futuro.'),
          p('ferradura', 'Uma visão ampla, um pouco mais simples de ler.'),
          p('passado-presente-futuro', 'Situa o seu momento em três cartas.'),
        ],
      },
      {
        id: 'mudanca',
        label: 'Penso em mudar de emprego ou de área',
        picks: [
          p('dois-caminhos', 'Coloca as duas opções lado a lado e mostra o que você ainda não vê.'),
          p('metodo-da-ancora', 'Mostra obstáculos, oportunidades e como o mercado vê você.'),
          p('ficar-ou-partir', 'Também funciona para trabalho: o que sustenta ficar e o que sustenta sair.'),
          p('situacao-desafio-conselho', 'Um conselho prático em três cartas.'),
        ],
      },
      {
        id: 'dinheiro',
        label: 'Minha relação com o dinheiro',
        picks: [
          p('vida-financeira', 'Vai da situação atual ao próximo passo, passando pelo que escapa e pelo que trava.'),
          p('geral', 'Mostra as finanças junto das outras áreas da vida.'),
          p('situacao-desafio-conselho', 'Direta, para um aperto específico.'),
        ],
      },
      {
        id: 'problema',
        label: 'Um problema específico no trabalho',
        picks: [
          p('situacao-desafio-conselho', 'Vai direto ao ponto: o cenário, o obstáculo e o que fazer.'),
          p('ferradura', 'Inclui o papel das outras pessoas e o que age nos bastidores.'),
          p('metodo-da-ancora', 'Quando o problema faz parte de algo maior na carreira.'),
          p('carta-do-dia', 'Uma carta como conselho para hoje.'),
        ],
      },
      {
        id: 'prazo',
        label: 'Quando uma oportunidade vai chegar',
        picks: [
          p('quando-vai-acontecer', 'Estima o prazo e mostra o que acelera e o que atrasa.'),
          p('mensal', 'Mostra como o trabalho aparece no próximo mês.'),
          p('ano-novo', 'Mostra em que meses do ano a energia muda.'),
        ],
      },
    ],
  },
  {
    id: 'decisao',
    label: 'Uma decisão difícil',
    hint: 'Escolhas, dúvidas e encruzilhadas',
    question: 'Como é essa decisão?',
    focuses: [
      {
        id: 'duas',
        label: 'Tenho duas opções claras',
        picks: [
          p('dois-caminhos', 'Foi feita para comparar duas opções, com um conselho no fim.'),
          p('ficar-ou-partir', 'Se uma das opções é continuar como está.'),
          p('cruz-celta', 'Quando a escolha é grande e merece uma leitura profunda.'),
        ],
      },
      {
        id: 'ficar',
        label: 'É entre continuar ou encerrar algo',
        picks: [
          p('ficar-ou-partir', 'Mostra os motivos e os sentimentos de cada lado.'),
          p('dois-caminhos', 'Mostra o que tende a acontecer em cada opção.'),
          p('passado-presente-futuro', 'Ajuda a ver se o ciclo já se fechou.'),
        ],
      },
      {
        id: 'confuso',
        label: 'Nem sei direito o que eu quero',
        picks: [
          p('reconhecimento-de-alma', 'Separa o que a mente, o coração e a alma querem, e o que você precisa.'),
          p('luz-e-sombra', 'Mostra o que pode estar por trás da dúvida.'),
          p('cruz-celta', 'Revela a raiz, os medos e as esperanças da questão.'),
        ],
      },
      {
        id: 'agir',
        label: 'Já decidi, mas não sei como agir',
        picks: [
          p('situacao-desafio-conselho', 'Dá uma orientação prática para o próximo passo.'),
          p('ferradura', 'Mostra as pessoas envolvidas, o que evitar e o resultado provável.'),
          p('quando-vai-acontecer', 'Ajuda a perceber o ritmo e o melhor momento.'),
          p('carta-do-dia', 'Uma carta para levar como conselho.'),
        ],
      },
    ],
  },
  {
    id: 'autoconhecimento',
    label: 'Autoconhecimento',
    hint: 'Olhar para dentro, padrões e propósito',
    question: 'O que você quer entender sobre si?',
    focuses: [
      {
        id: 'agora',
        label: 'Como eu estou agora',
        picks: [
          p('mente-corpo-espirito', 'Um retrato simples de três dimensões suas.'),
          p('geral', 'Passa pelas quatro áreas da vida, com um conselho.'),
          p('carta-do-dia', 'Uma carta como espelho do momento.'),
        ],
      },
      {
        id: 'desejo',
        label: 'O que eu quero de verdade',
        picks: [
          p('reconhecimento-de-alma', 'Responde à pergunta "O que eu quero, afinal?".'),
          p('luz-e-sombra', 'Mostra desejos que você ainda não reconhece.'),
          p('cruz-celta', 'Uma leitura profunda sobre propósito e caminho.'),
        ],
      },
      {
        id: 'padrao',
        label: 'Por que repito os mesmos padrões',
        picks: [
          p('luz-e-sombra', 'Vai à raiz do padrão e mostra como integrar o que você evita.'),
          p('passado-presente-futuro', 'Mostra de onde vem e o que tende a acontecer se nada mudar.'),
          p('cruz-celta', 'Coloca a base, os medos e o desfecho na mesma leitura.'),
        ],
      },
      {
        id: 'fase',
        label: 'Que fase da vida estou vivendo',
        picks: [
          p('passado-presente-futuro', 'Situa você na sua própria linha do tempo.'),
          p('geral', 'Um balanço das áreas da vida.'),
          p('cruz-celta', 'Para enxergar a fase inteira, com calma.'),
          p('ano-novo', 'Se você está começando um grande ciclo, mostra os próximos doze meses.'),
        ],
      },
    ],
  },
  {
    id: 'tempo',
    label: 'Um período ou um prazo',
    hint: 'A semana, o mês, o ano ou quando algo vai acontecer',
    question: 'Que período você quer olhar?',
    focuses: [
      {
        id: 'semana',
        label: 'A minha semana',
        picks: [
          p('mandala-da-semana', 'Uma carta para cada dia, com um conselho que serve de base para a próxima.'),
          p('situacao-desafio-conselho', 'Um resumo da semana em três cartas.'),
          p('mente-corpo-espirito', 'Mostra em que você deve cuidar de si nestes dias.'),
        ],
      },
      {
        id: 'mes',
        label: 'O meu mês',
        picks: [
          p('mensal', 'Mostra o tema, o objetivo, os obstáculos e a energia do mês.'),
          p('geral', 'Um panorama das quatro áreas da vida.'),
          p('passado-presente-futuro', 'O que vem do mês passado, como você está e para onde vai.'),
        ],
      },
      {
        id: 'ano',
        label: 'O ano ou um grande ciclo',
        picks: [
          p('ano-novo', 'Uma carta para cada mês e uma para o ano inteiro.'),
          p('cruz-celta', 'Para aprofundar a questão principal do ciclo.'),
          p('geral', 'Mais curta: as quatro áreas da vida e um conselho.'),
        ],
      },
      {
        id: 'quando',
        label: 'Quando algo vai acontecer',
        picks: [
          p('quando-vai-acontecer', 'O naipe e o número da primeira carta dão a estimativa de tempo.'),
          p('ano-novo', 'Ajuda a ver em que mês o tema aparece.'),
          p('carta-do-dia', 'Uma carta só, lida com o guia Tempo nas cartas.'),
        ],
      },
    ],
  },
  {
    id: 'dia',
    label: 'Orientação para o dia a dia',
    hint: 'Um conselho, um panorama ou só praticar',
    question: 'O que você procura agora?',
    focuses: [
      {
        id: 'conselho',
        label: 'Um conselho para hoje',
        picks: [
          p('carta-do-dia', 'Simples e direta: uma carta para levar com você.'),
          p('situacao-desafio-conselho', 'Quando já existe um problema em mente.'),
          p('ferradura', 'Se o assunto pede mais contexto.'),
        ],
      },
      {
        id: 'panorama',
        label: 'Um panorama da minha vida',
        picks: [
          p('geral', 'Finanças, amor, espiritualidade e família, com um conselho no centro.'),
          p('ferradura', 'Sete cartas para ver uma situação por vários ângulos.'),
          p('mente-corpo-espirito', 'Uma versão curta, focada em você.'),
        ],
      },
      {
        id: 'bem-estar',
        label: 'Quero cuidar mais de mim',
        picks: [
          p('mente-corpo-espirito', 'Mostra onde está o equilíbrio e onde falta cuidado.'),
          p('luz-e-sombra', 'Para um cuidado mais profundo.'),
          p('carta-do-dia', 'Um pequeno ritual diário.'),
        ],
      },
      {
        id: 'praticar',
        label: 'Quero praticar e aprender as cartas',
        picks: [
          p('carta-do-dia', 'O melhor exercício para criar familiaridade com cada carta.'),
          p('passado-presente-futuro', 'O primeiro passo para ler cartas em conjunto.'),
          p('geral', 'Cinco cartas com posições fáceis de entender.'),
          p('cruz-celta', 'O clássico para quem quer um desafio.'),
        ],
      },
    ],
  },
];

export type SizeId = 'curta' | 'media' | 'longa' | 'tanto-faz';
export const QUIZ_SIZES: { id: SizeId; label: string; hint: string; min: number; max: number }[] = [
  { id: 'curta', label: 'Rápida', hint: 'De 1 a 4 cartas, uns 10 minutos', min: 1, max: 4 },
  { id: 'media', label: 'Média', hint: 'De 5 a 7 cartas, uns 20 minutos', min: 5, max: 7 },
  { id: 'longa', label: 'Completa', hint: '8 cartas ou mais, sem pressa', min: 8, max: 99 },
  { id: 'tanto-faz', label: 'Tanto faz', hint: 'Quero a mais indicada para a pergunta', min: 1, max: 99 },
];

export type ExperienceId = 'comecando' | 'praticando' | 'experiente';
export const QUIZ_EXPERIENCE: { id: ExperienceId; label: string; hint: string; level: number }[] = [
  { id: 'comecando', label: 'Estou começando', hint: 'Ainda consulto o significado de quase todas', level: 0 },
  { id: 'praticando', label: 'Já tenho alguma prática', hint: 'Consigo ler algumas cartas juntas', level: 1 },
  { id: 'experiente', label: 'Leio com segurança', hint: 'Relaciono as cartas sem dificuldade', level: 2 },
];

const LEVEL: Record<Spread['level'], number> = { Iniciante: 0, Intermediário: 1, Avançado: 2 };

export interface Recommendation {
  spread: Spread;
  why: string;
  fitsSize: boolean;
  aboveLevel: boolean;
}

// A situação define quais tiragens entram e a ordem inicial. O tamanho e a experiência reordenam as opções,
// mas nunca escondem uma delas: quem escolheu "rápida" ainda vê a tiragem feita para o seu caso.
export function recommend(focus: QuizFocus, size: SizeId, experience: ExperienceId): Recommendation[] {
  const range = QUIZ_SIZES.find((s) => s.id === size)!;
  const level = QUIZ_EXPERIENCE.find((e) => e.id === experience)!.level;
  return focus.picks
    .flatMap(({ id, why }, order) => {
      const spread = getSpread(id);
      if (!spread) return [];
      const fitsSize = spread.count >= range.min && spread.count <= range.max;
      const above = Math.max(0, LEVEL[spread.level] - level);
      return [{ spread, why, fitsSize, aboveLevel: above > 0, cost: order + (fitsSize ? 0 : 2.5) + above }];
    })
    .sort((a, b) => a.cost - b.cost)
    .map(({ cost, ...r }) => r);
}
