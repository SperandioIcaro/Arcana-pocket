import React, { useEffect, useState } from 'react';
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { DEVELOPER, IS_PLAY, LICENSE_URL, PRIVACY_URL, PROFILE_URL, RELEASES_URL, REPO_URL } from '../config';
import { SPREADS } from '../data/spreads';
import {
  disableUpdateNotifications,
  enableUpdateNotifications,
  isUpdateNotificationsEnabled,
} from '../services/updateNotifications';
import { openPrivacyOptions, useAds } from '../services/ads';
import { colors, radius } from '../theme';

type IconName = keyof typeof Ionicons.glyphMap;

const FEATURES: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'albums-outline',
    title: 'Cartas',
    text: 'Os 78 arcanos com palavras-chave e significados, na posição normal e invertida, leitura por tema, símbolos da imagem e perguntas para refletir. Você também pode ler 2 ou 3 cartas em conjunto.',
  },
  {
    icon: 'grid-outline',
    title: 'Tiragens',
    text: `${SPREADS.length} tiragens, com o desenho das posições e o que cada uma significa.`,
  },
  { icon: 'compass-outline', title: 'Quiz', text: 'Descubra qual tiragem fazer para o seu momento e teste o que você já sabe das cartas.' },
  {
    icon: 'person-circle-outline',
    title: 'Pessoal',
    text: 'Calcule seus Arcanos de Vida, Expressão e Síntese e salve os de quem quiser.',
  },
  { icon: 'book-outline', title: 'Guia', text: 'Como marcar o tempo com as cartas e respostas para quem está começando.' },
];

export default function AboutScreen() {
  const version = Constants.expoConfig?.version ?? '';
  const { privacyOptions } = useAds();
  const [notify, setNotify] = useState<boolean | null>(null);

  useEffect(() => {
    if (IS_PLAY) return;
    isUpdateNotificationsEnabled().then(setNotify).catch(() => setNotify(false));
  }, []);

  const open = (url: string) => Linking.openURL(url).catch(() => {});

  const onToggle = async (next: boolean) => {
    if (next) {
      const result = await enableUpdateNotifications().catch(() => 'denied' as const);
      if (result === 'denied') {
        setNotify(false);
        Alert.alert(
          'Notificações desativadas',
          'Para receber o aviso de versão nova, permita as notificações do Arcana Pocket nas configurações do celular.',
          [
            { text: 'Agora não', style: 'cancel' },
            { text: 'Abrir configurações', onPress: () => Linking.openSettings().catch(() => {}) },
          ]
        );
        return;
      }
    } else {
      await disableUpdateNotifications().catch(() => {});
    }
    setNotify(next);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.glyph}>✦</Text>
        <Text style={styles.name}>Arcana Pocket</Text>
        <View style={styles.pill}>
          <Text style={styles.pillText}>Versão {version}</Text>
        </View>
        <Text style={styles.tagline}>Estude tarot, carta por carta.</Text>
      </View>

      <Text style={styles.heading}>Sobre o app</Text>
      <View style={styles.card}>
        <Text style={styles.body}>
          O Arcana Pocket é um guia de bolso para quem está aprendendo tarot. Ele reúne o significado de cada carta,
          na posição normal e invertida, os tipos de tiragem e um questionário para escolher qual usar.
        </Text>
        <Text style={[styles.body, { marginTop: 10 }]}>
          A tiragem em si é feita com as suas cartas físicas: o app é a consulta que você abre na hora de ler.
        </Text>
      </View>

      <Text style={styles.heading}>O que você encontra</Text>
      <View style={styles.card}>
        {FEATURES.map((f, i) => (
          <View key={f.title} style={[styles.feature, i > 0 && styles.featureBorder]}>
            <Ionicons name={f.icon} size={22} color={colors.saffron} style={{ marginTop: 2 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.featureTitle}>{f.title}</Text>
              <Text style={styles.featureText}>{f.text}</Text>
            </View>
          </View>
        ))}
      </View>

      {!IS_PLAY && (
      <>
      <Text style={styles.heading}>Atualizações</Text>
      <View style={styles.card}>
        <View style={styles.switchRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.featureTitle}>Avisar sobre novas versões</Text>
            <Text style={styles.featureText}>
              Receba uma notificação quando existir uma versão mais nova no GitHub. A verificação roda em segundo plano,
              então o aviso pode levar algumas horas para chegar.
            </Text>
          </View>
          <Switch
            value={!!notify}
            disabled={notify === null}
            onValueChange={onToggle}
            trackColor={{ false: colors.border, true: colors.saffron }}
            thumbColor={colors.text}
            accessibilityLabel="Avisar sobre novas versões"
          />
        </View>
      </View>
      </>
      )}

      <Text style={styles.heading}>Desenvolvimento</Text>
      <View style={styles.card}>
        <Text style={styles.body}>
          Feito de forma independente por {DEVELOPER}, com React Native, Expo e TypeScript.
          {IS_PLAY ? '' : ' As versões são publicadas no GitHub.'}
        </Text>
        <Text style={[styles.body, { marginTop: 10 }]}>
          O código é aberto e está sob a licença GPL-3.0: você pode estudar, modificar e compartilhar, mantendo a mesma
          licença.
        </Text>
        <LinkRow icon="logo-github" label="Código-fonte e licença" onPress={() => open(LICENSE_URL)} />
        {!IS_PLAY && (
          <LinkRow icon="cloud-download-outline" label="Versões publicadas" onPress={() => open(RELEASES_URL)} />
        )}
        <LinkRow icon="person-outline" label="Perfil do desenvolvedor" onPress={() => open(PROFILE_URL)} />
        <LinkRow icon="folder-open-outline" label="Repositório" onPress={() => open(REPO_URL)} />
      </View>

      <Text style={styles.heading}>Privacidade</Text>
      <View style={styles.card}>
        <Text style={styles.body}>
          O que você salva no app fica só no seu aparelho.
          {IS_PLAY ? ' Os anúncios são do Google AdMob, que coleta dados próprios para exibi-los.' : ' Esta versão não tem anúncios.'}
        </Text>
        <LinkRow icon="document-text-outline" label="Política de privacidade" onPress={() => open(PRIVACY_URL)} />
        {privacyOptions && (
          <LinkRow
            icon="shield-checkmark-outline"
            label="Privacidade e anúncios"
            onPress={() => {
              openPrivacyOptions().catch(() => Alert.alert('Não foi possível abrir', 'Confira a internet e tente de novo.'));
            }}
          />
        )}
      </View>

      <Text style={styles.heading}>Créditos</Text>
      <View style={styles.card}>
        <Text style={styles.body}>
          Imagens das cartas: baralho Rider-Waite-Smith, ilustrado por Pamela Colman Smith em 1909, obra em domínio
          público.
        </Text>
        <Text style={[styles.body, { marginTop: 10 }]}>
          Os textos de interpretação foram escritos para o app, a partir da leitura tradicional do tarot.
        </Text>
      </View>

      <Text style={styles.disclaimer}>
        O tarot aqui é apresentado como ferramenta de estudo e autoconhecimento. As leituras não substituem
        orientação médica, jurídica, financeira ou psicológica.
      </Text>
    </ScrollView>
  );
}

function LinkRow({ icon, label, onPress }: { icon: IconName; label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.link, pressed && { opacity: 0.6 }]}
    >
      <Ionicons name={icon} size={20} color={colors.rose} />
      <Text style={styles.linkText}>{label}</Text>
      <Ionicons name="open-outline" size={16} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, paddingBottom: 40 },
  hero: { alignItems: 'center', paddingVertical: 20 },
  glyph: { color: colors.saffron, fontSize: 34 },
  name: { color: colors.text, fontSize: 28, fontWeight: '700', marginTop: 6 },
  pill: { marginTop: 10, borderWidth: 1, borderColor: colors.saffron, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 5 },
  pillText: { color: colors.saffron, fontSize: 13, fontWeight: '600' },
  tagline: { color: colors.muted, fontSize: 14, marginTop: 12 },
  heading: { color: colors.rose, fontSize: 12, fontWeight: '700', letterSpacing: 1.2, textTransform: 'uppercase', marginTop: 22, marginBottom: 8 },
  card: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: 16 },
  body: { color: colors.text, fontSize: 15, lineHeight: 23 },
  feature: { flexDirection: 'row', gap: 14, paddingVertical: 12 },
  featureBorder: { borderTopWidth: 1, borderTopColor: colors.border },
  featureTitle: { color: colors.text, fontSize: 15.5, fontWeight: '600' },
  featureText: { color: colors.muted, fontSize: 14, lineHeight: 21, marginTop: 3 },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  link: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, borderTopWidth: 1, borderTopColor: colors.border, marginTop: 6 },
  linkText: { flex: 1, color: colors.text, fontSize: 15 },
  disclaimer: { color: colors.muted, fontSize: 12.5, lineHeight: 19, textAlign: 'center', marginTop: 26, paddingHorizontal: 8 },
});
