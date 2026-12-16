import * as Sentry from '@sentry/react-native';
import { isRunningInExpoGo } from 'expo';
import { registerReporter } from '../facade';
import { commonSdkOptions, defaultTracesSampleRate } from '../options';
import { scrubBreadcrumb, scrubEvent, scrubLog } from '../scrub';
import { shouldReport } from '../should-report';
import type { MonitoringOptions, MonitoringReporter } from '../types';

export interface ExpoMonitoringOptions extends MonitoringOptions {
  /**
   * URL vers lesquelles partent les en-têtes de traçage `sentry-trace` / `baggage` : l'URL de l'API, et elle seule.
   * Vide par défaut : aucune requête n'est tracée vers un tiers.
   */
  tracePropagationTargets?: (string | RegExp)[];
}

// Instanciée une fois au chargement du module ; `withMonitoring` y enregistre le conteneur de navigation d'expo-router.
// Time To Initial Display et frames natives indisponibles dans Expo Go.
const navigationIntegration = Sentry.reactNavigationIntegration({
  enableTimeToInitialDisplay: !isRunningInExpoGo(),
});

let enabled = false;

/** Vrai seulement si `initMonitoring` a reçu un DSN et initialisé le SDK. */
export const isMonitoringEnabled = (): boolean => enabled;

/** Relie un conteneur de navigation à Sentry (transactions nommées par route). Sans effet si le suivi est inactif. */
export const registerNavigationContainer = (navigationRef: unknown): void => {
  if (enabled) navigationIntegration.registerNavigationContainer(navigationRef);
};

const sentryReporter: MonitoringReporter = {
  captureError: (error, context) => {
    Sentry.captureException(error, context);
  },
  addBreadcrumb: (breadcrumb) => {
    Sentry.addBreadcrumb(breadcrumb);
  },
  setUser: (id) => {
    Sentry.setUser(id === null ? null : { id });
  },
  log: (level, message, attributes) => {
    Sentry.logger[level](message, attributes);
  },
};

/**
 * Initialise le suivi d'erreurs, une fois, au niveau module du layout racine.
 * Sans DSN : ne fait rien (la façade reste un no-op), l'app fonctionne normalement.
 */
export const initMonitoring = (options: ExpoMonitoringOptions): void => {
  if (enabled) return;
  if (!options.dsn) {
    registerReporter(null);
    return;
  }

  Sentry.init({
    dsn: options.dsn,
    environment: options.environment,
    release: options.release,
    dist: options.dist,
    debug: options.debug ?? false,
    // RGPD : sendDefaultPii false, pas de replay. Ni profiling ni widget de feedback ne sont ajoutés.
    ...commonSdkOptions,
    tracesSampleRate: options.tracesSampleRate ?? defaultTracesSampleRate(options.environment),
    tracePropagationTargets: options.tracePropagationTargets ?? [],
    integrations: [navigationIntegration],
    enableNativeFramesTracking: !isRunningInExpoGo(),
    enableLogs: true,
    // Logs JS seulement : ils passent tous par `beforeSendLog`, donc par le filtre RGPD.
    logsOrigin: 'js',
    // Tri sur l'erreur d'origine (classes de @opencarbon/api), puis filtre RGPD.
    beforeSend: (event, hint) => (shouldReport(hint.originalException) ? scrubEvent(event) : null),
    beforeSendTransaction: (event) => scrubEvent(event),
    beforeBreadcrumb: (breadcrumb) => scrubBreadcrumb(breadcrumb),
    beforeSendLog: (log) => scrubLog(log),
  });

  registerReporter(sentryReporter);
  enabled = true;
};
