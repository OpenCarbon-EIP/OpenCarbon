import { View } from 'react-native';
import { tokens } from '@opencarbon/tokens';
import { cn } from '../lib/utils';

export type ProgressTone = 'forest' | 'warning' | 'mint';

export interface ProgressBarProps {
  /** Pourcentage entre 0 et 100. */
  value: number;
  tone?: ProgressTone;
  className?: string;
}

const FILL_COLORS: Record<ProgressTone, string> = {
  forest: tokens.bg.brand,
  warning: tokens.status.warning,
  mint: tokens.bg.accent,
};

/**
 * Barre de progression 8px UI Kit 2.0 (Figma: 03 · Statuts & données → Progress Bar #1292:314).
 */
export const ProgressBar = ({ value, tone = 'forest', className }: ProgressBarProps) => {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: clamped }}
      className={cn('h-2 w-full overflow-hidden rounded-[4px] bg-surface', className)}
    >
      <View className="h-full rounded-full" style={{ width: `${clamped}%`, backgroundColor: FILL_COLORS[tone] }} />
    </View>
  );
};
