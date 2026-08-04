import React from 'react';
import { Sun, Moon, CheckCircle2, XCircle, CalendarDays, Sparkles } from 'lucide-react';
import { formatDateKey, formatFullDateDevanagari, getHelperDisplayName } from '../utils/storage';
import { translations } from '../utils/translations';

export default function TodayQuickCard({
  attendanceRecords,
  onRequestShiftToggle,
  helperName,
  lang = 'hi',
  theme = 'light',
}) {
  const isDark = theme === 'dark';
  const t = translations[lang] || translations.en;
  const displayName = getHelperDisplayName(helperName, lang);

  const today = new Date();
  const todayKey = formatDateKey(today.getFullYear(), today.getMonth(), today.getDate());
  const todayRecord = attendanceRecords[todayKey] || { morning: false, evening: false };

  const isMorningAbsent = !!todayRecord.morning;
  const isEveningAbsent = !!todayRecord.evening;

  const dateDisplay = lang === 'hi'
    ? `${formatFullDateDevanagari(today.getFullYear(), today.getMonth(), today.getDate())} ${today.getFullYear()}`
    : today.toLocaleDateString('en-IN', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });

  const renderShiftCard = (shiftType, isAbsent, titleLabel, subLabel, Icon, iconColorClass) => {
    const isPresent = !isAbsent;
    const handleToggle = () => onRequestShiftToggle(todayKey, shiftType, isAbsent);

    return (
      <div className={`wm-card rounded-xl p-4 transition-all border ${
        isPresent
          ? (isDark ? 'bg-blue-950/20 border-blue-500/30' : 'bg-blue-50/70 border-blue-200')
          : (isDark ? 'bg-rose-950/20 border-rose-500/30' : 'bg-rose-50/70 border-rose-200')
      }`}>
        {/* Header of shift tile */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
              isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <Icon size={24} className={iconColorClass} />
            </div>
            <div>
              <h4 className={`font-extrabold font-heading text-base ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>
                {titleLabel}
              </h4>
              <p className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {subLabel}
              </p>
            </div>
          </div>

          {/* Status Badge */}
          <span className={`px-3 py-1 rounded-full text-xs font-extrabold flex items-center gap-1.5 border ${
            isPresent
              ? (isDark ? 'bg-blue-500/20 text-blue-300 border-blue-500/40' : 'bg-blue-100 text-blue-900 border-blue-300')
              : (isDark ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-rose-100 text-rose-800 border-rose-300')
          }`}>
            {isPresent ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
            <span>{isPresent ? (lang === 'hi' ? 'उपस्थित' : 'PRESENT') : (lang === 'hi' ? 'छुट्टी' : 'ABSENT')}</span>
          </span>
        </div>

        {/* Action Button - Touch target 48px+ */}
        <button
          type="button"
          onClick={handleToggle}
          className={`w-full min-h-[48px] py-3 px-4 rounded-xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all active:scale-[0.98] shadow-md ${
            isPresent
              ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/20'
              : 'bg-[#0066FF] hover:bg-[#0052cc] text-white shadow-blue-500/20'
          }`}
        >
          {isPresent ? (
            <>
              <XCircle size={20} />
              <span>{lang === 'hi' ? 'छुट्टी दर्ज करें' : 'Mark ABSENT'}</span>
            </>
          ) : (
            <>
              <CheckCircle2 size={20} />
              <span>{lang === 'hi' ? 'उपस्थित दर्ज करें' : 'Mark PRESENT'}</span>
            </>
          )}
        </button>
      </div>
    );
  };

  return (
    <div className="wm-card rounded-xl p-5 mb-6 shadow-sm border border-slate-200 dark:border-slate-800 relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#0066FF] flex items-center justify-center text-white shadow-md shadow-blue-500/20 shrink-0">
            <CalendarDays size={22} className="stroke-[2.2px]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold tracking-wider text-[#0066FF] dark:text-blue-400 flex items-center gap-1">
                <Sparkles size={14} /> {lang === 'hi' ? `${displayName} की आज की हाज़री` : (t.todayCardTitle || 'Today\'s Attendance')}
              </span>
            </div>
            <h2 className={`text-lg sm:text-xl font-extrabold font-heading mt-0.5 ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>
              {displayName} - {lang === 'hi' ? 'आज' : (t.today || 'Today')}
            </h2>
          </div>
        </div>

        <div className={`px-3.5 py-1.5 rounded-full text-xs font-bold border self-start sm:self-auto ${
          isDark ? 'bg-slate-800 text-blue-300 border-slate-700' : 'bg-blue-50 text-[#0066FF] border-blue-200'
        }`}>
          📅 {dateDisplay}
        </div>
      </div>

      {/* Shifts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {renderShiftCard(
          'morning',
          isMorningAbsent,
          lang === 'hi' ? 'सुबह का काम' : (t.morningShift || 'Subah (Morning)'),
          lang === 'hi' ? 'पहला काम' : 'First Shift',
          Sun,
          'text-amber-500'
        )}

        {renderShiftCard(
          'evening',
          isEveningAbsent,
          lang === 'hi' ? 'शाम का काम' : (t.eveningShift || 'Shaam (Evening)'),
          lang === 'hi' ? 'दूसरा काम' : 'Second Shift',
          Moon,
          'text-[#0066FF]'
        )}
      </div>
    </div>
  );
}
