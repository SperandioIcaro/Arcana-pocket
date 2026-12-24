// Repositório onde as Releases (com o APK anexado) são publicadas.
export const REPO = 'SperandioIcaro/Arcana-pocket';

export const RELEASES_API = `https://api.github.com/repos/${REPO}/releases/latest`;

// De onde o app é distribuído. Definido por perfil no eas.json (EXPO_PUBLIC_DISTRIBUTION):
// - 'github': APK nas Releases do GitHub, com o aviso e a notificação de versão nova;
// - 'play':   Play Store. A política da loja proíbe o app de se atualizar por fora dela,
//             então essa versão não consulta o GitHub (as atualizações vêm pela própria loja).
// Sem a variável (ex.: npx expo start), vale 'github'.
export type Distribution = 'github' | 'play';
export const DISTRIBUTION: Distribution = process.env.EXPO_PUBLIC_DISTRIBUTION === 'play' ? 'play' : 'github';
export const IS_PLAY = DISTRIBUTION === 'play';

export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.sperandioicaro.arcanapocket';

// Para onde o botão "Baixar atualização" leva. null = o APK da última Release do GitHub.
export const STORE_URL: string | null = null;

// Links da página "Sobre"
export const DEVELOPER = 'SperandioIcaro';
export const REPO_URL = 'https://github.com/SperandioIcaro/Arcana-pocket';
export const LICENSE_URL = 'https://github.com/SperandioIcaro/Arcana-pocket?tab=GPL-3.0-1-ov-file';
export const PRIVACY_URL = 'https://github.com/SperandioIcaro/Arcana-pocket/blob/main/docs/politica-de-privacidade.md';
export const RELEASES_URL = 'https://github.com/SperandioIcaro/Arcana-pocket/releases';
export const PROFILE_URL = 'https://github.com/SperandioIcaro';
