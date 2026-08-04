import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  Share2, 
  Languages, 
  Sun, 
  Moon, 
  ChevronLeft, 
  ChevronRight,
  Download
} from 'lucide-react';
import { translations } from '../utils/translations';
import { getHelperDisplayName } from '../utils/storage';

const MONTHS_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const MONTHS_HI = [
  'जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
  'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'
];

export default function Navbar({
  profile, 
  onOpenProfile, 
  selectedYear, 
  selectedMonth, 
  onChangeMonth, 
  onOpenShare, 
  lang = 'hi', 
  onToggleLang, 
  theme = 'light', 
  onToggleTheme
}) {
  const isDark = theme === 'dark';
  const t = translations[lang] || translations.en;
  const months = lang === 'hi' ? MONTHS_HI : MONTHS_EN;
  const displayName = getHelperDisplayName(profile?.name, lang);
  
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallPWA = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  const handlePrevMonth = () => {
    if (selectedMonth === 0) {
      onChangeMonth(selectedYear - 1, 11);
    } else {
      onChangeMonth(selectedYear, selectedMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (selectedMonth === 11) {
      onChangeMonth(selectedYear + 1, 0);
    } else {
      onChangeMonth(selectedYear, selectedMonth + 1);
    }
  };

  const handleGoToToday = () => {
    const today = new Date();
    onChangeMonth(today.getFullYear(), today.getMonth());
  };

  const actionBtnClass = `min-h-[44px] min-w-[44px] p-2.5 rounded-xl border transition-all duration-200 flex items-center justify-center font-bold text-xs ${
    isDark 
      ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700' 
      : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 shadow-sm'
  }`;

  const logoSrc = `${import.meta.env.BASE_URL}app-icon.svg`;

  return (
    <header className={`sticky top-0 z-40 w-full border-b transition-colors ${
      isDark ? 'bg-[#161F32]/95 border-slate-800' : 'bg-white/95 border-slate-200 shadow-sm'
    } backdrop-blur-md`}>
      <div className="max-w-7xl mx-auto px-4 py-3 sm:py-3.5 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
        
        {/* Left: Brand Identity */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div 
            onClick={onOpenProfile}
            role="button"
            tabIndex={0}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <img 
              src={logoSrc} 
              alt="Househelp Icon" 
              className="w-11 h-11 rounded-xl shadow-md shadow-emerald-500/20 shrink-0 group-hover:scale-105 transition-transform" 
            />
            <div>
              <h1 className={`font-extrabold text-lg sm:text-xl font-heading leading-tight ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>
                {displayName}
              </h1>
              <p className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {lang === 'hi' ? `${displayName} हाज़री एवं हिसाब` : t.appTitle}
              </p>
            </div>
          </div>

          {/* Mobile Quick Action Buttons */}
          <div className="flex items-center gap-1.5 md:hidden">
            {deferredPrompt && (
              <button onClick={handleInstallPWA} className="min-h-[44px] px-3 py-2 bg-[#0066FF] text-white rounded-xl font-bold text-xs flex items-center gap-1">
                <Download size={16} />
                <span>{lang === 'hi' ? 'ऐप इंस्टॉल' : 'Install'}</span>
              </button>
            )}
            <button onClick={onToggleTheme} className={actionBtnClass} title="Theme">
              {isDark ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-[#0066FF]" />}
            </button>
            <button onClick={onToggleLang} className={actionBtnClass} title="Language">
              <Languages size={18} />
              <span className="ml-1 text-[11px] font-extrabold">{lang === 'hi' ? 'ENG' : 'हिंदी'}</span>
            </button>
          </div>
        </div>

        {/* Center: Month Navigator Pill */}
        <div className={`flex items-center justify-between gap-1 p-1 rounded-xl border w-full md:w-auto ${
          isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-100/80 border-slate-200'
        }`}>
          <button 
            onClick={handlePrevMonth} 
            className={`min-h-[40px] px-3 rounded-lg font-bold transition-colors ${
              isDark ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-white text-slate-700'
            }`}
            aria-label="Previous Month"
          >
            <ChevronLeft size={20} className="stroke-[2.2px]" />
          </button>

          <div className="px-3 text-center min-w-[140px]">
            <span className={`font-extrabold text-sm sm:text-base font-heading ${isDark ? 'text-blue-400' : 'text-[#0066FF]'}`}>
              {months[selectedMonth]} {selectedYear}
            </span>
          </div>

          <button 
            onClick={handleNextMonth} 
            className={`min-h-[40px] px-3 rounded-lg font-bold transition-colors ${
              isDark ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-white text-slate-700'
            }`}
            aria-label="Next Month"
          >
            <ChevronRight size={20} className="stroke-[2.2px]" />
          </button>

          <button 
            onClick={handleGoToToday} 
            className="min-h-[40px] px-3 py-1.5 bg-[#0066FF] hover:bg-[#0052cc] text-white text-xs font-bold rounded-lg transition-colors shadow-sm"
          >
            {t.today || 'Today'}
          </button>
        </div>

        {/* Right Desktop Controls */}
        <div className="hidden md:flex items-center gap-2">
          {deferredPrompt && (
            <button 
              onClick={handleInstallPWA}
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
              title="Install App to Phone / PC Home Screen"
            >
              <Download size={16} />
              <span>{lang === 'hi' ? 'ऐप इंस्टॉल करें' : 'Install App'}</span>
            </button>
          )}

          <button onClick={onToggleTheme} className={actionBtnClass} title="Toggle Light/Dark Theme">
            {isDark ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-[#0066FF]" />}
            <span className="ml-1.5">{isDark ? t.lightMode : t.darkMode}</span>
          </button>

          <button onClick={onToggleLang} className={actionBtnClass} title="Switch Language">
            <Languages size={18} />
            <span className="ml-1.5">{lang === 'hi' ? 'English' : 'हिंदी'}</span>
          </button>

          <button 
            onClick={onOpenShare}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0066FF] hover:bg-[#0052cc] text-white font-bold text-xs flex items-center gap-2 transition-colors shadow-sm"
          >
            <Share2 size={16} />
            <span>{t.whatsappShare || 'Share'}</span>
          </button>

          <button onClick={onOpenProfile} className={actionBtnClass} title="Settings">
            <Settings size={18} />
          </button>
        </div>

      </div>
    </header>
  );
}
