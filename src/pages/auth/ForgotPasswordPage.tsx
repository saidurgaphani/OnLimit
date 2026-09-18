import React, { useState } from 'react';
import { AuthPage } from '@/components/ui/auth-page';

export const ForgotPasswordPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleResetPassword = (email: string) => {
    setLoading(true);
    setTimeout(() => {
      setSuccessMsg(`Password reset instructions have been sent to ${email}.`);
      setLoading(false);
    }, 600);
  };

  return (
    <AuthPage
      mode="forgot-password"
      onSubmitEmail={handleResetPassword}
      loading={loading}
      successMessage={successMsg}
    />
  );
};
