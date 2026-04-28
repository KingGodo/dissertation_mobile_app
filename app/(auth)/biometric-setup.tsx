import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Colors, Spacing, BorderRadius } from '@/theme';

export default function BiometricSetupScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleEnable = async () => {
    setLoading(true);
    // TODO: expo-local-authentication integration
    setTimeout(() => {
      setLoading(false);
      router.replace('/(borrower)/(tabs)/dashboard');
    }, 1500);
  };

  const handleSkip = () => {
    router.replace('/(borrower)/(tabs)/dashboard');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.content}>
        <View style={styles.biometricIcon}>
          <AppText style={{ fontSize: 72 }}>🔐</AppText>
        </View>

        <AppText size="2xl" weight="bold" align="center" style={{ marginBottom: Spacing.md }}>
          Enable Biometric Login
        </AppText>
        <AppText size="md" color={Colors.textSecondary} align="center" style={styles.desc}>
          Use your fingerprint or Face ID to log in quickly and securely — no password needed.
        </AppText>

        {/* Feature list */}
        <View style={styles.features}>
          {[
            { icon: '⚡', text: 'Instant access — one touch login' },
            { icon: '🛡️', text: 'Secure — uses your device biometrics' },
            { icon: '🔑', text: 'No need to remember your password' },
          ].map((f) => (
            <View key={f.text} style={styles.featureRow}>
              <AppText style={{ fontSize: 20 }}>{f.icon}</AppText>
              <AppText size="sm" color={Colors.text} style={{ flex: 1, marginLeft: Spacing.sm }}>
                {f.text}
              </AppText>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <AppButton
          title="Enable Biometrics"
          onPress={handleEnable}
          loading={loading}
        />
        <TouchableOpacity style={styles.skipBtn} onPress={handleSkip}>
          <AppText size="sm" color={Colors.textSecondary} align="center" weight="medium">
            Maybe Later
          </AppText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.lg },
  biometricIcon: {
    width: 140, height: 140, borderRadius: 70,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: Spacing.xl,
  },
  desc: { lineHeight: 26, marginBottom: Spacing.xl, paddingHorizontal: Spacing.md },
  features: {
    width: '100%', backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl, padding: Spacing.lg, gap: Spacing.md,
  },
  featureRow: { flexDirection: 'row', alignItems: 'center' },
  footer: {
    padding: Spacing.lg, paddingBottom: Spacing['2xl'], gap: Spacing.md,
  },
  skipBtn: { padding: Spacing.sm },
});