import {
  AppError,
  AuthFailure,
  NetworkFailure,
  NotFoundFailure,
  UnauthorizedFailure,
  ValidationFailure,
} from '@opencarbon/api';

// Classes attendues même sans status : `AuthFailure` est levée sans status quand le refresh échoue
// (http-client.ts), `ValidationFailure` peut venir d'une validation locale.
const EXPECTED_FAILURES = [ValidationFailure, AuthFailure, UnauthorizedFailure, NotFoundFailure, NetworkFailure];

/** Réseau coupé : on ne la remonte pas comme erreur, mais elle mérite un fil d'Ariane. */
export const isNetworkFailure = (error: unknown): error is NetworkFailure => error instanceof NetworkFailure;

const isClientHttpError = (error: AppError): boolean =>
  error.status !== undefined && error.status >= 400 && error.status < 500;

/**
 * Décide si une erreur doit être envoyée au suivi d'erreurs.
 *
 * Non remontées, car attendues et déjà gérées à l'écran (les envoyer noierait les vrais bugs) :
 * - toute `AppError` portant un status 4xx : `ValidationFailure`, `AuthFailure`, `UnauthorizedFailure`,
 *   `NotFoundFailure`, mais aussi un 409 (« Email already in use ») ou un 429 ;
 * - ces quatre classes même sans status (refresh de session échoué, validation locale) ;
 * - `NetworkFailure` (réseau coupé) : fil d'Ariane seulement.
 *
 * Remontées : `ServerFailure` (5xx), `EnvironmentFailure` (config manquante), toute autre `AppError` sans status,
 * erreurs Zod (le contrat avec le backend a changé) et toute erreur inconnue (bug JS, valeur non-Error levée).
 */
export const shouldReport = (error: unknown): boolean => {
  if (EXPECTED_FAILURES.some((ExpectedFailure) => error instanceof ExpectedFailure)) return false;
  if (error instanceof AppError) return !isClientHttpError(error);
  return true;
};
