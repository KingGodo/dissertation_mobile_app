// app/(borrower)/repayment/payment-history.tsx
import { View, StyleSheet, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Colors, Spacing, BorderRadius } from '@/theme';

type Payment = {
  id: string;
  loanId: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending';
};

const mockHistory: Payment[] = [
  { id: '1', loanId: 'LN-1001', amount: 450, date: '2025-04-15', status: 'completed' },
  { id: '2', loanId: 'LN-1001', amount: 450, date: '2025-03-15', status: 'completed' },
  { id: '3', loanId: 'LN-1002', amount: 320, date: '2025-02-10', status: 'completed' },
];

export default function PaymentHistoryScreen() {
  const router = useRouter();
  const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const renderItem = ({ item }: { item: Payment }) => (
    <View style={styles.historyCard}>
      <View>
        <AppText size="md" weight="semibold">Loan {item.loanId}</AppText>
        <AppText size="xs" color={Colors.textSecondary}>{formatDate(item.date)}</AppText>
      </View>
      <AppText size="lg" weight="bold">${item.amount}</AppText>
    </View>
  );

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.header}>
          <AppText size="2xl" weight="bold">Payment History</AppText>
        </View>

        <FlatList
          data={mockHistory}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <AppText size="md" color={Colors.textSecondary}>No payments yet</AppText>
            </View>
          }
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { marginTop: Spacing.md, marginBottom: Spacing.lg, paddingHorizontal: Spacing.lg },
  listContent: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl },
  historyCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  emptyState: { alignItems: 'center', paddingVertical: Spacing.xl },
});