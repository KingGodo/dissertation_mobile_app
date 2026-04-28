import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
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
const fetchBorrowerProfile = async (borrowerId: string) => {
  try {
    const res = await api.get(`/borrower-profiles/borrower/${borrowerId}`);
    return res.data.data;
  } catch {
    return null;
  }
};

const fetchCreditScore = async (borrowerId: string) => {
  const res = await api.get(`/prediction-runs/borrower/${borrowerId}?latest=true`);
  return res.data.data;
};

const fetchActiveLoan = async (borrowerId: string) => {
  const res = await api.get(`/loans/borrower/${borrowerId}?status=active`);
  const loans = res.data.data;
  return loans.length > 0 ? loans[0] : null;
};

const calculateProgress = (loan: any) => {
  if (!loan) return 0;
  const totalPaid = loan.principal_amount - (loan.remaining_balance ?? loan.principal_amount);
  return totalPaid / loan.principal_amount;
};

export default function DashboardScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const borrowerId = user?.user_id;
  const userEmail = user?.email || '';

  const {
    data: profile,
    isLoading: profileLoading,
    refetch: refetchProfile,
  } = useQuery({
    queryKey: ['borrower-profile', borrowerId],
    queryFn: () => fetchBorrowerProfile(borrowerId!),
    enabled: !!borrowerId,
  });

  const {
    data: creditData,
    isLoading: creditLoading,
    refetch: refetchCredit,
  } = useQuery({
    queryKey: ['credit-score', borrowerId],
    queryFn: () => fetchCreditScore(borrowerId!),
    enabled: !!borrowerId,
  });

  const {
    data: activeLoan,
    isLoading: loanLoading,
    refetch: refetchLoan,
  } = useQuery({
    queryKey: ['active-loan', borrowerId],
    queryFn: () => fetchActiveLoan(borrowerId!),
    enabled: !!borrowerId,
  });

  const isLoading = profileLoading || creditLoading || loanLoading;

  let userName = 'Borrower';
  let userInitials = 'U';

  if (profile?.first_name || profile?.last_name) {
    userName = `${profile.first_name || ''} ${profile.last_name || ''}`.trim();
    const firstInitial = profile.first_name?.[0] || '';
    const lastInitial  = profile.last_name?.[0] || '';
    userInitials = (firstInitial + lastInitial).slice(0, 2).toUpperCase();
    if (userInitials.length === 0) userInitials = 'U';
  } else if (userEmail) {
    const localPart = userEmail.split('@')[0];
    if (localPart) {
      userName = localPart;
      userInitials = localPart.charAt(0).toUpperCase();
    }
  }

  const creditScore = creditData?.credit_score ?? 0;
  const defaultProbability = creditData?.default_probability ?? 0;

  let creditRating = 'Poor';
  if (creditScore >= 80) creditRating = 'Excellent';
  else if (creditScore >= 70) creditRating = 'Good';
  else if (creditScore >= 60) creditRating = 'Fair';
  else if (creditScore >= 50) creditRating = 'Below Average';

  const onRefresh = () => {
    refetchProfile();
    refetchCredit();
    refetchLoan();
  };

  if (isLoading) {
    return (
      <ScreenWrapper>
        <Loader />
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={onRefresh} />}
      >
        <View style={styles.header}>
          <View>
            <AppText size="sm" color={Colors.textSecondary}>Welcome back</AppText>
            <AppText size="2xl" weight="bold">{userName}</AppText>
          </View>
          <View style={styles.avatar}>
            <AppText size="md" weight="medium" color={Colors.white}>
              {userInitials}
            </AppText>
          </View>
        </View>

        {/* Credit Score Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <AppText size="sm" color={Colors.textSecondary}>Credit Score</AppText>
            <AppText size="xs" color={Colors.textMuted}>ML model (0–100)</AppText>
          </View>
          <View style={styles.scoreContainer}>
            <AppText size="4xl" weight="bold" style={styles.scoreNumber}>
              {creditScore}
            </AppText>
            <View style={[styles.ratingBadge, getRatingStyle(creditRating)]}>
              <AppText size="xs" weight="medium" color={getRatingColor(creditRating)}>
                {creditRating}
              </AppText>
            </View>
          </View>
          <View style={styles.scoreFooter}>
            <AppText size="xs" color={Colors.textSecondary}>
              Default prob: {(defaultProbability * 100).toFixed(1)}%
            </AppText>
            <View style={styles.buttonWrapper}>
              <AppButton
                title="View details"
                variant="outline"
                size="sm"
                onPress={() => router.push('/(borrower)/(tabs)/credit-score')}
              />
            </View>
          </View>
        </View>

        {/* Active Loan Card */}
        {activeLoan ? (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <AppText size="sm" color={Colors.textSecondary}>Active Loan</AppText>
              <AppText size="xs" color={Colors.primary}>#{activeLoan.loan_id.slice(0, 8)}</AppText>
            </View>
            <AppText size="3xl" weight="bold">{formatCurrency(activeLoan.principal_amount)}</AppText>

            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${calculateProgress(activeLoan) * 100}%` }]} />
              </View>
              <View style={styles.progressLabels}>
                <AppText size="xs" color={Colors.textSecondary}>
                  Paid: {formatCurrency(activeLoan.principal_amount - (activeLoan.remaining_balance ?? activeLoan.principal_amount))}
                </AppText>
                <AppText size="xs" color={Colors.textSecondary}>
                  Remaining: {formatCurrency(activeLoan.remaining_balance ?? activeLoan.principal_amount)}
                </AppText>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.nextPaymentRow}>
              <View style={styles.paymentInfo}>
                <AppText size="xs" color={Colors.textSecondary}>Next payment</AppText>
                <AppText size="lg" weight="semibold">
                  {activeLoan.next_payment_amount ? formatCurrency(activeLoan.next_payment_amount) : '—'}
                </AppText>
                <AppText size="xs" color={Colors.textSecondary}>
                  Due {activeLoan.next_payment_due ? formatDate(activeLoan.next_payment_due) : '—'}
                </AppText>
              </View>
              <View style={styles.buttonWrapper}>
                <AppButton
                  title="Pay now"
                  size="sm"
                  onPress={() => router.push('/(borrower)/repayment/make-payment')}
                  style={styles.payNowButton}
                />
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.card}>
            <AppText size="sm" color={Colors.textSecondary}>No active loan</AppText>
            <AppText size="md" color={Colors.textMuted} style={{ marginTop: Spacing.xs }}>
              You currently have no active loan.
            </AppText>
            <AppButton
              title="Apply for a loan"
              style={styles.fullButton}
              onPress={() => router.push('/(borrower)/loan/products')}
            />
          </View>
        )}

        <View style={styles.actionsContainer}>
          <AppButton
            title="Apply for loan"
            variant="outline"
            onPress={() => router.push('/(borrower)/loan/products')}
            style={styles.actionButton}
          />
          <AppButton
            title="Payment history"
            variant="outline"
            onPress={() => router.push('/(borrower)/repayment/payment-history')}
            style={styles.actionButton}
          />
        </View>

        {/* Recent Activity placeholder */}
        <View style={styles.recentSection}>
          <AppText size="md" weight="semibold" style={styles.sectionTitle}>
            Recent Activity
          </AppText>
          <View style={styles.emptyState}>
            <AppText size="sm" color={Colors.textMuted} align="center">
              No recent transactions
            </AppText>
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

function getRatingStyle(rating: string) {
  switch (rating) {
    case 'Excellent': return { backgroundColor: Colors.successLight };
    case 'Good':      return { backgroundColor: Colors.infoLight };
    case 'Fair':      return { backgroundColor: Colors.warningLight };
    default:          return { backgroundColor: Colors.errorLight };
  }
}

function getRatingColor(rating: string) {
  switch (rating) {
    case 'Excellent': return Colors.success;
    case 'Good':      return Colors.info;
    case 'Fair':      return Colors.warning;
    default:          return Colors.error;
  }
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
    marginBottom: Spacing.xl,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
    flexWrap: 'wrap',
  },
  scoreNumber: {
    fontSize: 48,
  },
  ratingBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  scoreFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.sm,
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  buttonWrapper: {
    flexShrink: 0,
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
    flexWrap: 'wrap',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.md,
  },
  nextPaymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  paymentInfo: {
    flex: 1,
    minWidth: 120,
  },
  payNowButton: {
    minWidth: 90,
  },
  fullButton: {
    marginTop: Spacing.md,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
    flexWrap: 'wrap',
  },
  actionButton: {
    flex: 1,
    minWidth: 140,
  },
  recentSection: {
    marginTop: Spacing.sm,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  emptyState: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderStyle: 'dashed',
  },
});