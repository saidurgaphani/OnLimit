import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { AuthPage } from '@/components/ui/auth-page';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, loginWithGoogle } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (email: string, password?: string) => {
    if (!email || !password) return;
    setError('');
    setLoading(true);
    try {
      const profile = await login(email, password);
      if (!profile.onboardingCompleted) {
        navigate('/onboarding/account-type');
      } else if (profile.accountType === 'business') {
        navigate('/business/overview');
      } else {
        navigate('/personal/mission-control');
      }
    } catch (err: any) {
      setError('Invalid credentials. Please check your email and password.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      navigate('/onboarding/account-type');
    } catch (err: any) {
      setError('Google Sign-In failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthPage
      mode="login"
      onSubmitEmail={handleLogin}
      onGoogleSignIn={handleGoogleSignIn}
      loading={loading}
      error={error}
    />
  );
};
