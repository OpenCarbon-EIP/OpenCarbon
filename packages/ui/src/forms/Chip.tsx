import { Pressable, Text, type PressableProps } from 'react-native';
import { cva, type VariantProps } from 'class-variance-authority';
import { Check, X } from 'lucide-react-native';
import { tokens } from '@opencarbon/tokens';
import { cn } from '../lib/utils';

const chipVariants = cva(
  'flex-row items-center justify-center gap-1.5 self-start rounded-full px-3 py-2 active:opacity-75 web:transition-opacity',
  {
    variants: {
      state: {
        default: 'border border-border-default bg-page web:hover:bg-surface',
        selected: 'bg-brand web:hover:opacity-90',
        activeFilter: 'bg-accent-soft web:hover:opacity-90',
      },
    },
    defaultVariants: {
      state: 'default',
    },
  },
);

const chipTextVariants = cva('font-sans text-[13px] font-medium', {
  variants: {
    state: {
      default: 'text-neutral-900',
      selected: 'text-on-brand',
      activeFilter: 'text-brand',
    },
  },
  defaultVariants: {
    state: 'default',
  },
});

export interface ChipProps extends Omit<PressableProps, 'children'>, VariantProps<typeof chipVariants> {
  label: string;
  className?: string;
}

/**
 * Puce de sélection / filtre UI Kit 2.0 (Figma: 02 · Formulaires → Chip #1292:196).
 * Défaut = contour gris, Sélectionné = forest + coche, Filtre actif = menthe 45% + croix.
 */
export const Chip = ({ label, state = 'default', className, ...rest }: ChipProps) => {
  const resolvedState = state ?? 'default';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: resolvedState !== 'default' }}
      className={cn(chipVariants({ state: resolvedState }), className)}
      {...rest}
    >
      <Text className={chipTextVariants({ state: resolvedState })}>{label}</Text>
      {resolvedState === 'selected' ? <Check size={14} strokeWidth={2.2} color={tokens.icon.onBrand} /> : null}
      {resolvedState === 'activeFilter' ? <X size={14} strokeWidth={2.2} color={tokens.icon.brand} /> : null}
    </Pressable>
  );
};
