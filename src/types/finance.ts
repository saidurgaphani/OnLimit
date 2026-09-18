export type AccountType = 'personal' | 'business';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  accountType: AccountType;
  currency: string;
  onboardingCompleted: boolean;
  createdAt: string;
  updatedAt: string;
  personalProfile?: {
    monthlyIncome: number;
    riskPreference: 'conservative' | 'moderate' | 'aggressive';
    goals: string[];
    monthlyBudget?: number;
  };
  businessProfile?: {
    businessName: string;
    industry: string;
    businessSize: string;
    financialYear: string;
    monthlyRevenue?: number;
    priorities: string[];
  };
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: number;
  type: 'credit' | 'debit';
  account: string;
  status: 'completed' | 'pending' | 'flagged';
  anomaly?: boolean;
  anomalyReason?: string;
  vendor?: string;
  customer?: string;
  paymentMode?: string;
}

export interface Goal {
  id: string;
  title: string;
  category: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  monthlyTarget: number;
  predictedCompletion: string;
  iconName?: string;
}

export interface InvestmentItem {
  id: string;
  name: string;
  category: 'Equity' | 'Mutual Funds' | 'Fixed Income' | 'Gold' | 'Crypto' | 'Other';
  investedAmount: number;
  currentValue: number;
  returnsPercentage: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  monthlySip?: number;
}

export interface BudgetCategory {
  category: string;
  allocated: number;
  spent: number;
  icon?: string;
}

export interface PriorityItem {
  id: string;
  title: string;
  issue: string;
  whyItMatters: string;
  financialImpact: string;
  recommendedAction: string;
  priority: 'urgent' | 'high' | 'medium' | 'info';
  category: string;
}

export interface Commitment {
  id: string;
  title: string;
  amount: number;
  dueDate: string;
  category: 'Bill' | 'EMI' | 'Subscription' | 'SIP' | 'Insurance' | 'Tax' | 'Payroll' | 'Vendor';
  status: 'upcoming' | 'paid' | 'overdue';
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  amount: number;
  type: 'income' | 'expense' | 'investment' | 'goal' | 'bill' | 'tax';
  status: 'past' | 'today' | 'upcoming';
  description: string;
}

export interface FinancialDocument {
  id: string;
  fileName: string;
  fileType: 'Statement' | 'Tax' | 'Salary Slip' | 'Invoice' | 'Report' | 'Contract';
  uploadedAt: string;
  fileSize: string;
  status: 'processed' | 'processing' | 'failed';
  summary: string;
  keyData: Record<string, string | number>;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  entityName: string; // Vendor or Customer
  type: 'receivable' | 'payable';
  issueDate: string;
  dueDate: string;
  amount: number;
  taxAmount: number;
  status: 'paid' | 'pending' | 'overdue' | 'draft';
  itemsCount: number;
  notes?: string;
}

export interface DecisionScenario {
  id: string;
  title: string;
  description: string;
  costOrImpact: number;
  monthlyRecurringImpact?: number;
  projectedMetrics: {
    cashChange: number;
    freeCashFlowChange: number;
    savingsRateChange: number;
    runwayMonthsChange?: number;
    riskScore: 'Low' | 'Moderate' | 'High';
    aiVerdict: string;
  };
}
