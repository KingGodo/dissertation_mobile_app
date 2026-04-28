import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Colors, Spacing } from '@/theme';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <AppText
          size="4xl"
          weight="extrabold"
          color={Colors.white}
          align="center"
        >
          Loan App
        </AppText>

        <AppText
          size="md"
          color="rgba(255,255,255,0.85)"
          align="center"
          style={styles.tagline}
        >
        </AppText>
      </View>

      <View style={styles.content}>
        <AppText
          size="2xl"
          weight="bold"
          color={Colors.text}
          align="center"
        >
          Manage Your Finances
        </AppText>

        <AppText
          size="md"
          color={Colors.textSecondary}
          align="center"
          style={styles.description}
        >
          Apply for loans, track repayments, and monitor your credit score in one place.
        </AppText>

        <View style={styles.actions}>
          <AppButton
            title="Log In"
            onPress={() => router.push('/(auth)/login')}
          />

          <AppButton
            title="Get Started"
            variant="outline"
            onPress={() => router.push('/(auth)/onboarding')}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },

  header: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },

  tagline: {
    marginTop: Spacing.md,
    lineHeight: 24,
  },

  content: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: Spacing.xl,
    paddingBottom: 50,
  },

  description: {
    marginTop: Spacing.md,
    lineHeight: 24,
  },

  actions: {
    marginTop: Spacing.xl,
    gap: Spacing.md,
  },
});
