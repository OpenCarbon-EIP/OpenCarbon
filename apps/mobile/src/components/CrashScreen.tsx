import { StyleSheet, Text } from 'react-native';
import { Button } from '@/components/Button';
import { ScreenContainer } from '@/components/ScreenContainer';
import { useTheme } from '@/theme/useTheme';

export interface CrashScreenProps {
  /** Erreur interceptée par l'ErrorBoundary racine. Jamais affichée : son message peut être technique. */
  error: unknown;
  /** Remonte l'arbre de composants pour retenter un rendu. */
  resetError: () => void;
}

/** Écran de secours affiché quand une erreur de rendu non gérée remonte jusqu'à la racine de l'app. */
export const CrashScreen = ({ resetError }: CrashScreenProps) => {
  const theme = useTheme();
  return (
    <ScreenContainer centered>
      <Text style={[styles.title, { color: theme.colors.primary }]}>Une erreur est survenue</Text>
      <Text style={[styles.message, { color: theme.colors.onBackground }]}>
        L’application a rencontré un problème inattendu. Vous pouvez réessayer.
      </Text>
      <Button label="Réessayer" onPress={resetError} />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  title: { fontFamily: 'Anton', fontSize: 28, textAlign: 'center' },
  message: { fontFamily: 'Poppins', fontSize: 16, textAlign: 'center' },
});
