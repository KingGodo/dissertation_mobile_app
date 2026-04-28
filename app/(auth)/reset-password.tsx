import { View, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Colors, Spacing, BorderRadius } from '@/theme';

function PasswordField({ label, value, onChange, placeholder, error }: any) {
  const [show, setShow] = useState(false);
  return (
    <View style={{ marginBottom: Spacing.md }}>
      <AppText size="sm" weight="medium" style={{ marginBottom: 6 }}>{label}</AppText>
      <View style={[styles.inputWrapper, error && styles.inputError]}>
        <TextInput
          value={value} onChangeText={onChange}
          placeholder={placeholder} placeholderTextColor={Colors.textMuted}
          secureTextEntry={!show} style={styles.input}
        />
        <TouchableOpacity onPress={() => setShow(!show)}>
          <AppText size="sm" color={Colors.primary} weight="medium">{show ? 'Hide' : 'Show'}</AppText>
        </TouchableOpacity>
      </View>
      {error ? <AppText size="xs" color={Colors.danger} style={{ marginTop: 4 }}>{error}</AppText> : null}
    </View>
  );
}

function StrengthBar({ password }: { password: string }) {
  const getStrength = () => {
    if (password.length < 6) return 0;
    let score = 1;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  };
  const strength = getStrength();
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
  const colors = ['', Colors.danger, Colors.warning, Colors.warning, Colors.success, Colors.success];

  if (!password) return null;
  return (
    <View style={{ marginBottom: Spacing.md }}>
      <View style={styles.strengthRow}>
        {[1,2,3,4,5].map(i => (
          <View key={i} style={[styles.strengthSegment, { backgroundColor: i <= strength ? colors[strength] : Colors.border }]} />
        ))}
      </View>
      <AppText size="xs" color={colors[strength]} style={{ marginTop: 4 }}>{labels[strength]}</AppText>
    </View>
  );
}

export default function ResetPasswordScreen() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const handleReset = () => {
    const newErrors: any = {};
    if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (password !== confirm) newErrors.confirm = 'Passwords do not match';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace('/(auth)/login');
    }, 1500);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: Colors.background }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar style="dark" />
      <TouchableOpacity style={stylesBase.back} onPress={() => router.back()}>
        <AppText size="lg">←</AppText>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={stylesBase.scroll} keyboardShouldPersistTaps="handled">
        <View style={stylesBase.iconBox}>
          <AppText style={{ fontSize: 40 }}>🔒</AppText>
        </View>
        <AppText size="2xl" weight="bold" style={{ marginBottom: Spacing.sm }}>Create New Password</AppText>
        <AppText size="md" color={Colors.textSecondary} style={{ marginBottom: Spacing.xl, lineHeight: 24 }}>
          Your new password must be different from your previous password.
        </AppText>

        <View style={stylesBase.card}>
          <PasswordField
            label="New Password" value={password} onChange={setPassword}
            placeholder="Min. 6 characters" error={errors.password}
          />
          <StrengthBar password={password} />
          <PasswordField
            label="Confirm Password" value={confirm} onChange={setConfirm}
            placeholder="Repeat new password" error={errors.confirm}
          />
          <AppButton title="Reset Password" onPress={handleReset} loading={loading} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const stylesBase = StyleSheet.create({
  back: { position: 'absolute', top: 56, left: Spacing.lg, zIndex: 10, padding: Spacing.sm },
  scroll: { flexGrow: 1, padding: Spacing.lg, paddingTop: 100 },
  iconBox: {
    width: 88, height: 88, borderRadius: 44,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.lg,
  },
  card: {
    backgroundColor: Colors.white, borderRadius: BorderRadius.xl,
    padding: Spacing.xl, shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
});

const styles = StyleSheet.create({
  inputWrapper: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1.5, borderColor: Colors.border,
    borderRadius: BorderRadius.md, backgroundColor: Colors.white,
    paddingHorizontal: Spacing.md, minHeight: 50,
  },
  inputError: { borderColor: Colors.danger },
  input: { flex: 1, fontSize: 15, color: Colors.text, paddingVertical: Spacing.sm },
  strengthRow: { flexDirection: 'row', gap: 4, marginTop: Spacing.xs },
  strengthSegment: { flex: 1, height: 4, borderRadius: 2 },
});