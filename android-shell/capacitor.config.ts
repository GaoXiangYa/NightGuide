import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.gaoxiang.nightguide',
  appName: '夜班速查',
  webDir: '../dist/build/h5',
  bundledWebRuntime: false,
  android: {
    allowMixedContent: false,
    backgroundColor: '#070C14',
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
