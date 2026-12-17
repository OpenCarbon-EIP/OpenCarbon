import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../lib/utils';

const badgeVariants = cva('flex-row items-center justify-center gap-1 self-start rounded-full px-2 py-1', {
  variants: {
    tone: {
      mint: 'bg-accent',
      mintSoft: 'bg-accent-soft',
      warning: 'bg-warning-soft',
      neutral: 'bg-surface',
      forest: 'bg-brand',
      onForest: 'bg-on-brand-subtle',
    },
  },
  defaultVariants: {
    tone: 'mint',
  },
});

const badgeTextVariants = cva('font-sans text-[11px] font-semibold', {
  variants: {
    tone: {
      mint: 'text-brand',
      mintSoft: 'text-brand',
      warning: 'text-warning',
      neutral: 'text-neutral-800',
      forest: 'text-on-brand',
      onForest: 'text-on-brand',
    },
  },
  defaultVariants: {
    tone: 'mint',
  },
});

const badgeDotVariants = cva('h-1.5 w-1.5 rounded-full', {
  variants: {
    tone: {
      mint: 'bg-brand',
      mintSoft: 'bg-brand',
      warning: 'bg-warning',
      neutral: 'bg-muted',
      forest: 'bg-accent',
      onForest: 'bg-accent',
    },
  },
  defaultVariants: {
    tone: 'mint',
  },
});

export interface BadgeProps extends VariantProps<typeof badgeVariants> {
  label: string;
  dot?: boolean;
  icon?: ReactNode;
  className?: string;
}

/**
 * Pastille d'information UI Kit 2.0 (Figma: 03 · Statuts & données → Badge #1292:233).
 * 6 tons : mint, mintSoft, warning, neutral, forest, onForest.
 */
export const Badge = ({ label, tone = 'mint', dot = false, icon, className }: BadgeProps) => {
  const resolvedTone = tone ?? 'mint';

  return (
    <View className={cn(badgeVariants({ tone: resolvedTone }), className)}>
      {dot ? <View className={badgeDotVariants({ tone: resolvedTone })} /> : null}
      {icon}
      <Text className={badgeTextVariants({ tone: resolvedTone })}>{label}</Text>
    </View>
  );
};
