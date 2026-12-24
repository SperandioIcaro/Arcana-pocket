<div align="center">

# ✦ Arcana Pocket ✦

*Os 78 arcanos no bolso de quem aprende a ler as cartas.*

</div>

---

## ☾ O que é

**Arcana Pocket** é um grimório de bolso para estudantes de tarot. O app não sorteia cartas: o ritual é seu, com o baralho físico nas mãos. Quando as cartas estiverem na mesa, o app ajuda a decifrá-las.

Feito com **Expo** e **TypeScript**.

---

## ✦ O que o grimório guarda

| Aba | O que revela |
|---|---|
| **Cartas** | Os 78 arcanos, com busca por nome, palavra-chave ou número (`seis de ouros`, `6, 7 ou 8 de ouro`) e filtro por naipe. Cada carta mostra palavras-chave, significado e leitura por tema, na posição **normal** ou **invertida**. Em **Cartas em conjunto**, você lê 2 ou 3 cartas ao mesmo tempo. |
| **Tiragens** | 24 tiragens, da Carta do Dia ao Ano novo, com um desenho de como dispor as cartas e o significado de cada posição. |
| **Quiz** | **Qual tiragem fazer?**, um oráculo de perguntas que indica a tiragem para o seu momento, e o **Quiz de aprendizado**, para treinar as cartas. |
| **Pessoal** | Os três **Arcanos Pessoais**: Vida, Expressão e Síntese. Os cálculos podem ser **salvos** para você rever depois, os seus e os de quem você quiser. |
| **Guia** | **Tempo nas cartas** (prazos e estações de cada naipe) e fundamentos para iniciantes: invertidas, naipes, cartas da corte e Arcanos Pessoais. |

---

## ☽ Os três Arcanos Pessoais

Um método que une o Tarot à Numerologia, usando **somente adição**.

- **Arcano de Vida** nasce da data de nascimento: soma de todos os dígitos.
- **Arcano de Expressão** nasce do nome completo: cada letra vale um número pela tabela pitagórica, e tudo é somado.
- **Arcano de Síntese** une os dois anteriores: a soma de Vida e Expressão.

Quando o total passa de 22, somam-se os algarismos do resultado até cair entre **1 e 22**. O **22 é O Louco**. A numeração segue o **Tarot de Marselha** (VIII é A Justiça, XI é A Força).

> Este é o método adotado pelo app, e não uma regra universal. Outras escolas calculam de outras formas.

---

## ⚝ Invocação (como rodar)

**1. Prepare o terreno**

```bash
git clone https://github.com/SperandioIcaro/Arcana-pocket.git
cd Arcana-pocket
npm install
```

As 78 imagens já vêm em `assets/cards/`, em WebP. O script `scripts/download-images.mjs` só é preciso para baixá-las de novo.

**2. Abra o portal**

```bash
npx expo start -c
```

Escaneie o QR code com o app **Expo Go** no celular. Se a rede não permitir a conexão, use `npx expo start --tunnel` (exige login com `npx expo login`).

> No Expo Go, o ícone e a splash nativa são os do próprio Expo Go. Eles só aparecem em um build instalado. A abertura animada funciona nos dois.

---

## ⚶ As duas versões

O perfil do `eas.json` define de onde o app é distribuído (`EXPO_PUBLIC_DISTRIBUTION`):

| Comando | Versão | Diferenças |
|---|---|---|
| `eas build -p android --profile preview` | APK para as Releases do GitHub | sem anúncios, com aviso de versão nova |
| `eas build -p android --profile production` | AAB para a Play Store | banners do AdMob, sem aviso (a loja atualiza) |

**Antes de lançar no GitHub:** a tag da Release precisa ser igual à versão do app (por exemplo, `v1.2.0`), porque é ela que o aviso compara.

**Antes de publicar na Play Store:** crie o app e um bloco de banner no AdMob e acrescente os dois identificadores no `env` do perfil `production`, no `eas.json`:

```json
"EXPO_PUBLIC_ADMOB_APP_ID": "ca-app-pub-...~...",
"EXPO_PUBLIC_ADMOB_BANNER_ID": "ca-app-pub-.../..."
```

Sem os dois, a versão da loja mostra anúncios de teste do Google. A mensagem de consentimento é criada no AdMob, em *Privacidade e mensagens*.

Se existir uma pasta `android/` antiga no seu computador, apague antes de compilar localmente: ela é gerada de novo com a configuração atual.

---

## ✧ Mapa do grimório

```
App.tsx                          navegação e abertura animada
app.json, app.config.js          configuração, com os ajustes de cada versão
react-native.config.js           tira o AdMob do APK do GitHub
docs/                            política de privacidade
assets/                          ícone, splash e imagens das cartas
src/
├── data/
│   ├── cards.ts                 as 78 cartas e seus significados
│   ├── majorDepth.ts            Arcanos Maiores por tema
│   ├── minorDepth/              Arcanos Menores por tema, um arquivo por naipe
│   ├── combinations.ts          leitura de cartas em conjunto
│   ├── timing.ts                prazos e estações
│   ├── spreads.ts               tiragens e posições
│   ├── spreadQuiz.ts            perguntas do quiz de tiragens
│   ├── personalArcana.ts        significados dos Arcanos Pessoais
│   └── changelog.ts             novidades de cada versão
├── screens/                     as telas do app
├── components/                  partes das telas, incluindo o AdBanner
├── services/                    anúncios e aviso de versão nova
└── utils/                       busca, cálculos e quiz de aprendizado
```

---

## ☉ Sobre as imagens

As cartas são do baralho **Rider-Waite-Smith** (1909, domínio público), vindas do Wikimedia Commons. Se alguma não carregar, o app mostra um ✦ no lugar.

---

<div align="center">

*Que as cartas falem, e que você saiba ouvir.*

✦ ☾ ✦

</div>
