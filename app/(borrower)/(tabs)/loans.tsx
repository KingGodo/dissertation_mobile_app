import { View, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Loader } from '@/components/common/Loader';
import { Colors, Spacing, BorderRadius } from '@/theme';
import api from '@/lib/axios';
import { useAuthStore } from '@/store/auth.store';
import { formatCurrency, formatDate } from '@/utils/formatters';

// ── API helpers ───────────────────────────────────────────────────────────
const fetchMyBorrowerRecord = async () => {
  const res = await api.get('/borrowers/me');
  return res.data.data;
};

const fetchUserLoans = async (borrowerId: string) => {
  const res = await api.get(`/loans/borrower/${borrowerId}`);
  return res.data.data;
};

const calculateProgress = (loan: any) => {
  const totalPaid = loan.principal_amount - (loan.remaining_balance ?? loan.principal_amount);
  return totalPaid / loan.principal_amount;
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active': return Colors.success;
    case 'completed': return Colors.info;
    case 'late': return Colors.warning;
    case 'defaulted': return Colors.danger;
    default: return Colors.textSecondary;
  }
};

const getStatusLabel = (status: string) => {
  return status.charAt(0).toUpperCase() + status.slice(1);
};

export default function LoansScreen() {
  const router = useRouter();
  const token = useAuthStore((state) => state.token);

  const { data: borrower, isLoading: borrowerLoading } = useQuery({
    queryKey: ['borrower-me'],
    queryFn: fetchMyBorrowerRecord,
    enabled: !!token,
  });

  const borrowerId = borrower?.borrower_id;

  const { data: loans = [], isLoading: loansLoading, refetch: refetchLoans } = useQuery({
    queryKey: ['user-loans', borrowerId],
    queryFn: () => fetchUserLoans(borrowerId!),
    enabled: !!borrowerId,
  });

  const isLoading = borrowerLoading || loansLoading;

  const onRefresh = () => {
    refetchLoans();
  };

  const renderLoan = ({ item: loan }: { item: any }) => {
    const status = loan.loan_status;
    const progress = calculateProgress(loan);
    const showPayButton = status === 'active' || status === 'late';

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <AppText size="sm" color={Colors.textSecondary}>Loan #{loan.loan_id.slice(0, 8)}</AppText>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(status) + '20' }]}>
            <AppText size="xs" weight="medium" color={getStatusColor(status)}>
              {getStatusLabel(status)}
            </AppText>
          </View>
        </View>

        <AppText size="2xl" weight="bold">{formatCurrency(loan.principal_amount)}</AppText>

        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>
          <View style={styles.progressLabels}>
            <AppText size="xs" color={Colors.textSecondary}>
              Paid: {formatCurrency(loan.principal_amount - (loan.remaining_balance ?? loan.principal_amount))}
            </AppText>
            <AppText size="xs" color={Colors.textSecondary}>
              Left: {formatCurrency(loan.remaining_balance ?? loan.principal_amount)}
            </AppText>
          </View>
        </View>

        <View style={styles.detailsRow}>
          <View>
            <AppText size="xs" color={Colors.textSecondary}>Interest rate</AppText>
            <AppText size="sm" weight="medium">{loan.interest_rate}% p.a.</AppText>
          </View>
          <View>
            <AppText size="xs" color={Colors.textSecondary}>Start date</AppText>
            <AppText size="sm">{formatDate(loan.start_date)}</AppText>
          </View>
          <View>
            <AppText size="xs" color={Colors.textSecondary}>End date</AppText>
            <AppText size="sm">{formatDate(loan.end_date)}</AppText>
          </View>
        </View>

        {showPayButton && (
          <AppButton
            title="Pay now"
            size="sm"
            onPress={() => router.push(`/(borrower)/repayment/make-payment?loanId=${loan.loan_id}`)}
            style={styles.payButton}
          />
        )}
      </View>
    );
  };

  if (isLoading) return <Loader />;

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <AppText size="2xl" weight="bold" style={styles.title}>My Loans</AppText>
        {loans.length === 0 ? (
          <View style={styles.emptyCard}>
            <AppText size="md" color={Colors.textSecondary}>You have no loans yet.</AppText>
            <AppButton
              title="Apply for a loan"
              variant="outline"
              onPress={() => router.push('/(borrower)/loan/products')}
              style={styles.applyButton}
            />
          </View>
        ) : (
          <FlatList
            data={loans}
            keyExtractor={(item) => item.loan_id}
            renderItem={renderLoan}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            refreshControl={<RefreshControl refreshing={isLoading} onRefresh={onRefresh} />}
          />
        )}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: Spacing.lg, paddingTop: Spacing.md },
  title: { marginBottom: Spacing.lg },
  list: { paddingBottom: Spacing.xl },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  progressContainer: {
    marginVertical: Spacing.md,
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: Spacing.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.sm,
    marginBottom: Spacing.md,
  },
  payButton: { marginTop: Spacing.sm },
  emptyCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    alignItems: 'center',
  },
  applyButton: { marginTop: Spacing.md },
});