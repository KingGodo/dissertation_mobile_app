// app/(borrower)/repayment/receipt.tsx
import { View, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Colors, Spacing, BorderRadius } from '@/theme';
import { Ionicons } from '@expo/vector-icons';

export default function ReceiptScreen() {
  const router = useRouter();

  const receipt = {
    transactionId: 'TXN-20250515-001',
    date: 'May 15, 2025',
    time: '10:32 AM',
    loanId: 'LN-1001',
    amount: 450,
    method: 'Mobile Money (EcoCash)',
    status: 'Completed',
  };

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerIcon}>
          <Ionicons name="receipt-outline" size={48} color={Colors.primary} />
        </View>
        <AppText size="2xl" weight="bold" style={styles.title}>Payment Receipt</AppText>

        <View style={styles.card}>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Transaction ID</AppText>
            <AppText size="sm" weight="medium">{receipt.transactionId}</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Date</AppText>
            <AppText size="sm" weight="medium">{receipt.date}</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Time</AppText>
            <AppText size="sm" weight="medium">{receipt.time}</AppText>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Loan ID</AppText>
            <AppText size="sm" weight="medium">{receipt.loanId}</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Amount paid</AppText>
            <AppText size="lg" weight="bold" color={Colors.success}>${receipt.amount}</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Payment method</AppText>
            <AppText size="sm" weight="medium">{receipt.method}</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Status</AppText>
            <AppText size="sm" weight="medium" color={Colors.success}>{receipt.status}</AppText>
          </View>
        </View>

        <AppButton
          title="Download Receipt"
          variant="outline"
          onPress={() => {}}
          style={styles.downloadButton}
        />
        <AppButton
          title="Back to Dashboard"
          onPress={() => router.replace('/(borrower)/(tabs)/dashboard')}
          style={styles.dashboardButton}
        />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl, alignItems: 'center' },
  headerIcon: { marginTop: Spacing.md, marginBottom: Spacing.sm },
  title: { marginBottom: Spacing.lg, textAlign: 'center' },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    width: '100%',
    marginBottom: Spacing.lg,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: Spacing.sm },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: Spacing.md },
  downloadButton: { width: '100%', marginBottom: Spacing.md },
  dashboardButton: { width: '100%' },
});