import { View } from 'react-native';
import { tokens } from '@opencarbon/tokens';
import { cn } from '../lib/utils';

export interface StepperProps {
  /** Étape courante (1-indexée, ex: 1 à 4). */
  step: number;
  totalSteps?: number;
  className?: string;
}

/**
 * Indicateur d'étapes UI Kit 2.0 (Figma: 03 · Statuts & données → Stepper #1292:344).
 * Segments de 4px de hauteur, gap 6px.
 */
export const Stepper = ({ step, totalSteps = 4, className }: StepperProps) => {
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 1, max: totalSteps, now: step }}
      className={cn('h-1 w-full flex-row gap-1.5', className)}
    >
      {Array.from({ length: totalSteps }, (_, index) => {
        const active = index < step;
        return (
          <View
            key={index}
            className="h-full flex-1 rounded-full"
            style={{ backgroundColor: active ? tokens.bg.brand : tokens.bg.muted }}
          />
        );
      })}
    </View>
  );
};
