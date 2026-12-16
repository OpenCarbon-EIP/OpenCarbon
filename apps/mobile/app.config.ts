import type { ExpoConfig } from 'expo/config';

// Config Expo. Le baseUrl de l'API est exposé via `extra`, alimenté par la variable
// d'environnement EXPO_PUBLIC_API_BASE_URL — JAMAIS un fichier .env embarqué comme asset
// (défaut connu de l'ancien POC Flutter).
// Même schéma pour le suivi d'erreurs, facultatif : DSN Sentry (EXPO_PUBLIC_SENTRY_DSN ; sans lui, rien n'est envoyé)
// et environnement (EXPO_PUBLIC_APP_ENV : development | preview | production).
const config: ExpoConfig = {
  name: 'OpenCarbon',
  slug: 'opencarbon',
  scheme: 'opencarbon',
  version: '0.0.0',
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  plugins: ['expo-router', 'expo-secure-store', 'expo-font', 'expo-splash-screen'],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    apiBaseUrl: process.env.EXPO_PUBLIC_API_BASE_URL,
    sentryDsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
    appEnv: process.env.EXPO_PUBLIC_APP_ENV,
  },
};

export default config;
