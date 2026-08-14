export type ActiveView = 'auth' | 'overview' | 'spending' | 'transactions' | 'transfers';

export interface User {
  name: string;
  email: string;
  avatarUrl: string;
}

export interface Account {
  id: string;
  name: string;
  accountNumber: string;
  balance: number;
  type: 'checking' | 'savings' | 'emergency';
  apy?: string;
  tag?: string;
}

export type TransactionCategory = 
  | 'Housing' 
  | 'Food' 
  | 'Dining' 
  | 'Transport' 
  | 'Travel'
  | 'Entertainment' 
  | 'Shopping' 
  | 'Utilities' 
  | 'Income' 
  | 'Transfer';

export interface Transaction {
  id: string;
  merchant: string;
  category: TransactionCategory;
  date: string;
  time?: string;
  amount: number; // positive for income, negative for expenses
  status: 'Completed' | 'Pending';
  avatarUrl?: string; // Optional logo image
}

export interface BudgetLimit {
  id: string;
  category: string;
  spent: number;
  limit: number;
  status: 'Good' | 'Warning' | 'On Track' | 'Over';
  icon: string;
}

export interface Contact {
  id: string;
  name: string;
  avatarUrl: string;
  role?: string;
}
