import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { cn } from '../lib/utils';
import { Radio } from './Radio';

export interface RoleCardProps {
  title: string;
  description: string;
  selected: boolean;
  onPress: () => void;
  icon?: ReactNode;
  disabled?: boolean;
  className?: string;
}

/**
 * Carte de choix de profil UI Kit 2.0 (Figma: 02 · Formulaires → Role Card #1293:995).
 * Rayon 20px, padding 18x16px, fond menthe 18% + bordure brand 1.5px quand sélectionné.
 */
export const RoleCard = ({
  title,
  description,
  selected,
  onPress,
  icon,
  disabled = false,
  className,
}: RoleCardProps) => {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      className={cn(
        'flex-row items-center gap-3.5 self-stretch rounded-[20px] px-4 py-[18px] active:opacity-80',
        selected
          ? 'border-[1.5px] border-brand bg-[rgba(196,235,196,0.18)]'
          : 'border border-border-default bg-page web:hover:bg-surface',
        disabled && 'opacity-50 web:pointer-events-none',
        className,
      )}
    >
      {icon ? (
        <View className={cn('h-11 w-11 items-center justify-center rounded-lg', selected ? 'bg-accent' : 'bg-surface')}>
          {icon}
        </View>
      ) : null}
      <View className="flex-1 gap-0.5">
        <Text className="font-sans text-[15px] font-semibold text-neutral-900">{title}</Text>
        <Text className="font-sans text-[13px] text-muted">{description}</Text>
      </View>
      <Radio selected={selected} />
    </Pressable>
  );
};
