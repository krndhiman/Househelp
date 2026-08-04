import React, { useState, useEffect } from 'react';
import { X, Sun, Moon, Save, MessageSquare } from 'lucide-react';
import { parseDateKey, formatFullDateDevanagari } from '../utils/storage';

export default function AbsenceModal({
  isOpen,
  dateKey,
  attendanceRecord,
  onSave,
  onClose,
  helperName = 'Sangeeta',
  theme = 'light',
  lang = 'hi',
}) {
  const isDark = theme === 'dark';

  const [morningAbsent, setMorningAbsent] = useState(false);
  const [eveningAbsent, setEveningAbsent] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (isOpen) {
      setMorningAbsent(!!attendanceRecord?.morning);
      setEveningAbsent(!!attendanceRecord?.evening);
      setNote(attendanceRecord?.note || '');
    }
  }, [isOpen, attendanceRecord]);

  if (!isOpen || !dateKey) return null;

  const { year, month, day } = parseDateKey(dateKey);
  
  const formattedDate = lang === 'hi'
    ? formatFullDateDevanagari(year, month, day)
    : new Date(year, month, day).toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });

  const handleSave = (e) => {
    e.preventDefault();
    onSave(dateKey, {
      morning: morningAbsent,
      evening: eveningAbsent,
      note: note.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="wm-card w-full max-w-md rounded-xl p-6 shadow-xl animate-slideUp border border-slate-200 dark:border-slate-800">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className={`text-lg font-extrabold font-heading ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>
              {lang === 'hi' ? 'हाज़री एवं टिप्पणी विवरण' : 'Shift & Note Details'}
            </h3>
            <p className="text-xs font-bold text-[#0066FF] dark:text-blue-400 mt-0.5">
              {helperName} • {formattedDate}
            </p>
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

        {/* Form Body */}
        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className={`text-xs font-bold uppercase tracking-wider block mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {lang === 'hi' ? 'शिफ्ट स्थिति चुनें' : 'Select Shift Status'}
            </label>

            <div className="grid grid-cols-2 gap-3">
              {/* Morning Shift */}
              <button
                type="button"
                onClick={() => setMorningAbsent(!morningAbsent)}
                className={`min-h-[72px] p-3.5 rounded-xl flex flex-col items-center justify-center gap-1.5 transition-all border ${
                  morningAbsent
                    ? 'bg-rose-50 border-rose-300 text-rose-800 dark:bg-rose-950/40 dark:border-rose-900/50 dark:text-rose-300'
                    : 'bg-emerald-50 border-emerald-300 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-900/50 dark:text-emerald-300'
                }`}
              >
                <Sun size={24} className={morningAbsent ? 'text-rose-500' : 'text-amber-500'} />
                <div className="text-center">
                  <span className="block text-xs font-extrabold">{lang === 'hi' ? 'सुबह' : 'Subah (Morning)'}</span>
                  <span className="block text-xs font-bold mt-0.5">
                    {morningAbsent ? (lang === 'hi' ? '❌ छुट्टी' : '❌ ABSENT') : (lang === 'hi' ? '✅ उपस्थित' : '✅ PRESENT')}
                  </span>
                </div>
              </button>

              {/* Evening Shift */}
              <button
                type="button"
                onClick={() => setEveningAbsent(!eveningAbsent)}
                className={`min-h-[72px] p-3.5 rounded-xl flex flex-col items-center justify-center gap-1.5 transition-all border ${
                  eveningAbsent
                    ? 'bg-rose-50 border-rose-300 text-rose-800 dark:bg-rose-950/40 dark:border-rose-900/50 dark:text-rose-300'
                    : 'bg-emerald-50 border-emerald-300 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-900/50 dark:text-emerald-300'
                }`}
              >
                <Moon size={24} className={eveningAbsent ? 'text-rose-500' : 'text-[#0066FF]'} />
                <div className="text-center">
                  <span className="block text-xs font-extrabold">{lang === 'hi' ? 'शाम' : 'Shaam (Evening)'}</span>
                  <span className="block text-xs font-bold mt-0.5">
                    {eveningAbsent ? (lang === 'hi' ? '❌ छुट्टी' : '❌ ABSENT') : (lang === 'hi' ? '✅ उपस्थित' : '✅ PRESENT')}
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Note Input */}
          <div>
            <label className={`text-sm font-bold block mb-2 flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              <MessageSquare size={16} className="text-[#0066FF]" />
              <span>{lang === 'hi' ? 'कारण / टिप्पणी (ऐच्छिक)' : 'Note / Reason (Optional)'}</span>
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={lang === 'hi' ? 'उदा. त्योहार की छुट्टी, डॉक्टर से मिलने गई...' : 'e.g. Festival leave, doctor appointment...'}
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
              {lang === 'hi' ? 'रद्द करें' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="min-h-[48px] py-3 px-4 rounded-xl font-extrabold text-sm sm:text-base text-white bg-[#0066FF] hover:bg-[#0052cc] transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-2"
            >
              <Save size={18} />
              <span>{lang === 'hi' ? 'सुरक्षित करें' : 'Save Record'}</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
