import { View, StyleSheet, Dimensions, FlatList, TouchableOpacity } from 'react-native';
import { useRef, useState } from 'react';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Colors, Spacing, BorderRadius } from '@/theme';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    emoji: '🏦',
    title: 'Access Loans Instantly',
    description:
      'Apply for microloans from trusted Zimbabwean lenders directly from your phone. No paperwork queues.',
    bg: '#EFF6FF',
    accent: Colors.primary,
  },
  {
    id: '2',
    emoji: '🤖',
    title: 'AI-Powered Credit Scoring',
    description:
      'Our machine learning model evaluates your profile fairly and quickly — giving you a real credit score.',
    bg: '#F0FDF4',
    accent: Colors.success,
  },
  {
    id: '3',
    emoji: '💳',
    title: 'Track & Repay Easily',
    description:
      'View your repayment schedule, make payments via mobile money, and stay on top of your loan status.',
    bg: '#FFF7ED',
    accent: '#EA580C',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: activeIndex + 1 });
      setActiveIndex(activeIndex + 1);
    } else {
      router.replace('/(auth)/login');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Skip button */}
      <TouchableOpacity
        style={styles.skipBtn}
        onPress={() => router.replace('/(auth)/login')}
      >
        <AppText size="sm" color={Colors.textSecondary} weight="medium">
          Skip
        </AppText>
      </TouchableOpacity>

      {/* Slides */}
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.slide]}>
            <View style={[styles.emojiContainer, { backgroundColor: item.bg }]}>
              <AppText style={{ fontSize: 80 }}>{item.emoji}</AppText>
            </View>
            <AppText size="2xl" weight="bold" align="center" style={styles.title}>
              {item.title}
            </AppText>
            <AppText
              size="md"
              color={Colors.textSecondary}
              align="center"
              style={styles.description}
            >
              {item.description}
            </AppText>
          </View>
        )}
      />

      {/* Dots */}
      <View style={styles.dots}>
        {SLIDES.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i === activeIndex && styles.dotActive,
            ]}
          />
        ))}
      </View>

      {/* CTA */}
      <View style={styles.footer}>
        <AppButton
          title={activeIndex === SLIDES.length - 1 ? 'Get Started' : 'Next'}
          onPress={handleNext}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  skipBtn: {
    position: 'absolute',
    top: 56,
    right: Spacing.lg,
    zIndex: 10,
    padding: Spacing.sm,
  },
  slide: {
    width,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: 80,
  },
  emojiContainer: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xl,
  },
  title: {
    marginBottom: Spacing.md,
    lineHeight: 34,
  },
  description: {
    lineHeight: 26,
    paddingHorizontal: Spacing.md,
  },
  dots: {
    flexDirection: 'row',
    gap: 8,
    paddingBottom: Spacing.lg,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.border,
  },
  dotActive: {
    width: 24,
    backgroundColor: Colors.primary,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing['2xl'],
  },
});