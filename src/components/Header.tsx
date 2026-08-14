import { useState } from 'react';
import { Bell, Search, Menu, LogOut, CheckCircle, Info, Calendar } from 'lucide-react';
import { ActiveView, User } from '../types';

interface HeaderProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  user: User | null;
  onSignOut: () => void;
  title?: string;
  subtitle?: string;
}

export default function Header({ activeView, setActiveView, user, onSignOut, title, subtitle }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Mock Notifications
  const notifications = [
    {
      id: 1,
      type: 'success',
      text: 'Transfer of $1,250.00 to Elena Rodriguez successful.',
      time: 'Just now',
      icon: CheckCircle,
      color: 'text-secondary bg-secondary/10'
    },
    {
      id: 2,
      type: 'info',
      text: 'Your daily transfer limit has been refreshed to $10,000.00.',
      time: '1 hour ago',
      icon: Info,
      color: 'text-primary bg-primary/10'
    },
    {
      id: 3,
      type: 'warning',
      text: 'Entertainment budget is at 93% capacity ($420.00/$450.00).',
      time: 'Yesterday',
      icon: Calendar,
      color: 'text-tertiary bg-tertiary-fixed-dim/10'
    }
  ];

  const getHeaderTitle = () => {
    if (title) return title;
    switch (activeView) {
      case 'overview':
        return 'Overview';
      case 'spending':
        return 'Spending Analysis';
      case 'transactions':
        return 'Transactions';
      case 'transfers':
        return 'Move Money';
      default:
        return 'FinWell';
    }
  };

  const getHeaderSubtitle = () => {
    if (subtitle) return subtitle;
    switch (activeView) {
      case 'overview':
        return 'Your financial health is looking bright today.';
      case 'spending':
        return 'Current Period: Oct 1 - Oct 31';
      case 'transactions':
        return 'Review and manage your financial activity';
      case 'transfers':
        return 'Send funds securely to your saved contacts or new accounts.';
      default:
        return 'Wealth Management';
    }
  };

  return (
    <header className="sticky top-0 z-30 w-full h-16 bg-white/80 backdrop-blur-md border-b border-white/20 shadow-[0_20px_40px_rgba(63,81,181,0.04)] flex justify-between items-center px-4 md:px-12">
      {/* Menu icon and Title */}
      <div className="flex items-center gap-4">
        <Menu className="w-6 h-6 text-on-surface-variant cursor-pointer md:hidden hover:text-primary transition-colors" />
        <div>
          <h2 className="text-lg md:text-xl font-headline font-extrabold text-primary tracking-tight">
            {getHeaderTitle()}
          </h2>
          <p className="text-[11px] md:text-xs text-on-surface-variant font-medium mt-0.5 md:block hidden">
            {getHeaderSubtitle()}
          </p>
        </div>
      </div>

      {/* Center Links (Universal) */}
      <div className="hidden lg:flex items-center gap-8">
        <button
          onClick={() => setActiveView('overview')}
          className={`text-sm font-headline font-semibold pb-1 border-b-2 transition-all ${
            activeView === 'overview'
              ? 'text-primary border-primary'
              : 'text-on-surface-variant border-transparent hover:text-primary hover:border-primary/30'
          }`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setActiveView('spending')}
          className={`text-sm font-headline font-semibold pb-1 border-b-2 transition-all ${
            activeView === 'spending'
              ? 'text-primary border-primary'
              : 'text-on-surface-variant border-transparent hover:text-primary hover:border-primary/30'
          }`}
        >
          Spending
        </button>
        <button
          onClick={() => setActiveView('transactions')}
          className={`text-sm font-headline font-semibold pb-1 border-b-2 transition-all ${
            activeView === 'transactions'
              ? 'text-primary border-primary'
              : 'text-on-surface-variant border-transparent hover:text-primary hover:border-primary/30'
          }`}
        >
          Transactions
        </button>
        <button
          onClick={() => setActiveView('transfers')}
          className={`text-sm font-headline font-semibold pb-1 border-b-2 transition-all ${
            activeView === 'transfers'
              ? 'text-primary border-primary'
              : 'text-on-surface-variant border-transparent hover:text-primary hover:border-primary/30'
          }`}
        >
          Transfers
        </button>
      </div>

      {/* Action panel */}
      <div className="flex items-center gap-3">
        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all relative active:scale-95"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-error rounded-full animate-pulse"></span>
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white/95 backdrop-blur-xl border border-white/40 rounded-2xl shadow-xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-surface-container-highest">
                <span className="font-headline font-bold text-sm text-primary">Notifications</span>
                <span className="text-[10px] text-outline font-semibold uppercase tracking-wider font-mono">3 New</span>
              </div>
              <div className="space-y-3">
                {notifications.map((n) => {
                  const Icon = n.icon;
                  return (
                    <div key={n.id} className="flex gap-3 text-xs group cursor-pointer hover:bg-surface-container-low/50 p-2 rounded-xl transition-all">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${n.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-on-surface font-medium leading-normal group-hover:text-primary transition-colors">{n.text}</p>
                        <p className="text-[10px] text-outline mt-1 font-mono">{n.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar with context menu */}
        {user && (
          <div className="relative">
            <button
              onClick={() => {
                setShowProfileMenu(!showProfileMenu);
                setShowNotifications(false);
              }}
              className="w-10 h-10 rounded-full border-2 border-primary/20 p-0.5 hover:border-primary transition-all active:scale-95"
            >
              <img src={user.avatarUrl} alt={user.name} className="w-full h-full rounded-full object-cover" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white/95 backdrop-blur-xl border border-white/40 rounded-xl shadow-xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="px-3 py-2 border-b border-surface-container-highest mb-1">
                  <p className="text-xs font-semibold text-on-surface">{user.name}</p>
                  <p className="text-[10px] text-outline truncate">{user.email}</p>
                </div>
                <button
                  onClick={onSignOut}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-on-surface-variant hover:text-error hover:bg-error/5 rounded-lg transition-colors text-left"
                >
                  <LogOut className="w-4 h-4 text-outline" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
