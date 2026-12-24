// Ajustes por versão do app, em cima do app.json (que continua sendo a base):
// - GitHub (APK): só os processadores usados em celulares, para o APK ficar menor;
// - Play Store: sem a permissão de notificação, porque quem avisa de versão nova é a loja.
const IS_PLAY = process.env.EXPO_PUBLIC_DISTRIBUTION === 'play';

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
  return { ...config, android };
};
