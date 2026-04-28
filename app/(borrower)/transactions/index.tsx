// app/(borrower)/transactions/index.tsx
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { Colors, Spacing, BorderRadius } from '@/theme';
import { Ionicons } from '@expo/vector-icons';

type Transaction = {
  id: string;
  type: 'payment' | 'disbursement' | 'fee';
  amount: number;
  date: string;
  description: string;
  loanId?: string;
};

const mockTransactions: Transaction[] = [
  { id: '1', type: 'payment', amount: 450, date: '2025-05-15', description: 'Loan repayment', loanId: 'LN-1001' },
  { id: '2', type: 'payment', amount: 450, date: '2025-04-15', description: 'Loan repayment', loanId: 'LN-1001' },
  { id: '3', type: 'disbursement', amount: 5000, date: '2025-03-01', description: 'Loan disbursement', loanId: 'LN-1001' },
  { id: '4', type: 'fee', amount: 50, date: '2025-03-01', description: 'Processing fee', loanId: 'LN-1001' },
];

export default function TransactionsScreen() {
  const router = useRouter();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'payment': return 'arrow-down-circle-outline';
      case 'disbursement': return 'arrow-up-circle-outline';
      case 'fee': return 'alert-circle-outline';
      default: return 'document-outline';
    }
  };

  const getColor = (type: Transaction['type']) => {
    switch (type) {
      case 'payment': return Colors.danger;
      case 'disbursement': return Colors.success;
      case 'fee': return Colors.warning;
      default: return Colors.textSecondary;
    }
  };

  const renderItem = ({ item }: { item: Transaction }) => (
    <TouchableOpacity
      style={styles.transactionCard}
      activeOpacity={0.7}
      onPress={() => router.push({ pathname: '/(borrower)/transactions/details', params: { id: item.id } })}
    >
      <View style={styles.left}>
        <View style={[styles.iconCircle, { backgroundColor: getColor(item.type) + '20' }]}>
          <Ionicons name={getIcon(item.type)} size={24} color={getColor(item.type)} />
        </View>
        <View>
          <AppText size="md" weight="semibold">{item.description}</AppText>
          <AppText size="xs" color={Colors.textSecondary}>{formatDate(item.date)}</AppText>
        </View>
      </View>
      <View style={styles.right}>
        <AppText size="lg" weight="bold" color={getColor(item.type)}>
          {item.type === 'payment' ? '-' : '+'}${item.amount}
        </AppText>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.header}>
          <AppText size="2xl" weight="bold">Transactions</AppText>
        </View>

        <FlatList
          data={mockTransactions}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <AppText size="md" color={Colors.textSecondary}>No transactions</AppText>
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
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  iconCircle: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  right: { alignItems: 'flex-end' },
  emptyState: { alignItems: 'center', paddingVertical: Spacing.xl },
});