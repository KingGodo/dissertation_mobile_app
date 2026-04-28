// app/(borrower)/support/faq.tsx
import { View, StyleSheet, ScrollView } from 'react-native';
import { useState } from 'react';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { Colors, Spacing, BorderRadius } from '@/theme';
import { Ionicons } from '@expo/vector-icons';

const faqs = [
  { q: 'How do I apply for a loan?', a: 'Go to the Loans tab and tap "Apply". Fill in the form, upload documents, and submit.' },
  { q: 'What payment methods are accepted?', a: 'We accept debit/credit cards, mobile money (EcoCash), and bank transfers.' },
  { q: 'How is my credit score calculated?', a: 'Based on your payment history, outstanding debt, account age, and recent inquiries.' },
  { q: 'What if I miss a payment?', a: 'Late fees may apply. Contact support to discuss repayment options.' },
];

export default function FAQScreen() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.container}>
        <AppText size="2xl" weight="bold" style={styles.title}>Frequently Asked Questions</AppText>

        {faqs.map((faq, index) => (
          <View key={index} style={styles.faqCard}>
            <TouchableOpacity style={styles.questionRow} onPress={() => setOpenIndex(openIndex === index ? null : index)}>
              <AppText size="md" weight="semibold">{faq.q}</AppText>
              <Ionicons name={openIndex === index ? 'chevron-up-outline' : 'chevron-down-outline'} size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
            {openIndex === index && (
              <AppText size="sm" color={Colors.textSecondary} style={styles.answer}>{faq.a}</AppText>
            )}
          </View>
        ))}
      </ScrollView>
    </ScreenWrapper>
  );
}

import { TouchableOpacity } from 'react-native';

const styles = StyleSheet.create({
  container: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl },
  title: { marginTop: Spacing.md, marginBottom: Spacing.lg },
  faqCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  questionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  answer: { marginTop: Spacing.md, lineHeight: 22 },
});