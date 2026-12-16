import { Pressable, Text, View } from 'react-native';
import { shadows, tokens } from '@opencarbon/tokens';
import { cn } from '../lib/utils';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

export interface SegmentedControlProps<T extends string> {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

/**
 * Contrôle segmenté UI Kit 2.0 (Figma: 02 · Formulaires → Segmented Control #1292:307).
 * Hauteur 41px, fond surface #F5F5F5, rayon 14px, onglet actif blanc + Shadow/XS.
 */
export function SegmentedControl<T extends string>({ options, value, onChange, className }: SegmentedControlProps<T>) {
  return (
    <View
      accessibilityRole="tablist"
      className={cn('h-[41px] flex-row gap-1 self-stretch rounded-lg bg-surface p-1', className)}
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(option.value)}
            className="flex-1 items-center justify-center rounded-md"
            style={
              active
                ? {
                    backgroundColor: tokens.bg.page,
                    shadowColor: shadows.xs.shadowColor,
                    shadowOffset: shadows.xs.shadowOffset,
                    shadowOpacity: shadows.xs.shadowOpacity,
                    shadowRadius: shadows.xs.shadowRadius,
                    elevation: shadows.xs.elevation,
                  }
                : undefined
            }
          >
            <Text
              numberOfLines={1}
              className="font-sans text-[13px]"
              style={{
                fontWeight: active ? '600' : '500',
                color: active ? tokens.text.primary : tokens.text.muted,
              }}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
