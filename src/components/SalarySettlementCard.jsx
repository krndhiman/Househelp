import React, { useState } from 'react';
import { Calculator, CheckCircle, Receipt, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { FULL_MONTHS_HI, getHelperDisplayName } from '../utils/storage';

export default function SalarySettlementCard({
  year,
  month,
  stats = {},
  helperName = 'Sangeeta',
  onSettleSalary,
  theme = 'light',
  lang = 'hi',
}) {
  const [isSettled, setIsSettled] = useState(false);
  const isDark = theme === 'dark';
  const displayName = getHelperDisplayName(helperName, lang);

  const {
    baseSalary = 2500,
    totalShifts = 62,
    presentShifts = 62,
    totalAbsences = 0,
    ratePerShift = 40.32,
    totalDeduction = 0,
    netPayable = 2500,
  } = stats;

  const handleSettle = () => {
    try {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#0066FF', '#3B82F6', '#F59E0B'],
      });
    } catch {
      // ignore
    }
    setIsSettled(true);
    if (onSettleSalary) {
      onSettleSalary(year, month, netPayable);
    }
    setTimeout(() => setIsSettled(false), 4000);
  };

  const formatCurrency = (val) => `₹${(val || 0).toLocaleString('en-IN')}`;
  const monthName = lang === 'hi'
    ? FULL_MONTHS_HI[month]
    : new Date(year, month, 1).toLocaleString('default', { month: 'long' });

  return (
    <div className="wm-card rounded-xl p-5 mb-6 border border-slate-200 dark:border-slate-800">
      {/* Header */}
      <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700 text-[#0066FF] dark:text-blue-400 flex items-center justify-center shrink-0">
            <Calculator size={22} className="stroke-[2.2px]" />
          </div>
          <div>
            <h3 className={`text-lg font-extrabold font-heading leading-tight ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>
              {monthName} {year} Payout
            </h3>
            <p className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {lang === 'hi' ? 'शिफ्ट-वार वेतन गणना' : 'Shift-wise Salary Calculation'}
            </p>
          </div>
        </div>

        <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-blue-50 text-[#0066FF] border border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-900/50">
          {lang === 'hi' ? 'शिफ्ट-वार वेतन' : 'Shift-Wise'}
        </span>
      </div>

      {/* Breakdown List */}
      <div className="space-y-3 mb-6">
        {/* Base Salary */}
        <div className={`flex justify-between items-center p-3.5 rounded-xl border ${
          isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center gap-3">
            <Receipt size={18} className={isDark ? 'text-slate-400' : 'text-slate-500'} />
            <div>
              <p className={`font-bold text-sm ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>
                {lang === 'hi' ? 'मासिक मूल वेतन (Base Salary)' : 'Base Monthly Salary'}
              </p>
              <p className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {lang === 'hi' ? `कुल ${totalShifts} शिफ्ट` : `Total ${totalShifts} shifts in month`}
              </p>
            </div>
          </div>
          <span className={`font-extrabold text-sm ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>{formatCurrency(baseSalary)}</span>
        </div>

        {/* Shift Rate Info */}
        <div className={`flex justify-between items-center p-3.5 rounded-xl border ${
          isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div>
            <p className={`font-bold text-sm ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>
              {lang === 'hi' ? 'शिफ्ट दर (Per Shift Rate)' : 'Per Shift Rate'}
            </p>
            <p className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              ₹{baseSalary} ÷ {totalShifts} shifts
            </p>
          </div>
          <span className={`font-extrabold text-sm ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>₹{ratePerShift}/shift</span>
        </div>

        {/* Absence Deductions */}
        {totalDeduction > 0 ? (
          <div className={`flex justify-between items-center p-3.5 rounded-xl border ${
            isDark ? 'bg-rose-950/20 border-rose-500/30' : 'bg-rose-50 border-rose-200'
          }`}>
            <div>
              <p className={`font-bold text-sm ${isDark ? 'text-rose-300' : 'text-rose-800'}`}>
                {lang === 'hi' ? 'छुट्टी कटौती (Absence Deduction)' : 'Absence Deductions'}
              </p>
              <p className={`text-xs font-semibold ${isDark ? 'text-rose-400' : 'text-rose-600'}`}>
                {totalAbsences} {lang === 'hi' ? 'शिफ्ट की छुट्टी' : `shift${totalAbsences > 1 ? 's' : ''} missed`}
              </p>
            </div>
            <span className={`font-extrabold text-sm ${isDark ? 'text-rose-300' : 'text-rose-700'}`}>-{formatCurrency(totalDeduction)}</span>
          </div>
        ) : (
          <div className={`flex justify-between items-center p-3.5 rounded-xl border ${
            isDark ? 'bg-blue-950/20 border-blue-500/30' : 'bg-blue-50 border-blue-200'
          }`}>
            <div>
              <p className={`font-bold text-sm ${isDark ? 'text-blue-300' : 'text-blue-800'}`}>
                {lang === 'hi' ? 'छुट्टी कटौती (Absence Deduction)' : 'Absence Deductions'}
              </p>
              <p className={`text-xs font-semibold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                {lang === 'hi' ? 'कोई छुट्टी नहीं!' : 'Zero missed shifts this month!'}
              </p>
            </div>
            <span className={`font-extrabold text-sm ${isDark ? 'text-blue-300' : 'text-blue-700'}`}>₹0</span>
          </div>
        )}

        {/* Shift-Wise Formula Net Earned Salary */}
        <div className={`flex justify-between items-center p-3.5 rounded-xl border ${
          isDark ? 'bg-blue-950/20 border-blue-500/30' : 'bg-blue-50 border-blue-200'
        }`}>
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-[#0066FF]" />
            <div>
              <p className={`font-bold text-sm ${isDark ? 'text-blue-300' : 'text-blue-900'}`}>
                {lang === 'hi' ? 'उपस्थित शिफ्ट वेतन' : 'Earned Salary'}
              </p>
              <p className={`text-[11px] font-semibold ${isDark ? 'text-blue-400' : 'text-blue-700'}`}>
                ({presentShifts} ÷ {totalShifts}) × ₹{baseSalary}
              </p>
            </div>
          </div>
          <span className="font-extrabold text-sm text-[#0066FF] dark:text-blue-300">{formatCurrency(netPayable)}</span>
        </div>
      </div>

      {/* Net Payable Footer */}
      <div className={`rounded-xl p-5 border ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
      }`}>
        <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          {lang === 'hi' ? `${displayName} को देय कुल वेतन` : `Final Amount Payable to ${displayName}`}
        </p>
        <div className={`text-3xl sm:text-4xl font-extrabold font-heading mb-4 tracking-tight ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>
          {formatCurrency(netPayable)}
        </div>

        {isSettled ? (
          <div className="w-full min-h-[48px] px-4 py-3 bg-[#0066FF] text-white rounded-xl flex items-center justify-center gap-2 font-extrabold text-sm sm:text-base shadow-md">
            <CheckCircle size={20} />
            <span>{lang === 'hi' ? 'वेतन का भुगतान हो गया!' : 'Salary Settled!'}</span>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleSettle}
            className="w-full min-h-[48px] px-4 py-3 bg-[#0066FF] hover:bg-[#0052cc] text-white rounded-xl font-extrabold text-sm sm:text-base transition-all active:scale-[0.98] shadow-md shadow-blue-500/20 flex items-center justify-center gap-2"
          >
            <Sparkles size={20} />
            <span>{lang === 'hi' ? `${monthName} का वेतन दिया` : `Mark ${monthName} Salary Paid`}</span>
          </button>
        )}
      </div>
    </div>
  );
}
