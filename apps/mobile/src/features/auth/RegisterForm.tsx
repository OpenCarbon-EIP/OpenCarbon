import { useState } from 'react';
import { Text, View } from 'react-native';
import { useRegister } from '@opencarbon/api/react';
import { RegisterSchema, type RegisterInput, type Role } from '@opencarbon/api';
import { Button, Input } from '@opencarbon/ui';
import { RoleToggle } from './RoleToggle';

export const RegisterForm = () => {
  const register = useRegister();

  const [role, setRole] = useState<Role>('CONSULTANT');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Consultant
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [professionalTitle, setProfessionalTitle] = useState('');
  // Company
  const [companyName, setCompanyName] = useState('');
  const [companySize, setCompanySize] = useState('');

  const [fieldError, setFieldError] = useState<string | null>(null);

  const onSubmit = () => {
    setFieldError(null);
    const payload: RegisterInput =
      role === 'CONSULTANT'
        ? {
            role,
            email,
            password,
            first_name: firstName,
            last_name: lastName,
            professional_title: professionalTitle,
          }
        : {
            role,
            email,
            password,
            company_name: companyName,
            ...(companySize ? { company_size: Number(companySize) } : {}),
          };

    const parsed = RegisterSchema.safeParse(payload);
    if (!parsed.success) {
      setFieldError(parsed.error.issues[0]?.message ?? 'Champs invalides');
      return;
    }
    register.mutate(parsed.data);
  };

  return (
    <View className="gap-3">
      <RoleToggle value={role} onChange={setRole} />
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

      {role === 'CONSULTANT' ? (
        <>
          <Input label="Prénom" value={firstName} onChangeText={setFirstName} />
          <Input label="Nom" value={lastName} onChangeText={setLastName} />
          <Input label="Titre professionnel" value={professionalTitle} onChangeText={setProfessionalTitle} />
        </>
      ) : (
        <>
          <Input label="Nom de l'entreprise" value={companyName} onChangeText={setCompanyName} />
          <Input
            label="Taille de l'entreprise (optionnel)"
            value={companySize}
            onChangeText={setCompanySize}
            keyboardType="number-pad"
          />
        </>
      )}

      {fieldError ? <Text className="font-sans text-[13px] text-danger-text">{fieldError}</Text> : null}
      {register.isError ? (
        <Text className="font-sans text-[13px] text-danger-text">{register.error.message}</Text>
      ) : null}
      <Button
        label="Créer mon compte"
        variant="primary"
        size="lg"
        fullWidth
        onPress={onSubmit}
        loading={register.isPending}
      />
    </View>
  );
};
