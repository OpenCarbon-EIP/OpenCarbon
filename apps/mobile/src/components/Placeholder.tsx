import { Text } from 'react-native';
import { ScreenContainer } from '@/components/ScreenContainer';

// Écran "à venir" pour les onglets non encore implémentés (dashboard, offers, messages).
export const Placeholder = ({ title }: { title: string }) => {
  return (
    <ScreenContainer centered>
      <Text className="text-center font-sans text-[28px] font-bold tracking-tight text-brand">{title}</Text>
      <Text className="text-center font-sans text-[15px] text-muted">Bientôt disponible</Text>
    </ScreenContainer>
  );
};
