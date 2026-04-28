import React, { useState, useRef } from 'react';
import {
  View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView,
  TouchableOpacity, TouchableWithoutFeedback, Keyboard, TextInput as RNTextInput,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import FormInput from '@/components/forms/FormInput';
import { Colors, Spacing } from '@/theme';
import { useAuthStore } from '@/store/auth.store';

export default function LoginScreen() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const passwordRef = useRef<RNTextInput>(null);

  const validateEmail = (text: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!text.trim()) return 'Email is required';
    if (!emailRegex.test(text)) return 'Enter a valid email address';
    return '';
  };

  const validatePassword = (text: string) => {
    if (!text) return 'Password is required';
    if (text.length < 6) return 'Password must be at least 6 characters';
    return '';
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (emailError) setEmailError(validateEmail(text));
  };

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    if (passwordError) setPasswordError(validatePassword(text));
  };

  const handleLogin = async () => {
    const newEmailError = validateEmail(email);
    const newPasswordError = validatePassword(password);
    setEmailError(newEmailError);
    setPasswordError(newPasswordError);
    if (newEmailError || newPasswordError) return;

    Keyboard.dismiss();
    try {
      await login(email, password);
      // On success, auth store redirects to dashboard
    } catch (error: any) {
      const msg = error.response?.data?.message || 'Invalid email or password.';
      Alert.alert('Login Failed', msg);
      setPassword('');
      passwordRef.current?.focus();
    }
  };

  const dismissKeyboard = () => Keyboard.dismiss();

  return (
    <TouchableWithoutFeedback onPress={dismissKeyboard}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
      >
        <StatusBar style="dark" />
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <AppText size="3xl" weight="bold" color={Colors.text}>Welcome Back</AppText>
            <AppText size="md" color={Colors.textSecondary} style={styles.subtitle}>
              Sign in to access your loans and repayments
            </AppText>
          </View>

          <View style={styles.form}>
            <FormInput
              label="Email address"
              placeholder="you@example.com"
              value={email}
              onChangeText={handleEmailChange}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoFocus
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
              error={emailError}
            />

            <FormInput
              ref={passwordRef}
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={handlePasswordChange}
              secureTextEntry={!showPassword}
              returnKeyType="done"
              onSubmitEditing={handleLogin}
              error={passwordError}
              rightElement={
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} activeOpacity={0.7}>
                  <AppText size="sm" color={Colors.primary} weight="medium">
                    {showPassword ? 'Hide' : 'Show'}
                  </AppText>
                </TouchableOpacity>
              }
            />

            <TouchableOpacity style={styles.forgotLink} onPress={() => router.push('/(auth)/forgot-password')}>
              <AppText size="sm" color={Colors.primary} weight="medium">Forgot password?</AppText>
            </TouchableOpacity>

            <AppButton
              title="Log In"
              onPress={handleLogin}
              loading={isLoading}
              disabled={isLoading}
              style={styles.loginButton}
            />
          </View>

          <View style={styles.signupContainer}>
            <AppText size="sm" color={Colors.textSecondary}>Do not have an account? </AppText>
            <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
              <AppText size="sm" color={Colors.primary} weight="bold">Contact loan officer</AppText>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: Spacing.xl, paddingVertical: Spacing['2xl'] },
  header: { marginBottom: Spacing['2xl'] },
  subtitle: { marginTop: Spacing.sm, lineHeight: 22 },
  form: { gap: Spacing.md },
  forgotLink: { alignSelf: 'flex-end', marginTop: Spacing.xs },
  loginButton: { marginTop: Spacing.md },
  signupContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: Spacing.xl },
});