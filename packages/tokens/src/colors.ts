// Palette UI Kit 2.0 (Figma: UI Kit 2.0)
// Primitives 2.0, les tokens sémantiques 2.0, et conserve la compatibilité V1.

/** Couleurs primitives 2.0 (valeurs brutes) */
export const primitiveColors = {
  green: {
    900: '#2D4F44',
    500: '#5EA377',
    400: '#7FB89A',
    200: '#C4EBC4',
  },
  orange: {
    500: '#CA6702',
  },
  red: {
    700: '#780000',
    500: '#D7263D',
  },
  neutral: {
    0: '#FFFFFF',
    50: '#F5F5F5',
    100: '#E6E6E6',
    150: '#DDDDDD',
    300: '#C9CCD1',
    500: '#808080',
    800: '#262626',
    900: '#1A1A1A',
  },
  sand: {
    200: '#E8E3DC',
  },
} as const;

/** Tokens sémantiques 2.0 (alias par usage, conformes à Figma UI Kit 2.0) */
export const tokens = {
  bg: {
    page: primitiveColors.neutral[0],
    surface: primitiveColors.neutral[50],
    brand: primitiveColors.green[900],
    accent: primitiveColors.green[200],
    sand: primitiveColors.sand[200],
    accentSoft: 'rgba(196, 235, 196, 0.45)',
    warningSoft: 'rgba(202, 103, 2, 0.12)',
    dangerSoft: 'rgba(215, 38, 61, 0.1)',
    onBrandSubtle: 'rgba(255, 255, 255, 0.12)',
    overlay: 'rgba(26, 26, 26, 0.5)',
    muted: primitiveColors.neutral[100],
  },
  text: {
    primary: primitiveColors.neutral[900],
    secondary: primitiveColors.neutral[800],
    muted: primitiveColors.neutral[500],
    brand: primitiveColors.green[900],
    onBrand: primitiveColors.neutral[0],
    onBrandMuted: 'rgba(255, 255, 255, 0.7)',
    accent: primitiveColors.green[200],
    warning: primitiveColors.orange[500],
    danger: primitiveColors.red[700],
    success: primitiveColors.green[500],
  },
  border: {
    default: primitiveColors.neutral[100],
    strong: primitiveColors.neutral[150],
    brand: primitiveColors.green[900],
    accent: primitiveColors.green[200],
    danger: primitiveColors.red[500],
  },
  icon: {
    default: primitiveColors.neutral[900],
    muted: primitiveColors.neutral[500],
    brand: primitiveColors.green[900],
    onBrand: primitiveColors.neutral[0],
    accent: primitiveColors.green[200],
    warning: primitiveColors.orange[500],
  },
  status: {
    success: primitiveColors.green[500],
    warning: primitiveColors.orange[500],
    danger: primitiveColors.red[500],
  },
  chart: {
    scope1: primitiveColors.green[900],
    scope2: primitiveColors.green[400],
    scope3: primitiveColors.green[200],
  },
  control: {
    off: primitiveColors.neutral[300],
  },
} as const;

export type Semantictokens = typeof tokens;

/** Couleurs sémantiques communes aux deux thèmes (compatibilité V1 + 2.0). */
export const semanticColors = {
  success: primitiveColors.green[500],
  warning: primitiveColors.orange[500],
  danger: primitiveColors.red[700],
  dangerBright: primitiveColors.red[500],
  info: '#01497C',
  borderInput: primitiveColors.neutral[100],
} as const;

export const lightColors = {
  primary: primitiveColors.green[900],
  secondary: '#2B181F',
  tertiary: '#7F5539',
  accent: primitiveColors.green[200],
  accentSoft: tokens.bg.accentSoft,
  sand: primitiveColors.sand[200],
  background: tokens.bg.page,
  surface: tokens.bg.surface,
  bgMuted: tokens.bg.muted,
  /** Texte secondaire sur `background` (placeholder, onglet inactif) — contraste AA ≥ 4.5:1. */
  muted: '#66736D',
  /** Texte sur `primary` (label de bouton, onglet actif). */
  text: tokens.text.onBrand,
  /** Texte courant posé sur `background`. */
  onBackground: tokens.text.primary,
  textSecondary: tokens.text.secondary,
  textMuted: tokens.text.muted,
  border: tokens.border.default,
  borderStrong: tokens.border.strong,
  controlOff: tokens.control.off,
  ...semanticColors,
} as const;

export const darkColors = {
  primary: '#D6D0C9',
  secondary: '#2B181F',
  tertiary: '#7F5539',
  accent: primitiveColors.green[200],
  accentSoft: tokens.bg.accentSoft,
  sand: primitiveColors.sand[200],
  background: '#182C24',
  surface: '#223A31',
  bgMuted: '#2D4F44',
  /** Texte secondaire sur `background` (placeholder, onglet inactif) — contraste AA ≥ 4.5:1. */
  muted: '#9AA59F',
  /** Texte sur `primary` (label de bouton, onglet actif). */
  text: '#1C1C1C',
  /** Texte courant posé sur `background`. */
  onBackground: '#D6D0C9',
  textSecondary: '#E6E6E6',
  textMuted: '#9CA3AF',
  border: 'rgba(255, 255, 255, 0.15)',
  borderStrong: 'rgba(255, 255, 255, 0.25)',
  controlOff: '#4B5563',
  ...semanticColors,
} as const;

export type ColorName = keyof typeof lightColors;
/** Valeurs élargies à `string` pour que light et dark partagent le même type. */
export type ColorScheme = Record<ColorName, string>;
