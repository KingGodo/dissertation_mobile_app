// app/(borrower)/repayment/make-payment.tsx
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Colors, Spacing, BorderRadius } from '@/theme';
import { Ionicons } from '@expo/vector-icons';

export default function MakePaymentScreen() {
  const router = useRouter();
  const [selectedMethod, setSelectedMethod] = useState('');
  const [loading, setLoading] = useState(false);

  // Mock loan data – ideally passed via route params or store
  const loan = {
    id: 'LN-1001',
    amount: 5000,
    remaining: 3200,
    nextPayment: 450,
    dueDate: '2025-05-15',
  };

  const paymentMethods = [
    { id: 'card', name: 'Debit / Credit Card', icon: 'card-outline' },
    { id: 'mobile', name: 'Mobile Money (EcoCash)', icon: 'phone-portrait-outline' },
    { id: 'bank', name: 'Bank Transfer', icon: 'business-outline' },
  ];

  const handlePay = () => {
    if (!selectedMethod) {
      alert('Please select a payment method');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push('/(borrower)/repayment/payment-success');
    }, 1500);
  };

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.container}>
        <AppText size="2xl" weight="bold" style={styles.title}>Make Payment</AppText>

        {/* Loan Summary */}
        <View style={styles.card}>
          <AppText size="sm" color={Colors.textSecondary}>Loan</AppText>
          <AppText size="lg" weight="semibold">{loan.id}</AppText>
          <View style={styles.row}>
            <View>
              <AppText size="xs" color={Colors.textSecondary}>Amount due</AppText>
              <AppText size="xl" weight="bold">${loan.nextPayment}</AppText>
            </View>
            <View>
              <AppText size="xs" color={Colors.textSecondary}>Due date</AppText>
              <AppText size="md" weight="medium">{loan.dueDate}</AppText>
            </View>
          </View>
          <View style={styles.divider} />
          <AppText size="xs" color={Colors.textSecondary}>Remaining balance after payment</AppText>
          <AppText size="md" weight="semibold">${loan.remaining - loan.nextPayment}</AppText>
        </View>

        {/* Payment Methods */}
        <AppText size="md" weight="semibold" style={styles.methodsTitle}>Select Payment Method</AppText>
        {paymentMethods.map((method) => (
          <TouchableOpacity
            key={method.id}
            style={[
              styles.methodCard,
              selectedMethod === method.id && styles.methodCardSelected,
            ]}
            onPress={() => setSelectedMethod(method.id)}
            activeOpacity={0.7}
          >
            <Ionicons name={method.icon as any} size={24} color={selectedMethod === method.id ? Colors.primary : Colors.textSecondary} />
            <AppText size="md" style={styles.methodName}>{method.name}</AppText>
            {selectedMethod === method.id && (
              <Ionicons name="checkmark-circle" size={22} color={Colors.primary} style={styles.check} />
            )}
          </TouchableOpacity>
        ))}

        <AppButton
          title={`Pay $${loan.nextPayment}`}
          onPress={handlePay}
          loading={loading}
          style={styles.payButton}
        />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl },
  title: { marginTop: Spacing.md, marginBottom: Spacing.lg },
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
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: Spacing.sm },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: Spacing.md },
  methodsTitle: { marginBottom: Spacing.sm },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  methodCardSelected: { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  methodName: { flex: 1, marginLeft: Spacing.md },
  check: { marginLeft: Spacing.sm },
  payButton: { marginTop: Spacing.lg },
});