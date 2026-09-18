import { Transaction, Invoice, PriorityItem, Commitment, FinancialDocument, DecisionScenario } from '../types/finance';

export const businessMetrics = {
  revenue: 4280000,
  expenses: 2840000,
  netCashFlow: 1440000,
  profitMargin: 33.6,
  receivables: 890000,
  payables: 420000,
  currentCash: 3150000,
  runwayMonths: 11.2,
  currency: '₹',
};

export const businessRequiresAttention: PriorityItem[] = [
  {
    id: 'ba-1',
    title: 'Invoice #INV-2026-089 Overdue 19 Days',
    issue: 'Nexus Enterprise payment of ₹340,000 is 19 days past due',
    whyItMatters: 'Impacts end-of-month vendor payables and payroll liquid cash buffer',
    financialImpact: '₹340,000 outstanding',
    recommendedAction: 'Send automated legal reminder & pause tier-2 support',
    priority: 'urgent',
    category: 'Receivable',
  },
  {
    id: 'ba-2',
    title: 'Cloud Infrastructure Spend Spike',
    issue: 'AWS spend increased by 27% (₹68,000) over baseline budget',
    whyItMatters: 'Unoptimized server instances running in sandbox environment',
    financialImpact: '₹68,000 monthly variance',
    recommendedAction: 'Terminate inactive dev clusters & buy Reserved Instances',
    priority: 'high',
    category: 'Expense',
  },
  {
    id: 'ba-3',
    title: 'Duplicate Vendor Invoice Warning',
    issue: 'Vendor TechSupplies submitted identical invoice #TS-4412 twice',
    whyItMatters: 'Prevents double disbursement of ₹45,000',
    financialImpact: '₹45,000 potential overpayment',
    recommendedAction: 'Flag and reject invoice #TS-4412B in accounts payable',
    priority: 'high',
    category: 'Risk',
  },
  {
    id: 'ba-4',
    title: 'Advance Corporate Tax Payment Approaching',
    issue: 'Q2 advance tax liability of ₹380,000 due on Sept 15',
    whyItMatters: 'Avoid 1% per month penalty under Section 234C',
    financialImpact: '₹380,000 tax outlay',
    recommendedAction: 'Reserve funds in liquid escrow account',
    priority: 'medium',
    category: 'Tax',
  },
];

export const businessUpcomingCommitments: Commitment[] = [
  { id: 'bc-1', title: 'Monthly Employee Payroll (24 Staff)', amount: 1450000, dueDate: '2026-08-31', category: 'Payroll', status: 'upcoming' },
  { id: 'bc-2', title: 'Office Lease & Maintenance', amount: 220000, dueDate: '2026-08-10', category: 'Vendor', status: 'upcoming' },
  { id: 'bc-3', title: 'AWS Cloud & Datacenter Services', amount: 185000, dueDate: '2026-08-15', category: 'Vendor', status: 'upcoming' },
  { id: 'bc-4', title: 'GST & Quarterly Statutory Tax', amount: 310000, dueDate: '2026-08-20', category: 'Tax', status: 'upcoming' },
];

export const businessInvoices: Invoice[] = [
  { id: 'inv-1', invoiceNumber: 'INV-2026-089', entityName: 'Nexus Enterprise Ltd', type: 'receivable', issueDate: '2026-07-01', dueDate: '2026-07-20', amount: 340000, taxAmount: 61200, status: 'overdue', itemsCount: 3, notes: 'Software licensing & custom integration' },
  { id: 'inv-2', invoiceNumber: 'INV-2026-094', entityName: 'Apex Cloud Solutions', type: 'receivable', issueDate: '2026-07-15', dueDate: '2026-08-15', amount: 280000, taxAmount: 50400, status: 'pending', itemsCount: 2, notes: 'Annual retainer Q3' },
  { id: 'inv-3', invoiceNumber: 'INV-2026-098', entityName: 'Starlight Global', type: 'receivable', issueDate: '2026-08-01', dueDate: '2026-08-31', amount: 270000, taxAmount: 48600, status: 'pending', itemsCount: 1, notes: 'Strategic consulting deliverables' },
  { id: 'inv-4', invoiceNumber: 'INV-2026-080', entityName: 'Vanguard Systems', type: 'receivable', issueDate: '2026-06-25', dueDate: '2026-07-25', amount: 450000, taxAmount: 81000, status: 'paid', itemsCount: 4 },
  { id: 'inv-5', invoiceNumber: 'PAY-2026-102', entityName: 'CyberShield Security', type: 'payable', issueDate: '2026-07-28', dueDate: '2026-08-12', amount: 120000, taxAmount: 21600, status: 'pending', itemsCount: 1, notes: 'SOC2 Audit retainer' },
  { id: 'inv-6', invoiceNumber: 'PAY-2026-099', entityName: 'WeWork Office Space', type: 'payable', issueDate: '2026-08-01', dueDate: '2026-08-10', amount: 220000, taxAmount: 39600, status: 'pending', itemsCount: 1 },
];

export const businessCashFlowForecast = [
  { month: 'May 2026', inflows: 3900000, outflows: 2600000, netCash: 1300000, projected: false },
  { month: 'Jun 2026', inflows: 4100000, outflows: 2750000, netCash: 1350000, projected: false },
  { month: 'Jul 2026', inflows: 4280000, outflows: 2840000, netCash: 1440000, projected: false },
  { month: 'Aug 2026 (Est)', inflows: 4450000, outflows: 2900000, netCash: 1550000, projected: true },
  { month: 'Sep 2026 (Est)', inflows: 4600000, outflows: 3050000, netCash: 1550000, projected: true },
  { month: 'Oct 2026 (Est)', inflows: 4900000, outflows: 3100000, netCash: 1800000, projected: true },
];

export const businessScenarios: DecisionScenario[] = [
  {
    id: 'bds-1',
    title: 'Hire 3 Senior Full-Stack Engineers',
    description: 'Add 3 senior devs at total ₹450,000 monthly payroll cost + equipment',
    costOrImpact: 300000, // One-time onboarding/hardware
    monthlyRecurringImpact: -450000,
    projectedMetrics: {
      cashChange: -300000,
      freeCashFlowChange: -450000,
      savingsRateChange: -10.5,
      runwayMonthsChange: -2.3,
      riskScore: 'Moderate',
      aiVerdict: 'Sustainable! Operating margin stays above 22%. Cash runway remains solid at 8.9 months.',
    },
  },
  {
    id: 'bds-2',
    title: 'Expand Marketing & Ad Spend by ₹250,000/mo',
    description: 'Scale LinkedIn and Google Search customer acquisition channels',
    costOrImpact: 0,
    monthlyRecurringImpact: -250000,
    projectedMetrics: {
      cashChange: 0,
      freeCashFlowChange: -250000,
      savingsRateChange: -5.8,
      runwayMonthsChange: -1.1,
      riskScore: 'Low',
      aiVerdict: 'Recommended if customer acquisition cost (CAC) payback remains under 4.5 months.',
    },
  },
  {
    id: 'bds-3',
    title: 'Purchase High-Performance GPU Server Rack',
    description: 'Capital expenditure of ₹1,800,000 for local AI model fine-tuning',
    costOrImpact: 1800000,
    monthlyRecurringImpact: 60000, // Savings on cloud APIs
    projectedMetrics: {
      cashChange: -1800000,
      freeCashFlowChange: 60000,
      savingsRateChange: 1.4,
      runwayMonthsChange: -4.8,
      riskScore: 'High',
      aiVerdict: 'High risk to short-term liquidity. Cash runway drops to 6.4 months unless financed via 24-month lease.',
    },
  },
];

export const businessDocuments: FinancialDocument[] = [
  {
    id: 'bdoc-1',
    fileName: 'Audit_Report_FY25-26_Signed.pdf',
    fileType: 'Report',
    uploadedAt: '2026-07-22',
    fileSize: '3.8 MB',
    status: 'processed',
    summary: 'Clean audit opinion issued. Net EBITDA margin verified at 31.8%. Zero tax compliance discrepancies.',
    keyData: { 'Gross Revenue': '₹48,200,000', EBITDA: '₹15,320,000', Tax: '₹3,400,000' },
  },
  {
    id: 'bdoc-2',
    fileName: 'AWS_Enterprise_Agreement_2026.pdf',
    fileType: 'Contract',
    uploadedAt: '2026-05-10',
    fileSize: '1.9 MB',
    status: 'processed',
    summary: '2-year commit tier with 18% discount on compute instances and 10TB free bandwidth allowance.',
    keyData: { 'Minimum Commit': '₹150,000/mo', Discount: '18%', Expiry: 'May 2028' },
  },
  {
    id: 'bdoc-3',
    fileName: 'Q2_P&L_Executive_Summary.pdf',
    fileType: 'Report',
    uploadedAt: '2026-08-01',
    fileSize: '2.4 MB',
    status: 'processed',
    summary: 'Q2 revenue grew 18% YoY. Operating expenses controlled within 2% margin of budget.',
    keyData: { Revenue: '₹12,840,000', NetProfit: '₹4,320,000' },
  },
];

export const businessDepartmentBudgets = [
  { department: 'Engineering & Product', allocated: 1200000, spent: 1140000, forecast: 1180000 },
  { department: 'Sales & Marketing', allocated: 600000, spent: 680000, forecast: 710000 }, // Overspend
  { department: 'Operations & Facilities', allocated: 450000, spent: 410000, forecast: 430000 },
  { department: 'General & Administrative', allocated: 350000, spent: 330000, forecast: 340000 },
  { department: 'Legal & Compliance', allocated: 200000, spent: 180000, forecast: 190000 },
];

export const businessTeamMembers = [
  { name: 'Sarah Jenkins', role: 'Chief Financial Officer', email: 'sarah@onlimit.io', status: 'Active', access: 'Admin' },
  { name: 'Michael Chen', role: 'VP of Operations', email: 'michael@onlimit.io', status: 'Active', access: 'Editor' },
  { name: 'Priya Sharma', role: 'Senior Accountant', email: 'priya@onlimit.io', status: 'Active', access: 'Editor' },
  { name: 'Alex Rivera', role: 'Managing Director', email: 'alex@onlimit.io', status: 'Active', access: 'Admin' },
];

// Generate 50+ rich transactions for Business mode
const businessCategories = ['Payroll', 'Cloud Infrastructure', 'Vendor Disbursement', 'Client Payment', 'Office Lease', 'Marketing & Ads', 'Software Licenses', 'Professional Fees'];
const clientsAndVendors = ['Nexus Enterprise', 'Apex Cloud Solutions', 'AWS Web Services', 'WeWork India', 'Google Marketing', 'Starlight Global', 'CyberShield', 'Dell Technologies', 'Razorpay Payments'];

export const businessTransactions: Transaction[] = Array.from({ length: 54 }, (_, i) => {
  const isCredit = i % 3 === 0; // Client incoming payments
  const category = isCredit ? 'Client Payment' : businessCategories[i % businessCategories.length];
  const entity = clientsAndVendors[i % clientsAndVendors.length];
  const amount = isCredit ? Math.floor(Math.random() * 300000) + 80000 : Math.floor(Math.random() * 85000) + 4000;
  const isAnomaly = i === 7 || i === 23;

  const dateObj = new Date(2026, 7, 30 - Math.floor(i / 1.7));
  const dateStr = dateObj.toISOString().split('T')[0];

  return {
    id: `btx-${i + 1}`,
    date: dateStr,
    description: isCredit ? `Payment received from ${entity}` : `Vendor payout to ${entity}`,
    category,
    amount,
    type: isCredit ? 'credit' : 'debit',
    account: 'HDFC Corporate Current ****9012',
    status: 'completed',
    vendor: !isCredit ? entity : undefined,
    customer: isCredit ? entity : undefined,
    paymentMode: i % 2 === 0 ? 'NEFT / RTGS' : 'Corporate Credit Card',
    anomaly: isAnomaly,
    anomalyReason: isAnomaly ? 'Suspicious duplicate invoice pattern flagged by AI engine' : undefined,
  };
});
