import { QueryClient } from '@tanstack/react-query';
import { NetworkFailure, ServerFailure, ValidationFailure } from '@opencarbon/api';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { registerReporter } from '../facade';
import type { MonitoringReporter } from '../types';
import { createMonitoredQueryCaches } from './query-caches';

describe('createMonitoredQueryCaches', () => {
  let reporter: { [K in keyof MonitoringReporter]: ReturnType<typeof vi.fn<MonitoringReporter[K]>> };
  let client: QueryClient;

  beforeEach(() => {
    reporter = { captureError: vi.fn(), addBreadcrumb: vi.fn(), setUser: vi.fn(), log: vi.fn() };
    registerReporter(reporter);
    client = new QueryClient({ ...createMonitoredQueryCaches(), defaultOptions: { queries: { retry: false } } });
  });

  afterEach(() => {
    registerReporter(null);
    client.clear();
  });

  const failQuery = (error: unknown) =>
    client.fetchQuery({ queryKey: ['test'], queryFn: () => Promise.reject(error) }).catch(() => undefined);

  it('signale une erreur serveur levée par une requête', async () => {
    const error = new ServerFailure('Erreur serveur', 500);
    await failQuery(error);
    expect(reporter.captureError).toHaveBeenCalledWith(error, { tags: { source: 'react-query.query' } });
  });

  it('signale une erreur serveur levée par une mutation', async () => {
    const error = new ServerFailure('Erreur serveur', 502);
    await client
      .getMutationCache()
      .build(client, { mutationFn: () => Promise.reject(error) })
      .execute(undefined)
      .catch(() => undefined);
    expect(reporter.captureError).toHaveBeenCalledWith(error, { tags: { source: 'react-query.mutation' } });
  });

  it('ne laisse qu’un fil d’Ariane pour une coupure réseau', async () => {
    await failQuery(new NetworkFailure());
    expect(reporter.captureError).not.toHaveBeenCalled();
    expect(reporter.addBreadcrumb).toHaveBeenCalledWith({
      category: 'network',
      level: 'warning',
      message: 'Impossible de joindre le serveur',
      data: { source: 'query' },
    });
  });

  it('ignore une erreur attendue', async () => {
    await failQuery(new ValidationFailure(['email invalide'], undefined, 400));
    expect(reporter.captureError).not.toHaveBeenCalled();
    expect(reporter.addBreadcrumb).not.toHaveBeenCalled();
  });
});
