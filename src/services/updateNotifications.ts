// Notificação de "nova versão disponível".
// IMPORTANTE: este arquivo precisa ser importado cedo (no index.ts), porque a tarefa em
// segundo plano é definida aqui, no escopo global do módulo.
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import * as TaskManager from 'expo-task-manager';
import * as BackgroundTask from 'expo-background-task';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { IS_PLAY } from '../config';
import { checkForUpdate } from '../utils/updateCheck';

export const UPDATE_TASK = 'arcana-update-check';

const PREF_KEY = 'arcana:notify-updates'; // 'on' | 'off'
const ASKED_KEY = 'arcana:notify-asked'; // a permissão só é pedida sozinha uma vez
const NOTIFIED_KEY = 'arcana:update-notified'; // última versão já avisada por notificação
const DISMISSED_KEY = 'arcana:update-dismissed'; // mesma chave do popup (UpdateNotice)
const CHANNEL_ID = 'atualizacoes';
const CHECK_EVERY_MINUTES = 360; // mínimo de 6 h entre verificações (o Android decide o horário exato)

// como mostrar uma notificação que chega com o app aberto
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

async function ensureChannel() {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
    name: 'Novas versões',
    description: 'Avisos de que existe uma versão nova do Arcana Pocket',
    importance: Notifications.AndroidImportance.DEFAULT,
  });
}

// Compara com a última Release do GitHub e, se houver versão mais nova, avisa uma única vez.
export async function notifyIfUpdateAvailable() {
  if (IS_PLAY) return; // na loja, quem avisa e atualiza é a Play Store
  if ((await AsyncStorage.getItem(PREF_KEY)) === 'off') return;
  const perm = await Notifications.getPermissionsAsync();
  if (!perm.granted) return;

  const current = Constants.expoConfig?.version;
  if (!current) return;
  const info = await checkForUpdate(current);
  if (!info) return;

  const [notified, dismissed] = await Promise.all([
    AsyncStorage.getItem(NOTIFIED_KEY),
    AsyncStorage.getItem(DISMISSED_KEY),
  ]);
  if (notified === info.version || dismissed === info.version) return;

  await ensureChannel();
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Nova versão do Arcana Pocket',
      body: `A versão ${info.version} está disponível. Abra o app para atualizar.`,
      data: { version: info.version },
      color: '#E9B44C',
    },
    trigger: { channelId: CHANNEL_ID },
  });
  await AsyncStorage.setItem(NOTIFIED_KEY, info.version);
}

TaskManager.defineTask(UPDATE_TASK, async () => {
  try {
    await notifyIfUpdateAvailable();
    return BackgroundTask.BackgroundTaskResult.Success;
  } catch {
    return BackgroundTask.BackgroundTaskResult.Failed;
  }
});

// No Android 13+ o aviso de permissão só aparece depois que existe um canal criado.
async function requestPermission(): Promise<boolean> {
  await ensureChannel();
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  return (await Notifications.requestPermissionsAsync()).granted;
}

async function registerUpdateTask() {
  await BackgroundTask.registerTaskAsync(UPDATE_TASK, { minimumInterval: CHECK_EVERY_MINUTES });
}

async function unregisterUpdateTask() {
  if (await TaskManager.isTaskRegisteredAsync(UPDATE_TASK)) {
    await BackgroundTask.unregisterTaskAsync(UPDATE_TASK);
  }
}

export async function enableUpdateNotifications(): Promise<'granted' | 'denied'> {
  if (!(await requestPermission())) return 'denied';
  await AsyncStorage.setItem(PREF_KEY, 'on');
  await registerUpdateTask();
  return 'granted';
}

export async function disableUpdateNotifications() {
  await AsyncStorage.setItem(PREF_KEY, 'off');
  await unregisterUpdateTask();
}

export async function isUpdateNotificationsEnabled(): Promise<boolean> {
  if ((await AsyncStorage.getItem(PREF_KEY)) !== 'on') return false;
  return (await Notifications.getPermissionsAsync()).granted;
}

// Chamado quando o app abre: pede a permissão na primeira vez e garante a tarefa agendada.
export async function setupUpdateNotifications() {
  try {
    // quem trocou o APK do GitHub pela versão da loja ainda tem a tarefa antiga agendada
    if (IS_PLAY) return await unregisterUpdateTask();
    const pref = await AsyncStorage.getItem(PREF_KEY);
    if (pref === 'off') return;
    if (pref === 'on') {
      if ((await Notifications.getPermissionsAsync()).granted) await registerUpdateTask();
      return;
    }
    if (await AsyncStorage.getItem(ASKED_KEY)) return; // já perguntamos; a pessoa pode ativar em "Sobre"
    await AsyncStorage.setItem(ASKED_KEY, '1');
    await enableUpdateNotifications();
  } catch {
    // notificações são um extra: nunca devem atrapalhar o app
  }
}
