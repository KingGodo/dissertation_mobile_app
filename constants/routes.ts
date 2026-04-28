export const Routes = {
  // Auth
  INDEX: '/',
  WELCOME: '/(auth)/welcome',
  ONBOARDING: '/(auth)/onboarding',
  LOGIN: '/(auth)/login',
  REGISTER: '/(auth)/register',
  FORGOT_PASSWORD: '/(auth)/forgot-password',
  VERIFY_OTP: '/(auth)/verify-otp',
  RESET_PASSWORD: '/(auth)/reset-password',
  BIOMETRIC_SETUP: '/(auth)/biometric-setup',

  // Borrower tabs
  DASHBOARD: '/(borrower)/(tabs)/dashboard',
  LOANS: '/(borrower)/(tabs)/loans',
  PAYMENTS: '/(borrower)/(tabs)/payments',
  CREDIT_SCORE: '/(borrower)/(tabs)/credit-score',
  PROFILE: '/(borrower)/(tabs)/profile',

  // Loan flow
  LOAN_APPLY: '/(borrower)/loan/apply',
  LOAN_ELIGIBILITY: '/(borrower)/loan/eligibility',
  LOAN_CALCULATOR: '/(borrower)/loan/calculator',
  LOAN_DOCUMENTS: '/(borrower)/loan/documents',
  LOAN_REVIEW: '/(borrower)/loan/review',
  LOAN_SUCCESS: '/(borrower)/loan/success',

  // Repayment
  MAKE_PAYMENT: '/(borrower)/repayment/make-payment',
  PAYMENT_SUCCESS: '/(borrower)/repayment/payment-success',
  PAYMENT_HISTORY: '/(borrower)/repayment/payment-history',
  PAYMENT_RECEIPT: '/(borrower)/repayment/receipt',

  // Other
  NOTIFICATIONS: '/(borrower)/notifications',
  SETTINGS: '/(borrower)/settings',
} as const;