// Typographie UI Kit 2.0 (Figma: UI Kit 2.0 — Fondations #1281:176).
// Police unique : Inter (Regular 400, Medium 500, SemiBold 600, Bold 700).
// Titres et chiffres en Bold avec interlettrage -3 %. Sur-titres en SemiBold 11, capitales, +8 %.

export const fontFamilies = {
  sans: 'Inter',
  heading: 'Inter',
  body: 'Inter',
} as const;

export type FontWeightToken = '400' | '500' | '600' | '700';

export interface TextStyleToken {
  fontFamily: (typeof fontFamilies)[keyof typeof fontFamilies];
  fontSize: number;
  fontWeight: FontWeightToken;
  lineHeight?: number;
  letterSpacing?: number;
  fontStyle?: 'normal' | 'italic';
  textTransform?: 'none' | 'uppercase';
}

export const typographyV2 = {
  displayXL: { fontFamily: fontFamilies.sans, fontSize: 40, fontWeight: '700', letterSpacing: -1.2 },
  displayL: { fontFamily: fontFamilies.sans, fontSize: 34, fontWeight: '700', letterSpacing: -1.02 },
  h1Web: { fontFamily: fontFamilies.sans, fontSize: 32, fontWeight: '700', letterSpacing: -0.96 },
  h1: { fontFamily: fontFamilies.sans, fontSize: 28, fontWeight: '700', letterSpacing: -0.84 },
  h2: { fontFamily: fontFamilies.sans, fontSize: 22, fontWeight: '700' },
  h3: { fontFamily: fontFamilies.sans, fontSize: 18, fontWeight: '700' },
  titleL: { fontFamily: fontFamilies.sans, fontSize: 16, fontWeight: '600' },
  titleM: { fontFamily: fontFamilies.sans, fontSize: 15, fontWeight: '600' },
  titleS: { fontFamily: fontFamilies.sans, fontSize: 14, fontWeight: '600' },
  titleXS: { fontFamily: fontFamilies.sans, fontSize: 13, fontWeight: '600' },
  bodyL: { fontFamily: fontFamilies.sans, fontSize: 15, fontWeight: '400', lineHeight: 22 },
  bodyM: { fontFamily: fontFamilies.sans, fontSize: 14, fontWeight: '400', lineHeight: 20 },
  bodyS: { fontFamily: fontFamilies.sans, fontSize: 13, fontWeight: '400', lineHeight: 18 },
  labelL: { fontFamily: fontFamilies.sans, fontSize: 14, fontWeight: '500' },
  labelM: { fontFamily: fontFamilies.sans, fontSize: 13, fontWeight: '500' },
  labelS: { fontFamily: fontFamilies.sans, fontSize: 12, fontWeight: '500' },
  labelSStrong: { fontFamily: fontFamilies.sans, fontSize: 12, fontWeight: '600' },
  captionM: { fontFamily: fontFamilies.sans, fontSize: 12, fontWeight: '400' },
  captionS: { fontFamily: fontFamilies.sans, fontSize: 11, fontWeight: '400' },
  captionSStrong: { fontFamily: fontFamilies.sans, fontSize: 11, fontWeight: '600' },
  captionItalic: { fontFamily: fontFamilies.sans, fontSize: 13, fontWeight: '400', fontStyle: 'italic' },
  micro: { fontFamily: fontFamilies.sans, fontSize: 10, fontWeight: '600' },
  overline: {
    fontFamily: fontFamilies.sans,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.88,
    textTransform: 'uppercase',
  },
  buttonL: { fontFamily: fontFamilies.sans, fontSize: 15, fontWeight: '600' },
  buttonM: { fontFamily: fontFamilies.sans, fontSize: 14, fontWeight: '600' },
  buttonS: { fontFamily: fontFamilies.sans, fontSize: 13, fontWeight: '600' },
  numberKPI: { fontFamily: fontFamilies.sans, fontSize: 20, fontWeight: '700' },
  numberM: { fontFamily: fontFamilies.sans, fontSize: 15, fontWeight: '700' },
  numberS: { fontFamily: fontFamilies.sans, fontSize: 13, fontWeight: '700' },
} as const satisfies Record<string, TextStyleToken>;

/** Échelle typographique unifiée (inclut les clés V2 + alias de compatibilité V1) */
export const typography = {
  ...typographyV2,
  // Alias de compatibilité V1
  displayExtraLarge: typographyV2.displayXL,
  displayLarge: typographyV2.displayL,
  headingLarge: typographyV2.h1Web,
  headingMedium: typographyV2.h1,
  headingSmall: typographyV2.h2,
  subheadingLarge: typographyV2.h3,
  subheadingMedium: typographyV2.titleL,
  subheadingSmall: typographyV2.titleM,
  bodyMedium: typographyV2.bodyM,
  bodySmall: typographyV2.bodyS,
  label: typographyV2.labelS,
  caption: typographyV2.captionItalic,
} as const satisfies Record<string, TextStyleToken>;

export type TypographyToken = keyof typeof typography;
export type TypographyV2Token = keyof typeof typographyV2;
