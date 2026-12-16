import type { ReactNode } from 'react';
import { Pressable, View, type PressableProps } from 'react-native';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../lib/utils';

const iconButtonVariants = cva(
  'relative items-center justify-center rounded-full web:transition-opacity web:focus-visible:outline-none web:focus-visible:ring-2 web:focus-visible:ring-brand active:opacity-75',
  {
    variants: {
      variant: {
        outline: 'bg-page border border-border-default web:hover:bg-surface',
        brand: 'bg-brand web:hover:opacity-90',
        accent: 'bg-accent web:hover:opacity-90',
      },
      size: {
        lg: 'h-11 w-11',
        md: 'h-10 w-10',
        sm: 'h-8 w-8',
      },
    },
    defaultVariants: {
      variant: 'outline',
      size: 'md',
    },
  },
);

export interface IconButtonProps extends Omit<PressableProps, 'children'>, VariantProps<typeof iconButtonVariants> {
  icon: ReactNode;
  /** Affiche une pastille rouge en haut à droite (ex: notifications non lues). */
  unreadDot?: boolean;
  accessibilityLabel: string;
  className?: string;
}

/**
 * Bouton icône circulaire UI Kit 2.0 (Figma: 01 · Actions → Icon Button #1291:273).
 */
export const IconButton = ({
  icon,
  variant = 'outline',
  size = 'md',
  unreadDot = false,
  disabled,
  className,
  ...rest
}: IconButtonProps) => {
  const isDisabled = Boolean(disabled);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled}
      className={cn(
        iconButtonVariants({ variant, size }),
        isDisabled && 'opacity-50 web:pointer-events-none',
        className,
      )}
      {...rest}
    >
      {icon}
      {unreadDot ? (
        <View className="absolute right-2 top-2 h-2 w-2 rounded-full border-[1.5px] border-page bg-danger" />
      ) : null}
    </Pressable>
  );
};
