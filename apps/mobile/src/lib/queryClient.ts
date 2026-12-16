import { QueryClient } from '@tanstack/react-query';
import { createMonitoredQueryCaches } from '@opencarbon/monitoring/react';

// Les caches monitorés signalent au suivi d'erreurs les requêtes et mutations en échec (après retry),
// selon les règles de `shouldReport` : aucun écran n'a à le faire lui-même.
export const queryClient = new QueryClient({
  ...createMonitoredQueryCaches(),
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
    },
  },
});
