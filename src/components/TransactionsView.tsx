import { useState, useMemo, FormEvent } from 'react';
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  X,
  PlusCircle,
  TrendingDown,
  TrendingUp,
  SlidersHorizontal,
  Calendar
} from 'lucide-react';
import { Transaction, TransactionCategory } from '../types';

interface TransactionsViewProps {
  transactions: Transaction[];
  onAddTransaction: (newTx: Transaction) => void;
}

export default function TransactionsView({ transactions, onAddTransaction }: TransactionsViewProps) {
  // Query Filters & Pagination State
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'amount-high' | 'amount-low'>('newest');
  const [minAmount, setMinAmount] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // Manual Transaction Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMerchant, setNewMerchant] = useState('');
  const [newCategory, setNewCategory] = useState<TransactionCategory>('Shopping');
  const [newAmount, setNewAmount] = useState('');
  const [newType, setNewType] = useState<'expense' | 'income'>('expense');
  const [newStatus, setNewStatus] = useState<'Completed' | 'Pending'>('Completed');

  // Categories list
  const categories = ['All', 'Shopping', 'Income', 'Transfer', 'Dining', 'Travel', 'Utilities', 'Food', 'Housing'];

  // Clear filters helper
  const handleResetFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedStatus('All');
    setMinAmount(0);
    setSortBy('newest');
    setCurrentPage(1);
  };

  // Filter & Sort Logic using useMemo for performance
  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    // Search query match
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(tx => tx.merchant.toLowerCase().includes(q));
    }

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(tx => tx.category === selectedCategory);
    }

    // Status filter
    if (selectedStatus !== 'All') {
      result = result.filter(tx => tx.status === selectedStatus);
    }

    // Min absolute amount filter
    if (minAmount > 0) {
      result = result.filter(tx => Math.abs(tx.amount) >= minAmount);
    }

    // Sorting
    result.sort((a, b) => {
      // Basic date parsers
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();

      if (sortBy === 'newest') return dateB - dateA;
      if (sortBy === 'oldest') return dateA - dateB;
      if (sortBy === 'amount-high') return b.amount - a.amount;
      if (sortBy === 'amount-low') return a.amount - b.amount;
      return 0;
    });

    return result;
  }, [transactions, search, selectedCategory, selectedStatus, sortBy, minAmount]);

  // Pagination calculation
  const totalItems = filteredTransactions.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  
  const paginatedTransactions = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredTransactions.slice(startIndex, startIndex + pageSize);
  }, [filteredTransactions, currentPage, pageSize]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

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

  // Submit manual transaction handler
  const handleCreateTransaction = (e: FormEvent) => {
    e.preventDefault();
    if (!newMerchant || !newAmount) return;

    const parsedAmount = parseFloat(newAmount);
    if (isNaN(parsedAmount)) return;

    const finalAmount = newType === 'expense' ? -Math.abs(parsedAmount) : Math.abs(parsedAmount);

    const today = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const formattedDate = `${months[today.getMonth()]} ${today.getDate()}, ${today.getFullYear()}`;
    
    let hours = today.getHours();
    const minutes = today.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; 
    const formattedTime = `${hours}:${minutes} ${ampm}`;

    const manualTx: Transaction = {
      id: `manual_${Date.now()}`,
      merchant: newMerchant,
      category: newCategory,
      date: formattedDate,
      time: formattedTime,
      amount: finalAmount,
      status: newStatus
    };

    onAddTransaction(manualTx);
    
    // Reset state & close Modal
    setNewMerchant('');
    setNewAmount('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Control Filters panel */}
      <div className="glass-card rounded-3xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h4 className="text-lg font-headline font-extrabold text-primary leading-tight">Ledger Filter Tools</h4>
            <p className="text-xs text-on-surface-variant font-medium mt-0.5">Slice and dice your accounts historical statements</p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="self-start md:self-auto bg-primary hover:bg-primary/95 text-on-primary rounded-xl py-3 px-4 font-bold text-xs flex items-center gap-2 shadow-md shadow-primary/25 active:scale-95 transition-all inner-bevel"
          >
            <Plus className="w-4 h-4" />
            <span>Add Transaction</span>
          </button>
        </div>

        {/* Filters and Search form elements */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Text Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-outline" />
            <input
              type="text"
              placeholder="Search merchant name..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none text-xs transition-all"
            />
          </div>

          {/* Category Dropdown */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }}
              className="w-full px-3 py-2 rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none text-xs bg-white text-on-surface transition-all"
            >
              <option value="All">All Categories</option>
              {categories.slice(1).map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Status Dropdown */}
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => { setSelectedStatus(e.target.value); setCurrentPage(1); }}
              className="w-full px-3 py-2 rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none text-xs bg-white text-on-surface transition-all"
            >
              <option value="All">All Statuses</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          {/* Sort selection */}
          <div>
            <select
              value={sortBy}
              onChange={(e) => { setSortBy(e.target.value as any); setCurrentPage(1); }}
              className="w-full px-3 py-2 rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none text-xs bg-white text-on-surface transition-all"
            >
              <option value="newest">Sort: Newest</option>
              <option value="oldest">Sort: Oldest</option>
              <option value="amount-high">Sort: Amount High-Low</option>
              <option value="amount-low">Sort: Amount Low-High</option>
            </select>
          </div>
        </div>

        {/* Sliders & quick state summaries */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-t border-surface-container-high/40 pt-4">
          {/* Slider Min Amount */}
          <div className="flex-1 flex items-center gap-3">
            <SlidersHorizontal className="w-4 h-4 text-outline" />
            <span className="text-xs text-on-surface-variant font-medium shrink-0">Min Amount: <span className="font-bold text-on-surface">${minAmount}</span></span>
            <input
              type="range"
              min="0"
              max="2000"
              step="50"
              value={minAmount}
              onChange={(e) => { setMinAmount(parseInt(e.target.value)); setCurrentPage(1); }}
              className="w-full max-w-xs accent-primary h-1 bg-surface-container-high rounded-lg cursor-pointer"
            />
          </div>

          {/* Clear Button */}
          <button
            onClick={handleResetFilters}
            className="text-xs font-bold text-primary hover:text-primary-container hover:underline transition-colors text-left"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Main ledger Table */}
      <div className="glass-card rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-surface-container-high/40 flex justify-between items-center bg-white/50">
          <span className="text-xs font-bold text-outline uppercase tracking-wider font-mono">
            Filtered Statement Ledger ({totalItems} records found)
          </span>

          {/* Page size controller */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-outline font-semibold">Rows:</span>
            <select
              value={pageSize}
              onChange={(e) => { setPageSize(parseInt(e.target.value)); setCurrentPage(1); }}
              className="px-1.5 py-0.5 border border-outline-variant rounded text-xs bg-white text-on-surface"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </div>
        </div>

        {paginatedTransactions.length > 0 ? (
          <div className="divide-y divide-surface-container-high/30">
            {paginatedTransactions.map((tx) => (
              <div 
                key={tx.id} 
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-surface-container-low/20 hover:bg-surface-container-high/30 transition-all gap-4"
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

                <div className="flex sm:items-center justify-between sm:justify-end gap-6 text-right shrink-0">
                  <div className="min-w-0 text-left sm:text-right">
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
        ) : (
          <div className="p-12 text-center flex flex-col items-center justify-center gap-3 bg-white/20">
            <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-outline">
              <Filter className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-headline font-bold text-primary">No transaction statements match</p>
              <p className="text-xs text-on-surface-variant font-medium mt-1">Please try clearing or relaxing your filter constraints.</p>
            </div>
            <button
              onClick={handleResetFilters}
              className="mt-2 text-xs font-bold text-primary hover:underline"
            >
              Reset Statement Filters
            </button>
          </div>
        )}

        {/* Table pagination row */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-surface-container-high/40 flex justify-between items-center bg-white/50">
            <span className="text-[11px] text-outline font-semibold">
              Showing page {currentPage} of {totalPages}
            </span>

            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className="w-8 h-8 rounded-lg flex items-center justify-center border border-outline-variant text-on-surface hover:bg-surface-container-high disabled:opacity-40 transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              <div className="flex gap-1.5">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => handlePageChange(i + 1)}
                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                      currentPage === i + 1
                        ? 'bg-primary text-white'
                        : 'border border-outline-variant text-on-surface hover:bg-surface-container-high'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <button
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className="w-8 h-8 rounded-lg flex items-center justify-center border border-outline-variant text-on-surface hover:bg-surface-container-high disabled:opacity-40 transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Slide in Drawer / Overlay Modal for adding transaction statements manually */}
      {showAddModal && (
        <div className="fixed inset-0 bg-primary/20 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl border border-white/50 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center pb-4 border-b border-surface-container-highest">
              <h4 className="text-base font-headline font-extrabold text-primary flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-secondary" />
                <span>Add Ledger Entry</span>
              </h4>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-full hover:bg-surface-container-high text-outline transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTransaction} className="space-y-4 mt-4">
              {/* Type Switcher (Income vs Expense) */}
              <div className="grid grid-cols-2 gap-2 bg-surface-container-low p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setNewType('expense')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    newType === 'expense'
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  <TrendingDown className="w-3.5 h-3.5 text-error" />
                  <span>Expense</span>
                </button>
                <button
                  type="button"
                  onClick={() => setNewType('income')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    newType === 'income'
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  <TrendingUp className="w-3.5 h-3.5 text-secondary" />
                  <span>Income</span>
                </button>
              </div>

              {/* Merchant Name */}
              <div>
                <label className="block text-[11px] font-bold text-outline mb-1.5 uppercase tracking-wide">Merchant / Entity Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Walmart, Client Payoff..."
                  value={newMerchant}
                  onChange={(e) => setNewMerchant(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none text-xs transition-all bg-white text-on-surface"
                />
              </div>

              {/* Amount */}
              <div>
                <label className="block text-[11px] font-bold text-outline mb-1.5 uppercase tracking-wide">Amount (USD)</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3 text-xs font-bold text-outline">$</span>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    required
                    placeholder="0.00"
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                    className="w-full pl-7 pr-4 py-2.5 rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none text-xs transition-all bg-white text-on-surface font-mono font-bold"
                  />
                </div>
              </div>

              {/* Category selector */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-outline mb-1.5 uppercase tracking-wide">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as TransactionCategory)}
                    className="w-full px-3 py-2.5 rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none text-xs bg-white text-on-surface transition-all"
                  >
                    <option value="Shopping">Shopping</option>
                    <option value="Dining">Dining</option>
                    <option value="Utilities">Utilities</option>
                    <option value="Travel">Travel</option>
                    <option value="Food">Food</option>
                    <option value="Housing">Housing</option>
                    <option value="Income">Income</option>
                    <option value="Transfer">Transfer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-outline mb-1.5 uppercase tracking-wide">Status</label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none text-xs bg-white text-on-surface transition-all"
                  >
                    <option value="Completed">Completed</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full mt-2 bg-primary hover:bg-primary/95 text-on-primary rounded-xl py-3 px-4 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all active:scale-[0.98] inner-bevel"
              >
                <span>Publish Entry</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
