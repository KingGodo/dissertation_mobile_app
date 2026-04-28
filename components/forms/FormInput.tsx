import React, { forwardRef } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, TextInputProps } from 'react-native';
import { AppText } from '../common/AppText';
import { Colors, Spacing } from '@/theme';

export interface FormInputProps extends TextInputProps {
  label?: string;
  error?: string;
  rightElement?: React.ReactNode;
}

const FormInput = forwardRef<TextInput, FormInputProps>(
  ({ label, error, rightElement, style, ...props }, ref) => {
    return (
      <View style={styles.container}>
        {label && (
          <AppText size="sm" weight="medium" style={styles.label}>
            {label}
          </AppText>
        )}
        <View style={styles.inputWrapper}>
          <TextInput
            ref={ref}
            style={[styles.input, error && styles.inputError, style]}
            placeholderTextColor={Colors.textMuted}
            {...props}
          />
          {rightElement && <View style={styles.rightElement}>{rightElement}</View>}
        </View>
        {error && (
          <AppText size="xs" color={Colors.error} style={styles.error}>
            {error}
          </AppText>
        )}
      </View>
    );
  }
);

FormInput.displayName = 'FormInput';

const styles = StyleSheet.create({
  container: { marginBottom: Spacing.md },
  label: { marginBottom: Spacing.xs, color: Colors.text },
  inputWrapper: { position: 'relative', flexDirection: 'row', alignItems: 'center' },
  input: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: Colors.white,
  },
  inputError: { borderColor: Colors.error },
  rightElement: { position: 'absolute', right: 12 },
  error: { marginTop: 4, marginLeft: 4 },
});

export default FormInput;