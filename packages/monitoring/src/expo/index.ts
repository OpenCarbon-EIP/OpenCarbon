// Adaptateur @sentry/react-native pour les apps Expo (expo-router). Seul endroit du monorepo qui importe le SDK
// côté mobile : l'app n'appelle que `initMonitoring` et `withMonitoring`, puis la façade du cœur.
export { initMonitoring, isMonitoringEnabled, type ExpoMonitoringOptions } from './init';
export { withMonitoring, type MonitoringFallbackProps, type WithMonitoringOptions } from './withMonitoring';
