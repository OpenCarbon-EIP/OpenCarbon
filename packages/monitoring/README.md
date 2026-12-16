# @opencarbon/monitoring

Suivi des erreurs (Sentry) partagé entre les apps OpenCarbon. Décision : ADR-011.

Principe : **aucun écran ni composant n'appelle Sentry**. Une initialisation unique au démarrage de l'app capte les
crashs, les erreurs de rendu et les erreurs React Query. Sans DSN, tout est un no-op : rien n'est envoyé, rien ne
plante. Côté mobile, ESLint interdit d'ailleurs tout import `@sentry/*` dans `apps/mobile/src`.

## Points d'entrée

| Entrée                         | Contenu                                                                                                | Dépendances                                   |
| ------------------------------ | ------------------------------------------------------------------------------------------------------ | --------------------------------------------- |
| `@opencarbon/monitoring`       | Cœur TS pur : types, `shouldReport`, filtre RGPD (`scrubEvent`, `scrubBreadcrumb`, `scrubLog`), façade | `@opencarbon/api` seulement                   |
| `@opencarbon/monitoring/react` | `createMonitoredQueryCaches` (React Query), `MonitoringUserSync` (utilisateur connecté, id seul)       | `react`, `@tanstack/react-query`              |
| `@opencarbon/monitoring/expo`  | Adaptateur `@sentry/react-native` : `initMonitoring`, `withMonitoring` (navigation expo-router)        | `@sentry/react-native`, `expo`, `expo-router` |

`./react` ne dépend d'aucun SDK : le web le réutilisera tel quel. Les SDK sont des `peerDependencies` **optionnelles**,
installées réellement dans l'app (`expo install @sentry/react-native` côté mobile, version alignée sur le SDK Expo).

<!-- Entrée ./next (adaptateur @sentry/nextjs) : viendra avec le front web, sur le modèle de ./expo. -->

## Dans une app : trois lignes

```tsx
// src/app/_layout.tsx
initMonitoring({ dsn: env.sentryDsn, environment: env.appEnv, tracePropagationTargets: [env.apiBaseUrl] });
// … <MonitoringUserSync /> sous l'AuthProvider …
export default withMonitoring(RootLayout, { fallback: CrashScreen });
```

```ts
// src/lib/queryClient.ts
new QueryClient({ ...createMonitoredQueryCaches(), defaultOptions: { … } });
```

Le code applicatif n'utilise que la façade, et seulement s'il veut signaler une erreur qu'il a lui-même interceptée :

```ts
import { reportError, addBreadcrumb } from '@opencarbon/monitoring';

reportError(error, { tags: { feature: 'offers' } });
```

## Ce qui remonte, ce qui ne remonte pas

`shouldReport(error)` tranche. L'adaptateur l'applique à chaque événement (`beforeSend`, sur `hint.originalException`)
et les caches React Query avant d'appeler `reportError`.

| Remonté                                                  | Non remonté                                                                                    |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `ServerFailure` (5xx)                                    | Toute `AppError` avec un status 4xx (400, 401, 403, 404, 409, 429…)                            |
| `EnvironmentFailure` (config manquante)                  | `ValidationFailure`, `AuthFailure`, `UnauthorizedFailure`, `NotFoundFailure`, même sans status |
| `AppError` sans status                                   | `NetworkFailure` : fil d'Ariane seulement                                                      |
| Erreur Zod (le contrat avec le backend a changé)         |                                                                                                |
| Toute erreur inconnue (bug JS, valeur non-`Error` levée) |                                                                                                |

Les erreurs non remontées sont attendues : l'écran les gère déjà (un 409 « Email already in use » est un cas normal).
Les envoyer noierait les vrais bugs.

## Réglages du SDK (mobile)

- Erreurs : toujours, dès qu'un DSN est fourni.
- Tracing : `tracesSampleRate` à 1 hors production, 0.1 en production ; en-têtes `sentry-trace` / `baggage` envoyés
  **uniquement** vers l'URL de l'API (`tracePropagationTargets`). Transactions de navigation nommées par route
  (`reactNavigationIntegration` + conteneur d'expo-router).
- Logs : `enableLogs: true`, logs JS seulement (`logsOrigin: 'js'`) pour qu'ils passent tous par `beforeSendLog`.
  Seule source : `log()` de la façade (voir « Logs »).
- Désactivés : session replay, profiling, widget de feedback.
- Ni plugin Expo `@sentry/react-native/expo` ni `getSentryExpoConfig` dans Metro : ils ne servent qu'à l'upload des
  source maps et aux builds natifs, hors périmètre pour l'instant. Rien n'exige `SENTRY_AUTH_TOKEN`.

## Logs

Les logs ne partent **que** par `log()` de la façade : pas de `consoleLoggingIntegration`, aucun `console.*` n'est
capté. Sans DSN, l'appel ne fait rien.

```ts
import { log } from '@opencarbon/monitoring';

log('info', 'Offre publiée', { offerId: offer.id, durationMs: 1200 });
log('warn', 'Synchronisation lente', { route: '/offers', retries: 2 });
```

- Niveaux : `debug`, `info`, `warn`, `error`. Une erreur à analyser passe par `reportError`, pas par un log.
- Attributs : valeurs simples (`string | number | boolean`), **sans donnée personnelle** (ni email, ni nom, ni
  téléphone) : un identifiant technique suffit. `scrubLog` filtre quand même message et attributs avant envoi, mais
  c'est un filet, pas une autorisation.

## Règles RGPD

Appliquées par le package, pas laissées à la discipline de chacun :

- `sendDefaultPii: false` et pas de session replay (`commonSdkOptions`) ; pas de profiling ;
- utilisateur réduit à son **identifiant technique** : jamais d'email, de nom ni d'adresse IP ;
- `scrubEvent` / `scrubBreadcrumb` / `scrubLog` avant tout envoi (événements, transactions, fils d'Ariane, logs) :
  emails retirés partout (messages, exceptions, `extra`, `tags`, `contexts`, attributs de log, y compris encodés
  `%40`) ; clés sensibles masquées quelle que soit la casse (`password`, `motDePasse`, `token`, `accessToken`,
  `refreshToken`, `authorization`, `cookie`, `secret`…) ; corps de requête et cookies supprimés ; en-têtes
  `Authorization` / `Cookie` retirés ; paramètres sensibles des query strings masqués ; attributs de log
  `user.email` / `user.name` retirés ;
- organisation Sentry hébergée dans la **région UE**.

Une nouvelle donnée personnelle à protéger se traite dans `src/scrub.ts`, avec son test.

## Ajouter un adaptateur

1. Créer `src/<plateforme>/index.ts` et l'exposer dans `exports` du `package.json` (`"./<plateforme>"`).
2. Déclarer le SDK en `peerDependency` **optionnelle** du package ; l'installer réellement dans l'app qui l'utilise.
3. Dans l'init du SDK : ne rien faire sans DSN ; reprendre `commonSdkOptions` et `defaultTracesSampleRate` ;
   `beforeSend` = rejet si `!shouldReport(hint.originalException)`, sinon `scrubEvent` ; `beforeSendTransaction` =
   `scrubEvent` ; `beforeBreadcrumb` = `scrubBreadcrumb` ; `beforeSendLog` = `scrubLog`.
4. Enregistrer un `MonitoringReporter` (`captureError`, `addBreadcrumb`, `setUser`, `log`) avec `registerReporter`
   pour que la façade délègue au SDK.

## Scripts

```bash
pnpm --filter @opencarbon/monitoring test       # vitest
pnpm --filter @opencarbon/monitoring typecheck
pnpm --filter @opencarbon/monitoring lint
```
