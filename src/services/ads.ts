// Anúncios (AdMob): só na versão da Play Store. No APK do GitHub o pacote nem entra no app:
// a condição abaixo é resolvida na hora do build, e o react-native.config.js tira a parte nativa.
import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';

type AdsSdk = typeof import('react-native-google-mobile-ads');

export let sdk: AdsSdk | null = null;
if (process.env.EXPO_PUBLIC_DISTRIBUTION === 'play') {
  try {
    if (Platform.OS === 'android') sdk = require('react-native-google-mobile-ads');
  } catch {
    sdk = null; // Expo Go ou build sem o módulo nativo: o app segue sem anúncios
  }
}

// Bloco do banner no AdMob. Sem os dois identificadores (veja o README), usa o de teste do Google.
const HAS_REAL_IDS = !!process.env.EXPO_PUBLIC_ADMOB_APP_ID && !!process.env.EXPO_PUBLIC_ADMOB_BANNER_ID;
export const bannerUnitId = () =>
  !__DEV__ && HAS_REAL_IDS ? process.env.EXPO_PUBLIC_ADMOB_BANNER_ID! : sdk?.TestIds.ADAPTIVE_BANNER ?? '';

interface AdsState {
  ready: boolean; // consentimento resolvido e SDK iniciado: pode mostrar banner
  privacyOptions: boolean; // a pessoa precisa ter como rever a escolha (página Sobre)
}

let state: AdsState = { ready: false, privacyOptions: false };
const listeners = new Set<() => void>();
const update = (next: AdsState) => {
  state = next;
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => { listeners.delete(l); };
};
export const useAds = () => useSyncExternalStore(subscribe, () => state);

let started = false;
let initialized = false;

async function applyConsent(lib: AdsSdk) {
  const info = await lib.AdsConsent.getConsentInfo();
  if (info.canRequestAds && !initialized) {
    const ads = lib.default();
    await ads.setRequestConfiguration({ maxAdContentRating: lib.MaxAdContentRating.T });
    await ads.initialize();
    initialized = true;
  }
  update({
    ready: info.canRequestAds,
    privacyOptions:
      info.privacyOptionsRequirementStatus === lib.AdsConsentPrivacyOptionsRequirementStatus.REQUIRED,
  });
}

// Pede o consentimento onde a lei exige e só depois libera os banners.
export async function setupAds() {
  if (!sdk || started) return;
  started = true;
  // sem internet, vale a escolha guardada da última vez (applyConsent)
  await sdk.AdsConsent.gatherConsent().catch(() => {});
  await applyConsent(sdk).catch(() => {});
}

export async function openPrivacyOptions() {
  if (!sdk) return;
  await sdk.AdsConsent.showPrivacyOptionsForm();
  await applyConsent(sdk);
}
