import { 
  LayoutDashboard, 
  Receipt, 
  ArrowLeftRight, 
  Settings, 
  Plus, 
  LogOut,
  Wallet
} from 'lucide-react';
import { ActiveView, User } from '../types';

interface SidebarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  user: User | null;
  onSignOut: () => void;
}

export default function Sidebar({ activeView, setActiveView, user, onSignOut }: SidebarProps) {
  return (
    <aside id="sidebar-nav" className="hidden md:flex fixed left-0 top-0 h-full flex-col p-6 z-40 bg-white/85 backdrop-blur-xl border-r border-white/20 shadow-[20px_0_40px_rgba(63,81,181,0.03)] w-64">
      {/* Brand Header */}
      <div className="flex items-center gap-3 px-4 py-3 mb-8">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
          <Wallet className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-xl font-headline font-extrabold text-primary leading-none">FinWell</h1>
          <p className="text-[10px] uppercase tracking-widest text-outline font-semibold font-mono mt-1">Wealth Management</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1.5">
        <button
          onClick={() => setActiveView('overview')}
          className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all font-medium text-sm group ${
            activeView === 'overview'
              ? 'bg-primary-container/10 text-primary font-semibold'
              : 'text-on-surface-variant hover:bg-surface-container-high hover:text-primary'
          }`}
        >
          <LayoutDashboard className={`w-5 h-5 transition-transform group-hover:scale-105 ${
            activeView === 'overview' ? 'text-primary' : 'text-outline group-hover:text-primary'
          }`} />
          <span className="font-headline">Overview</span>
        </button>

        <button
          onClick={() => setActiveView('spending')}
          className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all font-medium text-sm group ${
            activeView === 'spending'
              ? 'bg-primary-container/10 text-primary font-semibold'
              : 'text-on-surface-variant hover:bg-surface-container-high hover:text-primary'
          }`}
        >
          {/* Pie Chart icon / Activity */}
          <svg 
            className={`w-5 h-5 transition-transform group-hover:scale-105 ${
              activeView === 'spending' ? 'text-primary' : 'text-outline group-hover:text-primary'
            }`} 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
            <path d="M22 12A10 10 0 0 0 12 2v10z" />
          </svg>
          <span className="font-headline">Spending Analysis</span>
        </button>

        <button
          onClick={() => setActiveView('transactions')}
          className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all font-medium text-sm group ${
            activeView === 'transactions'
              ? 'bg-primary-container/10 text-primary font-semibold'
              : 'text-on-surface-variant hover:bg-surface-container-high hover:text-primary'
          }`}
        >
          <Receipt className={`w-5 h-5 transition-transform group-hover:scale-105 ${
            activeView === 'transactions' ? 'text-primary' : 'text-outline group-hover:text-primary'
          }`} />
          <span className="font-headline">Transactions</span>
        </button>

        <button
          onClick={() => setActiveView('transfers')}
          className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all font-medium text-sm group ${
            activeView === 'transfers'
              ? 'bg-primary-container/10 text-primary font-semibold'
              : 'text-on-surface-variant hover:bg-surface-container-high hover:text-primary'
          }`}
        >
          <ArrowLeftRight className={`w-5 h-5 transition-transform group-hover:scale-105 ${
            activeView === 'transfers' ? 'text-primary' : 'text-outline group-hover:text-primary'
          }`} />
          <span className="font-headline">Transfers</span>
        </button>

        <button
          onClick={() => alert('Settings view is under development. Thank you for using FinWell!')}
          className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-on-surface-variant hover:bg-surface-container-high hover:text-primary transition-all font-medium text-sm group"
        >
          <Settings className="w-5 h-5 text-outline group-hover:text-primary group-hover:scale-105 transition-transform" />
          <span className="font-headline">Settings</span>
        </button>
      </nav>

      {/* User info and Action footer */}
      <div className="mt-auto space-y-4 pt-4 border-t border-surface-container-highest/50">
        {user && (
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-primary-fixed-dim shadow-sm">
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-on-surface truncate">{user.name}</p>
                <p className="text-[10px] text-outline truncate">{user.email}</p>
              </div>
            </div>
            <button 
              onClick={onSignOut}
              className="p-1.5 text-outline hover:text-error hover:bg-error/5 rounded-lg transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}

        <button
          onClick={() => setActiveView('transfers')}
          className="w-full bg-primary hover:bg-primary/95 text-on-primary rounded-xl py-3.5 px-4 font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/25 hover:shadow-primary/30 transition-all active:scale-[0.98] group inner-bevel"
        >
          <Plus className="w-4 h-4 transition-transform group-hover:rotate-90" />
          <span className="font-headline">New Transfer</span>
        </button>
      </div>
    </aside>
  );
}
