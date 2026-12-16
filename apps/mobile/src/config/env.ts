import Constants from 'expo-constants';
import { EnvironmentFailure } from '@opencarbon/api';
import { resolveEnvironment } from '@opencarbon/monitoring';

// Lit apiBaseUrl depuis app.config.ts (extra), lui-même alimenté par EXPO_PUBLIC_API_BASE_URL.
// Validé au démarrage : on échoue vite et clairement plutôt que sur un fetch mystérieux.
const apiBaseUrl = (Constants.expoConfig?.extra?.apiBaseUrl ?? process.env.EXPO_PUBLIC_API_BASE_URL) as
  string | undefined;

if (!apiBaseUrl) {
  throw new EnvironmentFailure(
    'EXPO_PUBLIC_API_BASE_URL est manquant. Copiez apps/mobile/.env.example en .env et renseignez-le.',
  );
}

// DSN Sentry, facultatif : absent ou vide, le suivi d'erreurs reste désactivé (pas d'échec au démarrage).
const sentryDsn =
  ((Constants.expoConfig?.extra?.sentryDsn ?? process.env.EXPO_PUBLIC_SENTRY_DSN) as string | undefined) || undefined;

// Environnement du suivi d'erreurs. Sans EXPO_PUBLIC_APP_ENV : development en dev, production pour un build release.
const appEnv = resolveEnvironment(
  ((Constants.expoConfig?.extra?.appEnv ?? process.env.EXPO_PUBLIC_APP_ENV) as string | undefined) ||
    (__DEV__ ? 'development' : 'production'),
);

export const env = {
  apiBaseUrl,
  sentryDsn,
  appEnv,
  appVersion: Constants.expoConfig?.version,
} as const;
