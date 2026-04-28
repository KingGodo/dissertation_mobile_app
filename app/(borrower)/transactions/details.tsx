// app/(borrower)/transactions/details.tsx
import { View, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { Colors, Spacing, BorderRadius } from '@/theme';
import { Ionicons } from '@expo/vector-icons';

export default function TransactionDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // Mock data – in real app, fetch based on id
  const transaction = {
    id: id || '1',
    type: 'payment',
    amount: 450,
    date: '2025-05-15',
    time: '10:32 AM',
    description: 'Loan repayment',
    loanId: 'LN-1001',
    status: 'completed',
    reference: 'TXN-20250515-001',
    method: 'Mobile Money',
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  const getIcon = () => {
    switch (transaction.type) {
      case 'payment': return 'arrow-down-circle';
      case 'disbursement': return 'arrow-up-circle';
      default: return 'document-text';
    }
  };

  const getColor = () => {
    switch (transaction.type) {
      case 'payment': return Colors.danger;
      case 'disbursement': return Colors.success;
      default: return Colors.textSecondary;
    }
  };

  const getTitle = () => {
    switch (transaction.type) {
      case 'payment': return 'Payment Sent';
      case 'disbursement': return 'Money Received';
      default: return 'Transaction';
    }
  };

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.iconContainer}>
          <View style={[styles.iconCircle, { backgroundColor: getColor() + '20' }]}>
            <Ionicons name={getIcon()} size={56} color={getColor()} />
          </View>
        </View>

        <AppText size="3xl" weight="bold" style={styles.amount} color={getColor()}>
          {transaction.type === 'payment' ? '-' : '+'}${transaction.amount}
        </AppText>
        <AppText size="lg" weight="semibold">{getTitle()}</AppText>
        <View style={styles.statusBadge}>
          <AppText size="sm" color={Colors.success} weight="medium">{transaction.status.toUpperCase()}</AppText>
        </View>

        <View style={styles.card}>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Description</AppText>
            <AppText size="sm" weight="medium">{transaction.description}</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Date</AppText>
            <AppText size="sm" weight="medium">{formatDate(transaction.date)}</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Time</AppText>
            <AppText size="sm" weight="medium">{transaction.time}</AppText>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Transaction ID</AppText>
            <AppText size="sm" weight="medium">{transaction.reference}</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Loan ID</AppText>
            <AppText size="sm" weight="medium">{transaction.loanId}</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Payment method</AppText>
            <AppText size="sm" weight="medium">{transaction.method}</AppText>
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl, alignItems: 'center' },
  iconContainer: { marginTop: Spacing.xl, marginBottom: Spacing.md },
  iconCircle: { width: 100, height: 100, borderRadius: 50, alignItems: 'center', justifyContent: 'center' },
  amount: { marginBottom: Spacing.xs },
  statusBadge: { marginTop: Spacing.sm, paddingHorizontal: Spacing.md, paddingVertical: 4, backgroundColor: Colors.successLight, borderRadius: BorderRadius.sm },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    width: '100%',
    marginTop: Spacing.xl,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: Spacing.sm },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: Spacing.md },
});