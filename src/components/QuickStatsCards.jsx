import React from 'react';
import { Wallet, Sun, Moon, CalendarCheck, XCircle } from 'lucide-react';

export default function QuickStatsCards({
  stats = {},
  theme = 'light',
  lang = 'hi',
}) {
  const isDark = theme === 'dark';

  const {
    netPayable = 2500,
    baseSalary = 2500,
    totalDeduction = 0,
    totalAbsences = 0,
    morningAbsences = 0,
    eveningAbsences = 0,
    presentShifts = 62,
    totalShifts = 62,
  } = stats;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      
      {/* 1. Net Payable Salary */}
      <div className={`wm-card rounded-xl p-5 border-l-4 border-l-[#0066FF] flex flex-col justify-between transition-all ${
        isDark ? 'border-slate-800' : 'border-slate-200'
      }`}>
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs font-extrabold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {lang === 'hi' ? 'देय कुल वेतन' : 'Net Salary Payable'}
            </span>
            <div className={`p-2.5 rounded-xl ${isDark ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-50 text-[#0066FF]'}`}>
              <Wallet size={20} className="stroke-[2.2px]" />
            </div>
          </div>
          <div className={`text-2xl sm:text-3xl font-extrabold font-heading mb-1 ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>
            ₹{netPayable.toLocaleString('en-IN')}
          </div>
        </div>

        <div className={`text-xs font-semibold pt-3 border-t flex items-center justify-between ${
          isDark ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'
        }`}>
          <span>{lang === 'hi' ? `मूल: ₹${baseSalary.toLocaleString('en-IN')}` : `Base: ₹${baseSalary.toLocaleString('en-IN')}`}</span>
          {totalDeduction > 0 ? (
            <span className="text-rose-600 font-extrabold">-₹{totalDeduction.toLocaleString('en-IN')} {lang === 'hi' ? 'कटौती' : 'abs'}</span>
          ) : (
            <span className="text-[#0066FF] font-extrabold">{lang === 'hi' ? 'पूरा वेतन' : 'Full Salary'}</span>
          )}
        </div>
      </div>

      {/* 2. Total Missed Shifts (Chutti) */}
      <div className={`wm-card rounded-xl p-5 border-l-4 border-l-[#0066FF] flex flex-col justify-between transition-all ${
        isDark ? 'border-slate-800' : 'border-slate-200'
      }`}>
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs font-extrabold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {lang === 'hi' ? 'कुल छुट्टियाँ (शिफ्ट)' : 'Total Missed Shifts'}
            </span>
            <div className={`p-2.5 rounded-xl ${
              totalAbsences > 0 
                ? (isDark ? 'bg-rose-500/20 text-rose-400' : 'bg-rose-50 text-rose-600')
                : (isDark ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-50 text-[#0066FF]')
            }`}>
              {totalAbsences > 0 ? <XCircle size={20} className="stroke-[2.2px]" /> : <CalendarCheck size={20} className="stroke-[2.2px]" />}
            </div>
          </div>
          <div className="flex items-baseline gap-2 mb-1">
            <span className={`text-2xl sm:text-3xl font-extrabold font-heading ${
              totalAbsences > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-[#0066FF] dark:text-blue-400'
            }`}>
              {totalAbsences}
            </span>
            <span className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {lang === 'hi' ? 'शिफ्ट की छुट्टी' : `shift${totalAbsences !== 1 ? 's' : ''} missed`}
            </span>
          </div>
        </div>

        <div className={`text-xs font-bold pt-3 border-t flex items-center justify-between ${
          isDark ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'
        }`}>
          <span>{lang === 'hi' ? `उपस्थित: ${presentShifts} / ${totalShifts}` : `Present: ${presentShifts} / ${totalShifts}`}</span>
          <span className="text-[#0066FF] dark:text-blue-400 font-extrabold">
            {Math.round((presentShifts / (totalShifts || 1)) * 100)}% {lang === 'hi' ? 'उपस्थिति' : 'Attendance'}
          </span>
        </div>
      </div>

      {/* 3. Subah (Morning) Missed */}
      <div className={`wm-card rounded-xl p-5 border-l-4 border-l-[#F59E0B] flex flex-col justify-between transition-all ${
        isDark ? 'border-slate-800' : 'border-slate-200'
      }`}>
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs font-extrabold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {lang === 'hi' ? 'सुबह की छुट्टियाँ' : 'Subah (Morning) Missed'}
            </span>
            <div className={`p-2.5 rounded-xl ${isDark ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-50 text-amber-600'}`}>
              <Sun size={20} className="stroke-[2.2px]" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-heading text-amber-600 dark:text-amber-400 mb-1">
            {morningAbsences}
          </div>
        </div>

        <div className={`text-xs font-semibold pt-3 border-t ${isDark ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'}`}>
          {lang === 'hi' ? 'दिन का पहला काम' : 'First shift of the day'}
        </div>
      </div>

      {/* 4. Shaam (Evening) Missed */}
      <div className={`wm-card rounded-xl p-5 border-l-4 border-l-[#0066FF] flex flex-col justify-between transition-all ${
        isDark ? 'border-slate-800' : 'border-slate-200'
      }`}>
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs font-extrabold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {lang === 'hi' ? 'शाम की छुट्टियाँ' : 'Shaam (Evening) Missed'}
            </span>
            <div className={`p-2.5 rounded-xl ${isDark ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-50 text-[#0066FF]'}`}>
              <Moon size={20} className="stroke-[2.2px]" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-heading text-[#0066FF] dark:text-blue-400 mb-1">
            {eveningAbsences}
          </div>
        </div>

        <div className={`text-xs font-semibold pt-3 border-t ${isDark ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'}`}>
          {lang === 'hi' ? 'दिन का दूसरा काम' : 'Second shift of the day'}
        </div>
      </div>

    </div>
  );
}
