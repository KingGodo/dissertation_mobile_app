import { SafeAreaView, ScrollView, View, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Spacing } from '@/theme';

interface Props {
  children: React.ReactNode;
  scrollable?: boolean;
  style?: ViewStyle;
  padding?: boolean;
}

export function ScreenWrapper({
  children,
  scrollable = false,
  style,
  padding = true,
}: Props) {
  const content = scrollable ? (
    <ScrollView
      contentContainerStyle={[padding && styles.padding, style]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.flex, padding && styles.padding, style]}>
      {children}
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      {content}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  flex: { flex: 1 },
  padding: { padding: Spacing.lg },
});