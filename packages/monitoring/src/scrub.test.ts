import { describe, expect, it } from 'vitest';
import {
  EMAIL_PLACEHOLDER,
  FILTERED,
  isSensitiveKey,
  scrubBreadcrumb,
  scrubEvent,
  scrubLog,
  scrubString,
} from './scrub';

describe('isSensitiveKey', () => {
  it.each([
    'password',
    'PASSWORD',
    'motDePasse',
    'mot_de_passe',
    'token',
    'accessToken',
    'refresh_token',
    'Authorization',
    'cookie',
    'Set-Cookie',
    'clientSecret',
    'x-api-key',
  ])('considère %s comme sensible', (key) => {
    expect(isSensitiveKey(key)).toBe(true);
  });

  it.each(['id', 'role', 'status', 'company_name'])('laisse passer %s', (key) => {
    expect(isSensitiveKey(key)).toBe(false);
  });
});

describe('scrubString', () => {
  it('retire les emails, en clair comme encodés dans une URL', () => {
    expect(scrubString('Utilisateur jane.doe+test@exemple.fr introuvable')).toBe(
      `Utilisateur ${EMAIL_PLACEHOLDER} introuvable`,
    );
    expect(scrubString('/users?email=jane%40exemple.fr')).toBe(`/users?email=${EMAIL_PLACEHOLDER}`);
  });

  it('masque les paramètres sensibles de la query string et garde les autres', () => {
    expect(scrubString('https://api.test/auth/reset?token=abc123&lang=fr&Access_Token=xyz#top')).toBe(
      `https://api.test/auth/reset?token=${FILTERED}&lang=fr&Access_Token=${FILTERED}#top`,
    );
  });
});

describe('scrubEvent', () => {
  it('retire les emails du message, des exceptions, des extra, des tags et des breadcrumbs', () => {
    const event = scrubEvent({
      message: 'Échec pour bob@exemple.com',
      exception: { values: [{ type: 'Error', value: 'Compte bob@exemple.com verrouillé' }] },
      extra: { contact: 'bob@exemple.com' },
      tags: { owner: 'bob@exemple.com' },
      breadcrumbs: [{ message: 'login bob@exemple.com', data: { email: 'bob@exemple.com' } }],
    });

    expect(JSON.stringify(event)).not.toContain('bob@exemple.com');
    expect(event.message).toBe(`Échec pour ${EMAIL_PLACEHOLDER}`);
    expect(event.exception?.values?.[0]).toEqual({ type: 'Error', value: `Compte ${EMAIL_PLACEHOLDER} verrouillé` });
  });

  it('masque les clés sensibles quelle que soit la casse, y compris dans des objets imbriqués', () => {
    const event = scrubEvent({
      extra: {
        form: { email: 'a@b.fr', Password: 'hunter2', credentials: { motDePasse: 'x' } },
        session: [{ accessToken: 'aaa', refreshToken: 'bbb', role: 'COMPANY' }],
      },
      contexts: { auth: { AUTHORIZATION: 'Bearer aaa', clientSecret: 's3cr3t' } },
    });

    expect(event.extra).toEqual({
      form: { email: EMAIL_PLACEHOLDER, Password: FILTERED, credentials: FILTERED },
      session: [{ accessToken: FILTERED, refreshToken: FILTERED, role: 'COMPANY' }],
    });
    expect(event.contexts).toEqual({ auth: { AUTHORIZATION: FILTERED, clientSecret: FILTERED } });
  });

  it('retire le corps et les cookies de la requête, les en-têtes Authorization/Cookie, et nettoie l’URL', () => {
    const event = scrubEvent({
      request: {
        url: 'https://api.test/auth/login/email?redirect=/home&token=abc',
        data: { email: 'a@b.fr', password: 'hunter2' },
        cookies: { refresh_token: 'rrr' },
        query_string: 'redirect=/home&refresh_token=rrr',
        headers: { Authorization: 'Bearer aaa', Cookie: 'refresh_token=rrr', Accept: 'application/json' },
      },
    });

    expect(event.request).toEqual({
      url: `https://api.test/auth/login/email?redirect=/home&token=${FILTERED}`,
      query_string: `redirect=/home&refresh_token=${FILTERED}`,
      headers: { Accept: 'application/json' },
    });
  });

  it('nettoie aussi une query string fournie en paires clé/valeur', () => {
    const event = scrubEvent({
      request: {
        query_string: [
          ['token', 'abc'],
          ['lang', 'fr'],
        ],
      },
    });
    expect(event.request?.query_string).toEqual([
      ['token', FILTERED],
      ['lang', 'fr'],
    ]);
  });

  it('réduit l’utilisateur à son identifiant et supprime son adresse IP', () => {
    const event = scrubEvent({
      user: { id: 'u1', ip_address: '192.168.1.12', email: 'a@b.fr', username: 'jane' } as {
        id: string;
        ip_address: string;
      },
    });
    expect(event.user).toEqual({ id: 'u1' });
  });

  it('supprime l’utilisateur s’il n’a pas d’identifiant', () => {
    const event = scrubEvent({ user: { ip_address: '192.168.1.12' } });
    expect(event).not.toHaveProperty('user');
  });

  it('conserve les champs non concernés et ne modifie pas l’événement d’origine', () => {
    const original = { message: 'a@b.fr', level: 'error', extra: { password: 'x' } };
    const event = scrubEvent(original);

    expect(event.level).toBe('error');
    expect(original).toEqual({ message: 'a@b.fr', level: 'error', extra: { password: 'x' } });
  });

  it('résiste aux références circulaires', () => {
    const loop: Record<string, unknown> = { name: 'boucle' };
    loop.self = loop;
    expect(scrubEvent({ extra: { loop } }).extra).toEqual({ loop: { name: 'boucle', self: FILTERED } });
  });
});

describe('scrubBreadcrumb', () => {
  it('nettoie l’URL et les données d’un fil d’Ariane HTTP', () => {
    const breadcrumb = scrubBreadcrumb({
      category: 'fetch',
      type: 'http',
      data: { url: 'https://api.test/users?email=a@b.fr&token=abc', method: 'GET', status_code: 500 },
    });

    expect(breadcrumb).toEqual({
      category: 'fetch',
      type: 'http',
      data: {
        url: `https://api.test/users?email=${EMAIL_PLACEHOLDER}&token=${FILTERED}`,
        method: 'GET',
        status_code: 500,
      },
    });
  });

  it('nettoie le message et les clés sensibles', () => {
    expect(scrubBreadcrumb({ message: 'Connexion de a@b.fr', data: { refreshToken: 'r' } })).toEqual({
      message: `Connexion de ${EMAIL_PLACEHOLDER}`,
      data: { refreshToken: FILTERED },
    });
  });
});

describe('scrubLog', () => {
  it('nettoie le message et les attributs, et retire les attributs d’identité sauf user.id', () => {
    const log = scrubLog({
      level: 'info',
      message: 'Inscription de a@b.fr',
      attributes: {
        'user.id': 'u1',
        'user.email': 'a@b.fr',
        'user.name': 'Jane',
        'sentry.message.parameter.0': 'a@b.fr',
        payload: { password: 'hunter2', role: 'COMPANY' },
        'sentry.environment': 'production',
      },
    });

    expect(log).toEqual({
      level: 'info',
      message: `Inscription de ${EMAIL_PLACEHOLDER}`,
      attributes: {
        'user.id': 'u1',
        'sentry.message.parameter.0': EMAIL_PLACEHOLDER,
        payload: { password: FILTERED, role: 'COMPANY' },
        'sentry.environment': 'production',
      },
    });
  });

  it('retire un email passé en valeur d’attribut simple', () => {
    const log = scrubLog({ message: 'Invitation envoyée', attributes: { contact: 'jane.doe@exemple.fr', count: 2 } });
    expect(log.attributes).toEqual({ contact: EMAIL_PLACEHOLDER, count: 2 });
  });

  it('accepte un log sans attributs', () => {
    expect(scrubLog({ message: 'token=abc dans ?token=abc' })).toEqual({
      message: `token=abc dans ?token=${FILTERED}`,
    });
  });
});
