import { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Loader } from '@/components/common/Loader';
import { Colors, Spacing, BorderRadius } from '@/theme';
import api from '@/lib/axios';
import { useAuthStore } from '@/store/auth.store';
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

const fetchLoanProducts = async () => {
  const res = await api.get('/loan-products/active');
  return res.data.data as LoanProduct[];
};

export default function LoanProductsScreen() {
  const router = useRouter();
  const token = useAuthStore((state) => state.token);

  const { data: products, isLoading: productsLoading, error: productsError } = useQuery({
    queryKey: ['loan-products'],
    queryFn: fetchLoanProducts,
    enabled: !!token,
  });

  if (productsLoading) return <Loader />;
  if (productsError) return (
    <ScreenWrapper>
      <View style={styles.errorContainer}>
        <AppText style={styles.errorText}>Failed to load loan products.</AppText>
      </View>
    </ScreenWrapper>
  );

  // ✅ Use relative path to the dynamic route
  const handlePressProduct = (product: LoanProduct) => {
    router.push(`./${product.product_id}`);
  };

  const renderProduct = ({ item }: { item: LoanProduct }) => (
    <TouchableOpacity style={styles.productCard} onPress={() => handlePressProduct(item)}>
      <AppText size="lg" weight="bold" style={styles.productName}>{item.product_name}</AppText>
      <AppText size="sm" color={Colors.textSecondary} style={styles.description}>{item.description}</AppText>
      <View style={styles.detailsRow}>
        <AppText size="sm" color={Colors.textMuted}>Amount: {formatCurrency(item.min_amount)}</AppText>
        <AppText size="sm" color={Colors.textMuted}>Rate: {item.interest_rate}%</AppText>
        <AppText size="sm" color={Colors.textMuted}>Term: {item.term_months} months</AppText>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <AppText size="2xl" weight="bold" style={styles.title}>Loan Products</AppText>
        <AppText size="sm" color={Colors.textSecondary} style={styles.subtitle}>Tap a product to see details</AppText>
        <FlatList
          data={products}
          keyExtractor={(item) => item.product_id}
          renderItem={renderProduct}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: Spacing.lg, paddingTop: Spacing.md },
  title: { marginBottom: Spacing.xs },
  subtitle: { marginBottom: Spacing.lg },
  list: { paddingBottom: Spacing.xl },
  productCard: {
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
  productName: { marginBottom: Spacing.xs },
  description: { marginBottom: Spacing.sm, lineHeight: 20 },
  detailsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md, marginTop: Spacing.xs },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: { color: Colors.danger },
});