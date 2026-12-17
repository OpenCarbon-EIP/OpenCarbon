import { ActivityIndicator, Text, View } from 'react-native';
import { useAuthContext, useLogout } from '@opencarbon/api/react';
import { Button } from '@opencarbon/ui';
import { ScreenContainer } from '@/components/ScreenContainer';
import { useTheme } from '@/theme/useTheme';

/**
 * Écran affiché tant que la session stockée n'est pas confirmée :
 *  - `loading`     → spinner (évite le flash de l'écran de login)
 *  - `unreachable` → serveur injoignable, tokens conservés : réessayer ou changer de compte
 */
export const SessionStatus = () => {
  const theme = useTheme();
  const { status, retry } = useAuthContext();
  const logout = useLogout();

  if (status !== 'unreachable') {
    return (
      <View className="flex-1 items-center justify-center bg-page">
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <ScreenContainer centered>
      <Text className="text-center font-sans text-[28px] font-bold tracking-tight text-brand">Serveur injoignable</Text>
      <Text className="text-center font-sans text-[15px] text-muted">
        Impossible de vérifier votre session. Vérifiez votre connexion puis réessayez.
      </Text>
      <Button label="Réessayer" variant="primary" size="lg" fullWidth onPress={retry} />
      <Button
        label="Utiliser un autre compte"
        variant="secondary"
        size="lg"
        fullWidth
        onPress={() => logout.mutate()}
        loading={logout.isPending}
      />
    </ScreenContainer>
  );
};
