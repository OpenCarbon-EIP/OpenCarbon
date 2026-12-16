// Filtre RGPD appliqué à chaque événement, fil d'Ariane et log avant envoi
// (`beforeSend`, `beforeSendTransaction`, `beforeBreadcrumb`, `beforeSendLog`).
//
// Les types ci-dessous sont minimaux et structurels : ils décrivent uniquement les champs nettoyés, si bien
// qu'un `Event`, un `Breadcrumb` ou un `Log` Sentry s'y conforme sans que le cœur importe le moindre SDK.

export interface ScrubbableBreadcrumb {
  message?: string;
  data?: Record<string, unknown>;
}

export interface ScrubbableLog {
  message: string;
  attributes?: Record<string, unknown>;
}

export interface ScrubbableEvent {
  message?: string;
  logentry?: { message?: string; params?: unknown[] };
  transaction?: string;
  exception?: { values?: { value?: string }[] };
  request?: {
    url?: string;
    data?: unknown;
    query_string?: unknown;
    cookies?: unknown;
    headers?: Record<string, string>;
  };
  user?: { id?: string | number; ip_address?: string | null };
  extra?: Record<string, unknown>;
  tags?: Record<string, unknown>;
  contexts?: Record<string, unknown>;
  breadcrumbs?: ScrubbableBreadcrumb[];
}

export const FILTERED = '[Filtered]';
export const EMAIL_PLACEHOLDER = '[email]';

const MAX_DEPTH = 10;

// Adresse email en clair ou encodée dans une URL (`%40`).
const EMAIL_PATTERN = /[A-Z0-9._%+-]+(?:@|%40)[A-Z0-9.-]+\.[A-Z]{2,}/gi;
// Paramètre de query string : `?clé=valeur` ou `&clé=valeur`.
const QUERY_PARAM_PATTERN = /([?&])([^=&#\s]+)=([^&#\s]*)/g;

// Comparés à la clé en minuscules et sans séparateurs : `access_token`, `accessToken` et `Access-Token`
// donnent tous `accesstoken`, qui contient `token`.
const SENSITIVE_KEY_FRAGMENTS = [
  'password',
  'passwd',
  'motdepasse',
  'token',
  'authorization',
  'cookie',
  'secret',
  'apikey',
  'credential',
];

export const isSensitiveKey = (key: string): boolean => {
  const normalized = key.toLowerCase().replace(/[^a-z0-9]/g, '');
  return SENSITIVE_KEY_FRAGMENTS.some((fragment) => normalized.includes(fragment));
};

const decodeKey = (key: string): string => {
  try {
    return decodeURIComponent(key);
  } catch {
    return key;
  }
};

/** Retire les emails et masque les paramètres d'URL sensibles d'une chaîne. */
export const scrubString = (value: string): string =>
  value
    .replace(QUERY_PARAM_PATTERN, (match, separator: string, key: string) =>
      isSensitiveKey(decodeKey(key)) ? `${separator}${key}=${FILTERED}` : match,
    )
    .replace(EMAIL_PATTERN, EMAIL_PLACEHOLDER);

const scrubValue = (value: unknown, depth: number, seen: WeakSet<object>): unknown => {
  if (typeof value === 'string') return scrubString(value);
  if (value === null || typeof value !== 'object') return value;
  if (depth >= MAX_DEPTH || seen.has(value)) return FILTERED;
  seen.add(value);

  if (Array.isArray(value)) return value.map((item) => scrubValue(item, depth + 1, seen));

  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [
      key,
      isSensitiveKey(key) ? FILTERED : scrubValue(item, depth + 1, seen),
    ]),
  );
};

/** Nettoie récursivement une valeur quelconque : clés sensibles masquées, emails retirés. */
export const scrubData = <T>(value: T): T => scrubValue(value, 0, new WeakSet()) as T;

const scrubQueryString = (query: unknown): unknown => {
  if (typeof query === 'string') {
    // Préfixe `?` pour réutiliser le motif des paramètres d'URL, retiré ensuite.
    const prefixed = query.startsWith('?') ? query : `?${query}`;
    const scrubbed = scrubString(prefixed);
    return query.startsWith('?') ? scrubbed : scrubbed.slice(1);
  }
  if (Array.isArray(query)) {
    return query.map((pair: unknown) => {
      if (!Array.isArray(pair) || typeof pair[0] !== 'string') return scrubData(pair);
      const [key, value] = pair as [string, unknown];
      return [key, isSensitiveKey(key) ? FILTERED : scrubData(value)];
    });
  }
  return scrubData(query);
};

const scrubHeaders = (headers: Record<string, string>): Record<string, string> =>
  Object.fromEntries(
    Object.entries(headers)
      .filter(([key]) => !isSensitiveKey(key))
      .map(([key, value]) => [key, scrubString(value)]),
  );

export const scrubBreadcrumb = <T extends ScrubbableBreadcrumb>(breadcrumb: T): T => {
  const scrubbed: ScrubbableBreadcrumb = { ...breadcrumb };
  if (scrubbed.message !== undefined) scrubbed.message = scrubString(scrubbed.message);
  if (scrubbed.data !== undefined) scrubbed.data = scrubData(scrubbed.data);
  return scrubbed as T;
};

export const scrubEvent = <T extends ScrubbableEvent>(event: T): T => {
  // Copie typée sur la forme minimale, puis rendue sous le type d'origine (seuls ses champs sont réécrits).
  const scrubbed: ScrubbableEvent = { ...event };

  if (scrubbed.message !== undefined) scrubbed.message = scrubString(scrubbed.message);
  if (scrubbed.transaction !== undefined) scrubbed.transaction = scrubString(scrubbed.transaction);
  if (scrubbed.logentry) {
    scrubbed.logentry = {
      ...scrubbed.logentry,
      ...(scrubbed.logentry.message !== undefined && { message: scrubString(scrubbed.logentry.message) }),
      ...(scrubbed.logentry.params !== undefined && { params: scrubData(scrubbed.logentry.params) }),
    };
  }
  if (scrubbed.exception?.values) {
    scrubbed.exception = {
      ...scrubbed.exception,
      values: scrubbed.exception.values.map((exception) =>
        exception.value === undefined ? exception : { ...exception, value: scrubString(exception.value) },
      ),
    };
  }

  if (scrubbed.request) {
    // Corps de requête et cookies : jamais envoyés, quel que soit leur contenu.
    const { data: _data, cookies: _cookies, ...request } = scrubbed.request;
    scrubbed.request = {
      ...request,
      ...(request.url !== undefined && { url: scrubString(request.url) }),
      ...(request.query_string !== undefined && { query_string: scrubQueryString(request.query_string) }),
      ...(request.headers !== undefined && { headers: scrubHeaders(request.headers) }),
    };
  }

  // Utilisateur réduit à son identifiant technique : ni email, ni nom, ni adresse IP.
  if (scrubbed.user) {
    if (scrubbed.user.id === undefined) delete scrubbed.user;
    else scrubbed.user = { id: scrubbed.user.id };
  }

  if (scrubbed.extra) scrubbed.extra = scrubData(scrubbed.extra);
  if (scrubbed.tags) scrubbed.tags = scrubData(scrubbed.tags);
  if (scrubbed.contexts) scrubbed.contexts = scrubData(scrubbed.contexts);
  if (scrubbed.breadcrumbs) scrubbed.breadcrumbs = scrubbed.breadcrumbs.map(scrubBreadcrumb);

  return scrubbed as T;
};

// Attributs d'identité que le SDK recopie depuis l'utilisateur courant sur chaque log. Seul `user.id` est gardé.
const USER_LOG_ATTRIBUTES = new Set(['user.email', 'user.name', 'user.username', 'user.ip_address']);

export const scrubLog = <T extends ScrubbableLog>(log: T): T => {
  const scrubbed: ScrubbableLog = { ...log, message: scrubString(log.message) };
  if (log.attributes) {
    const kept = Object.entries(log.attributes).filter(([key]) => !USER_LOG_ATTRIBUTES.has(key));
    scrubbed.attributes = scrubData(Object.fromEntries(kept));
  }
  return scrubbed as T;
};
