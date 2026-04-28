import { View, StyleSheet, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Loader } from '@/components/common/Loader';
import { Colors, Spacing, BorderRadius } from '@/theme';
import { formatCurrency } from '@/utils/formatters';
import { useAuthStore } from '@/store/auth.store';
import api from '@/lib/axios';

interface LoanProduct {
  product_id: string;
  product_name: string;
  interest_rate: number;
  repayment_frequency: string;
}

const submitApplication = async (data: any) => {
  const res = await api.post('/loan-applications', data);
  return res.data.data;
};

export default function LoanReviewScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const params = useLocalSearchParams<{
    product: string;
    requested_amount: string;
    requested_term: string;
  }>();
  const user = useAuthStore((state) => state.user);
  const borrowerId = user?.user_id;

  const product: LoanProduct = params.product ? JSON.parse(params.product) : null;
  const amount = parseFloat(params.requested_amount || '0');
  const term = parseInt(params.requested_term || '0', 10);

  const mutation = useMutation({
    mutationFn: submitApplication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['active-loan', borrowerId] });
      router.push('/(borrower)/loan/success');
    },
    onError: (error: any) => {
      Alert.alert('Application Failed', error.response?.data?.message || 'Could not submit application. Please try again.');
    },
  });

  const handleSubmit = () => {
    if (!borrowerId || !product) return;
    mutation.mutate({
      borrower_id: borrowerId,
      product_id: product.product_id,
      requested_amount: amount,
      requested_term: term,
    });
  };

  if (!product) return <Loader />;

  // Simple interest calculation for display (monthly payment estimate)
  const monthlyInterest = (product.interest_rate / 100) / 12;
  const monthlyPayment = (amount * monthlyInterest * Math.pow(1 + monthlyInterest, term)) / (Math.pow(1 + monthlyInterest, term) - 1);
  const totalRepayment = monthlyPayment * term;

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <AppText size="2xl" weight="bold" style={styles.title}>Review Application</AppText>

        <View style={styles.card}>
          <AppText size="md" weight="semibold" style={styles.sectionTitle}>Loan Details</AppText>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Product:</AppText>
            <AppText size="sm" weight="medium">{product.product_name}</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Requested Amount:</AppText>
            <AppText size="sm" weight="medium">{formatCurrency(amount)}</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Term:</AppText>
            <AppText size="sm" weight="medium">{term} months</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Interest Rate:</AppText>
            <AppText size="sm" weight="medium">{product.interest_rate}% p.a.</AppText>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Estimated Monthly Payment:</AppText>
            <AppText size="sm" weight="bold">{formatCurrency(monthlyPayment)}</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="sm" color={Colors.textSecondary}>Total Repayment:</AppText>
            <AppText size="sm" weight="bold">{formatCurrency(totalRepayment)}</AppText>
          </View>
        </View>

        <AppButton
          title="Submit Application"
          onPress={handleSubmit}
          loading={mutation.isPending}
          style={styles.submitButton}
        />
        <AppButton
          title="Back"
          variant="outline"
          onPress={() => router.back()}
          style={styles.backButton}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: Spacing.lg, paddingTop: Spacing.md },
  title: { marginBottom: Spacing.lg },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  sectionTitle: { marginBottom: Spacing.md },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.md,
  },
  submitButton: { marginBottom: Spacing.md },
  backButton: { marginBottom: Spacing.xl },
});