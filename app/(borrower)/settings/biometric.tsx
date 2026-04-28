// app/(borrower)/settings/biometric.tsx
import { View, StyleSheet, ScrollView, Switch } from 'react-native';
import { useState } from 'react';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Colors, Spacing, BorderRadius } from '@/theme';
import { Ionicons } from '@expo/vector-icons';

export default function BiometricScreen() {
  const [enabled, setEnabled] = useState(false);

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.iconContainer}>
          <Ionicons name="finger-print-outline" size={72} color={Colors.primary} />
        </View>
        <AppText size="2xl" weight="bold" style={styles.title}>Biometric Login</AppText>
        <AppText size="sm" color={Colors.textSecondary} align="center" style={styles.subtitle}>
          Use your fingerprint or face ID to log in quickly and securely.
        </AppText>

        <View style={styles.card}>
          <View style={styles.row}>
            <AppText size="md" weight="semibold">Enable Biometric Login</AppText>
            <Switch value={enabled} onValueChange={setEnabled} trackColor={{ false: Colors.border, true: Colors.primary }} />
          </View>
        </View>

        {enabled && (
          <AppButton title="Verify Now" onPress={() => alert('Biometric verification (simulated)')} />
        )}
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl, alignItems: 'center' },
  iconContainer: { marginTop: Spacing.xl, marginBottom: Spacing.md },
  title: { marginBottom: Spacing.sm, textAlign: 'center' },
  subtitle: { marginBottom: Spacing.lg, textAlign: 'center', paddingHorizontal: Spacing.md },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    width: '100%',
    marginBottom: Spacing.lg,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});