import { Text, TextProps, StyleSheet } from 'react-native';
import { Colors, Typography } from '@/theme';

interface AppTextProps extends TextProps {
  size?: keyof typeof Typography.sizes;
  weight?: keyof typeof Typography.weights;
  color?: string;
  align?: 'left' | 'center' | 'right';
}

export function AppText({
  size = 'md',
  weight = 'regular',
  color = Colors.text,
  align = 'left',
  style,
  ...props
}: AppTextProps) {
  return (
    <Text
      style={[
        {
          fontSize: Typography.sizes[size],
          fontWeight: Typography.weights[weight],
          color,
          textAlign: align,
        },
        style,
      ]}
      {...props}
    />
  );
}