import { ScrollView, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RegisterForm } from '@/features/auth/RegisterForm';

export default function RegisterScreen() {
  return (
    <SafeAreaView className="flex-1 bg-page">
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }} keyboardShouldPersistTaps="handled">
        <Text className="mb-2 font-sans text-[28px] font-bold tracking-tight text-brand">Créer un compte</Text>
        <RegisterForm />
        <View className="mt-2 flex-row justify-center">
          <Text className="font-sans text-[14px] text-neutral-800">Déjà inscrit ? </Text>
          <Link href="/(auth)/login" className="font-sans text-[14px] font-semibold text-brand">
            Se connecter
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
