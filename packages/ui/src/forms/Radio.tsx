import { Pressable, View } from 'react-native';
import { cn } from '../lib/utils';

export interface RadioProps {
  selected: boolean;
  onPress?: () => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * Bouton radio UI Kit 2.0 (Figma: 02 · Formulaires → Radio #1291:282).
 * Cercle 22x22px, fond brand #2D4F44 avec point blanc quand sélectionné, contour border-strong 1.5px sinon.
 */
export const Radio = ({ selected, onPress, disabled = false, accessibilityLabel, className }: RadioProps) => {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected, disabled }}
      disabled={disabled || !onPress}
      onPress={onPress}
      className={cn(
        'h-[22px] w-[22px] items-center justify-center rounded-full',
        selected ? 'bg-brand' : 'border-[1.5px] border-border-strong bg-page',
        disabled && 'opacity-50 web:pointer-events-none',
        className,
      )}
    >
      {selected ? <View className="h-2 w-2 rounded-full bg-page" /> : null}
    </Pressable>
  );
};
