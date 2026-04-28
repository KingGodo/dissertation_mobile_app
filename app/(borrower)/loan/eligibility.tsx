import { View, StyleSheet, ScrollView } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Colors, Spacing, BorderRadius } from '@/theme';

export default function EligibilityScreen() {
  const router = useRouter();
  const [checking, setChecking] = useState(false);
  const [eligible, setEligible] = useState<boolean | null>(null);

  const handleCheck = () => {
    setChecking(true);
    setTimeout(() => {
      // Simulate API check – borrower with score 685 is eligible.
      setEligible(true);
      setChecking(false);
    }, 1500);
  };

  if (eligible === true) {
    return (
      <ScreenWrapper>
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.successIcon}>
            <AppText style={{ fontSize: 64 }}>✅</AppText>
          </View>
          <AppText size="2xl" weight="bold" style={styles.title}>You are Eligible!</AppText>
          <AppText size="md" color={Colors.textSecondary} align="center" style={styles.message}>
            Based on your credit score and history, you qualify for a loan.
          </AppText>
          <AppButton
            title="Continue Application"
            onPress={() => router.push('/(borrower)/loan/apply')}
            style={styles.button}
          />
        </ScrollView>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.container}>
        <AppText size="2xl" weight="bold" style={styles.title}>Eligibility Check</AppText>
        <AppText size="sm" color={Colors.textSecondary} style={styles.subtitle}>
          We will quickly check if you qualify for a loan.
        </AppText>

        <View style={styles.card}>
          <AppText size="md" weight="semibold">What we check</AppText>
          <View style={styles.checkItem}>
            <AppText size="sm">✓ Credit score</AppText>
          </View>
          <View style={styles.checkItem}>
            <AppText size="sm">✓ Active loans</AppText>
          </View>
          <View style={styles.checkItem}>
            <AppText size="sm">✓ Payment history</AppText>
          </View>
        </View>

        <AppButton
          title={checking ? "Checking..." : "Check Eligibility"}
          onPress={handleCheck}
          loading={checking}
          disabled={checking}
        />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl, alignItems: 'center' },
  title: { marginTop: Spacing.md, marginBottom: Spacing.xs, textAlign: 'center' },
  subtitle: { marginBottom: Spacing.lg, textAlign: 'center' },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    width: '100%',
    marginBottom: Spacing.lg,
  },
  checkItem: { paddingVertical: Spacing.sm, borderBottomWidth: 1, borderBottomColor: Colors.border },
  successIcon: { marginVertical: Spacing.xl },
  message: { marginVertical: Spacing.lg, paddingHorizontal: Spacing.md },
  button: { marginTop: Spacing.md, width: '100%' },
});