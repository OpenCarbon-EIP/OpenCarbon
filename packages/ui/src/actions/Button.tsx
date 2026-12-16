import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, Text, type PressableProps } from 'react-native';
import { cva, type VariantProps } from 'class-variance-authority';
import { tokens } from '@opencarbon/tokens';
import { cn } from '../lib/utils';

const buttonVariants = cva(
  'flex-row items-center justify-center rounded-full web:transition-opacity web:focus-visible:outline-none web:focus-visible:ring-2 web:focus-visible:ring-brand active:opacity-75',
  {
    variants: {
      variant: {
        primary: 'bg-brand web:hover:opacity-90',
        secondary: 'bg-page border border-border-default web:hover:bg-surface',
        accent: 'bg-accent web:hover:opacity-90',
        ghost: 'bg-transparent web:hover:bg-surface',
      },
      size: {
        lg: 'h-[52px] px-6 gap-2',
        md: 'h-9 px-4 gap-1.5',
        sm: 'h-[29px] px-3 gap-1.5',
      },
      fullWidth: {
        true: 'self-stretch',
        false: 'self-start',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'lg',
      fullWidth: false,
    },
  },
);

const buttonTextVariants = cva('font-sans font-semibold', {
  variants: {
    variant: {
      primary: 'text-on-brand',
      secondary: 'text-neutral-900',
      accent: 'text-brand',
      ghost: 'text-brand',
    },
    size: {
      lg: 'text-[15px]',
      md: 'text-[14px]',
      sm: 'text-[13px]',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'lg',
  },
});

const SPINNER_COLORS: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: tokens.text.onBrand,
  secondary: tokens.text.primary,
  accent: tokens.text.brand,
  ghost: tokens.text.brand,
};

export interface ButtonProps extends Omit<PressableProps, 'children'>, VariantProps<typeof buttonVariants> {
  label: string;
  /** Icône optionnelle affichée à gauche du libellé. */
  icon?: ReactNode;
  loading?: boolean;
  className?: string;
  textClassName?: string;
}

/**
 * Bouton pilule UI Kit 2.0 (Figma: 01 · Actions → Button #1291:236).
 * Compatible React Native (iOS / Android) et React Web (react-native-web + NativeWind v4).
 */
export const Button = ({
  label,
  variant = 'primary',
  size = 'lg',
  fullWidth = false,
  icon,
  loading = false,
  disabled,
  className,
  textClassName,
  ...rest
}: ButtonProps) => {
  const isDisabled = Boolean(disabled || loading);
  const resolvedVariant = variant ?? 'primary';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      className={cn(
        buttonVariants({ variant: resolvedVariant, size, fullWidth }),
        isDisabled && 'opacity-50 web:pointer-events-none',
        className,
      )}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={SPINNER_COLORS[resolvedVariant]} size="small" />
      ) : (
        <>
          {icon}
          <Text className={cn(buttonTextVariants({ variant: resolvedVariant, size }), textClassName)}>{label}</Text>
        </>
      )}
    </Pressable>
  );
};
