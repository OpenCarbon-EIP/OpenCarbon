import { Pressable, Text, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { tokens } from '@opencarbon/tokens';
import { cn } from '../lib/utils';

export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Texte optionnel affiché à droite (correspond au composant Checkbox Row du Figma). */
  label?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * Case à cocher UI Kit 2.0 (Figma: 02 · Formulaires → Checkbox #1291:278 & Checkbox Row #1293:936).
 * 20x20px, rayon 6px (rounded-sm), fond brand #2D4F44 quand coché, bordure border-strong 1.5px sinon.
 */
export const Checkbox = ({ checked, onChange, label, disabled = false, className }: CheckboxProps) => {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled }}
      disabled={disabled}
      onPress={() => onChange(!checked)}
      className={cn('flex-row items-start gap-2.5', disabled && 'opacity-50 web:pointer-events-none', className)}
    >
      <View
        className={cn(
          'h-5 w-5 items-center justify-center rounded-sm',
          checked ? 'bg-brand' : 'border-[1.5px] border-border-strong bg-page',
        )}
      >
        {checked ? <Check size={13} strokeWidth={2.5} color={tokens.icon.onBrand} /> : null}
      </View>
      {label ? <Text className="flex-1 font-sans text-[12px] leading-[17px] text-muted">{label}</Text> : null}
    </Pressable>
  );
};
