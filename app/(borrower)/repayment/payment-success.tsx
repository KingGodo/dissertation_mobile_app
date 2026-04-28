// app/(borrower)/repayment/payment-success.tsx
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Colors, Spacing, BorderRadius } from '@/theme';
import { Ionicons } from '@expo/vector-icons';

export default function PaymentSuccessScreen() {
  const router = useRouter();

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.iconContainer}>
          <Ionicons name="checkmark-circle" size={80} color={Colors.success} />
        </View>
        <AppText size="2xl" weight="bold" style={styles.title}>Payment Successful!</AppText>
        <AppText size="md" color={Colors.textSecondary} align="center" style={styles.message}>
          Your payment of $450 has been processed successfully.
        </AppText>

        <View style={styles.card}>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Transaction ID</AppText>
            <AppText size="sm" weight="medium">TXN-20250515-001</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Date</AppText>
            <AppText size="sm" weight="medium">May 15, 2025</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Amount paid</AppText>
            <AppText size="sm" weight="bold" color={Colors.success}>$450</AppText>
          </View>
        </View>

        <View style={styles.buttonGroup}>
          <AppButton
            title="View Receipt"
            variant="outline"
            onPress={() => router.push('/(borrower)/repayment/receipt')}
            style={styles.button}
          />
          <AppButton
            title="Back to Dashboard"
            onPress={() => router.replace('/(borrower)/(tabs)/dashboard')}
            style={styles.button}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.lg },
  iconContainer: { marginBottom: Spacing.xl },
  title: { marginBottom: Spacing.sm, textAlign: 'center' },
  message: { marginBottom: Spacing.xl, lineHeight: 22, textAlign: 'center' },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    width: '100%',
    marginBottom: Spacing.xl,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: Spacing.xs },
  buttonGroup: { width: '100%', gap: Spacing.md },
  button: { marginVertical: 0 },
});