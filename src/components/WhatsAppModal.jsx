import React, { useState, useEffect } from 'react';
import { X, Copy, Check, Share2, MessageCircle } from 'lucide-react';
import { generateWhatsAppReport } from '../utils/storage';

export default function WhatsAppModal({
  isOpen,
  year,
  month,
  data,
  onClose,
  theme = 'light',
  lang = 'hi',
}) {
  const isDark = theme === 'dark';

  const [copied, setCopied] = useState(false);
  const [textReport, setTextReport] = useState('');

  useEffect(() => {
    if (isOpen && data) {
      setTextReport(generateWhatsAppReport(year, month, data));
    }
  }, [isOpen, year, month, data]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(textReport);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenWhatsApp = () => {
    const encoded = encodeURIComponent(textReport);
    window.open(`https://wa.me/?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="wm-card w-full max-w-lg rounded-xl p-6 shadow-xl animate-slideUp border border-slate-200 dark:border-slate-800">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-slate-800 border border-emerald-100 dark:border-slate-700 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Share2 size={22} className="stroke-[2.2px]" />
            </div>
            <div>
              <h3 className={`text-lg font-extrabold font-heading ${isDark ? 'text-[#0F172A]' : 'text-[#0F172A]'}`}>
                {lang === 'hi' ? 'व्हाट्सएप पर हिसाब भेजें' : 'Share Monthly Statement'}
              </h3>
              <p className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {lang === 'hi' ? 'महीने का पूरा विवरण व्हाट्सएप पर शेयर करें' : 'Send complete record on WhatsApp'}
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

        {/* Text Preview Box */}
        <div className="my-5">
          <label className={`text-xs font-extrabold uppercase tracking-wider block mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {lang === 'hi' ? 'संदेश का पूर्वावलोकन (Message Preview)' : 'Message Preview'}
          </label>
          <pre className={`w-full p-4 rounded-xl text-xs sm:text-sm font-mono whitespace-pre-wrap max-h-64 overflow-y-auto leading-relaxed border ${
            isDark ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-[#0F172A]'
          }`}>
            {textReport}
          </pre>
        </div>

        {/* Touch 48px+ Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={handleCopy}
            className={`min-h-[48px] py-3 px-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all border ${
              copied
                ? 'bg-emerald-600 text-white border-emerald-600'
                : isDark
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
            }`}
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            <span>
              {copied
                ? (lang === 'hi' ? 'कॉपी हो गया!' : 'Copied to Clipboard!')
                : (lang === 'hi' ? 'हिसाब कॉपी करें' : 'Copy Statement')}
            </span>
          </button>

          <button
            type="button"
            onClick={handleOpenWhatsApp}
            className="min-h-[48px] py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-600/20"
          >
            <MessageCircle size={18} />
            <span>{lang === 'hi' ? 'व्हाट्सएप पर भेजें' : 'Send via WhatsApp'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
