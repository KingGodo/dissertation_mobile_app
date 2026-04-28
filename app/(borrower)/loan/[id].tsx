import { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Loader } from '@/components/common/Loader';
import { Colors, Spacing, BorderRadius } from '@/theme';
import api from '@/lib/axios';
import { useAuthStore } from '@/store/auth.store';
import { formatCurrency } from '@/utils/formatters';

// ── Types ────────────────────────────────────────────────────────────────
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

interface ApplicationResponse {
  application_id: string;
  borrower_id: string;
  product_id: string;
  requested_amount: number;
  requested_term: number;
  application_status: string;
  submitted_at: string;
}

// ── API Calls ───────────────────────────────────────────────────────────
const fetchProduct = async (id: string) => {
  const res = await api.get(`/loan-products/${id}`);
  return res.data.data as LoanProduct;
};

const fetchMyBorrowerId = async () => {
  const res = await api.get('/borrowers/me');
  return res.data.data.borrower_id;
};

const submitApplication = async (data: {
  borrower_id: string;
  product_id: string;
  requested_amount: number;
  requested_term: number;
}) => {
  const res = await api.post('/loan-applications', data);
  return res.data.data as ApplicationResponse;
};

const createLoan = async (loanData: {
  application_id: string;
  borrower_id: string;
  principal_amount: number;
  interest_rate: number;
  start_date: string;
  end_date: string;
}) => {
  const res = await api.post('/loans', loanData);
  return res.data.data;
};

// ── Helper: calculate end date (add months) ─────────────────────────────
const addMonths = (date: Date, months: number): Date => {
  const newDate = new Date(date);
  newDate.setMonth(newDate.getMonth() + months);
  return newDate;
};

export default function LoanProductDetailScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { id } = useLocalSearchParams<{ id: string }>();
  const token = useAuthStore((state) => state.token);

  const [isCreatingLoan, setIsCreatingLoan] = useState(false);

  // Fetch product details
  const { data: product, isLoading: productLoading } = useQuery({
    queryKey: ['loan-product', id],
    queryFn: () => fetchProduct(id!),
    enabled: !!id,
  });

  // Fetch borrower's own record
  const { data: borrowerId, isLoading: borrowerLoading } = useQuery({
    queryKey: ['borrower-id'],
    queryFn: fetchMyBorrowerId,
    enabled: !!token,
  });

  // Mutation: submit application
  const applicationMutation = useMutation({
    mutationFn: submitApplication,
    onSuccess: async (application) => {
      // After successful application, create a loan immediately
      if (!product) return;
      setIsCreatingLoan(true);
      try {
        const startDate = new Date();
        const endDate = addMonths(startDate, product.term_months);
        await createLoan({
          application_id: application.application_id,
          borrower_id: borrowerId!,
          principal_amount: product.min_amount,
          interest_rate: product.interest_rate,
          start_date: startDate.toISOString().split('T')[0],
          end_date: endDate.toISOString().split('T')[0],
        });
        queryClient.invalidateQueries({ queryKey: ['active-loan', borrowerId] });
        router.push('/(borrower)/loan/success');
      } catch (error: any) {
        Alert.alert('Loan Creation Failed', error.response?.data?.message || 'Application was submitted but loan creation failed. Please contact support.');
        router.push('/(borrower)/loan/success'); // Still go to success but inform user
      } finally {
        setIsCreatingLoan(false);
      }
    },
    onError: (error: any) => {
      Alert.alert('Application Failed', error.response?.data?.message || 'Could not submit application.');
    },
  });

  const handleApply = () => {
    if (!product || !borrowerId) return;
    Alert.alert(
      'Confirm Application',
      `Apply for ${product.product_name}?\n\nAmount: ${formatCurrency(product.min_amount)}\nTerm: ${product.term_months} months\nInterest: ${product.interest_rate}% p.a.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Apply',
          onPress: () => {
            applicationMutation.mutate({
              borrower_id: borrowerId,
              product_id: product.product_id,
              requested_amount: product.min_amount,
              requested_term: product.term_months,
            });
          },
        },
      ]
    );
  };

  const isLoading = productLoading || borrowerLoading;
  if (isLoading) return <Loader />;
  if (!product) return (
    <ScreenWrapper>
      <View style={styles.errorContainer}>
        <AppText style={styles.errorText}>Product not found</AppText>
      </View>
    </ScreenWrapper>
  );
  if (!borrowerId) return (
    <ScreenWrapper>
      <View style={styles.errorContainer}>
        <AppText style={styles.errorText}>Borrower profile not found. Please contact support.</AppText>
      </View>
    </ScreenWrapper>
  );

  const isProcessing = applicationMutation.isPending || isCreatingLoan;

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.container}>
        <AppText size="2xl" weight="bold" style={styles.title}>{product.product_name}</AppText>
        <AppText size="md" color={Colors.textSecondary} style={styles.description}>{product.description}</AppText>

        <View style={styles.card}>
          <View style={styles.detailRow}>
            <AppText size="sm" color={Colors.textSecondary}>Loan Amount</AppText>
            <AppText size="md" weight="bold">{formatCurrency(product.min_amount)} – {formatCurrency(product.max_amount)}</AppText>
          </View>
          <View style={styles.detailRow}>
            <AppText size="sm" color={Colors.textSecondary}>Interest Rate</AppText>
            <AppText size="md" weight="bold">{product.interest_rate}% p.a.</AppText>
          </View>
          <View style={styles.detailRow}>
            <AppText size="sm" color={Colors.textSecondary}>Term</AppText>
            <AppText size="md" weight="bold">{product.term_months} months</AppText>
          </View>
          <View style={styles.detailRow}>
            <AppText size="sm" color={Colors.textSecondary}>Repayment Frequency</AppText>
            <AppText size="md" weight="bold">{product.repayment_frequency}</AppText>
          </View>
        </View>

        <AppButton
          title="Apply Now"
          onPress={handleApply}
          loading={isProcessing}
          disabled={isProcessing}
          style={styles.applyButton}
        />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl },
  title: { marginTop: Spacing.md, marginBottom: Spacing.sm },
  description: { marginBottom: Spacing.lg, lineHeight: 22 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  applyButton: { marginTop: Spacing.md },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: { color: Colors.danger, textAlign: 'center' },
});