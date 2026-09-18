import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { FinanceDataProvider } from './context/FinanceDataContext';

// Public Pages
import { LandingPage } from './pages/landing/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { SignupPage } from './pages/auth/SignupPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';

// Onboarding
import { AccountTypeStep } from './pages/onboarding/AccountTypeStep';
import { PersonalOnboarding } from './pages/onboarding/PersonalOnboarding';
import { BusinessOnboarding } from './pages/onboarding/BusinessOnboarding';

// Personal Pages
import { MissionControlPage } from './pages/personal/MissionControlPage';
import { TransactionsPage as PersonalTransactionsPage } from './pages/personal/TransactionsPage';
import { BudgetPage } from './pages/personal/BudgetPage';
import { GoalsPage } from './pages/personal/GoalsPage';
import { InvestmentsPage } from './pages/personal/InvestmentsPage';
import { DecisionsPage as PersonalDecisionsPage } from './pages/personal/DecisionsPage';
import { TimelinePage } from './pages/personal/TimelinePage';
import { DocumentsPage as PersonalDocumentsPage } from './pages/personal/DocumentsPage';
import { InsightsPage } from './pages/personal/InsightsPage';
import { AlertsPage as PersonalAlertsPage } from './pages/personal/AlertsPage';
import { PersonalSettingsPage } from './pages/personal/SettingsPage';

// Business Pages
import { BusinessOverviewPage } from './pages/business/OverviewPage';
import { CashFlowPage } from './pages/business/CashFlowPage';
import { BusinessTransactionsPage } from './pages/business/TransactionsPage';
import { ExpensesPage } from './pages/business/ExpensesPage';
import { InvoicesPage } from './pages/business/InvoicesPage';
import { BudgetsPage as BusinessBudgetsPage } from './pages/business/BudgetsPage';
import { ForecastsPage } from './pages/business/ForecastsPage';
import { ReportsPage } from './pages/business/ReportsPage';
import { BusinessRiskAlertsPage } from './pages/business/RiskAlertsPage';
import { BusinessDocumentsPage } from './pages/business/DocumentsPage';
import { BusinessDecisionsPage } from './pages/business/DecisionsPage';
import { TeamPage } from './pages/business/TeamPage';
import { BusinessSettingsPage } from './pages/business/SettingsPage';

// Route Guard Wrapper for Personal Routes
const PersonalRouteGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { userProfile } = useAuth();
  if (!userProfile) return <Navigate to="/login" replace />;
  if (!userProfile.onboardingCompleted) return <Navigate to="/onboarding/account-type" replace />;
  if (userProfile.accountType !== 'personal') return <Navigate to="/business/overview" replace />;
  return <>{children}</>;
};

// Route Guard Wrapper for Business Routes
const BusinessRouteGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { userProfile } = useAuth();
  if (!userProfile) return <Navigate to="/login" replace />;
  if (!userProfile.onboardingCompleted) return <Navigate to="/onboarding/account-type" replace />;
  if (userProfile.accountType !== 'business') return <Navigate to="/personal/mission-control" replace />;
  return <>{children}</>;
};

// Onboarding Guard
const OnboardingGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { userProfile } = useAuth();
  if (!userProfile) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

import Demo from '@/components/ui/demo';

export const AppContent: React.FC = () => {
  return (
    <Routes>
      {/* Demo Component Route */}
      <Route path="/demo" element={<Demo />} />

      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Onboarding Flow */}
      <Route path="/onboarding" element={<Navigate to="/onboarding/account-type" replace />} />
      <Route path="/onboarding/account-type" element={<OnboardingGuard><AccountTypeStep /></OnboardingGuard>} />
      <Route path="/onboarding/personal" element={<OnboardingGuard><PersonalOnboarding /></OnboardingGuard>} />
      <Route path="/onboarding/business" element={<OnboardingGuard><BusinessOnboarding /></OnboardingGuard>} />

      {/* Personal App Routes */}
      <Route path="/personal/mission-control" element={<PersonalRouteGuard><MissionControlPage /></PersonalRouteGuard>} />
      <Route path="/personal/transactions" element={<PersonalRouteGuard><PersonalTransactionsPage /></PersonalRouteGuard>} />
      <Route path="/personal/budget" element={<PersonalRouteGuard><BudgetPage /></PersonalRouteGuard>} />
      <Route path="/personal/goals" element={<PersonalRouteGuard><GoalsPage /></PersonalRouteGuard>} />
      <Route path="/personal/investments" element={<PersonalRouteGuard><InvestmentsPage /></PersonalRouteGuard>} />
      <Route path="/personal/decisions" element={<PersonalRouteGuard><PersonalDecisionsPage /></PersonalRouteGuard>} />
      <Route path="/personal/timeline" element={<PersonalRouteGuard><TimelinePage /></PersonalRouteGuard>} />
      <Route path="/personal/documents" element={<PersonalRouteGuard><PersonalDocumentsPage /></PersonalRouteGuard>} />
      <Route path="/personal/insights" element={<PersonalRouteGuard><InsightsPage /></PersonalRouteGuard>} />
      <Route path="/personal/alerts" element={<PersonalRouteGuard><PersonalAlertsPage /></PersonalRouteGuard>} />
      <Route path="/personal/settings" element={<PersonalRouteGuard><PersonalSettingsPage /></PersonalRouteGuard>} />

      {/* Business App Routes */}
      <Route path="/business/overview" element={<BusinessRouteGuard><BusinessOverviewPage /></BusinessRouteGuard>} />
      <Route path="/business/cash-flow" element={<BusinessRouteGuard><CashFlowPage /></BusinessRouteGuard>} />
      <Route path="/business/transactions" element={<BusinessRouteGuard><BusinessTransactionsPage /></BusinessRouteGuard>} />
      <Route path="/business/expenses" element={<BusinessRouteGuard><ExpensesPage /></BusinessRouteGuard>} />
      <Route path="/business/invoices" element={<BusinessRouteGuard><InvoicesPage /></BusinessRouteGuard>} />
      <Route path="/business/budgets" element={<BusinessRouteGuard><BusinessBudgetsPage /></BusinessRouteGuard>} />
      <Route path="/business/forecasts" element={<BusinessRouteGuard><ForecastsPage /></BusinessRouteGuard>} />
      <Route path="/business/reports" element={<BusinessRouteGuard><ReportsPage /></BusinessRouteGuard>} />
      <Route path="/business/alerts" element={<BusinessRouteGuard><BusinessRiskAlertsPage /></BusinessRouteGuard>} />
      <Route path="/business/documents" element={<BusinessRouteGuard><BusinessDocumentsPage /></BusinessRouteGuard>} />
      <Route path="/business/decisions" element={<BusinessRouteGuard><BusinessDecisionsPage /></BusinessRouteGuard>} />
      <Route path="/business/team" element={<BusinessRouteGuard><TeamPage /></BusinessRouteGuard>} />
      <Route path="/business/settings" element={<BusinessRouteGuard><BusinessSettingsPage /></BusinessRouteGuard>} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <FinanceDataProvider>
          <AppContent />
        </FinanceDataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
