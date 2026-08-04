import React, { useState } from 'react';
import { PiggyBank, HandCoins, ArrowUpRight, ArrowDownLeft, Trash2, Receipt } from 'lucide-react';

export default function FinancialVault({
  transactions = [],
  helperName = 'Sangeeta',
  onOpenAddTransaction,
  onDeleteTransaction,
  totalAdvances = 0,
  totalSafeKeeping = 0,
  theme = 'light',
}) {
  const isDark = theme === 'dark';
  const [filter, setFilter] = useState('ALL');

  const filteredTransactions = transactions.filter((t) => {
    if (filter === 'ALL') return true;
    if (filter === 'Advances') return t.type === 'ADVANCE_GIVEN';
    if (filter === 'Safe Vault') return t.type === 'SAFE_KEEPING';
    if (filter === 'Payouts') return t.type === 'SALARY_PAYOUT';
    return true;
  });

  const getTransactionStyles = (type) => {
    switch (type) {
      case 'ADVANCE_GIVEN':
        return {
          icon: <ArrowUpRight size={20} className="text-amber-600 dark:text-amber-400" />,
          bg: isDark ? 'bg-amber-500/20' : 'bg-amber-100',
          amountClass: 'text-amber-700 dark:text-amber-400',
          badgeClass: 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-500/40',
        };
      case 'SAFE_KEEPING':
        return {
          icon: <ArrowDownLeft size={20} className="text-teal-600 dark:text-teal-400" />,
          bg: isDark ? 'bg-teal-500/20' : 'bg-teal-100',
          amountClass: 'text-teal-700 dark:text-teal-400',
          badgeClass: 'bg-teal-100 text-teal-900 border-teal-300 dark:bg-teal-500/20 dark:text-teal-300 dark:border-teal-500/40',
        };
      case 'SALARY_PAYOUT':
        return {
          icon: <HandCoins size={20} className="text-[#0066FF] dark:text-blue-400" />,
          bg: isDark ? 'bg-blue-500/20' : 'bg-blue-100',
          amountClass: 'text-[#0066FF] dark:text-blue-400',
          badgeClass: 'bg-blue-100 text-blue-900 border-blue-300 dark:bg-blue-500/20 dark:text-blue-300 dark:border-blue-500/40',
        };
      default:
        return {
          icon: <Receipt size={20} className="text-slate-500" />,
          bg: isDark ? 'bg-slate-800' : 'bg-slate-100',
          amountClass: 'text-slate-700 dark:text-slate-300',
          badgeClass: 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300',
        };
    }
  };

  const formatCurrency = (amount) => `₹${Number(amount || 0).toLocaleString('en-IN')}`;

  return (
    <div className="wm-card rounded-xl p-5 mb-6 border border-slate-200 dark:border-slate-800">
      {/* Header */}
      <div className="flex flex-col space-y-4 mb-5 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-11 h-11 rounded-xl bg-teal-50 dark:bg-slate-800 border border-teal-100 dark:border-slate-700 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
            <PiggyBank size={22} className="stroke-[2.2px]" />
          </div>
          <div>
            <h2 className={`text-lg sm:text-xl font-extrabold font-heading leading-tight ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>
              Money Ledger & Safe Vault
            </h2>
            <p className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Track extra money given to {helperName} & money she kept for safe-keeping
            </p>
          </div>
        </div>

        {/* 48px+ Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onOpenAddTransaction('ADVANCE_GIVEN')}
            className={`min-h-[48px] py-3 px-4 rounded-xl flex items-center justify-center font-extrabold text-sm transition-all border shadow-sm ${
              isDark
                ? 'bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border-amber-500/30'
                : 'bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-300'
            }`}
          >
            + Give Advance
          </button>
          <button
            type="button"
            onClick={() => onOpenAddTransaction('SAFE_KEEPING')}
            className={`min-h-[48px] py-3 px-4 rounded-xl flex items-center justify-center font-extrabold text-sm transition-all border shadow-sm ${
              isDark
                ? 'bg-teal-500/15 hover:bg-teal-500/25 text-teal-300 border-teal-500/30'
                : 'bg-teal-50 hover:bg-teal-100 text-teal-900 border-teal-300'
            }`}
          >
            + Safe Deposit
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-5">
        <div className="wm-card rounded-xl p-4 border-l-4 border-amber-500">
          <div className="flex justify-between items-start mb-1">
            <span className={`text-xs font-extrabold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Total Advances
            </span>
            <div className={`p-1.5 rounded-lg ${isDark ? 'bg-amber-500/20' : 'bg-amber-100'}`}>
              <ArrowUpRight size={16} className="text-amber-600 dark:text-amber-400" />
            </div>
          </div>
          <div className="text-2xl font-extrabold font-heading text-amber-600 dark:text-amber-400">
            {formatCurrency(totalAdvances)}
          </div>
          <div className={`text-xs font-semibold mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Deducted during salary settlement
          </div>
        </div>

        <div className="wm-card rounded-xl p-4 border-l-4 border-teal-500">
          <div className="flex justify-between items-start mb-1">
            <span className={`text-xs font-extrabold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Safe Vault
            </span>
            <div className={`p-1.5 rounded-lg ${isDark ? 'bg-teal-500/20' : 'bg-teal-100'}`}>
              <ArrowDownLeft size={16} className="text-teal-600 dark:text-teal-400" />
            </div>
          </div>
          <div className="text-2xl font-extrabold font-heading text-teal-600 dark:text-teal-400">
            {formatCurrency(totalSafeKeeping)}
          </div>
          <div className={`text-xs font-semibold mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Held securely for {helperName}
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex overflow-x-auto gap-2 mb-4 pb-1">
        {['ALL', 'Advances', 'Safe Vault', 'Payouts'].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`min-h-[38px] px-4 py-2 rounded-lg text-xs font-extrabold whitespace-nowrap transition-all ${
              filter === f
                ? 'bg-[#0066FF] text-white shadow-sm'
                : isDark
                ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Transaction List */}
      <div className="max-h-80 overflow-y-auto space-y-2.5 pr-1">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((tx) => {
            const styles = getTransactionStyles(tx.type);
            const isAdvance = tx.type === 'ADVANCE_GIVEN';
            const isSafe = tx.type === 'SAFE_KEEPING';

            return (
              <div key={tx.id} className="wm-card rounded-xl p-3.5 flex items-center justify-between transition-all">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${styles.bg}`}>
                    {styles.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`font-extrabold text-sm ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>
                        {isAdvance
                          ? `Advance Given to ${helperName}`
                          : isSafe
                          ? `Safe Deposit by ${helperName}`
                          : 'Salary Paid'}
                      </span>
                      {tx.category && (
                        <span className={`text-[10px] px-2 py-0.5 rounded-full border font-extrabold ${styles.badgeClass}`}>
                          {tx.category}
                        </span>
                      )}
                    </div>
                    <p className={`text-xs font-semibold mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {tx.date} {tx.note && ` • ${tx.note}`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pl-2">
                  <span className={`font-extrabold text-sm sm:text-base ${styles.amountClass}`}>
                    {isAdvance ? '-' : '+'}{formatCurrency(tx.amount)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onDeleteTransaction(tx.id)}
                    className="min-h-[36px] min-w-[36px] p-2 rounded-lg hover:bg-rose-500/20 text-slate-400 hover:text-rose-500 transition-colors flex items-center justify-center"
                    title="Delete entry"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="py-8 flex flex-col items-center justify-center text-center">
            <div className={`p-4 rounded-full mb-2.5 ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
              <Receipt size={28} className={isDark ? 'text-slate-400' : 'text-slate-500'} />
            </div>
            <p className={`font-bold text-sm mb-0.5 ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>No transactions recorded</p>
            <p className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Click "+ Give Advance" or "+ Safe Deposit" to add an entry
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
