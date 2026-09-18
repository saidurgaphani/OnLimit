import React, { createContext, useContext, useState } from 'react';
import {
  Transaction,
  Goal,
  InvestmentItem,
  BudgetCategory,
  PriorityItem,
  Commitment,
  TimelineEvent,
  FinancialDocument,
  Invoice,
  DecisionScenario,
} from '../types/finance';

import {
  personalMetrics,
  personalNeedsAttention,
  personalUpcomingCommitments,
  personalGoals,
  personalInvestments,
  personalBudgetCategories,
  personalScenarios,
  personalDocuments,
  personalTimeline,
  personalTransactions,
} from '../mock/personalData';

import {
  businessMetrics,
  businessRequiresAttention,
  businessUpcomingCommitments,
  businessInvoices,
  businessCashFlowForecast,
  businessScenarios,
  businessDocuments,
  businessDepartmentBudgets,
  businessTeamMembers,
  businessTransactions,
} from '../mock/businessData';

interface FinanceDataContextType {
  // Personal Data
  personal: {
    metrics: typeof personalMetrics;
    needsAttention: PriorityItem[];
    commitments: Commitment[];
    goals: Goal[];
    investments: InvestmentItem[];
    budgets: BudgetCategory[];
    scenarios: DecisionScenario[];
    documents: FinancialDocument[];
    timeline: TimelineEvent[];
    transactions: Transaction[];
  };
  // Business Data
  business: {
    metrics: typeof businessMetrics;
    requiresAttention: PriorityItem[];
    commitments: Commitment[];
    invoices: Invoice[];
    forecasts: typeof businessCashFlowForecast;
    scenarios: DecisionScenario[];
    documents: FinancialDocument[];
    budgets: typeof businessDepartmentBudgets;
    team: typeof businessTeamMembers;
    transactions: Transaction[];
  };

  // Actions
  addPersonalTransaction: (tx: Omit<Transaction, 'id'>) => void;
  addBusinessTransaction: (tx: Omit<Transaction, 'id'>) => void;
  addInvoice: (inv: Omit<Invoice, 'id'>) => void;
  markInvoicePaid: (id: string) => void;
  uploadDocument: (mode: 'personal' | 'business', file: File) => void;
  dismissAlert: (mode: 'personal' | 'business', id: string) => void;
}

const FinanceDataContext = createContext<FinanceDataContextType | undefined>(undefined);

export const FinanceDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Personal State
  const [personalTxList, setPersonalTxList] = useState<Transaction[]>(personalTransactions);
  const [personalAttention, setPersonalAttention] = useState<PriorityItem[]>(personalNeedsAttention);
  const [personalDocList, setPersonalDocList] = useState<FinancialDocument[]>(personalDocuments);

  // Business State
  const [businessTxList, setBusinessTxList] = useState<Transaction[]>(businessTransactions);
  const [businessInvoiceList, setBusinessInvoiceList] = useState<Invoice[]>(businessInvoices);
  const [businessAttention, setBusinessAttention] = useState<PriorityItem[]>(businessRequiresAttention);
  const [businessDocList, setBusinessDocList] = useState<FinancialDocument[]>(businessDocuments);

  const addPersonalTransaction = (tx: Omit<Transaction, 'id'>) => {
    const newTx: Transaction = { ...tx, id: `ptx-${Date.now()}` };
    setPersonalTxList((prev) => [newTx, ...prev]);
  };

  const addBusinessTransaction = (tx: Omit<Transaction, 'id'>) => {
    const newTx: Transaction = { ...tx, id: `btx-${Date.now()}` };
    setBusinessTxList((prev) => [newTx, ...prev]);
  };

  const addInvoice = (inv: Omit<Invoice, 'id'>) => {
    const newInv: Invoice = { ...inv, id: `inv-${Date.now()}` };
    setBusinessInvoiceList((prev) => [newInv, ...prev]);
  };

  const markInvoicePaid = (id: string) => {
    setBusinessInvoiceList((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, status: 'paid' as const } : inv))
    );
  };

  const uploadDocument = (mode: 'personal' | 'business', file: File) => {
    const newDoc: FinancialDocument = {
      id: `doc-${Date.now()}`,
      fileName: file.name,
      fileType: file.name.endsWith('.pdf') ? 'Statement' : 'Report',
      uploadedAt: new Date().toISOString().split('T')[0],
      fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      status: 'processed',
      summary: `Uploaded ${file.name}. Parsed 14 financial records automatically.`,
      keyData: { Status: 'Processed', Records: 14 },
    };

    if (mode === 'personal') {
      setPersonalDocList((prev) => [newDoc, ...prev]);
    } else {
      setBusinessDocList((prev) => [newDoc, ...prev]);
    }
  };

  const dismissAlert = (mode: 'personal' | 'business', id: string) => {
    if (mode === 'personal') {
      setPersonalAttention((prev) => prev.filter((item) => item.id !== id));
    } else {
      setBusinessAttention((prev) => prev.filter((item) => item.id !== id));
    }
  };

  return (
    <FinanceDataContext.Provider
      value={{
        personal: {
          metrics: personalMetrics,
          needsAttention: personalAttention,
          commitments: personalUpcomingCommitments,
          goals: personalGoals,
          investments: personalInvestments,
          budgets: personalBudgetCategories,
          scenarios: personalScenarios,
          documents: personalDocList,
          timeline: personalTimeline,
          transactions: personalTxList,
        },
        business: {
          metrics: businessMetrics,
          requiresAttention: businessAttention,
          commitments: businessUpcomingCommitments,
          invoices: businessInvoiceList,
          forecasts: businessCashFlowForecast,
          scenarios: businessScenarios,
          documents: businessDocList,
          budgets: businessDepartmentBudgets,
          team: businessTeamMembers,
          transactions: businessTxList,
        },
        addPersonalTransaction,
        addBusinessTransaction,
        addInvoice,
        markInvoicePaid,
        uploadDocument,
        dismissAlert,
      }}
    >
      {children}
    </FinanceDataContext.Provider>
  );
};

export const useFinanceData = () => {
  const context = useContext(FinanceDataContext);
  if (!context) {
    throw new Error('useFinanceData must be used within a FinanceDataProvider');
  }
  return context;
};
