import React, { useState, useEffect } from 'react';
import { X, User, DollarSign, Settings, Save } from 'lucide-react';

export default function ProfileModal({
  isOpen,
  profile,
  onSave,
  onClose,
  theme = 'light',
  lang = 'hi',
}) {
  const isDark = theme === 'dark';

  const [name, setName] = useState(profile?.name || 'Sangeeta');
  const [salary, setSalary] = useState(profile?.salary || 2500);

  useEffect(() => {
    if (isOpen && profile) {
      setName(profile.name || 'Sangeeta');
      setSalary(profile.salary || 2500);
    }
  }, [isOpen, profile]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...profile,
      name: name.trim() || 'Sangeeta',
      salary: Number(salary) || 2500,
      deductionPolicy: 'pro_rata',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="wm-card w-full max-w-md rounded-xl p-6 shadow-xl animate-slideUp border border-slate-200 dark:border-slate-800">
        
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700 text-[#0066FF] dark:text-blue-400 flex items-center justify-center shrink-0">
              <Settings size={22} className="stroke-[2.2px]" />
            </div>
            <div>
              <h3 className={`text-lg font-extrabold font-heading ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>
                {lang === 'hi' ? 'सहायिका विवरण एवं सेटिंग्स' : 'Helper Profile & Settings'}
              </h3>
              <p className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {lang === 'hi' ? 'नाम और मासिक वेतन बदलें' : 'Update details & salary'}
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
          {/* Name */}
          <div>
            <label className={`text-sm font-bold block mb-1.5 flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              <User size={16} className="text-[#0066FF]" />
              <span>{lang === 'hi' ? 'सहायिका का नाम *' : 'Helper Name *'}</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sangeeta"
              className="wm-input w-full min-h-[48px] px-3.5 rounded-xl text-base font-extrabold"
            />
          </div>

          {/* Salary */}
          <div>
            <label className={`text-sm font-bold block mb-1.5 flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              <DollarSign size={16} className="text-[#0066FF]" />
              <span>{lang === 'hi' ? 'मासिक वेतन (₹) *' : 'Monthly Salary (₹) *'}</span>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-extrabold text-[#0066FF] text-base">₹</span>
              <input
                type="number"
                required
                min="100"
                step="50"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="2500"
                className="wm-input w-full min-h-[48px] pl-9 pr-4 rounded-xl text-base font-extrabold text-[#0066FF] dark:text-blue-400"
              />
            </div>
          </div>

          {/* Touch 48px+ Footer Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-3">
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
              <span>{lang === 'hi' ? 'सुरक्षित करें' : 'Save Settings'}</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
