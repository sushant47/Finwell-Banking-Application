import { ArrowUpRight, ArrowDownLeft, ChevronRight, TrendingUp, Calendar, AlertCircle, Share2, HelpCircle } from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Account, Transaction, Contact, ActiveView } from '../types';

interface DashboardViewProps {
  accounts: Account[];
  transactions: Transaction[];
  contacts: Contact[];
  onSelectContactTransfer: (contact: Contact) => void;
  setActiveView: (view: ActiveView) => void;
}

export default function DashboardView({ 
  accounts, 
  transactions, 
  contacts, 
  onSelectContactTransfer, 
  setActiveView 
}: DashboardViewProps) {
  // Aggregate accounts information
  const totalBalance = accounts.reduce((acc, account) => acc + account.balance, 0);
  
  // Calculate Income / Expenses of current transactions (positive values = income, negative = expense)
  const income = transactions
    .filter(t => t.amount > 0 && t.status === 'Completed')
    .reduce((acc, t) => acc + t.amount, 0);

  const expenses = transactions
    .filter(t => t.amount < 0 && t.status === 'Completed')
    .reduce((acc, t) => acc + Math.abs(t.amount), 0);

  // Take the most recent 5 transactions
  const recentTransactions = [...transactions].slice(0, 5);

  // Data for Spending Trends (Area Chart)
  const spendingTrendData = [
    { name: 'May', amount: 3210 },
    { name: 'Jun', amount: 4850 },
    { name: 'Jul', amount: 3700 },
    { name: 'Aug', amount: 5120 },
    { name: 'Sep', amount: 4200 },
    { name: 'Oct', amount: 4820 },
  ];

  // Helper formatting for currency
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Income': return 'bg-secondary/10 text-secondary';
      case 'Transfer': return 'bg-primary/10 text-primary';
      case 'Dining': return 'bg-tertiary-fixed-dim/25 text-tertiary';
      case 'Shopping': return 'bg-purple-100 text-purple-700';
      case 'Travel': return 'bg-cyan-100 text-cyan-700';
      case 'Utilities': return 'bg-orange-100 text-orange-700';
      default: return 'bg-surface-container-high text-on-surface-variant';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Metrics Row / Accounts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Total Net Worth Card */}
        <div className="glass-card rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between h-48 border-l-4 border-l-primary">
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-bold text-outline uppercase tracking-wider font-mono">Net Worth Portfolio</span>
              <span className="text-xs font-semibold px-2 py-0.5 bg-primary-fixed text-primary rounded-full font-mono">Total Balance</span>
            </div>
            <h3 className="text-3xl font-headline font-extrabold text-primary tracking-tight">
              {formatCurrency(totalBalance)}
            </h3>
            <p className="text-[11px] text-on-surface-variant mt-1.5 flex items-center gap-1 font-medium">
              <TrendingUp className="w-3 h-3 text-secondary" />
              <span className="text-secondary font-semibold">+4.2%</span> from last statement period
            </p>
          </div>

          <div className="flex gap-4 border-t border-surface-container-highest/60 pt-3">
            <div className="flex-1">
              <span className="text-[10px] text-outline font-semibold uppercase font-mono block">Monthly Income</span>
              <span className="text-xs font-bold text-secondary flex items-center gap-0.5">
                <ArrowUpRight className="w-3 h-3 shrink-0" />
                {formatCurrency(income)}
              </span>
            </div>
            <div className="flex-1">
              <span className="text-[10px] text-outline font-semibold uppercase font-mono block">Monthly Expenses</span>
              <span className="text-xs font-bold text-error flex items-center gap-0.5">
                <ArrowDownLeft className="w-3 h-3 shrink-0" />
                {formatCurrency(expenses)}
              </span>
            </div>
          </div>
        </div>

        {/* Checking Account Detail Card */}
        {accounts.find(a => a.id === 'checking') && (
          <div className="glass-card rounded-3xl p-6 flex flex-col justify-between h-48 relative overflow-hidden">
            <div className="absolute -right-12 -top-12 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-outline uppercase tracking-wider font-mono">Checking Account</span>
                <span className="text-[11px] text-outline font-mono">{accounts[0].accountNumber}</span>
              </div>
              <h3 className="text-3xl font-headline font-extrabold text-primary tracking-tight">
                {formatCurrency(accounts[0].balance)}
              </h3>
              <p className="text-[11px] text-on-surface-variant font-medium mt-1">Available Funds</p>
            </div>
            <div className="flex justify-between items-center border-t border-surface-container-highest/60 pt-3">
              <span className="text-[11px] font-bold text-primary font-headline">Standard Checking</span>
              <button 
                onClick={() => setActiveView('transfers')}
                className="text-xs font-bold text-primary hover:text-primary-container flex items-center gap-0.5 transition-colors group"
              >
                <span>Move funds</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        )}

        {/* Savings Detail Card */}
        {accounts.find(a => a.id === 'savings') && (
          <div className="glass-card rounded-3xl p-6 flex flex-col justify-between h-48 relative overflow-hidden bg-gradient-to-br from-white/90 to-primary-fixed/20">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-outline uppercase tracking-wider font-mono">High-Yield Savings</span>
                <span className="text-[11px] text-outline font-mono">{accounts[1].accountNumber}</span>
              </div>
              <h3 className="text-3xl font-headline font-extrabold text-primary tracking-tight">
                {formatCurrency(accounts[1].balance)}
              </h3>
              <p className="text-[11px] text-on-surface-variant font-medium mt-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                Earning {accounts[1].apy} interest yield
              </p>
            </div>
            <div className="flex justify-between items-center border-t border-surface-container-highest/60 pt-3">
              <span className="text-[11px] font-extrabold text-secondary font-headline uppercase tracking-wide">APY: 4.5%</span>
              <button 
                onClick={() => setActiveView('spending')}
                className="text-xs font-bold text-primary hover:text-primary-container flex items-center gap-0.5 transition-colors group"
              >
                <span>Breakdown</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Content Layout - Chart and Transfer/Referral */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spending Trends Area Chart */}
        <div className="glass-card rounded-3xl p-6 lg:col-span-2 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div>
              <h4 className="text-lg font-headline font-extrabold text-primary leading-tight">Spending Trends</h4>
              <p className="text-xs text-on-surface-variant font-medium mt-0.5">Historical tracking over past 6 billing months</p>
            </div>
            <div className="flex items-center gap-1 text-xs text-outline font-semibold bg-surface-container-low px-2.5 py-1 rounded-xl">
              <Calendar className="w-3.5 h-3.5" />
              <span>Oct Period</span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={spendingTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#24389c" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#24389c" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis 
                  dataKey="name" 
                  stroke="#757684" 
                  fontSize={11} 
                  tickLine={false} 
                  axisLine={false} 
                  dy={8}
                />
                <YAxis 
                  stroke="#757684" 
                  fontSize={11} 
                  tickLine={false} 
                  axisLine={false} 
                  dx={-8}
                  tickFormatter={(v) => `$${v}`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1E293B', 
                    borderRadius: '12px', 
                    border: 'none', 
                    color: '#fff',
                    fontSize: '12px',
                    fontFamily: 'Inter, sans-serif'
                  }}
                  formatter={(v) => [`$${v}`, 'Amount Spent']}
                />
                <Area 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#24389c" 
                  strokeWidth={2.5} 
                  fillOpacity={1} 
                  fill="url(#colorSpend)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Send Recipient Contacts */}
        <div className="glass-card rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <h4 className="text-lg font-headline font-extrabold text-primary leading-tight">Quick Send</h4>
            <p className="text-xs text-on-surface-variant font-medium mt-0.5">Click any contact to prepare instant money transfer</p>

            {/* Recipient list */}
            <div className="mt-5 grid grid-cols-4 gap-4">
              {contacts.map((contact) => (
                <button
                  key={contact.id}
                  onClick={() => onSelectContactTransfer(contact)}
                  className="flex flex-col items-center gap-1.5 group cursor-pointer"
                  title={`Send money to ${contact.name}`}
                >
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary group-hover:shadow-md transition-all relative shrink-0">
                    <img src={contact.avatarUrl} alt={contact.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-[10px] text-primary font-bold">Pay</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold text-on-surface-variant truncate max-w-[55px] text-center group-hover:text-primary transition-colors">
                    {contact.name.split(' ')[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Referral promo box */}
          <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10 mt-6 flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Share2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h5 className="text-xs font-bold text-primary font-headline">Invite & Get $50</h5>
              <p className="text-[11px] text-on-surface-variant mt-0.5 font-medium leading-normal">
                Share your personal referral code with colleagues to earn reward credits.
              </p>
              <button 
                onClick={() => alert('Referral code copied to clipboard!')}
                className="text-[10px] font-bold text-primary hover:underline mt-2 flex items-center gap-1"
              >
                <span>Copy invite link</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Ledger Transactions */}
      <div className="glass-card rounded-3xl p-6">
        <div className="flex justify-between items-center mb-5">
          <div>
            <h4 className="text-lg font-headline font-extrabold text-primary leading-tight font-headline">Recent Ledger Transactions</h4>
            <p className="text-xs text-on-surface-variant font-medium mt-0.5">Real-time spending entries and deposits</p>
          </div>
          <button
            onClick={() => setActiveView('transactions')}
            className="text-xs font-bold text-primary hover:text-primary-container flex items-center gap-1 transition-colors font-headline"
          >
            <span>View all transactions</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          {recentTransactions.map((tx) => (
            <div 
              key={tx.id} 
              className="flex items-center justify-between p-3.5 bg-surface-container-low/40 rounded-2xl hover:bg-surface-container-high/40 transition-all border border-surface-container-high/10"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold ${getCategoryColor(tx.category)}`}>
                  {tx.merchant.charAt(0)}
                </div>
                <div className="min-w-0">
                  <h5 className="text-sm font-bold text-on-surface truncate font-headline">{tx.merchant}</h5>
                  <div className="flex items-center gap-1.5 text-outline text-[11px] mt-0.5 font-medium">
                    <span>{tx.category}</span>
                    <span>•</span>
                    <span>{tx.date}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-right shrink-0">
                <div className="min-w-0">
                  <p className={`text-sm font-extrabold font-mono ${tx.amount > 0 ? 'text-secondary' : 'text-on-surface'}`}>
                    {tx.amount > 0 ? '+' : ''}{formatCurrency(tx.amount)}
                  </p>
                  <p className="text-[10px] text-outline font-medium">{tx.time || '10:00 AM'}</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full font-mono ${
                  tx.status === 'Completed' 
                    ? 'bg-secondary/10 text-secondary' 
                    : 'bg-tertiary-fixed-dim/20 text-tertiary-container'
                }`}>
                  {tx.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
