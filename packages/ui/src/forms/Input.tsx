import { useState, type ReactNode } from 'react';
import { Text, TextInput, View, type TextInputProps } from 'react-native';
import { tokens } from '@opencarbon/tokens';
import { cn } from '../lib/utils';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  /** Élément optionnel affiché à droite dans le champ (ex: icône œil pour mot de passe, chevron pour select). */
  rightElement?: ReactNode;
  containerClassName?: string;
  inputClassName?: string;
}

/**
 * Champ de formulaire UI Kit 2.0 (Figma: 02 · Formulaires → Input #1295:4004).
 * Label Medium 13px + champ 52px (fond surface #F5F5F5, rayon 14px).
 * États : Défaut, Focus (bordure brand), Erreur (bordure danger + message).
 */
export const Input = ({
  label,
  error,
  helperText,
  rightElement,
  editable = true,
  containerClassName,
  inputClassName,
  onFocus,
  onBlur,
  ...rest
}: InputProps) => {
  const [focused, setFocused] = useState(false);

  return (
    <View className={cn('gap-2 self-stretch', containerClassName)}>
      {label ? <Text className="font-sans text-[13px] font-medium text-neutral-900">{label}</Text> : null}
      <View
        className={cn(
          'h-[52px] flex-row items-center gap-2 rounded-lg border-[1.5px] px-4',
          error ? 'border-danger bg-page' : focused ? 'border-brand bg-page' : 'border-transparent bg-surface',
          !editable && 'opacity-60',
        )}
      >
        <TextInput
          accessibilityLabel={rest.accessibilityLabel ?? label}
          editable={editable}
          placeholderTextColor={tokens.text.muted}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          className={cn('h-full flex-1 font-sans text-[14px] text-neutral-900 web:outline-none', inputClassName)}
          {...rest}
        />
        {rightElement ? <View className="items-center justify-center">{rightElement}</View> : null}
      </View>
      {error ? (
        <Text className="font-sans text-[12px] text-danger-text">{error}</Text>
      ) : helperText ? (
        <Text className="font-sans text-[12px] text-muted">{helperText}</Text>
      ) : null}
    </View>
  );
};
