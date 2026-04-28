// app/(borrower)/settings/index.tsx
import { useEffect } from 'react';
import { useRouter } from 'expo-router';

export default function SettingsIndex() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/(borrower)/(tabs)/profile');
  }, []);
  return null;
}