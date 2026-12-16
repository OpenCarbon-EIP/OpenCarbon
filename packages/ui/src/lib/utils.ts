import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Fusionne proprement les classes Tailwind / NativeWind (équivalent `cn` de shadcn/ui & React Native Reusables).
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
