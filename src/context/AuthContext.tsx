import React, { createContext, useContext, useState, useEffect } from 'react';
import { AccountType, UserProfile } from '../types/finance';

interface AuthContextType {
  userProfile: UserProfile | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<UserProfile>;
  signup: (email: string, pass: string, name: string) => Promise<UserProfile>;
  loginWithGoogle: () => Promise<UserProfile>;
  logout: () => void;
  setAccountType: (accountType: AccountType) => void;
  completePersonalOnboarding: (data: NonNullable<UserProfile['personalProfile']>, currency: string) => void;
  completeBusinessOnboarding: (data: NonNullable<UserProfile['businessProfile']>, currency: string) => void;
  switchAccountType: (newType: AccountType) => void;
}

const STORAGE_KEY = 'onlimit_user_profile';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved user profile', e);
      }
    }
    return null;
  });

  const [loading, setLoading] = useState(false);

  const saveProfile = (profile: UserProfile | null) => {
    if (profile) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
    setUserProfile(profile);
  };

  const login = async (email: string, pass: string): Promise<UserProfile> => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 400));

    const existing = localStorage.getItem(STORAGE_KEY);
    let profile: UserProfile;

    if (existing) {
      profile = JSON.parse(existing);
    } else {
      profile = {
        uid: 'user_' + Date.now(),
        name: email.split('@')[0] || 'Finance User',
        email,
        accountType: 'personal',
        currency: '₹',
        onboardingCompleted: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }

    saveProfile(profile);
    setLoading(false);
    return profile;
  };

  const signup = async (email: string, pass: string, name: string): Promise<UserProfile> => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 400));

    const newProfile: UserProfile = {
      uid: 'user_' + Date.now(),
      name: name || email.split('@')[0],
      email,
      accountType: 'personal',
      currency: '₹',
      onboardingCompleted: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    saveProfile(newProfile);
    setLoading(false);
    return newProfile;
  };

  const loginWithGoogle = async (): Promise<UserProfile> => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 400));

    const googleProfile: UserProfile = {
      uid: 'google_user_' + Date.now(),
      name: 'Alex Rivera',
      email: 'alex.rivera@onlimit.io',
      accountType: 'personal',
      currency: '₹',
      onboardingCompleted: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    saveProfile(googleProfile);
    setLoading(false);
    return googleProfile;
  };

  const logout = () => {
    saveProfile(null);
  };

  const setAccountType = (accountType: AccountType) => {
    if (!userProfile) return;
    const updated = {
      ...userProfile,
      accountType,
      updatedAt: new Date().toISOString(),
    };
    saveProfile(updated);
  };

  const completePersonalOnboarding = (data: NonNullable<UserProfile['personalProfile']>, currency: string) => {
    if (!userProfile) return;
    const updated = {
      ...userProfile,
      accountType: 'personal' as AccountType,
      currency: currency || '₹',
      onboardingCompleted: true,
      personalProfile: data,
      updatedAt: new Date().toISOString(),
    };
    saveProfile(updated);
  };

  const completeBusinessOnboarding = (data: NonNullable<UserProfile['businessProfile']>, currency: string) => {
    if (!userProfile) return;
    const updated = {
      ...userProfile,
      accountType: 'business' as AccountType,
      currency: currency || '₹',
      onboardingCompleted: true,
      businessProfile: data,
      updatedAt: new Date().toISOString(),
    };
    saveProfile(updated);
  };

  const switchAccountType = (newType: AccountType) => {
    if (!userProfile) return;
    const updated = {
      ...userProfile,
      accountType: newType,
      updatedAt: new Date().toISOString(),
    };
    saveProfile(updated);
  };

  return (
    <AuthContext.Provider
      value={{
        userProfile,
        loading,
        login,
        signup,
        loginWithGoogle,
        logout,
        setAccountType,
        completePersonalOnboarding,
        completeBusinessOnboarding,
        switchAccountType,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
