import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Colors, Spacing } from '@/theme';

export default function LoanSuccessScreen() {
  const router = useRouter();

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Ionicons name="checkmark-circle-outline" size={80} color={Colors.success} style={styles.icon} />
        <AppText size="2xl" weight="bold" style={styles.title}>Application Submitted!</AppText>
        <AppText size="md" color={Colors.textSecondary} style={styles.message}>
          Your loan application has been received. A loan officer will review it and contact you shortly.
        </AppText>
        <AppButton title="Go to Dashboard" onPress={() => router.replace('/(borrower)/(tabs)/dashboard')} style={styles.button} />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: Spacing.xl },
  icon: { marginBottom: Spacing.lg },
  title: { marginBottom: Spacing.sm, textAlign: 'center' },
  message: { textAlign: 'center', marginBottom: Spacing.xl, lineHeight: 22 },
  button: { width: '100%' },
});