import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.citrinitas.tarot',
  appName: 'Citrinitas',
  webDir: 'dist',
  backgroundColor: '#0f1a16',
  android: {
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
};

export default config;
