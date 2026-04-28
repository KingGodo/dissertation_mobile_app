// app/(borrower)/settings/security.tsx
import { View, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { Colors, Spacing, BorderRadius } from '@/theme';
import { Ionicons } from '@expo/vector-icons';

export default function SecurityScreen() {
  const router = useRouter();
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.container}>
        <AppText size="2xl" weight="bold" style={styles.title}>Security</AppText>

        <View style={styles.card}>
          <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/(borrower)/settings/change-password')}>
            <View style={styles.menuLeft}>
              <Ionicons name="key-outline" size={22} color={Colors.primary} />
              <AppText size="md" style={styles.menuText}>Change Password</AppText>
            </View>
            <Ionicons name="chevron-forward-outline" size={18} color={Colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/(borrower)/settings/biometric')}>
            <View style={styles.menuLeft}>
              <Ionicons name="finger-print-outline" size={22} color={Colors.primary} />
              <AppText size="md" style={styles.menuText}>Biometric Login</AppText>
            </View>
            <Ionicons name="chevron-forward-outline" size={18} color={Colors.textMuted} />
          </TouchableOpacity>

          <View style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Ionicons name="shield-outline" size={22} color={Colors.primary} />
              <AppText size="md" style={styles.menuText}>Two-Factor Authentication</AppText>
            </View>
            <Switch value={twoFactorEnabled} onValueChange={setTwoFactorEnabled} trackColor={{ false: Colors.border, true: Colors.primary }} />
          </View>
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
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  menuText: { flex: 1 },
});