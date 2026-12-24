export interface ChangelogEntry {
  version: string; // igual à "version" do app.json
  title: string;
  items: string[];
  githubOnly?: string[]; // só fazem sentido no APK do GitHub (não aparecem na versão da Play Store)
}

// Mais nova primeiro. A cada versão lançada, acrescente uma entrada no topo:
// o popup de novidades mostra o que mudou na primeira vez que o app abre depois de atualizar.
export const CHANGELOG: ChangelogEntry[] = [
  {
    version: '1.2.0',
    title: 'Mais profundidade, tiragens e um quiz para treinar',
    items: [
      'Arcanos Menores aprofundados, como os Maiores: leitura por tema, símbolos e perguntas para refletir',
      'Cartas em conjunto: escolha 2 ou 3 cartas e veja o que elas dizem juntas',
      'Quiz de aprendizado, com as cartas que você erra voltando mais vezes',
      'Quiz "Qual tiragem fazer?" mais detalhado, com perguntas que mudam conforme as respostas',
      '9 novas tiragens: Leitura do ex, Método da Âncora, Mandala da Semana, Mensal, Ano novo, Quando vai acontecer?, Novo amor, Vida financeira e Luz e sombra',
      'Tempo nas cartas, no topo do Guia: prazos e estações de cada naipe',
      'Correções no salvamento dos arcanos pessoais e no uso com letra grande',
    ],
    githubOnly: ['APK bem menor'],
  },
  {
    version: '1.1.2',
    title: 'Notificações e página Sobre',
    githubOnly: ['Notificação quando existe uma versão nova no GitHub (você pode ligar ou desligar em Sobre)'],
    items: [
      'Página Sobre, aberta pelo botão flutuante no fim do menu: versão, detalhes do app, desenvolvimento, licença e créditos',
    ],
  },
  {
    version: '1.1.1',
    title: 'Menu novo e muito mais conteúdo',
    items: [
      'Menu inicial em mandala, com as áreas flutuando no ar',
      'Botão no cabeçalho para voltar ao menu de qualquer aba',
      'Quiz: agora com "Qual tiragem fazer?", e a seção Básico virou Guia, com respostas em cards',
      'Arcanos Maiores aprofundados: mais palavras-chave, símbolos, perguntas para refletir e leitura por tema (amor, trabalho e outros) numa constelação',
      '7 novas tiragens: Reconhecimento de alma, Geral, Ficar ou partir?, Templo do Diabo, Taça do Amor, Templo de Afrodite e Triângulo de Vênus',
      'Este popup de novidades a cada versão',
    ],
    githubOnly: ['Aviso quando existe uma versão nova do app'],
  },
];
