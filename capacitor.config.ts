import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.autobook.employee",
  appName: "AutoBook Employee",
  webDir: "dist",

  server: {
    androidScheme: "http",
    cleartext: true,
  },

  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      launchFadeOutDuration: 300,
      backgroundColor: "#FFFFFF",
      showSpinner: false,
    },
  },
};

export default config;