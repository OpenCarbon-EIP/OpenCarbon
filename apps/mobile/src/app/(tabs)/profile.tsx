import { StyleSheet, Text, View } from 'react-native';
import { activeCompany, ROLE_LABELS } from '@opencarbon/api';
import { useAuthContext, useLogout } from '@opencarbon/api/react';
import { ScreenContainer } from '@/components/ScreenContainer';
import { Button } from '@/components/Button';
import { useTheme } from '@/theme/useTheme';

export default function ProfileScreen() {
  const theme = useTheme();
  const { user } = useAuthContext();
  const logout = useLogout();

  const company = user ? activeCompany(user) : null;
  const displayName = user?.consultant?.first_name ?? company?.company_name ?? user?.email ?? 'Utilisateur';
  // company_members n'existe qu'une fois le profil complet chargé (/users/me) : pas d'alerte sur le profil minimal.
  const pendingApproval = !company && user?.company_members?.some((member) => member.status === 'PENDING_APPROVAL');
  const missingCompany = user?.role === 'COMPANY' && user.company_members !== undefined && !company && !pendingApproval;

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={[styles.name, { color: theme.colors.primary }]}>{displayName}</Text>
        <Text style={{ color: theme.colors.onBackground, fontFamily: 'Poppins' }}>{user?.email}</Text>
        <Text style={{ color: theme.colors.tertiary, fontFamily: 'Poppins' }}>
          {user ? ROLE_LABELS[user.role] : null}
        </Text>
        {pendingApproval ? (
          <Text style={{ color: theme.colors.tertiary, fontFamily: 'Poppins' }}>
            Adhésion à votre entreprise en attente de validation
          </Text>
        ) : null}
        {missingCompany ? (
          <Text style={{ color: theme.colors.danger, fontFamily: 'Poppins' }}>Aucune entreprise rattachée</Text>
        ) : null}
      </View>
      <View style={styles.spacer} />
      <Button label="Se déconnecter" variant="secondary" onPress={() => logout.mutate()} loading={logout.isPending} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { gap: 4 },
  name: { fontFamily: 'Anton', fontSize: 28 },
  spacer: { flex: 1 },
});
