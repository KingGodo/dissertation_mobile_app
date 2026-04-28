import { View, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useRef, useState } from 'react';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Colors, Spacing, BorderRadius } from '@/theme';

const OTP_LENGTH = 6;

export default function VerifyOTPScreen() {
  const router = useRouter();
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text.slice(-1); // only last char
    setOtp(newOtp);
    setError('');
    if (text && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length < OTP_LENGTH) {
      setError('Please enter the complete 6-digit code');
      return;
    }
    setLoading(true);
    // TODO: wire to API
    setTimeout(() => {
      setLoading(false);
      router.push('/(auth)/reset-password');
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: Colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="dark" />
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <AppText size="lg">←</AppText>
      </TouchableOpacity>

      <View style={styles.container}>
        <View style={styles.iconBox}>
          <AppText style={{ fontSize: 40 }}>📱</AppText>
        </View>

        <AppText size="2xl" weight="bold" style={{ marginBottom: Spacing.sm }}>
          Verify Your Code
        </AppText>
        <AppText size="md" color={Colors.textSecondary} align="center" style={styles.subtitle}>
          Enter the 6-digit code sent to your email
        </AppText>

        {/* OTP Boxes */}
        <View style={styles.otpRow}>
          {Array(OTP_LENGTH).fill(0).map((_, i) => (
            <TextInput
              key={i}
              ref={(ref) => { inputRefs.current[i] = ref; }}
              style={[
                styles.otpBox,
                otp[i] ? styles.otpBoxFilled : null,
                error ? styles.otpBoxError : null,
              ]}
              value={otp[i]}
              onChangeText={(text) => handleChange(text, i)}
              onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, i)}
              keyboardType="number-pad"
              maxLength={1}
              textAlign="center"
              selectTextOnFocus
            />
          ))}
        </View>

        {error ? (
          <AppText size="sm" color={Colors.danger} align="center" style={{ marginTop: Spacing.sm }}>
            {error}
          </AppText>
        ) : null}

        <AppButton
          title="Verify Code"
          onPress={handleVerify}
          loading={loading}
          style={styles.verifyBtn}
        />

        {/* Resend */}
        <View style={styles.resendRow}>
          <AppText size="sm" color={Colors.textSecondary}>Did not receive it? </AppText>
          <TouchableOpacity>
            <AppText size="sm" color={Colors.primary} weight="medium">Resend Code</AppText>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  back: { position: 'absolute', top: 56, left: Spacing.lg, zIndex: 10, padding: Spacing.sm },
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.lg },
  iconBox: {
    width: 88, height: 88, borderRadius: 44,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  subtitle: { lineHeight: 24, marginBottom: Spacing.xl, paddingHorizontal: Spacing.md },
  otpRow: { flexDirection: 'row', gap: 10, marginBottom: Spacing.md },
  otpBox: {
    width: 48, height: 56,
    borderWidth: 1.5, borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.white,
    fontSize: 22, fontWeight: '700', color: Colors.text,
  },
  otpBoxFilled: { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  otpBoxError: { borderColor: Colors.danger },
  verifyBtn: { width: '100%', marginTop: Spacing.md },
  resendRow: { flexDirection: 'row', marginTop: Spacing.lg },
});