/**
 * Preset Tailwind partagé OpenCarbon (UI Kit 2.0 — Figma #1281:176).
 * Consommé par apps/mobile (NativeWind v4) et le futur apps/web (Next.js).
 * Les valeurs reflètent exactement @opencarbon/tokens (primitiveColors, tokensV2, spacing, radius, shadows).
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        // Primitives UI Kit 2.0
        green: {
          200: '#C4EBC4',
          400: '#7FB89A',
          500: '#5EA377',
          900: '#2D4F44',
        },
        orange: {
          500: '#CA6702',
        },
        red: {
          500: '#D7263D',
          700: '#780000',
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
        // Tokens sémantiques UI Kit 2.0 (bg/*, text/*, border/*, status/*, chart/*)
        page: '#FFFFFF',
        surface: '#F5F5F5',
        brand: '#2D4F44',
        accent: '#C4EBC4',
        'accent-soft': 'rgba(196, 235, 196, 0.45)',
        'warning-soft': 'rgba(202, 103, 2, 0.12)',
        'danger-soft': 'rgba(215, 38, 61, 0.1)',
        'on-brand': '#FFFFFF',
        'on-brand-muted': 'rgba(255, 255, 255, 0.7)',
        'on-brand-subtle': 'rgba(255, 255, 255, 0.12)',
        overlay: 'rgba(26, 26, 26, 0.5)',
        muted: '#808080',
        'bg-muted': '#E6E6E6',
        'border-default': '#E6E6E6',
        'border-strong': '#DDDDDD',
        success: '#5EA377',
        warning: '#CA6702',
        danger: '#D7263D',
        'danger-text': '#780000',
        'control-off': '#C9CCD1',
        'scope-1': '#2D4F44',
        'scope-2': '#7FB89A',
        'scope-3': '#C4EBC4',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        xs: '3px',
        sm: '6px',
        md: '10px',
        lg: '14px',
        xl: '18px',
        '2xl': '22px',
        '3xl': '28px',
        full: '999px',
      },
      boxShadow: {
        xs: '0px 1px 3px 0px rgba(0, 0, 0, 0.06)',
        sm: '0px 4px 12px 0px rgba(0, 0, 0, 0.06)',
        popover: '0px 16px 40px 0px rgba(26, 31, 28, 0.12)',
        modal: '0px 24px 64px 0px rgba(13, 20, 18, 0.2)',
        'floating-nav': '0px 10px 24px 0px rgba(45, 79, 68, 0.25)',
        'elevated-card': '0px 12px 28px -6px rgba(45, 79, 68, 0.22)',
      },
    },
  },
};
