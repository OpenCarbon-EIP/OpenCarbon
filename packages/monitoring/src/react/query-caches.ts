import { MutationCache, QueryCache, type QueryClientConfig } from '@tanstack/react-query';
import { addBreadcrumb, reportError } from '../facade';
import { isNetworkFailure, shouldReport } from '../should-report';

const handleError = (error: unknown, source: 'query' | 'mutation'): void => {
  if (isNetworkFailure(error)) {
    addBreadcrumb({ category: 'network', level: 'warning', message: error.message, data: { source } });
    return;
  }
  if (shouldReport(error)) reportError(error, { tags: { source: `react-query.${source}` } });
};

/**
 * Caches React Query branchés sur le suivi d'erreurs : chaque requête ou mutation en échec (après ses retries)
 * passe par `shouldReport`. À étaler dans la config du `QueryClient` de l'app :
 *
 * `new QueryClient({ ...createMonitoredQueryCaches(), defaultOptions: { ... } })`
 */
export const createMonitoredQueryCaches = (): Required<Pick<QueryClientConfig, 'queryCache' | 'mutationCache'>> => ({
  queryCache: new QueryCache({ onError: (error) => handleError(error, 'query') }),
  mutationCache: new MutationCache({ onError: (error) => handleError(error, 'mutation') }),
});
