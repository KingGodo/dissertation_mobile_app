import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { Colors } from '@/theme';

interface Props {
  fullScreen?: boolean;
  size?: 'small' | 'large';
  color?: string;
}

export function Loader({
  fullScreen = false,
  size = 'large',
  color = Colors.primary,
}: Props) {
  if (fullScreen) {
    return (
      <View style={styles.fullScreen}>
        <ActivityIndicator size={size} color={color} />
      </View>
    );
  }
  return <ActivityIndicator size={size} color={color} />;
}

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
});