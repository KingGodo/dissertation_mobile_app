import { View, StyleSheet, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Colors, Spacing, BorderRadius } from '@/theme';
import api from '@/lib/axios';
import { formatCurrency } from '@/utils/formatters';

interface LoanProduct {
  product_id: string;
  product_name: string;
  description: string;
  min_amount: number;
  max_amount: number;
  interest_rate: number;
  term_months: number;
  repayment_frequency: string;
}

const submitApplication = async (data: any) => {
  const res = await api.post('/loan-applications', data);
  return res.data.data;
};

export default function LoanDetailsScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const params = useLocalSearchParams<{ product: string; borrower_id: string }>();
  const product: LoanProduct = params.product ? JSON.parse(params.product) : null;
  const borrowerId = params.borrower_id;

  const mutation = useMutation({
    mutationFn: submitApplication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['loan-applications'] });
      router.push('/(borrower)/loan/success');
    },
    onError: (error: any) => {
      Alert.alert('Application Failed', error.response?.data?.message || 'Could not submit application. Please try again.');
    },
  });

  const handleApply = () => {
    // For now, just submit application using min_amount and term_months
    // Eligibility check can be added later
    mutation.mutate({
      borrower_id: borrowerId,
      product_id: product.product_id,
      requested_amount: product.min_amount,
      requested_term: product.term_months,
    });
  };

  if (!product) return null;

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <AppText size="2xl" weight="bold" style={styles.title}>{product.product_name}</AppText>
        <AppText size="sm" color={Colors.textSecondary} style={styles.description}>{product.description}</AppText>

        <View style={styles.card}>
          <View style={styles.row}>
            <AppText size="md" weight="semibold" color={Colors.textSecondary}>Loan amount:</AppText>
            <AppText size="md" weight="bold">{formatCurrency(product.min_amount)} – {formatCurrency(product.max_amount)}</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="md" weight="semibold" color={Colors.textSecondary}>Interest rate:</AppText>
            <AppText size="md" weight="bold">{product.interest_rate}% p.a.</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="md" weight="semibold" color={Colors.textSecondary}>Loan term:</AppText>
            <AppText size="md" weight="bold">{product.term_months} months</AppText>
          </View>
          <View style={styles.row}>
            <AppText size="md" weight="semibold" color={Colors.textSecondary}>Repayment frequency:</AppText>
            <AppText size="md" weight="bold">{product.repayment_frequency}</AppText>
          </View>
        </View>

        <AppButton
          title="Apply Now"
          onPress={handleApply}
          loading={mutation.isPending}
          style={styles.applyButton}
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
  title: { marginBottom: Spacing.xs },
  description: { marginBottom: Spacing.lg, lineHeight: 22 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  applyButton: { marginBottom: Spacing.md },
  backButton: { marginBottom: Spacing.xl },
});