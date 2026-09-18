import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { AuthPage } from '@/components/ui/auth-page';

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const { signup, loginWithGoogle } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignup = async (email: string, password?: string, name?: string) => {
    if (!email || !password) return;
    setError('');
    setLoading(true);
    try {
      await signup(email, password, name || 'Alex Rivera');
      navigate('/onboarding/account-type');
    } catch (err: any) {
      setError('Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      navigate('/onboarding/account-type');
    } catch (err: any) {
      setError('Google Sign-Up failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthPage
      mode="signup"
      onSubmitEmail={handleSignup}
      onGoogleSignIn={handleGoogleSignup}
      loading={loading}
      error={error}
    />
  );
};
