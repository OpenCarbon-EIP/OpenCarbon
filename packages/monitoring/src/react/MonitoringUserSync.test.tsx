// @vitest-environment jsdom
import { renderHook } from '@testing-library/react';
import type { AuthContextValue } from '@opencarbon/api/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { registerReporter } from '../facade';
import { useMonitoringUserSync } from './MonitoringUserSync';

const session = vi.hoisted(() => ({ current: { status: 'loading', user: null } as Partial<AuthContextValue> }));

vi.mock('@opencarbon/api/react', () => ({ useAuthContext: () => session.current }));

const user = { id: 'u1', email: 'jane@exemple.fr', role: 'CONSULTANT' } as const;

describe('useMonitoringUserSync', () => {
  afterEach(() => registerReporter(null));

  it('transmet l’identifiant seul une fois connecté, puis null à la déconnexion', () => {
    const setUser = vi.fn();
    registerReporter({ captureError: vi.fn(), addBreadcrumb: vi.fn(), setUser, log: vi.fn() });

    session.current = { status: 'loading', user: null };
    const { rerender } = renderHook(() => useMonitoringUserSync());
    expect(setUser).toHaveBeenLastCalledWith(null);

    session.current = { status: 'authenticated', user };
    rerender();
    expect(setUser).toHaveBeenLastCalledWith('u1');

    session.current = { status: 'guest', user: null };
    rerender();
    expect(setUser).toHaveBeenLastCalledWith(null);
    expect(JSON.stringify(setUser.mock.calls)).not.toContain('jane@exemple.fr');
  });
});
