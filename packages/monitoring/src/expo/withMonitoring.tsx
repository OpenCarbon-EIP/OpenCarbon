import { useEffect, type ComponentType } from 'react';
import * as Sentry from '@sentry/react-native';
import { useNavigationContainerRef } from 'expo-router';
import { registerNavigationContainer } from './init';

/** Props reçues par l'écran de secours fourni par l'app. */
export interface MonitoringFallbackProps {
  error: unknown;
  /** Remonte l'arbre sous la frontière d'erreur pour retenter un rendu. */
  resetError: () => void;
}

export interface WithMonitoringOptions {
  fallback: ComponentType<MonitoringFallbackProps>;
}

/** Relie le conteneur de navigation d'expo-router à Sentry : transactions de navigation nommées par route. */
const useNavigationTracking = (): void => {
  const navigationRef = useNavigationContainerRef();
  useEffect(() => {
    if (navigationRef) registerNavigationContainer(navigationRef);
  }, [navigationRef]);
};

/**
 * Enveloppe le layout racine : `Sentry.wrap` (instrumentation du démarrage et des touches), frontière d'erreur avec
 * l'écran de secours de l'app, suivi de la navigation. Fonctionne aussi sans DSN : l'écran de secours s'affiche,
 * rien n'est envoyé.
 */
export const withMonitoring = <P extends Record<string, unknown>>(
  Component: ComponentType<P>,
  { fallback: Fallback }: WithMonitoringOptions,
): ComponentType<P> => {
  const Monitored = (props: P) => {
    useNavigationTracking();
    return (
      <Sentry.ErrorBoundary fallback={({ error, resetError }) => <Fallback error={error} resetError={resetError} />}>
        <Component {...props} />
      </Sentry.ErrorBoundary>
    );
  };
  Monitored.displayName = `withMonitoring(${Component.displayName ?? Component.name ?? 'Component'})`;
  return Sentry.wrap(Monitored);
};
