// app/(borrower)/support/help-center.tsx
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { Colors, Spacing, BorderRadius } from '@/theme';
import { Ionicons } from '@expo/vector-icons';

export default function HelpCenterScreen() {
  const router = useRouter();

  const topics = [
    { title: 'How to apply for a loan', icon: 'document-text-outline', route: '/(borrower)/support/faq' },
    { title: 'Payment methods', icon: 'card-outline', route: '/(borrower)/support/faq' },
    { title: 'Credit score explained', icon: 'trending-up-outline', route: '/(borrower)/support/faq' },
    { title: 'Troubleshooting', icon: 'construct-outline', route: '/(borrower)/support/faq' },
  ];

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.container}>
        <AppText size="2xl" weight="bold" style={styles.title}>Help Center</AppText>

        <TouchableOpacity style={styles.chatCard} onPress={() => router.push('/(borrower)/support/live-chat')}>
          <Ionicons name="chatbubbles-outline" size={32} color={Colors.primary} />
          <View style={styles.chatText}>
            <AppText size="lg" weight="semibold">Live Chat</AppText>
            <AppText size="sm" color={Colors.textSecondary}>Chat with a support agent</AppText>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color={Colors.textMuted} />
        </TouchableOpacity>

        <View style={styles.topicsCard}>
          <AppText size="md" weight="semibold" style={styles.topicsTitle}>Popular Topics</AppText>
          {topics.map((topic, index) => (
            <TouchableOpacity key={index} style={styles.topicItem} onPress={() => router.push(topic.route as any)}>
              <Ionicons name={topic.icon as any} size={20} color={Colors.primary} />
              <AppText size="md" style={styles.topicText}>{topic.title}</AppText>
              <Ionicons name="chevron-forward-outline" size={16} color={Colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl },
  title: { marginTop: Spacing.md, marginBottom: Spacing.lg },
  chatCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  chatText: { flex: 1, marginLeft: Spacing.md },
  topicsCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
  },
  topicsTitle: { marginBottom: Spacing.md },
  topicItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  topicText: { flex: 1, marginLeft: Spacing.md },
});