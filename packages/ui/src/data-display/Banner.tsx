import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { ArrowRight, Clock } from 'lucide-react-native';
import { tokens } from '@opencarbon/tokens';
import { ICON_STROKE_WIDTH } from '../icons';
import { cn } from '../lib/utils';

export type BannerVariant = 'info' | 'actionForest';

export interface BannerProps {
  title: string;
  description?: string;
  variant?: BannerVariant;
  icon?: ReactNode;
  onPress?: () => void;
  className?: string;
}

/**
 * Bandeau UI Kit 2.0 (Figma: 03 · Statuts & données → Banner · Info #1293:871 & Banner · Action forest #1293:884).
 */
export const Banner = ({ title, description, variant = 'info', icon, onPress, className }: BannerProps) => {
  const isForest = variant === 'actionForest';

  const content = (
    <View
      className={cn(
        'flex-row items-center gap-3 self-stretch py-3.5 pl-3.5 pr-4',
        isForest ? 'rounded-[20px] bg-brand' : 'rounded-xl bg-[rgba(196,235,196,0.35)]',
        className,
      )}
    >
      {isForest ? (
        <View className="h-10 w-10 items-center justify-center rounded-full bg-accent">
          {icon ?? <Clock size={18} strokeWidth={ICON_STROKE_WIDTH} color={tokens.icon.brand} />}
        </View>
      ) : (
        (icon ?? <Clock size={20} strokeWidth={ICON_STROKE_WIDTH} color={tokens.icon.brand} />)
      )}

      <View className="flex-1 gap-0.5">
        <Text className={cn('font-sans text-[14px] font-semibold', isForest ? 'text-on-brand' : 'text-neutral-900')}>
          {title}
        </Text>
        {description ? (
          <Text className={cn('font-sans text-[12px]', isForest ? 'text-on-brand-muted' : 'text-neutral-800')}>
            {description}
          </Text>
        ) : null}
      </View>

      {isForest ? <ArrowRight size={20} strokeWidth={ICON_STROKE_WIDTH} color={tokens.icon.onBrand} /> : null}
    </View>
  );

  if (onPress) {
    return (
      <Pressable accessibilityRole="button" onPress={onPress} className="active:opacity-80">
        {content}
      </Pressable>
    );
  }

  return content;
};
