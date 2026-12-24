// O AdMob só entra na versão da Play Store. No APK do GitHub (e no iOS, que ainda não é publicado)
// o módulo nativo fica de fora, e com ele as permissões de anúncio.
const IS_PLAY = process.env.EXPO_PUBLIC_DISTRIBUTION === 'play';

module.exports = {
  dependencies: {
    'react-native-google-mobile-ads': {
      platforms: IS_PLAY ? { ios: null } : { android: null, ios: null },
    },
  },
};
