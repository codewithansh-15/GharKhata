import type { CapacitorConfig } from "@capacitor/cli";

const serverUrl = process.env.CAPACITOR_SERVER_URL?.trim();

const config: CapacitorConfig = {
  appId: "in.gharkhata.app",
  appName: "GharKhata",
  webDir: "mobile-shell",
  backgroundColor: "#FAF5FF",
  ...(serverUrl
    ? {
        server: {
          url: serverUrl,
          cleartext: serverUrl.startsWith("http://"),
          androidScheme: serverUrl.startsWith("http://") ? "http" : "https",
        },
      }
    : {
        server: {
          androidScheme: "https",
        },
      }),
  android: {
    allowMixedContent: true,
    backgroundColor: "#FAF5FF",
  },
  ios: {
    contentInset: "automatic",
    backgroundColor: "#FAF5FF",
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      launchShowDuration: 1200,
      backgroundColor: "#FAF5FF",
      showSpinner: false,
    },
    StatusBar: {
      overlaysWebView: false,
      style: "DARK",
      backgroundColor: "#4F46E5",
    },
  },
};

export default config;
