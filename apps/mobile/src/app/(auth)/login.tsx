import { Text, View } from 'react-native';
import { Link } from 'expo-router';
import { ScreenContainer } from '@/components/ScreenContainer';
import { LoginForm } from '@/features/auth/LoginForm';

export default function LoginScreen() {
  return (
    <ScreenContainer centered>
      <Text className="mb-2 text-center font-sans text-[34px] font-bold tracking-tight text-brand">OpenCarbon</Text>
      <LoginForm />
      <View className="mt-2 flex-row justify-center">
        <Text className="font-sans text-[14px] text-neutral-800">Pas encore de compte ? </Text>
        <Link href="/(auth)/register" className="font-sans text-[14px] font-semibold text-brand">
          Créer un compte
        </Link>
      </View>
    </ScreenContainer>
  );
}
