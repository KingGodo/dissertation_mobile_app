// app/(borrower)/notifications/index.tsx
import { View, StyleSheet, FlatList } from 'react-native';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { Colors, Spacing, BorderRadius } from '@/theme';

type Notification = {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
};

const mockNotifications: Notification[] = [
  { id: '1', title: 'Payment Reminder', message: 'Your loan payment of $450 is due on May 15, 2025.', date: '2025-05-10', read: false },
  { id: '2', title: 'Loan Approved', message: 'Your loan application LN-1003 has been approved.', date: '2025-05-05', read: true },
  { id: '3', title: 'Account Update', message: 'Your profile information has been updated.', date: '2025-05-01', read: true },
];

export default function NotificationsScreen() {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const renderItem = ({ item }: { item: Notification }) => (
    <View style={[styles.notificationCard, !item.read && styles.unread]}>
      <AppText size="md" weight="semibold">{item.title}</AppText>
      <AppText size="sm" color={Colors.textSecondary} style={styles.message}>{item.message}</AppText>
      <AppText size="xs" color={Colors.textMuted} style={styles.date}>{formatDate(item.date)}</AppText>
    </View>
  );

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.header}>
          <AppText size="2xl" weight="bold">Notifications</AppText>
        </View>

        <FlatList
          data={mockNotifications}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <AppText size="md" color={Colors.textSecondary}>No notifications</AppText>
            </View>
          }
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { marginTop: Spacing.md, marginBottom: Spacing.lg, paddingHorizontal: Spacing.lg },
  listContent: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl },
  notificationCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  unread: { backgroundColor: Colors.primaryLight, borderLeftWidth: 3, borderLeftColor: Colors.primary },
  message: { marginTop: 4 },
  date: { marginTop: 8 },
  emptyState: { alignItems: 'center', paddingVertical: Spacing.xl },
});