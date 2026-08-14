import { useState, useEffect } from 'react';
import { 
  loadState, 
  saveState, 
  INITIAL_USER, 
  INITIAL_ACCOUNTS, 
  INITIAL_BUDGETS, 
  INITIAL_CONTACTS, 
  INITIAL_TRANSACTIONS 
} from './data';
import { 
  ActiveView, 
  User, 
  Account, 
  BudgetLimit, 
  Contact, 
  Transaction 
} from './types';

// Import Modular Components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AuthView from './components/AuthView';
import DashboardView from './components/DashboardView';
import SpendingAnalysisView from './components/SpendingAnalysisView';
import TransactionsView from './components/TransactionsView';
import TransfersView from './components/TransfersView';

// Mobile Bottom Nav Icons
import { LayoutDashboard, Receipt, ArrowLeftRight } from 'lucide-react';

export default function App() {
  // Session States
  const [user, setUser] = useState<User | null>(() => loadState<User | null>('user', null));
  const [activeView, setActiveView] = useState<ActiveView>('overview');

  // Database-like States
  const [accounts, setAccounts] = useState<Account[]>(() => loadState<Account[]>('accounts', INITIAL_ACCOUNTS));
  const [budgets, setBudgets] = useState<BudgetLimit[]>(() => loadState<BudgetLimit[]>('budgets', INITIAL_BUDGETS));
  const [transactions, setTransactions] = useState<Transaction[]>(() => loadState<Transaction[]>('transactions', INITIAL_TRANSACTIONS));
  const [contacts] = useState<Contact[]>(INITIAL_CONTACTS);

  // Transfer routing state from quick dashboard pay
  const [selectedContactFromDashboard, setSelectedContactFromDashboard] = useState<Contact | null>(null);

  // Synchronize states to Local Storage on updates
  useEffect(() => {
    saveState('user', user);
  }, [user]);

  useEffect(() => {
    saveState('accounts', accounts);
  }, [accounts]);

  useEffect(() => {
    saveState('budgets', budgets);
  }, [budgets]);

  useEffect(() => {
    saveState('transactions', transactions);
  }, [transactions]);

  // Authenticate session triggers
  const handleSignIn = (signedInUser: User) => {
    setUser(signedInUser);
    setActiveView('overview');
  };

  const handleSignOut = () => {
    setUser(null);
    localStorage.removeItem('finwell_user');
  };

  // Callback when a money transfer is successfully authorized
  const handleExecuteTransfer = (sourceAccountId: string, contactName: string, amount: number, memo: string) => {
    // 1. Deduct funds from source account
    setAccounts(prevAccounts => 
      prevAccounts.map(acc => {
        if (acc.id === sourceAccountId) {
          return {
            ...acc,
            balance: Math.max(0, acc.balance - amount)
          };
        }
        return acc;
      })
    );

    // 2. Append new ledger item
    const today = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const formattedDate = `${months[today.getMonth()]} ${today.getDate()}, ${today.getFullYear()}`;
    
    let hours = today.getHours();
    const minutes = today.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const formattedTime = `${hours}:${minutes} ${ampm}`;

    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      merchant: contactName,
      category: 'Transfer',
      date: formattedDate,
      time: formattedTime,
      amount: -Math.abs(amount), // outward transfers are negative
      status: 'Pending' // Standard ACH transfers start as Pending
    };

    setTransactions(prevTransactions => [newTx, ...prevTransactions]);
  };

  // Callback when manual transaction ledger item is added
  const handleAddManualTransaction = (newTx: Transaction) => {
    // 1. Append to transaction state
    setTransactions(prevTransactions => [newTx, ...prevTransactions]);

    // 2. Update accounts balance depending on transaction amount (e.g. Income vs Expense)
    // By default, we apply it to standard checking account for realism
    setAccounts(prevAccounts => 
      prevAccounts.map(acc => {
        if (acc.id === 'checking') {
          return {
            ...acc,
            balance: Math.max(0, acc.balance + newTx.amount)
          };
        }
        return acc;
      })
    );

    // 3. If category is one of the budgeted categories, we update the budget spent amount!
    const categoryLower = newTx.category.toLowerCase();
    setBudgets(prevBudgets => 
      prevBudgets.map(b => {
        const bCategoryLower = b.category.toLowerCase();
        // Match simple category naming (e.g. fuel & travel contains travel, entertainment match, dining in groceries/food etc)
        const isMatch = bCategoryLower === categoryLower || 
                        (bCategoryLower.includes('travel') && categoryLower.includes('travel')) ||
                        (bCategoryLower.includes('entertainment') && categoryLower.includes('shopping')) ||
                        (bCategoryLower.includes('groceries') && categoryLower.includes('dining')) ||
                        (bCategoryLower.includes('medical') && categoryLower.includes('utilities'));

        if (isMatch && newTx.amount < 0) {
          const addedSpent = Math.abs(newTx.amount);
          const newSpent = b.spent + addedSpent;
          const spentRatio = newSpent / b.limit;
          
          let status: 'Good' | 'Warning' | 'On Track' | 'Over' = 'Good';
          if (spentRatio > 1.0) status = 'Over';
          else if (spentRatio >= 0.9) status = 'Warning';
          else if (spentRatio >= 0.6) status = 'On Track';

          return {
            ...b,
            spent: newSpent,
            status
          };
        }
        return b;
      })
    );
  };

  // Quick Action: click a contact on dashboard to initiate transfer
  const handleSelectContactTransfer = (contact: Contact) => {
    setSelectedContactFromDashboard(contact);
    setActiveView('transfers');
  };

  // Render view router based on current state
  const renderActiveView = () => {
    switch (activeView) {
      case 'overview':
        return (
          <DashboardView
            accounts={accounts}
            transactions={transactions}
            contacts={contacts}
            onSelectContactTransfer={handleSelectContactTransfer}
            setActiveView={setActiveView}
          />
        );
      case 'spending':
        return (
          <SpendingAnalysisView
            budgets={budgets}
            onUpdateBudget={setBudgets}
            transactions={transactions}
          />
        );
      case 'transactions':
        return (
          <TransactionsView
            transactions={transactions}
            onAddTransaction={handleAddManualTransaction}
          />
        );
      case 'transfers':
        return (
          <TransfersView
            accounts={accounts}
            contacts={contacts}
            onConfirmTransfer={handleExecuteTransfer}
            selectedContactFromDashboard={selectedContactFromDashboard}
            clearSelectedContactFromDashboard={() => setSelectedContactFromDashboard(null)}
          />
        );
      default:
        return (
          <DashboardView
            accounts={accounts}
            transactions={transactions}
            contacts={contacts}
            onSelectContactTransfer={handleSelectContactTransfer}
            setActiveView={setActiveView}
          />
        );
    }
  };

  // Authentication Guard Layout
  if (!user) {
    return <AuthView onSignIn={handleSignIn} />;
  }

  return (
    <div className="min-h-screen bg-background text-on-surface">
      {/* Sidebar - Desktop Layout */}
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        user={user}
        onSignOut={handleSignOut}
      />

      {/* Main Container */}
      <div className="md:pl-64 min-h-screen flex flex-col pb-20 md:pb-6">
        <Header 
          activeView={activeView} 
          setActiveView={setActiveView} 
          user={user}
          onSignOut={handleSignOut}
        />

        {/* View Contents */}
        <main className="flex-1 px-4 md:px-12 py-8 max-w-7xl w-full mx-auto">
          {renderActiveView()}
        </main>
      </div>

      {/* Mobile Bottom Navigation Rail */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white/95 backdrop-blur-md border-t border-surface-container-high/60 flex justify-around items-center px-4 z-40 shadow-[0_-5px_20px_rgba(36,56,156,0.03)]">
        <button
          onClick={() => setActiveView('overview')}
          className={`flex flex-col items-center gap-1 p-2 ${
            activeView === 'overview' ? 'text-primary font-bold' : 'text-outline hover:text-primary'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px] font-headline font-semibold">Overview</span>
        </button>

        <button
          onClick={() => setActiveView('spending')}
          className={`flex flex-col items-center gap-1 p-2 ${
            activeView === 'spending' ? 'text-primary font-bold' : 'text-outline hover:text-primary'
          }`}
        >
          {/* Pie icon */}
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
            <path d="M22 12A10 10 0 0 0 12 2v10z" />
          </svg>
          <span className="text-[10px] font-headline font-semibold">Spending</span>
        </button>

        <button
          onClick={() => setActiveView('transactions')}
          className={`flex flex-col items-center gap-1 p-2 ${
            activeView === 'transactions' ? 'text-primary font-bold' : 'text-outline hover:text-primary'
          }`}
        >
          <Receipt className="w-5 h-5" />
          <span className="text-[10px] font-headline font-semibold">Ledger</span>
        </button>

        <button
          onClick={() => setActiveView('transfers')}
          className={`flex flex-col items-center gap-1 p-2 ${
            activeView === 'transfers' ? 'text-primary font-bold' : 'text-outline hover:text-primary'
          }`}
        >
          <ArrowLeftRight className="w-5 h-5" />
          <span className="text-[10px] font-headline font-semibold">Transfers</span>
        </button>
      </nav>
    </div>
  );
}
