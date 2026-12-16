// Espacements, rayons et ombres UI Kit 2.0 (Figma: UI Kit 2.0 — Fondations #1281:176).

/** Échelle d'espacement numérique 2.0 (space/2 → space/40) + alias sémantiques */
export const spacing = {
  2: 2,
  4: 4,
  6: 6,
  8: 8,
  10: 10,
  12: 12,
  14: 14,
  16: 16,
  20: 20,
  24: 24,
  32: 32,
  40: 40,
  // Alias sémantiques
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 40,
} as const;

/** Rayons de bordure 2.0 : pilule (full) pour boutons/badges, 14 pour champs, 18-28 pour cartes */
export const radius = {
  xs: 3,
  sm: 6,
  md: 10,
  lg: 14,
  xl: 18,
  '2xl': 22,
  '3xl': 28,
  full: 999,
} as const;

export interface ShadowToken {
  /** Valeur CSS box-shadow pour le Web */
  boxShadow: string;
  /** Propriétés d'ombre pour React Native (iOS / Android) */
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

/** Ombres UI Kit 2.0 (Web CSS + React Native) */
export const shadows = {
  xs: {
    boxShadow: '0px 1px 3px 0px rgba(0, 0, 0, 0.06)',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  sm: {
    boxShadow: '0px 4px 12px 0px rgba(0, 0, 0, 0.06)',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
  },
  popover: {
    boxShadow: '0px 16px 40px 0px rgba(26, 31, 28, 0.12)',
    shadowColor: '#1A1F1C',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.12,
    shadowRadius: 40,
    elevation: 8,
  },
  modal: {
    boxShadow: '0px 24px 64px 0px rgba(13, 20, 18, 0.2)',
    shadowColor: '#0D1412',
    shadowOffset: { width: 0, height: 24 },
    shadowOpacity: 0.2,
    shadowRadius: 64,
    elevation: 12,
  },
  floatingNav: {
    boxShadow: '0px 10px 24px 0px rgba(45, 79, 68, 0.25)',
    shadowColor: '#2D4F44',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 10,
  },
  elevatedCard: {
    boxShadow: '0px 12px 28px -6px rgba(45, 79, 68, 0.22)',
    shadowColor: '#2D4F44',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.22,
    shadowRadius: 28,
    elevation: 8,
  },
} as const satisfies Record<string, ShadowToken>;

export type SpacingToken = keyof typeof spacing;
export type RadiusToken = keyof typeof radius;
export type ShadowName = keyof typeof shadows;
