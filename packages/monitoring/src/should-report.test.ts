import {
  AppError,
  AuthFailure,
  EnvironmentFailure,
  NetworkFailure,
  NotFoundFailure,
  ServerFailure,
  UnauthorizedFailure,
  ValidationFailure,
} from '@opencarbon/api';
import { z } from 'zod';
import { describe, expect, it } from 'vitest';
import { isNetworkFailure, shouldReport } from './should-report';

const zodError = (): unknown => {
  const result = z.object({ id: z.string() }).safeParse({ id: 42 });
  if (result.success) throw new Error('le schéma aurait dû échouer');
  return result.error;
};

describe('shouldReport', () => {
  it.each([
    ['ServerFailure', new ServerFailure('Erreur serveur', 500)],
    ['EnvironmentFailure', new EnvironmentFailure('EXPO_PUBLIC_API_BASE_URL manquant')],
    ['ZodError', zodError()],
    ['ServerFailure 503', new ServerFailure('Service indisponible', 503)],
    ['AppError sans status', new AppError('État incohérent')],
    ['Error inconnue', new TypeError('undefined is not a function')],
    ['valeur non-Error levée', 'boom'],
  ])('remonte %s', (_label, error) => {
    expect(shouldReport(error)).toBe(true);
  });

  it.each([
    ['ValidationFailure', new ValidationFailure(['email invalide'], undefined, 400)],
    ['AuthFailure', new AuthFailure('Session expirée', 401)],
    ['UnauthorizedFailure', new UnauthorizedFailure('Accès refusé', 403)],
    ['NotFoundFailure', new NotFoundFailure('Introuvable', 404)],
    ['NetworkFailure', new NetworkFailure()],
    ['ValidationFailure sans status (validation locale)', new ValidationFailure(['champ requis'])],
    ['AuthFailure sans status (refresh échoué)', new AuthFailure('Session expirée, veuillez vous reconnecter')],
    ['AppError 409 (ConflictException du backend)', new AppError('Email already in use', 409)],
    ['AppError 429', new AppError('Trop de requêtes', 429)],
  ])('ne remonte pas %s', (_label, error) => {
    expect(shouldReport(error)).toBe(false);
  });
});

describe('isNetworkFailure', () => {
  it('reconnaît uniquement NetworkFailure', () => {
    expect(isNetworkFailure(new NetworkFailure())).toBe(true);
    expect(isNetworkFailure(new ServerFailure('Erreur serveur', 502))).toBe(false);
    expect(isNetworkFailure(new Error('réseau'))).toBe(false);
  });
});
