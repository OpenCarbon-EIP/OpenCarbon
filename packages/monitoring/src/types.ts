// Types du cœur de suivi d'erreurs. Volontairement sans dépendance à un SDK (Sentry ou autre) :
// les adaptateurs (`./expo`, plus tard `./next`) traduisent ces types vers leur SDK.

/** Noms d'environnement communs au mobile, au web et au backend. */
export type MonitoringEnvironment = 'development' | 'preview' | 'production';

export interface MonitoringOptions {
  /** DSN du projet Sentry. Absent → suivi désactivé (no-op complet). */
  dsn?: string;
  environment: MonitoringEnvironment;
  /** Version de l'app (ex. `opencarbon@1.2.0`), pour relier une erreur à un build. */
  release?: string;
  /** Numéro de build natif, complète `release`. */
  dist?: string;
  /** Part des transactions de performance envoyées (0 à 1). Défaut : voir `defaultTracesSampleRate`. */
  tracesSampleRate?: number;
  /** Logs du SDK dans la console, utile pour vérifier une configuration. */
  debug?: boolean;
}

export type MonitoringLevel = 'fatal' | 'error' | 'warning' | 'info' | 'debug';

/** Contexte optionnel joint à une erreur signalée à la main. Pas de donnée personnelle. */
export interface ErrorContext {
  tags?: Record<string, string>;
  extra?: Record<string, unknown>;
  level?: MonitoringLevel;
  fingerprint?: string[];
}

/** Fil d'Ariane : événement léger qui précède une erreur et aide à la comprendre. */
export interface MonitoringBreadcrumb {
  category?: string;
  message?: string;
  level?: MonitoringLevel;
  type?: string;
  data?: Record<string, unknown>;
}

/** Niveaux de log exposés par la façade. */
export type MonitoringLogLevel = 'debug' | 'info' | 'warn' | 'error';

/**
 * Attributs d'un log : valeurs simples uniquement (`string | number | boolean`), pour rester cherchables dans
 * Sentry. Jamais de donnée personnelle (email, nom, téléphone…) : un identifiant technique suffit.
 */
export type MonitoringLogAttributes = Record<string, string | number | boolean>;

/** Ce qu'un adaptateur doit fournir à la façade. */
export interface MonitoringReporter {
  captureError(error: unknown, context?: ErrorContext): void;
  addBreadcrumb(breadcrumb: MonitoringBreadcrumb): void;
  /** `null` à la déconnexion. Seul l'identifiant technique est transmis, jamais l'email. */
  setUser(id: string | null): void;
  log(level: MonitoringLogLevel, message: string, attributes?: MonitoringLogAttributes): void;
}
