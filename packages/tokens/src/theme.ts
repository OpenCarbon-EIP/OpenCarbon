import { darkColors, lightColors, tokens, type ColorScheme, type Semantictokens } from './colors';
import { radius, shadows, spacing } from './spacing';
import { typography } from './typography';

export interface Theme {
  colors: ColorScheme;
  tokens: Semantictokens;
  spacing: typeof spacing;
  radius: typeof radius;
  shadows: typeof shadows;
  typography: typeof typography;
}

export const lightTheme: Theme = {
  colors: lightColors,
  tokens: tokens,
  spacing,
  radius,
  shadows,
  typography,
};

export const darkTheme: Theme = {
  colors: darkColors,
  tokens: tokens,
  spacing,
  radius,
  shadows,
  typography,
};

export type ColorMode = 'light' | 'dark';

export const themes: Record<ColorMode, Theme> = {
  light: lightTheme,
  dark: darkTheme,
};
