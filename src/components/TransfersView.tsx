import { useState, useEffect, FormEvent } from 'react';
import { 
  ArrowLeft, 
  Check, 
  ChevronRight, 
  Search, 
  HelpCircle, 
  FileCheck, 
  Coins, 
  User as UserIcon, 
  X, 
  ArrowRight,
  ShieldCheck,
  Plus
} from 'lucide-react';
import { Account, Contact, TransactionCategory, Transaction } from '../types';

interface TransfersViewProps {
  accounts: Account[];
  contacts: Contact[];
  onConfirmTransfer: (sourceAccountId: string, contactName: string, amount: number, memo: string) => void;
  selectedContactFromDashboard: Contact | null;
  clearSelectedContactFromDashboard: () => void;
}

type Step = 'source' | 'recipient' | 'details' | 'confirm' | 'success';

export default function TransfersView({ 
  accounts, 
  contacts, 
  onConfirmTransfer,
  selectedContactFromDashboard,
  clearSelectedContactFromDashboard
}: TransfersViewProps) {
  // Transfer wizard steps & selected states
  const [step, setStep] = useState<Step>('source');
  const [selectedSource, setSelectedSource] = useState<Account | null>(accounts[0] || null);
  const [selectedRecipient, setSelectedRecipient] = useState<Contact | null>(null);
  const [amount, setAmount] = useState<string>('');
  const [memo, setMemo] = useState<string>('');
  const [searchRecipient, setSearchRecipient] = useState('');
  const [isDraft, setIsDraft] = useState(false);

  // External Recipient State
  const [isExternal, setIsExternal] = useState(false);
  const [externalName, setExternalName] = useState('');
  const [externalRouting, setExternalRouting] = useState('');
  const [externalAccount, setExternalAccount] = useState('');

  // Handle selected contact passed from the quick dashboard action
  useEffect(() => {
    if (selectedContactFromDashboard) {
      setSelectedRecipient(selectedContactFromDashboard);
      setIsExternal(false);
      setStep('details');
      clearSelectedContactFromDashboard();
    }
  }, [selectedContactFromDashboard]);

  // Recipient filtering
  const filteredRecipients = contacts.filter(c => 
    c.name.toLowerCase().includes(searchRecipient.toLowerCase())
  );

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  const handleSourceSelect = (acc: Account) => {
    setSelectedSource(acc);
    setStep('recipient');
  };

  const handleRecipientSelect = (contact: Contact) => {
    setSelectedRecipient(contact);
    setIsExternal(false);
    setStep('details');
  };

  const handleExternalSelect = () => {
    setIsExternal(true);
    setSelectedRecipient(null);
    setStep('details');
  };

  const handleDetailsSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;
    setStep('confirm');
  };

  const handleExecuteTransfer = () => {
    if (!selectedSource) return;
    const recipientName = isExternal ? externalName : (selectedRecipient?.name || 'Saved Recipient');
    const transferAmount = parseFloat(amount);

    onConfirmTransfer(
      selectedSource.id,
      recipientName,
      transferAmount,
      memo || 'Fund Transfer'
    );

    setStep('success');
  };

  const handleResetTransfer = () => {
    setSelectedRecipient(null);
    setAmount('');
    setMemo('');
    setExternalName('');
    setExternalRouting('');
    setExternalAccount('');
    setIsExternal(false);
    setStep('source');
  };

  // Steps Progress Bar Indicator
  const renderProgress = () => {
    if (step === 'success') return null;
    const steps: { name: string; key: Step }[] = [
      { name: 'Source', key: 'source' },
      { name: 'Recipient', key: 'recipient' },
      { name: 'Details', key: 'details' },
      { name: 'Confirm', key: 'confirm' }
    ];

    const getActiveIndex = () => {
      if (step === 'source') return 0;
      if (step === 'recipient') return 1;
      if (step === 'details') return 2;
      return 3;
    };

    const activeIndex = getActiveIndex();

    return (
      <div className="flex items-center justify-between max-w-lg mx-auto mb-8 bg-white/50 backdrop-blur px-5 py-3 rounded-2xl border border-white/30 shadow-sm">
        {steps.map((s, index) => (
          <div key={s.key} className="flex items-center gap-1.5">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
              index <= activeIndex 
                ? 'bg-primary text-white scale-105' 
                : 'bg-surface-container-high text-outline'
            }`}>
              {index < activeIndex ? <Check className="w-3.5 h-3.5 stroke-[3px]" /> : index + 1}
            </div>
            <span className={`text-[11px] font-bold font-headline hidden sm:inline ${
              index <= activeIndex ? 'text-primary' : 'text-outline'
            }`}>
              {s.name}
            </span>
            {index < steps.length - 1 && (
              <ChevronRight className="w-4 h-4 text-outline/30 hidden sm:block" />
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      {renderProgress()}

      {/* STEP 1: Select Source Account */}
      {step === 'source' && (
        <div className="glass-card rounded-3xl p-6 space-y-6 animate-in slide-in-from-right duration-250">
          <div>
            <h4 className="text-lg font-headline font-extrabold text-primary leading-tight">Where is the money coming from?</h4>
            <p className="text-xs text-on-surface-variant font-medium mt-0.5">Please select the debiting checking or reserve savings account</p>
          </div>

          <div className="space-y-3.5">
            {accounts.map((acc) => (
              <button
                key={acc.id}
                onClick={() => handleSourceSelect(acc)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between group hover:border-primary hover:bg-primary/5 cursor-pointer ${
                  selectedSource?.id === acc.id 
                    ? 'border-primary bg-primary/5 ring-1 ring-primary' 
                    : 'border-surface-container-high/40 bg-surface-container-low/30'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-surface-container-high text-primary flex items-center justify-center font-bold font-headline">
                    {acc.name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-on-surface font-headline">{acc.name}</h5>
                    <p className="text-[11px] text-outline font-medium">{acc.accountNumber} • {acc.tag || 'Reserve'}</p>
                  </div>
                </div>

                <div className="text-right flex items-center gap-3">
                  <div>
                    <p className="text-sm font-extrabold text-primary font-mono">{formatCurrency(acc.balance)}</p>
                    <p className="text-[10px] text-outline font-medium">Available Balance</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-outline group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 2: Select Recipient */}
      {step === 'recipient' && (
        <div className="glass-card rounded-3xl p-6 space-y-6 animate-in slide-in-from-right duration-250">
          <div className="flex items-center gap-2 mb-2">
            <button 
              onClick={() => setStep('source')}
              className="p-1.5 rounded-full hover:bg-surface-container-high text-outline transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h4 className="text-lg font-headline font-extrabold text-primary leading-tight">Where is the money going?</h4>
              <p className="text-xs text-on-surface-variant font-medium mt-0.5">Choose a saved contact or configure external accounts</p>
            </div>
          </div>

          {/* Quick Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-outline" />
            <input
              type="text"
              placeholder="Search saved contacts..."
              value={searchRecipient}
              onChange={(e) => setSearchRecipient(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-outline-variant focus:border-primary outline-none text-xs bg-white text-on-surface"
            />
          </div>

          {/* Saved Contacts Grid */}
          <div className="space-y-3">
            <span className="text-[10px] font-extrabold text-outline uppercase tracking-wider font-mono">Saved Contacts ({filteredRecipients.length})</span>
            <div className="grid grid-cols-2 gap-3">
              {filteredRecipients.map((recipient) => (
                <button
                  key={recipient.id}
                  onClick={() => handleRecipientSelect(recipient)}
                  className="p-3 bg-surface-container-low/30 rounded-2xl border border-surface-container-high/40 hover:border-primary hover:bg-primary/5 transition-all text-left flex items-center gap-3 cursor-pointer group"
                >
                  <img src={recipient.avatarUrl} alt={recipient.name} className="w-9 h-9 rounded-full object-cover shrink-0" />
                  <div className="min-w-0">
                    <h5 className="text-xs font-bold text-on-surface truncate font-headline">{recipient.name}</h5>
                    <p className="text-[10px] text-outline truncate">{recipient.role || 'Contact'}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* External Recipient Button */}
          <div className="border-t border-surface-container-highest/60 pt-4">
            <button
              onClick={handleExternalSelect}
              className="w-full p-4 bg-primary/5 hover:bg-primary/10 border border-primary/20 hover:border-primary/30 rounded-2xl flex items-center justify-between group cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Coins className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h5 className="text-xs font-bold text-primary font-headline">Someone else / External Account</h5>
                  <p className="text-[10px] text-outline font-medium">Send directly using routing & account numbers</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Enter Details */}
      {step === 'details' && (
        <div className="glass-card rounded-3xl p-6 space-y-6 animate-in slide-in-from-right duration-250">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setStep('recipient')}
              className="p-1.5 rounded-full hover:bg-surface-container-high text-outline transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h4 className="text-lg font-headline font-extrabold text-primary leading-tight">Enter Transfer Details</h4>
              <p className="text-xs text-on-surface-variant font-medium mt-0.5">Specify transaction amount and additional memo drafts</p>
            </div>
          </div>

          <form onSubmit={handleDetailsSubmit} className="space-y-4">
            {/* Selected Recipient summary badge */}
            <div className="p-3 bg-surface-container-high/30 rounded-2xl flex items-center justify-between border border-surface-container-high/40">
              <div className="flex items-center gap-2.5">
                {isExternal ? (
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <UserIcon className="w-4.5 h-4.5" />
                  </div>
                ) : (
                  <img src={selectedRecipient?.avatarUrl} alt={selectedRecipient?.name} className="w-8 h-8 rounded-full object-cover shrink-0" />
                )}
                <div>
                  <p className="text-xs font-bold text-on-surface font-headline">
                    {isExternal ? 'External Recipient' : selectedRecipient?.name}
                  </p>
                  <p className="text-[10px] text-outline">
                    {isExternal ? 'ACH direct wire transfer' : 'Saved Portfolio Contact'}
                  </p>
                </div>
              </div>
              <button 
                type="button" 
                onClick={() => setStep('recipient')}
                className="text-[11px] font-bold text-primary hover:underline"
              >
                Change
              </button>
            </div>

            {/* If External: show banking inputs */}
            {isExternal && (
              <div className="p-4 bg-surface-container-low/50 rounded-2xl border border-surface-container-high/30 grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="block text-[10px] font-extrabold text-outline mb-1 uppercase tracking-wide">Recipient Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Elena Rodriguez"
                    value={externalName}
                    onChange={(e) => setExternalName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-outline-variant focus:border-primary outline-none text-xs bg-white text-on-surface"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold text-outline mb-1 uppercase tracking-wide">Routing Number (9-digit)</label>
                  <input
                    type="text"
                    required
                    maxLength={9}
                    placeholder="123456789"
                    value={externalRouting}
                    onChange={(e) => setExternalRouting(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-outline-variant focus:border-primary outline-none text-xs bg-white text-on-surface font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold text-outline mb-1 uppercase tracking-wide">Account Number</label>
                  <input
                    type="text"
                    required
                    placeholder="882901241"
                    value={externalAccount}
                    onChange={(e) => setExternalAccount(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-outline-variant focus:border-primary outline-none text-xs bg-white text-on-surface font-mono"
                  />
                </div>
              </div>
            )}

            {/* Input Amount */}
            <div>
              <label className="block text-xs font-bold text-outline mb-1.5 uppercase tracking-wide">Amount (USD)</label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-lg font-bold text-primary font-mono">$</span>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  required
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full pl-8 pr-4 py-3 rounded-2xl border border-outline-variant focus:border-primary outline-none text-base font-bold font-mono text-primary bg-white"
                />
              </div>

              {/* Instant Speed amounts selector buttons */}
              <div className="flex gap-2 mt-2">
                {['50', '100', '250', '500', '1250'].map(val => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAmount(val)}
                    className="px-3 py-1.5 bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/30 rounded-xl text-xs font-bold font-mono text-on-surface-variant cursor-pointer transition-all"
                  >
                    +${val}
                  </button>
                ))}
              </div>
            </div>

            {/* Memo Draft */}
            <div>
              <label className="block text-xs font-bold text-outline mb-1.5 uppercase tracking-wide">Description / Memo (Optional)</label>
              <input
                type="text"
                placeholder="e.g. Reimbursement, Invoice payment..."
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-outline-variant focus:border-primary outline-none text-xs bg-white text-on-surface"
              />
            </div>

            {/* Draft toggle check */}
            <div className="flex items-center gap-2.5 py-1">
              <input
                id="save-draft"
                type="checkbox"
                checked={isDraft}
                onChange={(e) => setIsDraft(e.target.checked)}
                className="w-4 h-4 accent-primary rounded cursor-pointer"
              />
              <label htmlFor="save-draft" className="text-xs font-semibold text-on-surface-variant cursor-pointer select-none">
                Save this transaction as a draft recipe for future quick transfers
              </label>
            </div>

            {/* CTA */}
            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary/95 text-on-primary rounded-xl py-3.5 px-4 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all active:scale-[0.98] mt-4 inner-bevel"
            >
              <span>Continue to Review</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* STEP 4: Review and Confirm Receipt */}
      {step === 'confirm' && (
        <div className="glass-card rounded-3xl p-6 space-y-6 animate-in slide-in-from-right duration-250">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setStep('details')}
              className="p-1.5 rounded-full hover:bg-surface-container-high text-outline transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h4 className="text-lg font-headline font-extrabold text-primary leading-tight">Review Transfer Receipt</h4>
              <p className="text-xs text-on-surface-variant font-medium mt-0.5">Please check everything before signing off execution</p>
            </div>
          </div>

          {/* Styled Receipt Interface */}
          <div className="bg-surface-container-low/60 rounded-3xl border border-surface-container-high/40 p-5 space-y-4">
            <div className="flex justify-between items-center border-b border-surface-container-highest/60 pb-3">
              <span className="text-[10px] font-extrabold text-outline uppercase font-mono tracking-wider">Debit Account Source</span>
              <span className="text-xs font-bold text-on-surface font-headline">{selectedSource?.name} ({selectedSource?.accountNumber})</span>
            </div>

            <div className="flex justify-between items-center border-b border-surface-container-highest/60 pb-3">
              <span className="text-[10px] font-extrabold text-outline uppercase font-mono tracking-wider">Recipient Entity</span>
              <span className="text-xs font-bold text-on-surface font-headline">
                {isExternal ? externalName : selectedRecipient?.name}
              </span>
            </div>

            <div className="flex justify-between items-center border-b border-surface-container-highest/60 pb-3">
              <span className="text-[10px] font-extrabold text-outline uppercase font-mono tracking-wider">Notes Description</span>
              <span className="text-xs font-semibold text-on-surface truncate max-w-[200px]">{memo || 'Fund Transfer'}</span>
            </div>

            <div className="flex justify-between items-center border-b border-surface-container-highest/60 pb-3">
              <span className="text-[10px] font-extrabold text-outline uppercase font-mono tracking-wider">Transfer Fees</span>
              <span className="text-xs font-extrabold text-secondary font-mono">$0.00 (Standard Free)</span>
            </div>

            <div className="flex justify-between items-center pt-1.5">
              <span className="text-[10px] font-extrabold text-outline uppercase font-mono tracking-wider">Total Charge</span>
              <span className="text-lg font-extrabold text-primary font-mono">{formatCurrency(parseFloat(amount))}</span>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleExecuteTransfer}
              className="w-full bg-secondary hover:bg-secondary/95 text-on-secondary rounded-xl py-3.5 px-4 font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-secondary/25 transition-all active:scale-[0.98] inner-bevel"
            >
              <ShieldCheck className="w-5 h-5" />
              <span>Sign & Confirm Transfer</span>
            </button>
            
            <button
              onClick={handleResetTransfer}
              className="w-full py-3 hover:bg-surface-container-low text-outline rounded-xl font-semibold text-xs transition-colors"
            >
              Cancel Transfer
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: Success Screen (Matches screenshot exactly!) */}
      {step === 'success' && (
        <div className="glass-card rounded-3xl p-8 space-y-6 text-center animate-in zoom-in-95 duration-300 relative overflow-hidden">
          {/* Confetti-like ambient radial blur */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-secondary/10 rounded-full blur-3xl"></div>

          {/* Big Teal checkmark circular badge */}
          <div className="w-16 h-16 rounded-full bg-secondary/15 text-secondary flex items-center justify-center mx-auto shadow-inner relative z-10 animate-float">
            <Check className="w-8 h-8 stroke-[3.5px]" />
          </div>

          <div className="space-y-2 relative z-10">
            <h3 className="text-2xl font-headline font-extrabold text-primary leading-tight">Transfer Authorized!</h3>
            <p className="text-xs text-on-surface-variant font-medium max-w-sm mx-auto leading-relaxed">
              We have dispatched your transfer order. Your available portfolio balance and ledger statements have been updated immediately.
            </p>
          </div>

          {/* Receipt details */}
          <div className="bg-surface-container-low/70 border border-surface-container-high/45 rounded-2xl p-4 max-w-xs mx-auto text-xs space-y-2 font-medium relative z-10">
            <div className="flex justify-between">
              <span className="text-outline">Sent:</span>
              <span className="font-extrabold text-primary font-mono">{formatCurrency(parseFloat(amount))}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-outline">To:</span>
              <span className="font-bold text-on-surface font-headline">
                {isExternal ? externalName : selectedRecipient?.name}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-outline">From Account:</span>
              <span className="font-bold text-on-surface">{selectedSource?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-outline">Processing ID:</span>
              <span className="font-mono text-outline uppercase">TX{Date.now().toString().slice(-6)}</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-3 max-w-xs mx-auto relative z-10">
            <button
              onClick={() => {
                handleResetTransfer();
                // We go back to dashboard
                window.location.hash = '#overview'; // we'll control it at App state
              }}
              className="w-full bg-primary hover:bg-primary/95 text-on-primary rounded-xl py-3 px-4 font-bold text-sm shadow-md shadow-primary/20 transition-all active:scale-[0.98] inner-bevel"
            >
              Back to Dashboard
            </button>

            <button
              onClick={handleResetTransfer}
              className="w-full py-2.5 hover:bg-surface-container-low text-primary border border-primary/20 hover:border-primary/30 rounded-xl font-bold text-xs transition-colors"
            >
              Make Another Transfer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
