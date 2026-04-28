import { View, StyleSheet, TextInput, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Colors, Spacing, BorderRadius } from '@/theme';
import { formatCurrency } from '@/utils/formatters';
import { useAuthStore } from '@/store/auth.store';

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

export default function LoanApplyScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ product: string }>();
  const user = useAuthStore((state) => state.user);
  const borrowerId = user?.user_id;

  const [product, setProduct] = useState<LoanProduct | null>(null);
  const [amount, setAmount] = useState('');
  const [term, setTerm] = useState('');
  const [errors, setErrors] = useState({ amount: '', term: '' });

  useEffect(() => {
    if (params.product) {
      try {
        const parsed = JSON.parse(params.product);
        setProduct(parsed);
        // Pre-fill term with product's default term
        setTerm(parsed.term_months.toString());
      } catch (e) {
        Alert.alert('Error', 'Invalid product data');
        router.back();
      }
    }
  }, [params.product]);

  const validate = () => {
    let valid = true;
    const newErrors = { amount: '', term: '' };
    const numAmount = parseFloat(amount);
    const numTerm = parseInt(term, 10);

    if (!amount || isNaN(numAmount)) {
      newErrors.amount = 'Amount is required';
      valid = false;
    } else if (numAmount < (product?.min_amount ?? 0)) {
      newErrors.amount = `Minimum amount is ${formatCurrency(product?.min_amount ?? 0)}`;
      valid = false;
    } else if (numAmount > (product?.max_amount ?? Infinity)) {
      newErrors.amount = `Maximum amount is ${formatCurrency(product?.max_amount ?? 0)}`;
      valid = false;
    }

    if (!term || isNaN(numTerm)) {
      newErrors.term = 'Term is required';
      valid = false;
    } else if (numTerm < 1) {
      newErrors.term = 'Term must be at least 1 month';
      valid = false;
    } else if (product && numTerm > product.term_months) {
      newErrors.term = `Maximum term is ${product.term_months} months`;
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleNext = () => {
    if (!validate()) return;
    router.push({
      pathname: '/(borrower)/loan/review',
      params: {
        product: JSON.stringify(product),
        requested_amount: amount,
        requested_term: term,
      },
    });
  };

  if (!product) return null;

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <AppText size="2xl" weight="bold" style={styles.title}>Loan Application</AppText>
        <AppText size="md" weight="semibold" style={styles.productName}>{product.product_name}</AppText>
        <AppText size="sm" color={Colors.textSecondary} style={styles.productDesc}>{product.description}</AppText>

        <View style={styles.card}>
          <AppText size="sm" weight="semibold" style={styles.label}>Requested Amount (USD)</AppText>
          <TextInput
            style={[styles.input, errors.amount ? styles.inputError : null]}
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            placeholder={`Min ${formatCurrency(product.min_amount)} – Max ${formatCurrency(product.max_amount)}`}
            placeholderTextColor={Colors.textMuted}
          />
          {errors.amount ? <AppText size="xs" color={Colors.danger} style={styles.errorText}>{errors.amount}</AppText> : null}

          <AppText size="sm" weight="semibold" style={[styles.label, { marginTop: Spacing.md }]}>Requested Term (months)</AppText>
          <TextInput
            style={[styles.input, errors.term ? styles.inputError : null]}
            value={term}
            onChangeText={setTerm}
            keyboardType="numeric"
            placeholder={`Max ${product.term_months} months`}
            placeholderTextColor={Colors.textMuted}
          />
          {errors.term ? <AppText size="xs" color={Colors.danger} style={styles.errorText}>{errors.term}</AppText> : null}
        </View>

        <AppButton title="Review Application" onPress={handleNext} style={styles.nextButton} />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: Spacing.lg, paddingTop: Spacing.md },
  title: { marginBottom: Spacing.xs },
  productName: { marginTop: Spacing.md, marginBottom: Spacing.xs },
  productDesc: { marginBottom: Spacing.lg },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginVertical: Spacing.md,
  },
  label: { marginBottom: Spacing.xs },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    fontSize: 16,
    backgroundColor: Colors.white,
  },
  inputError: { borderColor: Colors.danger },
  errorText: { marginTop: Spacing.xs },
  nextButton: { marginTop: Spacing.md },
});