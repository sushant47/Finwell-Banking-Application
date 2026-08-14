import { useState } from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip 
} from 'recharts';
import { 
  ChevronRight, 
  TrendingDown, 
  Edit2, 
  Sliders, 
  ArrowUpRight, 
  HelpCircle,
  Plus,
  Check
} from 'lucide-react';
import { BudgetLimit, Transaction } from '../types';

interface SpendingAnalysisProps {
  budgets: BudgetLimit[];
  onUpdateBudget: (updatedBudgets: BudgetLimit[]) => void;
  transactions: Transaction[];
}

export default function SpendingAnalysisView({ 
  budgets, 
  onUpdateBudget, 
  transactions 
}: SpendingAnalysisProps) {
  const [editingBudget, setEditingBudget] = useState<string | null>(null);
  const [tempLimit, setTempLimit] = useState<number>(0);

  // Hardcoded values from mockup to ensure exact precision
  const pieData = [
    { name: 'Housing', value: 1928.20, color: '#24389c', percentage: '40%' },
    { name: 'Food & Drink', value: 1205.12, color: '#3f51b5', percentage: '25%' },
    { name: 'Transport', value: 964.10, color: '#71d7cd', percentage: '20%' },
    { name: 'Entertainment', value: 723.08, color: '#ffb954', percentage: '15%' },
  ];

  const totalSpend = pieData.reduce((acc, curr) => acc + curr.value, 0);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  const handleEditLimit = (id: string, currentLimit: number) => {
    setEditingBudget(id);
    setTempLimit(currentLimit);
  };

  const handleSaveLimit = (id: string) => {
    const updated = budgets.map(b => {
      if (b.id === id) {
        const spentRatio = b.spent / tempLimit;
        let status: 'Good' | 'Warning' | 'On Track' | 'Over' = 'Good';
        if (spentRatio > 1.0) status = 'Over';
        else if (spentRatio >= 0.9) status = 'Warning';
        else if (spentRatio >= 0.6) status = 'On Track';

        return {
          ...b,
          limit: tempLimit,
          status
        };
      }
      return b;
    });
    onUpdateBudget(updated);
    setEditingBudget(null);
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Good': return 'bg-secondary/10 text-secondary border-secondary/25';
      case 'On Track': return 'bg-primary/10 text-primary border-primary/25';
      case 'Warning': return 'bg-tertiary-fixed-dim/20 text-tertiary-container border-tertiary/20';
      case 'Over': return 'bg-error/10 text-error border-error/25';
      default: return 'bg-surface-container-high text-on-surface-variant';
    }
  };

  const getProgressBarClass = (status: string) => {
    switch (status) {
      case 'Good': return 'bg-secondary';
      case 'On Track': return 'bg-primary';
      case 'Warning': return 'bg-tertiary-container';
      case 'Over': return 'bg-error';
      default: return 'bg-outline';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Upper Grid - Donut Chart on Left, Breakdown List on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Donut Chart visual container */}
        <div className="glass-card rounded-3xl p-6 lg:col-span-2 flex flex-col md:flex-row items-center gap-8">
          <div className="w-full md:w-1/2 flex flex-col items-center">
            <h4 className="text-lg font-headline font-extrabold text-primary self-start leading-tight">Spending Breakdown</h4>
            <p className="text-xs text-on-surface-variant font-medium self-start mt-0.5 mb-6">Current period expenses ratio</p>

            {/* Recharts PieChart container */}
            <div className="relative w-56 h-56 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip 
                    formatter={(v) => [`$${parseFloat(v.toString()).toFixed(2)}`, 'Spend']}
                    contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: '#1E293B', color: '#fff' }}
                  />
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={95}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              {/* Central Text Overlaid */}
              <div className="absolute flex flex-col items-center text-center">
                <span className="text-[10px] text-outline font-extrabold uppercase tracking-widest font-mono">Total Spent</span>
                <span className="text-2xl font-headline font-extrabold text-primary tracking-tight mt-0.5">
                  {formatCurrency(totalSpend)}
                </span>
                <span className="text-[10px] text-secondary font-semibold mt-0.5 flex items-center gap-0.5">
                  <TrendingDown className="w-3 h-3" />
                  -2.4% MoM
                </span>
              </div>
            </div>
          </div>

          {/* Breakdown legends */}
          <div className="w-full md:w-1/2 space-y-4">
            <h5 className="text-xs font-extrabold text-outline uppercase tracking-wider font-mono">Spending Ledger</h5>
            <div className="space-y-3.5">
              {pieData.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-surface-container-low/45 rounded-2xl border border-surface-container-high/15 hover:border-primary/20 transition-all">
                  <div className="flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-full shrink-0 border" style={{ backgroundColor: item.color, borderColor: 'rgba(255,255,255,0.2)' }} />
                    <div>
                      <span className="text-sm font-bold text-on-surface font-headline">{item.name}</span>
                      <span className="text-[10px] text-outline ml-2 font-semibold font-mono">{item.percentage}</span>
                    </div>
                  </div>
                  <span className="text-sm font-extrabold text-on-surface font-mono">{formatCurrency(item.value)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Panel: Budget Quick Add / Info */}
        <div className="glass-card rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mb-4">
              <Sliders className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-headline font-extrabold text-primary leading-tight font-headline">Budget Controls</h4>
            <p className="text-xs text-on-surface-variant font-medium mt-1 leading-relaxed">
              Define maximum monthly budget thresholds for specific expense categories. When spending breaches 90%, custom visual indicators will update.
            </p>
          </div>

          <div className="space-y-3 mt-6">
            <div className="p-3.5 bg-secondary/5 rounded-2xl border border-secondary/10 flex items-start gap-3">
              <div className="w-7 h-7 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-on-secondary-container">Safe Zone</h5>
                <p className="text-[10px] text-on-surface-variant font-medium mt-0.5 leading-normal">
                  Your groceries spending is perfectly managed. We estimate you'll save $160.00 this month.
                </p>
              </div>
            </div>

            <button 
              onClick={() => alert('Add customized budget category feature is under development!')}
              className="w-full py-3.5 bg-primary/5 hover:bg-primary/10 text-primary border border-primary/20 hover:border-primary/30 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Create Custom Category</span>
            </button>
          </div>
        </div>
      </div>

      {/* Budget Health Tracker List */}
      <div className="glass-card rounded-3xl p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h4 className="text-lg font-headline font-extrabold text-primary leading-tight font-headline">Budget Health Trackers</h4>
            <p className="text-xs text-on-surface-variant font-medium mt-0.5">Adjust limits on-the-fly and observe health indicators</p>
          </div>
          <div className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center cursor-pointer text-outline transition-colors">
            <HelpCircle className="w-5 h-5" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {budgets.map((b) => {
            const isEditing = editingBudget === b.id;
            const progress = Math.min((b.spent / b.limit) * 100, 100);

            return (
              <div 
                key={b.id} 
                className="p-4 rounded-2xl bg-surface-container-low/30 border border-surface-container-high/20 flex flex-col justify-between hover:border-primary/25 transition-all gap-4"
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-primary font-bold">
                      {b.category.charAt(0)}
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-on-surface font-headline">{b.category}</h5>
                      <p className="text-[11px] text-outline font-medium">Monthly Threshold</p>
                    </div>
                  </div>

                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${getStatusBadgeClass(b.status)}`}>
                    {b.status}
                  </span>
                </div>

                {/* Progress Bar visual indicator */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-on-surface-variant">Spent: <span className="font-bold text-on-surface">{formatCurrency(b.spent)}</span></span>
                    {isEditing ? (
                      <div className="flex items-center gap-1">
                        <span className="text-outline text-[11px] font-mono">Limit: $</span>
                        <input
                          type="number"
                          value={tempLimit}
                          onChange={(e) => setTempLimit(Math.max(1, parseInt(e.target.value) || 0))}
                          className="w-16 px-1.5 py-0.5 text-xs font-bold border border-primary rounded outline-none"
                          autoFocus
                        />
                        <button 
                          onClick={() => handleSaveLimit(b.id)}
                          className="p-1 bg-primary text-white rounded hover:bg-primary/95"
                          title="Save"
                        >
                          <Check className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-outline">Limit: <span className="font-bold text-on-surface">{formatCurrency(b.limit)}</span></span>
                    )}
                  </div>

                  <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${getProgressBarClass(b.status)}`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {/* Edit controller buttons */}
                {!isEditing && (
                  <div className="flex justify-between items-center border-t border-surface-container-high/40 pt-2.5">
                    <span className="text-[10px] text-outline font-mono">
                      {((b.spent / b.limit) * 100).toFixed(0)}% Utilized
                    </span>
                    <button
                      onClick={() => handleEditLimit(b.id, b.limit)}
                      className="text-[11px] font-bold text-primary hover:text-primary-container flex items-center gap-1 transition-colors"
                    >
                      <Edit2 className="w-3 h-3" />
                      <span>Adjust limit</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
