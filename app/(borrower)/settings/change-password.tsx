// app/(borrower)/settings/change-password.tsx
import { View, StyleSheet, ScrollView, TextInput } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Colors, Spacing, BorderRadius } from '@/theme';

export default function ChangePasswordScreen() {
  const router = useRouter();
  const [current, setCurrent] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const handleChange = () => {
    if (newPassword !== confirm) {
      alert('Passwords do not match');
      return;
    }
    if (newPassword.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }
    alert('Password changed successfully');
    router.back();
  };

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.container}>
        <AppText size="2xl" weight="bold" style={styles.title}>Change Password</AppText>

        <View style={styles.card}>
          <AppText size="md" weight="semibold" style={styles.label}>Current Password</AppText>
          <TextInput style={styles.input} secureTextEntry value={current} onChangeText={setCurrent} />

          <AppText size="md" weight="semibold" style={styles.label}>New Password</AppText>
          <TextInput style={styles.input} secureTextEntry value={newPassword} onChangeText={setNewPassword} />

          <AppText size="md" weight="semibold" style={styles.label}>Confirm New Password</AppText>
          <TextInput style={styles.input} secureTextEntry value={confirm} onChangeText={setConfirm} />
        </View>

        <AppButton title="Update Password" onPress={handleChange} />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl },
  title: { marginTop: Spacing.md, marginBottom: Spacing.lg },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  label: { marginBottom: Spacing.xs, marginTop: Spacing.md },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    fontSize: 16,
    backgroundColor: Colors.white,
  },
});