import { Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { tokens } from '@opencarbon/tokens';
import { cn } from '../lib/utils';

export type ProgressRingTheme = 'light' | 'onForest';

export interface ProgressRingProps {
  /** Pourcentage entre 0 et 100. */
  value: number;
  theme?: ProgressRingTheme;
  /** Diamètre en px (par défaut 46px en clair, 56px sur fond forest). */
  size?: number;
  className?: string;
}

/**
 * Anneau de progression / compatibilité UI Kit 2.0 (Figma: 03 · Statuts & données → Progress Ring #1292:323).
 * Rendu vectoriel SVG via react-native-svg (Web + Mobile).
 */
export const ProgressRing = ({ value, theme = 'light', size, className }: ProgressRingProps) => {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const diameter = size ?? (theme === 'onForest' ? 56 : 46);
  const strokeWidth = theme === 'onForest' ? 5 : 4;
  const radius = (diameter - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  const trackColor = theme === 'onForest' ? 'rgba(255, 255, 255, 0.2)' : tokens.bg.surface;
  const progressColor = theme === 'onForest' ? tokens.bg.accent : tokens.bg.brand;
  const textColor = theme === 'onForest' ? tokens.text.onBrand : tokens.text.brand;

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: clamped }}
      className={cn('items-center justify-center', className)}
      style={{ width: diameter, height: diameter }}
    >
      <Svg width={diameter} height={diameter}>
        <Circle
          cx={diameter / 2}
          cy={diameter / 2}
          r={radius}
          stroke={trackColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={diameter / 2}
          cy={diameter / 2}
          r={radius}
          stroke={progressColor}
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="none"
          rotation={-90}
          origin={`${diameter / 2}, ${diameter / 2}`}
        />
      </Svg>
      <Text className="absolute font-sans font-bold" style={{ fontSize: diameter >= 54 ? 13 : 11, color: textColor }}>
        {clamped}%
      </Text>
    </View>
  );
};
