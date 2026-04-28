// app/(borrower)/(tabs)/credit-score.tsx
import { View, StyleSheet } from 'react-native';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { Colors, Spacing, BorderRadius } from '@/theme';

export default function CreditScoreScreen() {
  // Hardcoded demo values
  const score = 685;
  const rating = score >= 750 ? 'Excellent' : score >= 650 ? 'Good' : score >= 550 ? 'Fair' : 'Poor';
  const ratingColor = score >= 750 ? Colors.success : score >= 650 ? Colors.primary : Colors.warning;
  const lastUpdated = 'May 1, 2025';

  const factors = [
    { label: 'Payment history', value: 'On time', positive: true },
    { label: 'Credit utilization', value: '32%', positive: true },
    { label: 'Account age', value: '14 months', positive: true },
    { label: 'Recent inquiries', value: '2', positive: false },
  ];

  const improvementTip = score >= 650
    ? 'Continue on‑time payments to reach an excellent score.'
    : 'Make all payments on time and reduce credit card balances.';

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <AppText size="2xl" weight="bold">Credit Score</AppText>
          <AppText size="sm" color={Colors.textSecondary}>FICO Score 8</AppText>
        </View>

        {/* Big Score Display */}
        <View style={styles.scoreContainer}>
          <AppText size="4xl" weight="bold" color={ratingColor} style={styles.scoreNumber}>
            {score}
          </AppText>
          <View style={[styles.ratingBadge, { backgroundColor: ratingColor + '20' }]}>
            <AppText size="sm" weight="medium" color={ratingColor}>{rating}</AppText>
          </View>
          <AppText size="xs" color={Colors.textMuted} style={styles.lastUpdated}>
            Last updated: {lastUpdated}
          </AppText>
        </View>

        {/* Factors Card */}
        <View style={styles.infoCard}>
          <AppText size="md" weight="semibold" style={styles.sectionTitle}>Key factors</AppText>
          {factors.map((item) => (
            <View key={item.label} style={styles.factorRow}>
              <AppText size="sm" color={Colors.text}>{item.label}</AppText>
              <AppText
                size="sm"
                weight="medium"
                color={item.positive ? Colors.success : Colors.danger}
              >
                {item.value}
              </AppText>
            </View>
          ))}
        </View>

        {/* Tip Card */}
        <View style={styles.tipCard}>
          <AppText size="sm" weight="semibold" style={styles.tipTitle}>Improvement tip</AppText>
          <AppText size="sm" color={Colors.textSecondary}>{improvementTip}</AppText>
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  scoreNumber: {
    fontSize: 72,
    marginBottom: Spacing.sm,
  },
  ratingBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.sm,
  },
  lastUpdated: {
    marginTop: Spacing.xs,
  },
  infoCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  factorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tipCard: {
    backgroundColor: Colors.primaryLight,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
  },
  tipTitle: {
    marginBottom: Spacing.sm,
  },
});