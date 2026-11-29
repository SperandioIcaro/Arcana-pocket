import { registerRootComponent } from 'expo';

// precisa vir antes do App: define a tarefa em segundo plano que verifica novas versões
import './src/services/updateNotifications';
import App from './App';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
