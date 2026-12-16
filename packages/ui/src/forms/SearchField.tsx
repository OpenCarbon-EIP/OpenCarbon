import type { ReactNode } from 'react';
import { TextInput, View, type TextInputProps } from 'react-native';
import { Search } from 'lucide-react-native';
import { tokens } from '@opencarbon/tokens';
import { ICON_STROKE_WIDTH } from '../icons';
import { cn } from '../lib/utils';

export interface SearchFieldProps extends TextInputProps {
  /** Icône de recherche (18px). Par défaut Icon/search de Lucide. */
  leftIcon?: ReactNode;
  rightElement?: ReactNode;
  containerClassName?: string;
  inputClassName?: string;
}

/**
 * Champ de recherche UI Kit 2.0 (Figma: 02 · Formulaires → Search Field #1293:797).
 * Hauteur 48px, rayon 16px, fond surface #F5F5F5, gap 10px, padding horizontal 14px.
 */
export const SearchField = ({
  leftIcon,
  rightElement,
  placeholder = 'Rechercher…',
  containerClassName,
  inputClassName,
  ...rest
}: SearchFieldProps) => {
  return (
    <View
      className={cn(
        'h-12 flex-row items-center gap-2.5 self-stretch rounded-[16px] bg-surface px-3.5',
        containerClassName,
      )}
    >
      {leftIcon ?? <Search size={18} strokeWidth={ICON_STROKE_WIDTH} color={tokens.icon.muted} />}
      <TextInput
        accessibilityRole="search"
        placeholder={placeholder}
        placeholderTextColor={tokens.text.muted}
        className={cn('h-full flex-1 font-sans text-[14px] text-neutral-900 web:outline-none', inputClassName)}
        {...rest}
      />
      {rightElement}
    </View>
  );
};
