// app/(borrower)/(tabs)/payments.tsx
import { View, StyleSheet, FlatList, SectionList } from 'react-native';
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

// Types
interface Loan {
  loan_id: string;
  principal_amount: number;
  interest_rate: number;
  // other fields
}

interface Installment {
  schedule_id: string;
  loan_id: string;
  installment_number: number;
  due_date: string;
  amount_due: number;
  status: 'pending' | 'paid' | 'overdue' | 'waived';
}

// API helpers
const fetchMyBorrowerRecord = async () => {
  const res = await api.get('/borrowers/me');
  return res.data.data;
};

const fetchBorrowerLoans = async (borrowerId: string) => {
  const res = await api.get(`/loans/borrower/${borrowerId}`);
  return res.data.data as Loan[];
};

const fetchRepaymentSchedule = async (loanId: string) => {
  const res = await api.get(`/repayment-schedules/loan/${loanId}`);
  return res.data.data as Installment[];
};

export default function PaymentsScreen() {
  const router = useRouter();
  const token = useAuthStore((state) => state.token);

  // 1. Get borrower ID
  const { data: borrower, isLoading: borrowerLoading } = useQuery({
    queryKey: ['borrower-me'],
    queryFn: fetchMyBorrowerRecord,
    enabled: !!token,
  });

  const borrowerId = borrower?.borrower_id;

  // 2. Get all loans for this borrower
  const { data: loans, isLoading: loansLoading } = useQuery({
    queryKey: ['borrower-loans', borrowerId],
    queryFn: () => fetchBorrowerLoans(borrowerId!),
    enabled: !!borrowerId,
  });

  // 3. For each loan, fetch repayment schedule (parallel queries)
  const scheduleQueries = useQuery({
    queryKey: ['repayment-schedules', loans],
    queryFn: async () => {
      if (!loans || loans.length === 0) return [];
      const schedules = await Promise.all(
        loans.map((loan) => fetchRepaymentSchedule(loan.loan_id))
      );
      return schedules.flat();
    },
    enabled: loans && loans.length > 0,
  });

  const isLoading = borrowerLoading || loansLoading || scheduleQueries.isLoading;
  const schedules = scheduleQueries.data || [];

  // Compute sections: Overdue, Upcoming, Paid
  const today = new Date();
  const overdue: Installment[] = [];
  const upcoming: Installment[] = [];
  const paid: Installment[] = [];

  schedules.forEach((inst) => {
    const dueDate = new Date(inst.due_date);
    if (inst.status === 'paid') {
      paid.push(inst);
    } else if (dueDate < today) {
      overdue.push(inst);
    } else {
      upcoming.push(inst);
    }
  });

  // Sort each group by due date (ascending)
  const sortByDate = (a: Installment, b: Installment) =>
    new Date(a.due_date).getTime() - new Date(b.due_date).getTime();
  overdue.sort(sortByDate);
  upcoming.sort(sortByDate);
  paid.sort(sortByDate);

  const sections = [
    { title: 'Overdue', data: overdue, color: Colors.danger, bg: Colors.dangerLight },
    { title: 'Upcoming', data: upcoming, color: Colors.warning, bg: Colors.warningLight },
    { title: 'Paid', data: paid, color: Colors.success, bg: Colors.successLight },
  ].filter((section) => section.data.length > 0);

  const totalDue = upcoming.reduce((sum, inst) => sum + inst.amount_due, 0) +
                   overdue.reduce((sum, inst) => sum + inst.amount_due, 0);
  const nextPayment = upcoming.length > 0 ? upcoming[0].amount_due : null;

  const formatDueDate = (dateString: string) => formatDate(dateString);

  const renderPaymentItem = ({ item }: { item: Installment }) => {
    const section = sections.find((s) => s.data.includes(item));
    const isOverdue = section?.title === 'Overdue';
    const isPaid = item.status === 'paid';

    return (
      <View style={[styles.paymentRow, isOverdue && styles.overdueRow]}>
        <View style={styles.paymentLeft}>
          <AppText size="md" weight="semibold">
            Installment #{item.installment_number}
          </AppText>
          <AppText size="xs" color={Colors.textSecondary}>
            Due {formatDueDate(item.due_date)}
          </AppText>
        </View>
        <View style={styles.paymentRight}>
          <AppText size="lg" weight="bold" style={{ color: isOverdue ? Colors.danger : Colors.text }}>
            {formatCurrency(item.amount_due)}
          </AppText>
          {!isPaid && (
            <View style={styles.buttonWrapper}>
              <AppButton
                title="Pay"
                size="sm"
                onPress={() => router.push({
                  pathname: '/(borrower)/repayment/make-payment',
                  params: { scheduleId: item.schedule_id, amount: item.amount_due, loanId: item.loan_id }
                })}
              />
            </View>
          )}
        </View>
      </View>
    );
  };

  const renderSectionHeader = ({ section: { title, color } }: any) => (
    <View style={styles.sectionHeader}>
      <AppText size="sm" weight="semibold" color={color}>
        {title}
      </AppText>
    </View>
  );

  if (isLoading) return <Loader />;
  if (schedules.length === 0 && !isLoading) {
    return (
      <ScreenWrapper>
        <View style={styles.emptyState}>
          <AppText size="md" color={Colors.textSecondary} align="center">
            No payments to display.
          </AppText>
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.header}>
          <AppText size="2xl" weight="bold">Payments</AppText>
        </View>

        {/* Summary Banner */}
        <View style={styles.summaryBanner}>
          <View>
            <AppText size="xs" color={Colors.textSecondary}>Total due</AppText>
            <AppText size="3xl" weight="bold" style={styles.summaryAmount}>
              {formatCurrency(totalDue)}
            </AppText>
          </View>
          <View style={styles.summaryDivider} />
          <View>
            <AppText size="xs" color={Colors.textSecondary}>Next payment</AppText>
            <AppText size="md" weight="medium">
              {nextPayment ? formatCurrency(nextPayment) : '—'}
            </AppText>
          </View>
        </View>

        <SectionList
          sections={sections}
          keyExtractor={(item) => item.schedule_id}
          renderItem={renderPaymentItem}
          renderSectionHeader={renderSectionHeader}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <AppText size="md" color={Colors.textSecondary} align="center">
                No payment schedules found.
              </AppText>
            </View>
          }
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { marginTop: Spacing.md, marginBottom: Spacing.md, paddingHorizontal: Spacing.lg },
  summaryBanner: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryAmount: { marginTop: Spacing.xs },
  summaryDivider: { width: 1, height: 40, backgroundColor: Colors.border },
  listContent: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl },
  sectionHeader: { paddingVertical: Spacing.sm, marginTop: Spacing.sm },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  overdueRow: {
    borderLeftWidth: 3,
    borderLeftColor: Colors.danger,
    backgroundColor: Colors.dangerLight,
  },
  paymentLeft: { flex: 1, gap: Spacing.xs },
  paymentRight: { alignItems: 'flex-end', gap: Spacing.sm },
  buttonWrapper: { flexShrink: 0 },
  emptyState: { paddingVertical: Spacing.xl, alignItems: 'center' },
});