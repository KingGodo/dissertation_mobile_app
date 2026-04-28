// app/(borrower)/settings/privacy.tsx
import { View, StyleSheet, ScrollView } from 'react-native';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { Colors, Spacing, BorderRadius } from '@/theme';

export default function PrivacyScreen() {
  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.container}>
        <AppText size="2xl" weight="bold" style={styles.title}>Privacy Policy</AppText>
        <View style={styles.card}>
          <AppText size="sm" color={Colors.textSecondary} style={styles.text}>
            Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
          </AppText>
          <AppText size="sm" color={Colors.textSecondary} style={styles.text}>
            We collect information such as your name, contact details, credit history, and transaction data to provide loan services.
          </AppText>
          <AppText size="sm" color={Colors.textSecondary} style={styles.text}>
            We do not share your data with third parties without your consent, except as required by law.
          </AppText>
          <AppText size="sm" color={Colors.textSecondary} style={styles.text}>
            You can request deletion of your data by contacting support.
          </AppText>
        </View>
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
  },
  text: { marginBottom: Spacing.md, lineHeight: 22 },
});