import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Colors, Spacing, BorderRadius } from '@/theme';

export default function RegisterScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.iconBox}>
        <AppText style={{ fontSize: 56 }}>👤</AppText>
      </View>

      <AppText size="2xl" weight="bold" align="center" style={{ marginBottom: Spacing.sm }}>
        Account Creation
      </AppText>
      <AppText size="md" color={Colors.textSecondary} align="center" style={styles.desc}>
        Borrower accounts are created by your loan officer or administrator.
      </AppText>

      <View style={styles.infoCard}>
        <AppText size="sm" weight="semibold" color={Colors.text} style={{ marginBottom: Spacing.sm }}>
          How to get access:
        </AppText>
        {[
          '1. Visit your nearest CreditAI partner institution',
          '2. A loan officer will register you in the system',
          '3. You will receive your login credentials via SMS',
          '4. Log in and complete your profile',
        ].map((step) => (
          <AppText key={step} size="sm" color={Colors.textSecondary} style={{ marginBottom: 6, lineHeight: 20 }}>
            {step}
          </AppText>
        ))}
      </View>

      <AppButton
        title="Back to Login"
        onPress={() => router.replace('/(auth)/login')}
        style={{ marginTop: Spacing.xl }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: Colors.background,
    alignItems: 'center', justifyContent: 'center',
    padding: Spacing.lg,
  },
  iconBox: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: Spacing.xl,
  },
  desc: { lineHeight: 24, marginBottom: Spacing.xl, paddingHorizontal: Spacing.md },
  infoCard: {
    width: '100%', backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl, padding: Spacing.lg,
    borderLeftWidth: 4, borderLeftColor: Colors.primary,
  },
});