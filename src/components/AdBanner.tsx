import React, { useEffect, useState } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { bannerUnitId, sdk, useAds } from '../services/ads';
import { colors } from '../theme';

interface Props {
  aboveTabs?: boolean; // dentro das abas, a barra de baixo já cuida da área segura
}

// Banner no rodapé, sempre como irmão do conteúdo (nunca por cima dele).
// Não ocupa espaço no APK do GitHub, sem consentimento, com o teclado aberto ou sem anúncio disponível.
export default function AdBanner({ aboveTabs }: Props) {
  const { ready } = useAds();
  const focused = useIsFocused();
  const insets = useSafeAreaInsets();
  const [status, setStatus] = useState<'loading' | 'loaded' | 'failed'>('loading');
  const [keyboard, setKeyboard] = useState(false);

  useEffect(() => {
    if (!sdk) return;
    const subs = [
      Keyboard.addListener('keyboardDidShow', () => setKeyboard(true)),
      Keyboard.addListener('keyboardDidHide', () => setKeyboard(false)),
    ];
    return () => subs.forEach((s) => s.remove());
  }, []);

  // ao voltar para a tela, tenta de novo se tinha falhado
  useEffect(() => {
    if (focused) setStatus((s) => (s === 'failed' ? 'loading' : s));
  }, [focused]);

  if (!sdk || !ready || status === 'failed') return null;
  const { BannerAd, BannerAdSize } = sdk;
  const visible = status === 'loaded' && !keyboard;
  return (
    <View style={visible ? [styles.bar, !aboveTabs && { paddingBottom: insets.bottom + 6 }] : styles.hidden}>
      <BannerAd
        unitId={bannerUnitId()}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        onAdLoaded={() => setStatus('loaded')}
        onAdFailedToLoad={() => setStatus((s) => (s === 'loaded' ? s : 'failed'))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { alignItems: 'center', paddingVertical: 6, backgroundColor: colors.bg, borderTopWidth: 1, borderTopColor: colors.border },
  hidden: { height: 0, overflow: 'hidden' },
});
