// Ajustes por versão do app, em cima do app.json (que continua sendo a base):
// - GitHub (APK): só os processadores usados em celulares, para o APK ficar menor;
// - Play Store: sem a permissão de notificação, porque quem avisa de versão nova é a loja,
//   e com o AdMob (veja src/services/ads.ts e react-native.config.js).
const IS_PLAY = process.env.EXPO_PUBLIC_DISTRIBUTION === 'play';

// Identificadores do AdMob: EXPO_PUBLIC_ADMOB_APP_ID (com ~) e EXPO_PUBLIC_ADMOB_BANNER_ID (com /).
// Só valem os dois juntos; sem eles entram os de teste do Google, que mostram anúncios de exemplo.
const { EXPO_PUBLIC_ADMOB_APP_ID: APP_ID, EXPO_PUBLIC_ADMOB_BANNER_ID: BANNER_ID } = process.env;
const TEST_APP_ID = 'ca-app-pub-3940256099942544~3347511713';
const HAS_REAL_IDS = !!APP_ID && !!BANNER_ID;

const withAndroidBuild = (plugins, extra) =>
  plugins.map((p) =>
    Array.isArray(p) && p[0] === 'expo-build-properties'
      ? [p[0], { ...p[1], android: { ...p[1].android, ...extra } }]
      : p
  );

module.exports = ({ config }) => {
  if (!IS_PLAY) {
    // arm64-v8a cobre os celulares atuais; armeabi-v7a, os antigos. x86 é de emulador:
    // para usar um emulador x86, acrescente 'x86_64' aqui.
    return { ...config, plugins: withAndroidBuild(config.plugins, { buildArchs: ['arm64-v8a', 'armeabi-v7a'] }) };
  }
  const android = { ...config.android };
  android.permissions = (android.permissions ?? []).filter((p) => !p.endsWith('POST_NOTIFICATIONS'));
  android.blockedPermissions = [...(android.blockedPermissions ?? []), 'android.permission.POST_NOTIFICATIONS'];
  if (!HAS_REAL_IDS) {
    console.warn('AdMob: sem identificadores reais. Esta versão mostra anúncios de teste; não publique assim.');
  }
  const ads = ['react-native-google-mobile-ads', {
    androidAppId: HAS_REAL_IDS ? APP_ID : TEST_APP_ID,
    delayAppMeasurementInit: true, // nada é medido antes do consentimento
  }];
  return { ...config, android, plugins: [...config.plugins, ads] };
};
