// Cœur "pur" du suivi d'erreurs : aucun SDK (Sentry ou autre), aucun import React Native.
// Les adaptateurs par plateforme vivront sous des sous-chemins (`./expo`, puis `./next`).

export * from './types';
export * from './options';
export * from './should-report';
export * from './scrub';
export * from './facade';
