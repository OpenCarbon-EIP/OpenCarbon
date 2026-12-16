import { Pressable, View } from 'react-native';
import { cn } from '../lib/utils';

export interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * Interrupteur UI Kit 2.0 (Figma: 02 · Formulaires → Switch #1291:287).
 * 44x26px, rayon full, fond brand #2D4F44 (On) / control-off #C9CCD1 (Off), curseur blanc 22x22px.
 */
export const Switch = ({ value, onValueChange, disabled = false, accessibilityLabel, className }: SwitchProps) => {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value, disabled }}
      disabled={disabled}
      onPress={() => onValueChange(!value)}
      className={cn(
        'h-[26px] w-[44px] flex-row items-center rounded-full px-0.5 web:transition-colors',
        value ? 'justify-end bg-brand' : 'justify-start bg-control-off',
        disabled && 'opacity-50 web:pointer-events-none',
        className,
      )}
    >
      <View className="h-[22px] w-[22px] rounded-full bg-page shadow-xs" />
    </Pressable>
  );
};
