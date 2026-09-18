import { Transaction, Goal, InvestmentItem, BudgetCategory, PriorityItem, Commitment, TimelineEvent, FinancialDocument, DecisionScenario } from '../types/finance';

export const personalMetrics = {
  availableCash: 485000,
  monthlyIncome: 185000,
  monthlySpending: 92400,
  savingsRate: 50.05,
  netPosition: 2465000,
  currency: '₹',
};

export const personalNeedsAttention: PriorityItem[] = [
  {
    id: 'pa-1',
    title: 'HDFC Credit Card Bill Due',
    issue: 'Statement bill of ₹42,500 due in 3 days',
    whyItMatters: 'Late fees and 42% annualized interest if unpaid',
    financialImpact: '₹42,500 outlay',
    recommendedAction: 'Pay now from HDFC Savings account',
    priority: 'urgent',
    category: 'Bill',
  },
  {
    id: 'pa-2',
    title: 'Shopping Budget Exceeded',
    issue: 'Spent ₹18,400 against ₹12,000 monthly target',
    whyItMatters: 'Reduces monthly SIP capability by 15%',
    financialImpact: '₹6,400 over budget',
    recommendedAction: 'Reallocate ₹6,400 from Entertainment budget',
    priority: 'high',
    category: 'Budget',
  },
  {
    id: 'pa-3',
    title: 'Unused Cloud Storage Subscription',
    issue: 'Recurring ₹899/month charged for 4 months without use',
    whyItMatters: 'Unnecessary subscription bleed',
    financialImpact: '₹10,788 per year',
    recommendedAction: 'Cancel subscription via Copilot action',
    priority: 'medium',
    category: 'Subscription',
  },
  {
    id: 'pa-4',
    title: 'Emergency Reserve Top-up',
    issue: 'Buffer is at 5.2 months vs 6 months target',
    whyItMatters: 'Requires ₹75,000 to reach 6-month safety net',
    financialImpact: '₹75,000 gap',
    recommendedAction: 'Direct 50% of upcoming bonus to liquid fund',
    priority: 'info',
    category: 'Goal',
  },
];

export const personalUpcomingCommitments: Commitment[] = [
  { id: 'pc-1', title: 'HDFC Credit Card Auto-pay', amount: 42500, dueDate: '2026-08-11', category: 'Bill', status: 'upcoming' },
  { id: 'pc-2', title: 'Home Loan EMI', amount: 28400, dueDate: '2026-08-15', category: 'EMI', status: 'upcoming' },
  { id: 'pc-3', title: 'Nippon India Small Cap SIP', amount: 15000, dueDate: '2026-08-18', category: 'SIP', status: 'upcoming' },
  { id: 'pc-4', title: 'Health Insurance Premium', amount: 18200, dueDate: '2026-08-25', category: 'Insurance', status: 'upcoming' },
  { id: 'pc-5', title: 'Netflix & Spotify Bundle', amount: 1249, dueDate: '2026-08-28', category: 'Subscription', status: 'upcoming' },
];

export const personalGoals: Goal[] = [
  { id: 'g-1', title: 'Emergency Fund', category: 'Safety Net', targetAmount: 600000, currentAmount: 432000, deadline: '2026-12-31', monthlyTarget: 28000, predictedCompletion: 'Nov 2026', iconName: 'ShieldAlert' },
  { id: 'g-2', title: 'Pro M3 Laptop Upgrade', category: 'Gadgets', targetAmount: 220000, currentAmount: 165000, deadline: '2026-10-15', monthlyTarget: 18300, predictedCompletion: 'Oct 2026', iconName: 'Laptop' },
  { id: 'g-3', title: 'Japan Winter Vacation', category: 'Travel', targetAmount: 350000, currentAmount: 220500, deadline: '2027-02-01', monthlyTarget: 21500, predictedCompletion: 'Jan 2027', iconName: 'Plane' },
  { id: 'g-4', title: 'Down Payment Fund', category: 'Real Estate', targetAmount: 2500000, currentAmount: 1120000, deadline: '2028-06-30', monthlyTarget: 45000, predictedCompletion: 'Jul 2028', iconName: 'Home' },
];

export const personalInvestments: InvestmentItem[] = [
  { id: 'inv-1', name: 'Nifty 50 Index Fund', category: 'Mutual Funds', investedAmount: 450000, currentValue: 582000, returnsPercentage: 29.3, riskLevel: 'Medium', monthlySip: 20000 },
  { id: 'inv-2', name: 'Parag Parikh Flexi Cap', category: 'Mutual Funds', investedAmount: 380000, currentValue: 494000, returnsPercentage: 30.0, riskLevel: 'Medium', monthlySip: 15000 },
  { id: 'inv-3', name: 'Tech Leaders Basket (Stocks)', category: 'Equity', investedAmount: 280000, currentValue: 341600, returnsPercentage: 22.0, riskLevel: 'High', monthlySip: 10000 },
  { id: 'inv-4', name: 'Government Sovereign Gold Bond', category: 'Gold', investedAmount: 150000, currentValue: 189000, returnsPercentage: 26.0, riskLevel: 'Low' },
  { id: 'inv-5', name: 'Corporate Fixed Deposit', category: 'Fixed Income', investedAmount: 200000, currentValue: 216000, returnsPercentage: 8.0, riskLevel: 'Low' },
];

export const personalBudgetCategories: BudgetCategory[] = [
  { category: 'Housing & Rent', allocated: 35000, spent: 35000 },
  { category: 'Food & Dining', allocated: 18000, spent: 16400 },
  { category: 'Shopping', allocated: 12000, spent: 18400 },
  { category: 'Utilities & Bills', allocated: 8000, spent: 7600 },
  { category: 'Travel & Cab', allocated: 10000, spent: 8200 },
  { category: 'Entertainment', allocated: 6000, spent: 3800 },
  { category: 'Health & Fitness', allocated: 5000, spent: 3000 },
];

export const personalScenarios: DecisionScenario[] = [
  {
    id: 'ds-1',
    title: 'Buy ₹70,000 Apple Laptop',
    description: 'One-time tech upgrade paid out of liquid cash reserves',
    costOrImpact: 70000,
    projectedMetrics: {
      cashChange: -70000,
      freeCashFlowChange: 0,
      savingsRateChange: -3.8,
      riskScore: 'Low',
      aiVerdict: 'Manageable. Your emergency buffer remains at 4.6 months. Waiting 60 days would preserve 100% of safety net target.',
    },
  },
  {
    id: 'ds-2',
    title: 'Take ₹5,000,000 Home Loan',
    description: '30-year home loan at 8.4% interest with ₹38,000 monthly EMI',
    costOrImpact: 5000000,
    monthlyRecurringImpact: -38000,
    projectedMetrics: {
      cashChange: -800000, // Down payment
      freeCashFlowChange: -38000,
      savingsRateChange: -20.5,
      riskScore: 'Moderate',
      aiVerdict: 'Feasible if discretionary shopping and dining out are reduced by 15%. Liquid reserves will temporarily drop.',
    },
  },
  {
    id: 'ds-3',
    title: 'Increase Monthly SIP by ₹10,000',
    description: 'Step up mutual fund investments from ₹45,000 to ₹55,000/month',
    costOrImpact: 0,
    monthlyRecurringImpact: -10000,
    projectedMetrics: {
      cashChange: 0,
      freeCashFlowChange: -10000,
      savingsRateChange: 5.4,
      riskScore: 'Low',
      aiVerdict: 'Highly recommended! Accelerates Emergency and Real Estate goals by 11 months.',
    },
  },
];

export const personalDocuments: FinancialDocument[] = [
  {
    id: 'doc-1',
    fileName: 'HDFC_Bank_Statement_July_2026.pdf',
    fileType: 'Statement',
    uploadedAt: '2026-08-02',
    fileSize: '1.4 MB',
    status: 'processed',
    summary: 'Monthly salary credit ₹185,000 detected. Total outflows: ₹92,400 across 48 transactions.',
    keyData: { 'Salary Credit': '₹185,000', 'Total Debit': '₹92,400', 'Opening Balance': '₹392,400', 'Closing Balance': '₹485,000' },
  },
  {
    id: 'doc-2',
    fileName: 'Form_16_Tax_Assessment_AY26-27.pdf',
    fileType: 'Tax',
    uploadedAt: '2026-06-15',
    fileSize: '890 KB',
    status: 'processed',
    summary: 'Tax deducted at source (TDS) ₹240,000. Refund of ₹18,400 estimated after Section 80C exemptions.',
    keyData: { 'Gross Salary': '₹2,220,000', 'Section 80C': '₹150,000', 'TDS Paid': '₹240,000' },
  },
  {
    id: 'doc-3',
    fileName: 'Zerodha_Portfolio_Statement_Q2.pdf',
    fileType: 'Report',
    uploadedAt: '2026-07-10',
    fileSize: '2.1 MB',
    status: 'processed',
    summary: 'Equities & Mutual fund portfolio valuation ₹1,812,600. Unrealized gain +28.4%.',
    keyData: { 'Portfolio Value': '₹1,812,600', 'Unrealized Gain': '₹402,600', 'XIRR': '19.8%' },
  },
];

export const personalTimeline: TimelineEvent[] = [
  { id: 't-1', date: '2026-08-01', title: 'Salary Credited', amount: 185000, type: 'income', status: 'past', description: 'Monthly salary from Acme Corp credited to HDFC' },
  { id: 't-2', date: '2026-08-04', title: 'Apartment Rent Paid', amount: 35000, type: 'expense', status: 'past', description: 'Transferred via UPI to landlord' },
  { id: 't-3', date: '2026-08-08', title: 'SIP Auto-debit Executed', amount: 35000, type: 'investment', status: 'today', description: 'Nifty 50 & Parag Parikh Flexi Cap' },
  { id: 't-4', date: '2026-08-11', title: 'Credit Card Bill Due', amount: 42500, type: 'bill', status: 'upcoming', description: 'HDFC Regalia Card statement balance' },
  { id: 't-5', date: '2026-08-15', title: 'Home Loan EMI', amount: 28400, type: 'bill', status: 'upcoming', description: 'Auto-debit ICICI Bank' },
  { id: 't-6', date: '2026-08-28', title: 'Quarterly Bonus Expected', amount: 65000, type: 'income', status: 'upcoming', description: 'Performance incentive payout' },
];

// Generate 50+ rich transactions for Personal mode
const categories = ['Food & Dining', 'Shopping', 'Utilities', 'Travel & Cab', 'Entertainment', 'Health', 'Investment', 'Housing'];
const merchants = ['Swiggy', 'Amazon IN', 'Uber', 'Zomato', 'Electricity Board', 'Airtel', 'BookMyShow', 'Apollo Pharmacy', 'Zerodha', 'Cult.fit', 'Starbucks', 'Flipkart'];

export const personalTransactions: Transaction[] = Array.from({ length: 52 }, (_, i) => {
  const isCredit = i === 0 || i === 25;
  const category = isCredit ? 'Income' : categories[i % categories.length];
  const merchant = isCredit ? 'Acme Corp Salary' : merchants[i % merchants.length];
  const amount = isCredit ? (i === 0 ? 185000 : 65000) : Math.floor(Math.random() * 4500) + 150;
  const isAnomaly = i === 4 || i === 19;

  const dateObj = new Date(2026, 7, 30 - Math.floor(i / 1.8));
  const dateStr = dateObj.toISOString().split('T')[0];

  return {
    id: `ptx-${i + 1}`,
    date: dateStr,
    description: isCredit ? 'Salary Credit / Incentive' : `${merchant} Order #${1000 + i}`,
    category,
    amount,
    type: isCredit ? 'credit' : 'debit',
    account: i % 3 === 0 ? 'HDFC Bank ****4921' : 'ICICI Salary ****8812',
    status: 'completed',
    anomaly: isAnomaly,
    anomalyReason: isAnomaly ? 'Amount is 340% higher than your average for this category' : undefined,
  };
});
