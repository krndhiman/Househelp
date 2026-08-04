import React, { useState, useEffect } from 'react';
import { X, HandCoins, PiggyBank, Calendar, FileText } from 'lucide-react';

export default function AddTransactionModal({
  isOpen,
  initialType = 'ADVANCE_GIVEN',
  onClose,
  onAddTransaction,
  helperName = 'Sangeeta',
  theme = 'light',
}) {
  const isDark = theme === 'dark';

  const [type, setType] = useState(initialType);
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState('');
  const [category, setCategory] = useState('Salary Advance');

  useEffect(() => {
    if (isOpen) {
      setType(initialType);
      setCategory(initialType === 'ADVANCE_GIVEN' ? 'Salary Advance' : 'Savings Vault');
      setAmount('');
      setNote('');
      setDate(new Date().toISOString().split('T')[0]);
    }
  }, [isOpen, initialType]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) return;

    onAddTransaction({
      id: `tx-${Date.now()}`,
      date,
      type,
      amount: numericAmount,
      note: note.trim(),
      category: category || (type === 'ADVANCE_GIVEN' ? 'Salary Advance' : 'Savings Vault'),
    });

    onClose();
  };

  const isAdvance = type === 'ADVANCE_GIVEN';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="wm-card w-full max-w-md rounded-xl p-6 shadow-xl animate-slideUp border border-slate-200 dark:border-slate-800">
        
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center border shrink-0 ${
              isAdvance
                ? 'bg-amber-50 border-amber-200 text-amber-600 dark:bg-amber-950/40 dark:border-amber-900/50 dark:text-amber-400'
                : 'bg-teal-50 border-teal-200 text-teal-600 dark:bg-teal-950/40 dark:border-teal-900/50 dark:text-teal-400'
            }`}>
              {isAdvance ? <HandCoins size={22} className="stroke-[2.2px]" /> : <PiggyBank size={22} className="stroke-[2.2px]" />}
            </div>
            <div>
              <h3 className={`text-lg font-extrabold font-heading ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>
                {isAdvance ? 'Record Advance Payment' : 'Record Safe Deposit'}
              </h3>
              <p className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {isAdvance ? `Money given extra to ${helperName}` : `Money kept safe for ${helperName}`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${
              isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'
            }`}
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Type Selector Tabs */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mb-1">
            <button
              type="button"
              onClick={() => {
                setType('ADVANCE_GIVEN');
                setCategory('Salary Advance');
              }}
              className={`min-h-[44px] py-2 px-3 rounded-lg text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all ${
                isAdvance
                  ? 'bg-amber-500 text-white shadow-sm'
                  : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <HandCoins size={16} />
              <span>Advance Given</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setType('SAFE_KEEPING');
                setCategory('Savings Vault');
              }}
              className={`min-h-[44px] py-2 px-3 rounded-lg text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all ${
                !isAdvance
                  ? 'bg-teal-600 text-white shadow-sm'
                  : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <PiggyBank size={16} />
              <span>Safe Deposit</span>
            </button>
          </div>

          {/* Amount */}
          <div>
            <label className={`text-sm font-bold block mb-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Amount (₹) *
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-extrabold text-[#0066FF] text-base">₹</span>
              <input
                type="number"
                required
                min="1"
                step="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g. 500"
                className="wm-input w-full min-h-[48px] pl-9 pr-4 rounded-xl text-base font-extrabold"
              />
            </div>
          </div>

          {/* Date */}
          <div>
            <label className={`text-sm font-bold block mb-1.5 flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              <Calendar size={16} className="text-[#0066FF]" />
              <span>Date</span>
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="wm-input w-full min-h-[48px] px-3.5 rounded-xl text-sm font-bold"
            />
          </div>

          {/* Category */}
          <div>
            <label className={`text-sm font-bold block mb-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="wm-input w-full min-h-[48px] px-3.5 rounded-xl text-sm font-bold"
            >
              {isAdvance ? (
                <>
                  <option value="Salary Advance">Salary Advance</option>
                  <option value="Festival Bonus / Gift">Festival Bonus / Gift</option>
                  <option value="Emergency Loan">Emergency Loan</option>
                  <option value="Groceries / Expenses">Groceries / Expenses</option>
                  <option value="Other">Other</option>
                </>
              ) : (
                <>
                  <option value="Savings Vault">Savings Vault (Safekeeping)</option>
                  <option value="Festival Savings">Festival Savings</option>
                  <option value="Family Savings">Family Savings</option>
                  <option value="Emergency Deposit">Emergency Deposit</option>
                  <option value="Other">Other</option>
                </>
              )}
            </select>
          </div>

          {/* Note */}
          <div>
            <label className={`text-sm font-bold block mb-1.5 flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              <FileText size={16} className="text-[#0066FF]" />
              <span>Note (Optional)</span>
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={isAdvance ? 'e.g. Medicine purchase' : 'e.g. Savings deposit'}
              className="wm-input w-full min-h-[48px] px-3.5 rounded-xl text-sm font-semibold"
            />
          </div>

          {/* Touch 48px+ Footer Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className={`min-h-[48px] py-3 px-4 rounded-xl font-extrabold text-sm sm:text-base transition-colors border ${
                isDark
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
              }`}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`min-h-[48px] py-3 px-4 rounded-xl font-extrabold text-sm sm:text-base text-white transition-all shadow-md active:scale-[0.98] ${
                isAdvance
                  ? 'bg-amber-600 hover:bg-amber-700 shadow-amber-600/20'
                  : 'bg-teal-600 hover:bg-teal-700 shadow-teal-600/20'
              }`}
            >
              Save Transaction
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
