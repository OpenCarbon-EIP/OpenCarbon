import { Text, View } from 'react-native';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../lib/utils';

const avatarVariants = cva('items-center justify-center', {
  variants: {
    tone: {
      mint: 'bg-accent',
      sand: 'bg-sand-200',
      surface: 'bg-surface',
    },
    size: {
      lg: 'h-11 w-11',
      md: 'h-8 w-8',
      sm: 'h-[22px] w-[22px]',
    },
    type: {
      person: 'rounded-full',
      company: '',
    },
  },
  compoundVariants: [
    { type: 'company', size: 'lg', className: 'rounded-lg' },
    { type: 'company', size: 'md', className: 'rounded-md' },
    { type: 'company', size: 'sm', className: 'rounded-sm' },
  ],
  defaultVariants: {
    tone: 'mint',
    size: 'md',
    type: 'person',
  },
});

const avatarTextVariants = cva('font-sans font-bold text-brand', {
  variants: {
    size: {
      lg: 'text-[15px]',
      md: 'text-[12px]',
      sm: 'text-[10px]',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export interface AvatarProps extends VariantProps<typeof avatarVariants> {
  initials: string;
  className?: string;
}

/**
 * Avatar à initiales UI Kit 2.0 (Figma: 03 · Statuts & données → Avatar #1292:275).
 * Personne = cercle, Entreprise = carré arrondi (14 / 10 / 6 px). Tailles 44 / 32 / 22.
 */
export const Avatar = ({ initials, type = 'person', tone = 'mint', size = 'md', className }: AvatarProps) => {
  return (
    <View className={cn(avatarVariants({ type, tone, size }), className)}>
      <Text className={avatarTextVariants({ size })}>{initials.slice(0, 2).toUpperCase()}</Text>
    </View>
  );
};
