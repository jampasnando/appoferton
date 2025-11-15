import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.sistembo.oferton',
  appName: 'oferton',
  webDir: 'www',
  plugins: {
    Media: {
      androidGalleryMode: true
    },
    SplashScreen: {
      launchShowDuration: 0, // Disable auto-hide
      launchAutoHide: false,
      backgroundColor: "#ffdd00",
      androidSplashResourceName: "splash",
      splashFullScreen: true,
      splashImmersive: true,
    },
  }
};

export default config;
