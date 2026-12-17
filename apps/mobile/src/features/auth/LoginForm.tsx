import { useState } from 'react';
import { Text, View } from 'react-native';
import { useLogin } from '@opencarbon/api/react';
import { LoginSchema } from '@opencarbon/api';
import { Button, Input } from '@opencarbon/ui';

export const LoginForm = () => {
  const login = useLogin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldError, setFieldError] = useState<string | null>(null);

  const onSubmit = () => {
    setFieldError(null);
    const parsed = LoginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setFieldError(parsed.error.issues[0]?.message ?? 'Champs invalides');
      return;
    }
    login.mutate(parsed.data);
  };

  return (
    <View className="gap-3">
      <Input
        label="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        autoComplete="email"
        placeholder="prenom@entreprise.fr"
      />
      <Input label="Mot de passe" value={password} onChangeText={setPassword} secureTextEntry placeholder="••••••••" />
      {fieldError ? <Text className="font-sans text-[13px] text-danger-text">{fieldError}</Text> : null}
      {login.isError ? <Text className="font-sans text-[13px] text-danger-text">{login.error.message}</Text> : null}
      <Button label="Se connecter" variant="primary" size="lg" fullWidth onPress={onSubmit} loading={login.isPending} />
    </View>
  );
};
