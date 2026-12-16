import type {
  ErrorContext,
  MonitoringBreadcrumb,
  MonitoringLogAttributes,
  MonitoringLogLevel,
  MonitoringReporter,
} from './types';

// Façade appelée par le code applicatif. Elle délègue au reporter enregistré par l'adaptateur
// (`initMonitoring` de `@opencarbon/monitoring/expo`) ; sans reporter, chaque appel est un no-op.
// Le suivi d'erreurs ne doit jamais faire planter l'app : une exception du reporter est avalée.

let reporter: MonitoringReporter | null = null;

/** Branche (ou débranche avec `null`) l'adaptateur qui envoie réellement les données. */
export const registerReporter = (next: MonitoringReporter | null): void => {
  reporter = next;
};

const safely = (call: (current: MonitoringReporter) => void): void => {
  if (!reporter) return;
  try {
    call(reporter);
  } catch {
    // Volontairement silencieux : une panne du suivi d'erreurs ne doit pas devenir un bug de l'app.
  }
};

/** Signale une erreur. Le tri (ce qui remonte ou non) est fait par l'adaptateur via `shouldReport`. */
export const reportError = (error: unknown, context?: ErrorContext): void => {
  safely((current) => current.captureError(error, context));
};

export const addBreadcrumb = (breadcrumb: MonitoringBreadcrumb): void => {
  safely((current) => current.addBreadcrumb(breadcrumb));
};

/** Identifiant technique de l'utilisateur connecté, `null` à la déconnexion. Jamais l'email. */
export const setMonitoringUser = (id: string | null): void => {
  safely((current) => current.setUser(id));
};

/**
 * Envoie un log structuré au suivi d'erreurs : seule porte d'entrée des logs (pas de capture de `console.*`).
 * Les attributs sont des valeurs simples (`string | number | boolean`) et ne contiennent aucune donnée personnelle ;
 * le filtre RGPD (`scrubLog`) passe malgré tout sur le message et les attributs avant envoi.
 *
 * @example log('info', 'Offre publiée', { offerId: offer.id, durationMs: 1200 });
 */
export const log = (level: MonitoringLogLevel, message: string, attributes?: MonitoringLogAttributes): void => {
  safely((current) => current.log(level, message, attributes));
};
