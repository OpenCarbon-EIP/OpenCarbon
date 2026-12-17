import { Text, View } from 'react-native';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../lib/utils';

const countBadgeVariants = cva('items-center justify-center self-start rounded-full px-2 py-0.5', {
  variants: {
    tone: {
      forest: 'bg-brand',
      mint: 'bg-accent',
    },
  },
  defaultVariants: {
    tone: 'forest',
  },
});

const countBadgeTextVariants = cva('font-sans text-[11px] font-bold', {
  variants: {
    tone: {
      forest: 'text-on-brand',
      mint: 'text-brand',
    },
  },
  defaultVariants: {
    tone: 'forest',
  },
});

export interface CountBadgeProps extends VariantProps<typeof countBadgeVariants> {
  count: number | string;
  className?: string;
}

/**
 * Compteur UI Kit 2.0 (Figma: 03 · Statuts & données → Count Badge #1292:238).
 * Placé à côté des titres de section (« À traiter 2 ») et onglets.
 */
export const CountBadge = ({ count, tone = 'forest', className }: CountBadgeProps) => {
  const resolvedTone = tone ?? 'forest';

  return (
    <View className={cn(countBadgeVariants({ tone: resolvedTone }), className)}>
      <Text className={countBadgeTextVariants({ tone: resolvedTone })}>{String(count)}</Text>
    </View>
  );
};
