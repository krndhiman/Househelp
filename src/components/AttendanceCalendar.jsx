import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  List,
  LayoutGrid,
  MessageSquare,
  Edit3,
  XCircle,
  AlertTriangle
} from 'lucide-react';
import { formatDateKey, getDaysInMonth, FULL_MONTHS_HI, getHelperDisplayName } from '../utils/storage';
import { translations } from '../utils/translations';

export default function AttendanceCalendar({
  year,
  month,
  attendanceRecords,
  onRequestShiftToggle,
  onOpenAbsenceModal,
  helperName = 'Sangeeta',
  lang = 'hi',
  theme = 'light',
}) {
  const [viewMode, setViewMode] = useState('grid');
  const t = translations[lang] || translations.en;
  const isDark = theme === 'dark';
  const displayName = getHelperDisplayName(helperName, lang);

  const daysInMonth = getDaysInMonth(year, month);
  const monthName = lang === 'hi' 
    ? FULL_MONTHS_HI[month] 
    : new Date(year, month, 1).toLocaleString('default', { month: 'long' });

  const today = new Date();
  const currentDay = today.getDate();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  const isCurrentMonth = currentMonth === month && currentYear === year;

  const weekDays = lang === 'hi'
    ? ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि']
    : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Month Grid View - Fits 100% of Screen Width on All Mobile Devices (NO Horizontal Scroll)
  const renderGridView = () => {
    const firstDayDate = new Date(year, month, 1);
    const firstDayIndex = firstDayDate.getDay();
    const emptyCells = Array.from({ length: firstDayIndex }, (_, i) => i);

    return (
      <div className="w-full">
        {/* 7-Column Weekday Headers */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2.5 mb-2 sm:mb-3 text-center text-[10px] sm:text-xs font-extrabold tracking-tight sm:tracking-wider">
          {weekDays.map((wd, i) => (
            <div
              key={i}
              className={`py-1.5 sm:py-2 rounded-lg sm:rounded-xl border ${
                i === 0 || i === 6
                  ? (isDark ? 'bg-amber-950/30 border-amber-500/40 text-amber-400' : 'bg-amber-50 border-amber-200 text-amber-900')
                  : (isDark ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700')
              }`}
            >
              {wd}
            </div>
          ))}
        </div>

        {/* 7-Column Grid Cells - Fully Responsive, Fits Mobile Screens Seamlessly */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2.5">
          {emptyCells.map((_, i) => (
            <div key={`empty-${i}`} className={`h-20 sm:h-28 rounded-xl sm:rounded-2xl border border-dashed pointer-events-none ${
              isDark ? 'bg-slate-900/10 border-slate-800/40' : 'bg-slate-50/50 border-slate-200/50'
            }`} />
          ))}

          {daysArray.map((day) => {
            const dateKey = formatDateKey(year, month, day);
            const record = attendanceRecords[dateKey] || { morning: false, evening: false, note: '' };
            const morningAbsent = !!record.morning;
            const eveningAbsent = !!record.evening;
            const isFullAbsent = morningAbsent && eveningAbsent;
            const isHalfAbsent = (morningAbsent && !eveningAbsent) || (!morningAbsent && eveningAbsent);
            const isToday = isCurrentMonth && day === currentDay;

            // Card Backgrounds
            let cardBg = isDark
              ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
              : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs';

            if (isToday) {
              cardBg = isDark
                ? 'bg-blue-950/40 border-[#0066FF] ring-2 ring-[#0066FF]/60'
                : 'bg-blue-50/90 border-[#0066FF] ring-2 ring-[#0066FF]/40';
            } else if (isFullAbsent) {
              cardBg = isDark
                ? 'bg-rose-950/40 border-rose-500/50'
                : 'bg-rose-50 border-rose-200 shadow-xs';
            } else if (isHalfAbsent) {
              cardBg = isDark
                ? 'bg-amber-950/40 border-amber-500/50'
                : 'bg-amber-50 border-amber-200 shadow-xs';
            }

            const hasNote = record.note && record.note.trim() !== '';

            // Text Labels: strictly 'सुबह' and 'शाम' in Devanagari
            const morningText = lang === 'hi' ? 'सुबह' : 'Subah';
            const eveningText = lang === 'hi' ? 'शाम' : 'Shaam';
            const todayLabel = lang === 'hi' ? 'आज' : 'Today';

            return (
              <div
                key={dateKey}
                onClick={() => onOpenAbsenceModal(dateKey)}
                className={`h-20 sm:h-28 rounded-xl sm:rounded-2xl p-1 sm:p-2.5 flex flex-col justify-between border transition-all cursor-pointer relative ${cardBg}`}
              >
                {/* Top Bar: Day Number + Today / Status Indicator */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className={`text-xs sm:text-base font-black font-heading ${
                      isToday 
                        ? 'text-[#0066FF] dark:text-blue-400' 
                        : isFullAbsent 
                          ? 'text-rose-600 dark:text-rose-400'
                          : isHalfAbsent 
                            ? 'text-amber-700 dark:text-amber-400'
                            : isDark ? 'text-white' : 'text-[#0F172A]'
                    }`}>
                      {day}
                    </span>
                    {isToday && (
                      <span className="text-[9px] sm:text-[10px] bg-[#0066FF] text-white font-extrabold px-1 sm:px-1.5 py-0.2 rounded-md">
                        {todayLabel}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-0.5 sm:gap-1">
                    {hasNote && (
                      <MessageSquare className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#0066FF] dark:text-blue-400 shrink-0" title={record.note} />
                    )}
                    {isFullAbsent ? (
                      <XCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-600 dark:text-rose-400 shrink-0" />
                    ) : isHalfAbsent ? (
                      <AlertTriangle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#0066FF] dark:text-blue-400 shrink-0" />
                    )}
                  </div>
                </div>

                {/* Shift Buttons inside Cell - Amber for Morning, Blue for Evening, Red for Absent */}
                <div className="flex flex-col gap-0.5 sm:gap-1.5 my-auto w-full">
                  {/* Morning Shift Pill */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRequestShiftToggle(dateKey, 'morning', morningAbsent);
                    }}
                    className={`h-5.5 sm:h-7.5 w-full rounded-md sm:rounded-lg px-0.5 sm:px-2 text-[9px] sm:text-xs font-black flex items-center justify-center transition-all text-white shadow-xs ${
                      morningAbsent
                        ? 'bg-rose-600 hover:bg-rose-700'
                        : 'bg-amber-500 hover:bg-amber-600'
                    }`}
                    title={lang === 'hi' ? 'सुबह की हाज़री (तप करें)' : 'Morning Shift'}
                  >
                    <span className="truncate tracking-tighter sm:tracking-wide">
                      {morningAbsent ? `❌ ${morningText}` : morningText}
                    </span>
                  </button>

                  {/* Evening Shift Pill */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRequestShiftToggle(dateKey, 'evening', eveningAbsent);
                    }}
                    className={`h-5.5 sm:h-7.5 w-full rounded-md sm:rounded-lg px-0.5 sm:px-2 text-[9px] sm:text-xs font-black flex items-center justify-center transition-all text-white shadow-xs ${
                      eveningAbsent
                        ? 'bg-rose-600 hover:bg-rose-700'
                        : 'bg-[#0066FF] hover:bg-[#0052cc]'
                    }`}
                    title={lang === 'hi' ? 'शाम की हाज़री (तप करें)' : 'Evening Shift'}
                  >
                    <span className="truncate tracking-tighter sm:tracking-wide">
                      {eveningAbsent ? `❌ ${eveningText}` : eveningText}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Daily List View - Clean & Spacious for Parents
  const renderListView = () => (
    <div className="space-y-3">
      {daysArray.map((day) => {
        const dateKey = formatDateKey(year, month, day);
        const record = attendanceRecords[dateKey] || { morning: false, evening: false, note: '' };
        const dateObj = new Date(year, month, day);
        const dayOfWeek = weekDays[dateObj.getDay()];
        const isToday = isCurrentMonth && day === currentDay;

        const morningAbsent = !!record.morning;
        const eveningAbsent = !!record.evening;
        const isFullAbsent = morningAbsent && eveningAbsent;
        const isHalfAbsent = (morningAbsent && !eveningAbsent) || (!morningAbsent && eveningAbsent);

        let dateSquareStyle = isDark ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-800';
        if (isToday) {
          dateSquareStyle = 'bg-[#0066FF] text-white shadow-md shadow-blue-500/20';
        } else if (isFullAbsent) {
          dateSquareStyle = isDark ? 'bg-rose-950/40 text-rose-300 border border-rose-500/40' : 'bg-rose-100 text-rose-900 border border-rose-200';
        } else if (isHalfAbsent) {
          dateSquareStyle = isDark ? 'bg-amber-950/40 text-amber-300 border border-amber-500/40' : 'bg-amber-100 text-amber-900 border border-amber-200';
        }

        let statusText = lang === 'hi' ? '✅ दोनों काम किए' : 'Both Shifts Present';
        if (isFullAbsent) {
          statusText = lang === 'hi' ? '❌ पूरे दिन की छुट्टी' : 'Full Day Absent';
        } else if (isHalfAbsent) {
          statusText = lang === 'hi' ? '⚠️ आधे दिन का काम' : 'Half Day Shift';
        }

        const hasNote = record.note && record.note.trim() !== '';

        const morningText = lang === 'hi' ? 'सुबह' : 'Subah';
        const eveningText = lang === 'hi' ? 'शाम' : 'Shaam';

        return (
          <div
            key={dateKey}
            className={`wm-card rounded-xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 transition-all ${
              isToday ? 'ring-2 ring-[#0066FF]/60' : ''
            }`}
          >
            {/* Left: Date Square & Details */}
            <div className="flex items-center gap-3.5">
              <div className={`w-12 h-12 flex flex-col items-center justify-center rounded-xl font-extrabold shrink-0 ${dateSquareStyle}`}>
                <span className="text-[11px] uppercase tracking-wider leading-none opacity-80">{dayOfWeek}</span>
                <span className="text-base leading-tight font-heading">{day}</span>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className={`text-base font-extrabold font-heading ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>
                    {day} {monthName}
                  </span>
                  {isToday && (
                    <span className="text-xs bg-blue-500/15 text-[#0066FF] dark:text-blue-300 font-extrabold px-2.5 py-0.5 rounded-full border border-blue-500/30">
                      {t.today || 'Today'}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 mt-0.5">
                  <CheckCircle2 size={15} className={
                    isFullAbsent ? 'text-rose-500' : isHalfAbsent ? 'text-amber-500' : 'text-[#0066FF]'
                  } />
                  <span className={`text-xs font-extrabold ${
                    isFullAbsent ? 'text-rose-600 dark:text-rose-400' : isHalfAbsent ? 'text-amber-600 dark:text-amber-400' : 'text-[#0066FF] dark:text-blue-400'
                  }`}>
                    {statusText}
                  </span>
                </div>

                {hasNote && (
                  <div className="flex items-center gap-1 mt-1 text-[#0066FF] dark:text-blue-300 text-xs font-semibold">
                    <MessageSquare size={13} className="shrink-0" />
                    <span className="truncate max-w-[240px]">{record.note}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right: 48px+ Shift Action Buttons */}
            <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
              <div className="flex items-center gap-2">
                {/* Morning Button */}
                <button
                  type="button"
                  onClick={() => onRequestShiftToggle(dateKey, 'morning', morningAbsent)}
                  className={`min-h-[48px] px-4 py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all text-white ${
                    !morningAbsent
                      ? 'bg-amber-500 hover:bg-amber-600 shadow-sm'
                      : 'bg-rose-600 hover:bg-rose-700 shadow-sm'
                  }`}
                >
                  <span>{!morningAbsent ? morningText : `❌ ${morningText} (छुट्टी)`}</span>
                </button>

                {/* Evening Button */}
                <button
                  type="button"
                  onClick={() => onRequestShiftToggle(dateKey, 'evening', eveningAbsent)}
                  className={`min-h-[48px] px-4 py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all text-white ${
                    !eveningAbsent
                      ? 'bg-[#0066FF] hover:bg-[#0052cc] shadow-sm'
                      : 'bg-rose-600 hover:bg-rose-700 shadow-sm'
                  }`}
                >
                  <span>{!eveningAbsent ? eveningText : `❌ ${eveningText} (छुट्टी)`}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onOpenAbsenceModal(dateKey)}
                className={`min-h-[48px] min-w-[48px] p-3 rounded-xl border transition-colors flex items-center justify-center ${
                  isDark ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700' : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                }`}
                title="Edit Note / Reason"
              >
                <Edit3 size={18} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="wm-card rounded-2xl p-2.5 sm:p-5 mb-6 border border-slate-200 dark:border-slate-800 shadow-sm">
      {/* Calendar Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-5 pb-3 sm:pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700 text-[#0066FF] dark:text-blue-400 flex items-center justify-center shrink-0">
            <CalendarIcon className="w-5 h-5 sm:w-5.5 sm:h-5.5 stroke-[2.2px]" />
          </div>
          <div>
            <h2 className={`text-base sm:text-xl font-black font-heading leading-tight ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>
              {monthName} {year} Calendar
            </h2>
            <p className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {displayName} • {lang === 'hi' ? '1-टैप हाज़री' : '1-Tap Attendance'}
            </p>
          </div>
        </div>

        {/* View Toggle */}
        <div className={`flex items-center p-1 rounded-xl border self-start sm:self-auto ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition-all ${
              viewMode === 'grid'
                ? 'bg-[#0066FF] text-white shadow-sm'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutGrid size={16} />
            <span>{lang === 'hi' ? 'ग्रिड कैलेंडर' : 'Month Grid'}</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition-all ${
              viewMode === 'list'
                ? 'bg-[#0066FF] text-white shadow-sm'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <List size={16} />
            <span>{lang === 'hi' ? 'दैनिक सूची' : 'Daily List'}</span>
          </button>
        </div>
      </div>

      {/* Main Calendar View */}
      <div>
        {viewMode === 'grid' ? renderGridView() : renderListView()}
      </div>
    </div>
  );
}
