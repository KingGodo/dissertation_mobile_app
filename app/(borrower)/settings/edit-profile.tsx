// app/(borrower)/settings/edit-profile.tsx
import { View, StyleSheet, ScrollView, TextInput, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { AppButton } from '@/components/common/AppButton';
import { Loader } from '@/components/common/Loader';
import { Colors, Spacing, BorderRadius } from '@/theme';
import api from '@/lib/axios';
import { useAuthStore } from '@/store/auth.store';

// ── API helpers ───────────────────────────────────────────────────────────
const fetchBorrowerProfile = async (borrowerId: string) => {
  const res = await api.get(`/borrower-profiles/borrower/${borrowerId}`);
  return res.data.data;
};

const updateProfile = async (profileId: string, data: any) => {
  const res = await api.put(`/borrower-profiles/${profileId}`, data);
  return res.data.data;
};

export default function EditProfileScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const borrowerId = user?.user_id;

  // Form state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [occupation, setOccupation] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [monthlyIncome, setMonthlyIncome] = useState('');
  const [yearsInBusiness, setYearsInBusiness] = useState('');

  // Fetch existing profile
  const { data: profile, isLoading, error } = useQuery({
    queryKey: ['borrower-profile', borrowerId],
    queryFn: () => fetchBorrowerProfile(borrowerId!),
    enabled: !!borrowerId,
  });

  // Pre-fill form when profile loads
  useEffect(() => {
    if (profile) {
      setFirstName(profile.first_name || '');
      setLastName(profile.last_name || '');
      setAddress(profile.address || '');
      setOccupation(profile.occupation || '');
      setBusinessType(profile.business_type || '');
      setMonthlyIncome(profile.monthly_income ? String(profile.monthly_income) : '');
      setYearsInBusiness(profile.years_in_business ? String(profile.years_in_business) : '');
    }
  }, [profile]);

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: (data: any) => updateProfile(profile?.profile_id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['borrower-profile', borrowerId] });
      Alert.alert('Success', 'Profile updated successfully');
      router.back();
    },
    onError: (error: any) => {
      Alert.alert('Error', error.response?.data?.message || 'Could not update profile');
    },
  });

  const handleSave = () => {
    if (!profile) return;

    const payload: any = {};
    if (firstName !== profile.first_name) payload.first_name = firstName;
    if (lastName !== profile.last_name) payload.last_name = lastName;
    if (address !== profile.address) payload.address = address;
    if (occupation !== profile.occupation) payload.occupation = occupation;
    if (businessType !== profile.business_type) payload.business_type = businessType;
    if (monthlyIncome !== String(profile.monthly_income ?? '')) payload.monthly_income = parseFloat(monthlyIncome) || 0;
    if (yearsInBusiness !== String(profile.years_in_business ?? '')) payload.years_in_business = parseInt(yearsInBusiness, 10) || 0;

    if (Object.keys(payload).length === 0) {
      Alert.alert('No changes', 'You have not changed any fields.');
      return;
    }
    updateMutation.mutate(payload);
  };

  if (isLoading) return <Loader />;
  if (error) return (
    <ScreenWrapper>
      <View style={styles.errorContainer}>
        <AppText>Failed to load profile. Please try again later.</AppText>
        <AppButton title="Go Back" onPress={() => router.back()} variant="outline" style={{ marginTop: Spacing.md }} />
      </View>
    </ScreenWrapper>
  );

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.container}>
        <AppText size="2xl" weight="bold" style={styles.title}>Edit Profile</AppText>

        <View style={styles.card}>
          <AppText size="md" weight="semibold" style={styles.label}>First Name</AppText>
          <TextInput
            style={styles.input}
            value={firstName}
            onChangeText={setFirstName}
            placeholder="First name"
            placeholderTextColor={Colors.textMuted}
          />

          <AppText size="md" weight="semibold" style={styles.label}>Last Name</AppText>
          <TextInput
            style={styles.input}
            value={lastName}
            onChangeText={setLastName}
            placeholder="Last name"
            placeholderTextColor={Colors.textMuted}
          />

          <AppText size="md" weight="semibold" style={styles.label}>Address</AppText>
          <TextInput
            style={styles.input}
            value={address}
            onChangeText={setAddress}
            placeholder="Your address"
            placeholderTextColor={Colors.textMuted}
          />

          <AppText size="md" weight="semibold" style={styles.label}>Occupation</AppText>
          <TextInput
            style={styles.input}
            value={occupation}
            onChangeText={setOccupation}
            placeholder="e.g., Farmer, Trader"
            placeholderTextColor={Colors.textMuted}
          />

          <AppText size="md" weight="semibold" style={styles.label}>Business Type</AppText>
          <TextInput
            style={styles.input}
            value={businessType}
            onChangeText={setBusinessType}
            placeholder="e.g., Retail, Agriculture"
            placeholderTextColor={Colors.textMuted}
          />

          <AppText size="md" weight="semibold" style={styles.label}>Monthly Income (USD)</AppText>
          <TextInput
            style={styles.input}
            value={monthlyIncome}
            onChangeText={setMonthlyIncome}
            keyboardType="numeric"
            placeholder="0.00"
            placeholderTextColor={Colors.textMuted}
          />

          <AppText size="md" weight="semibold" style={styles.label}>Years in Business</AppText>
          <TextInput
            style={styles.input}
            value={yearsInBusiness}
            onChangeText={setYearsInBusiness}
            keyboardType="numeric"
            placeholder="0"
            placeholderTextColor={Colors.textMuted}
          />
        </View>

        <AppButton
          title="Save Changes"
          onPress={handleSave}
          loading={updateMutation.isPending}
          style={styles.saveButton}
        />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  title: {
    marginTop: Spacing.md,
    marginBottom: Spacing.lg,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  label: {
    marginBottom: Spacing.xs,
    marginTop: Spacing.md,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    fontSize: 16,
    backgroundColor: Colors.white,
  },
  saveButton: {
    marginTop: Spacing.sm,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
});