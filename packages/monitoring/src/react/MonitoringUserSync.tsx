import { useEffect } from 'react';
import { useAuthContext } from '@opencarbon/api/react';
import { setMonitoringUser } from '../facade';

/**
 * Synchronise l'utilisateur du suivi d'erreurs avec la session : son identifiant technique une fois connecté,
 * `null` sinon. Jamais l'email. Lit la session de l'`AuthProvider` (pas `useMe`, qui déclencherait un appel
 * `/users/me` de plus) : à appeler sous l'`AuthProvider`.
 */
export const useMonitoringUserSync = (): void => {
  const { status, user } = useAuthContext();
  const id = status === 'authenticated' ? (user?.id ?? null) : null;

  useEffect(() => {
    setMonitoringUser(id);
  }, [id]);
};

/** Variante composant de `useMonitoringUserSync`, à placer une fois dans l'arbre, sous l'`AuthProvider`. */
export const MonitoringUserSync = (): null => {
  useMonitoringUserSync();
  return null;
};
