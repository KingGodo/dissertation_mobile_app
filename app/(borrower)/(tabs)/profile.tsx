// app/(borrower)/(tabs)/profile.tsx
import { View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { Loader } from '@/components/common/Loader';
import { Colors, Spacing, BorderRadius } from '@/theme';
import api from '@/lib/axios';
import { useAuthStore } from '@/store/auth.store';

// ── API helper ───────────────────────────────────────────────────────────
const fetchBorrowerProfile = async (borrowerId: string) => {
  try {
    const res = await api.get(`/borrower-profiles/borrower/${borrowerId}`);
    return res.data.data;
  } catch {
    return null; // profile not created yet
  }
};

export default function ProfileScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const borrowerId = user?.user_id;
  const userEmail = user?.email || '';

  // Fetch borrower profile
  const { data: profile, isLoading } = useQuery({
    queryKey: ['borrower-profile', borrowerId],
    queryFn: () => fetchBorrowerProfile(borrowerId!),
    enabled: !!borrowerId,
  });

  // Determine display name and avatar initials
  let displayName = 'Borrower';
  let avatarInitials = 'U';
  let firstName = '';
  let lastName = '';

  if (profile?.first_name || profile?.last_name) {
    // Profile exists with name
    firstName = profile.first_name || '';
    lastName = profile.last_name || '';
    displayName = `${firstName} ${lastName}`.trim();
    const firstInitial = firstName.charAt(0);
    const lastInitial = lastName.charAt(0);
    avatarInitials = (firstInitial + lastInitial).slice(0, 2).toUpperCase();
    if (avatarInitials.length === 0) avatarInitials = 'U';
  } else if (userEmail) {
    // No profile or no name – use email local part
    const localPart = userEmail.split('@')[0];
    displayName = localPart || 'Borrower';
    avatarInitials = localPart.charAt(0).toUpperCase() || 'U';
  }

  const menuItems = [
    { title: 'Personal Information', icon: 'person-outline', route: '/(borrower)/settings/edit-profile' },
    { title: 'Security', icon: 'shield-outline', route: '/(borrower)/settings/security' },
    { title: 'Biometric Login', icon: 'finger-print-outline', route: '/(borrower)/settings/biometric' },
    { title: 'Transactions', icon: 'swap-horizontal-outline', route: '/(borrower)/transactions' },
    { title: 'Notifications', icon: 'notifications-outline', route: '/(borrower)/notifications' },
    { title: 'Help Center', icon: 'help-circle-outline', route: '/(borrower)/support/help-center' },
    { title: 'Privacy Policy', icon: 'document-text-outline', route: '/(borrower)/settings/privacy' },
  ];

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  if (isLoading) {
    return (
      <ScreenWrapper>
        <Loader />
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <AppText size="2xl" weight="bold" color={Colors.white}>
              {avatarInitials}
            </AppText>
          </View>
          <AppText size="xl" weight="bold" style={styles.name}>
            {displayName}
          </AppText>
          <AppText size="sm" color={Colors.textSecondary}>
            {userEmail}
          </AppText>
        </View>

        {/* Menu */}
        <View style={styles.menu}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.title}
              style={styles.menuItem}
              activeOpacity={0.6}
              onPress={() => router.push(item.route as any)}
            >
              <Ionicons
                name={item.icon as any}
                size={22}
                color={Colors.textSecondary}
                style={styles.menuIcon}
              />
              <AppText size="md" style={styles.menuText}>
                {item.title}
              </AppText>
              <Ionicons name="chevron-forward-outline" size={18} color={Colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <AppText size="md" color={Colors.danger} weight="medium">
            Log Out
          </AppText>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginTop: Spacing.md,
    marginBottom: Spacing.xl,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  name: {
    marginBottom: Spacing.xs,
  },
  menu: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.xl,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuIcon: {
    marginRight: Spacing.md,
  },
  menuText: {
    flex: 1,
  },
  logoutButton: {
    alignItems: 'center',
    paddingVertical: Spacing.md,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.xl,
  },
});