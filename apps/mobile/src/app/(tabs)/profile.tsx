import { Text, View } from 'react-native';
import { ROLE_LABELS } from '@opencarbon/api';
import { useAuthContext, useLogout } from '@opencarbon/api/react';
import { Avatar, Badge, Button } from '@opencarbon/ui';
import { ScreenContainer } from '@/components/ScreenContainer';

const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0]?.[0] ?? ''}${parts[1]?.[0] ?? ''}`;
  }
  return name.slice(0, 2);
};

export default function ProfileScreen() {
  const { user } = useAuthContext();
  const logout = useLogout();

  const displayName = user?.consultant?.first_name ?? user?.company?.company_name ?? user?.email ?? 'Utilisateur';

  return (
    <ScreenContainer>
      <View className="flex-row items-center gap-3.5">
        <Avatar
          initials={getInitials(displayName)}
          type={user?.role === 'COMPANY' ? 'company' : 'person'}
          tone="mint"
          size="lg"
        />
        <View className="flex-1 gap-1">
          <Text className="font-sans text-[22px] font-bold text-neutral-900">{displayName}</Text>
          <Text className="font-sans text-[14px] text-muted">{user?.email}</Text>
          {user ? <Badge label={ROLE_LABELS[user.role]} tone="mintSoft" /> : null}
        </View>
      </View>
      <View className="flex-1" />
      <Button
        label="Se déconnecter"
        variant="secondary"
        size="lg"
        fullWidth
        onPress={() => logout.mutate()}
        loading={logout.isPending}
      />
    </ScreenContainer>
  );
}
