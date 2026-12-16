import type { MonitoringEnvironment } from './types';

export const MONITORING_ENVIRONMENTS: readonly MonitoringEnvironment[] = ['development', 'preview', 'production'];

/** Valide un nom d'environnement lu depuis la config ; toute valeur inconnue retombe sur `development`. */
export const resolveEnvironment = (value: string | undefined): MonitoringEnvironment =>
  MONITORING_ENVIRONMENTS.find((env) => env === value) ?? 'development';

/** Toutes les transactions hors production (development, preview), 10 % en production. */
export const defaultTracesSampleRate = (environment: MonitoringEnvironment): number =>
  environment === 'production' ? 0.1 : 1;

/**
 * Réglages imposés à tous les adaptateurs (règles RGPD, cf. ADR-011) :
 * - `sendDefaultPii: false` : ni IP, ni cookies, ni en-têtes d'utilisateur collectés par le SDK ;
 * - session replay désactivé (taux à 0) : aucun enregistrement d'écran.
 * Le profiling et le widget de feedback ne sont pas activés non plus : les adaptateurs ne doivent pas les ajouter.
 */
export const commonSdkOptions = {
  sendDefaultPii: false,
  replaysSessionSampleRate: 0,
  replaysOnErrorSampleRate: 0,
} as const;
