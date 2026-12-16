import { afterEach, describe, expect, it, vi } from 'vitest';
import { addBreadcrumb, log, registerReporter, reportError, setMonitoringUser } from './facade';
import type { MonitoringReporter } from './types';

const fakeReporter = () => ({
  captureError: vi.fn<MonitoringReporter['captureError']>(),
  addBreadcrumb: vi.fn<MonitoringReporter['addBreadcrumb']>(),
  setUser: vi.fn<MonitoringReporter['setUser']>(),
  log: vi.fn<MonitoringReporter['log']>(),
});

describe('façade de suivi d’erreurs', () => {
  afterEach(() => registerReporter(null));

  it('ne fait rien sans reporter enregistré', () => {
    expect(() => {
      reportError(new Error('boom'));
      addBreadcrumb({ category: 'network', message: 'hors ligne' });
      setMonitoringUser('u1');
      log('info', 'Offre publiée', { offerId: 'o1' });
    }).not.toThrow();
  });

  it('délègue au reporter enregistré', () => {
    const reporter = fakeReporter();
    registerReporter(reporter);
    const error = new Error('boom');

    reportError(error, { tags: { feature: 'offers' } });
    addBreadcrumb({ category: 'network', message: 'hors ligne' });
    setMonitoringUser('u1');
    setMonitoringUser(null);

    expect(reporter.captureError).toHaveBeenCalledWith(error, { tags: { feature: 'offers' } });
    expect(reporter.addBreadcrumb).toHaveBeenCalledWith({ category: 'network', message: 'hors ligne' });
    expect(reporter.setUser).toHaveBeenNthCalledWith(1, 'u1');
    expect(reporter.setUser).toHaveBeenNthCalledWith(2, null);
  });

  it('délègue les logs au reporter avec leur niveau et leurs attributs', () => {
    const reporter = fakeReporter();
    registerReporter(reporter);

    log('warn', 'Chargement lent', { route: '/offers', durationMs: 3500, cached: false });
    log('debug', 'Sans attributs');

    expect(reporter.log).toHaveBeenNthCalledWith(1, 'warn', 'Chargement lent', {
      route: '/offers',
      durationMs: 3500,
      cached: false,
    });
    expect(reporter.log).toHaveBeenNthCalledWith(2, 'debug', 'Sans attributs', undefined);
  });

  it('cesse de déléguer une fois le reporter retiré', () => {
    const reporter = fakeReporter();
    registerReporter(reporter);
    registerReporter(null);

    reportError(new Error('boom'));
    expect(reporter.captureError).not.toHaveBeenCalled();
  });

  it('n’échoue jamais si le reporter lève une exception', () => {
    const reporter = fakeReporter();
    reporter.captureError.mockImplementation(() => {
      throw new Error('SDK en panne');
    });
    registerReporter(reporter);

    expect(() => reportError(new Error('boom'))).not.toThrow();
  });

  it('n’échoue jamais si le reporter plante sur un log', () => {
    const reporter = fakeReporter();
    reporter.log.mockImplementation(() => {
      throw new Error('SDK en panne');
    });
    registerReporter(reporter);

    expect(() => log('error', 'Échec de synchronisation')).not.toThrow();
  });
});
