import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TodayQuickCard from './components/TodayQuickCard';
import QuickStatsCards from './components/QuickStatsCards';
import AttendanceCalendar from './components/AttendanceCalendar';
import SalarySettlementCard from './components/SalarySettlementCard';
import AbsenceModal from './components/AbsenceModal';
import ProfileModal from './components/ProfileModal';
import WhatsAppModal from './components/WhatsAppModal';
import ConfirmModal from './components/ConfirmModal';

import {
  loadAppData,
  saveAppData,
  calculateMonthStats,
  parseDateKey,
  formatFullDateDevanagari,
  getHelperDisplayName,
} from './utils/storage';

export default function App() {
  const today = new Date();
  const [selectedYear, setSelectedYear] = useState(today.getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(today.getMonth()); // 0-indexed

  // Persistent State
  const [appData, setAppData] = useState(() => loadAppData());
  const [lang, setLang] = useState('hi'); // Default Hindi for parent friendliness
  const [theme, setTheme] = useState('light'); // Default Warm Minimalist light theme

  // Modals state
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [absenceModal, setAbsenceModal] = useState({ isOpen: false, dateKey: null });

  // Confirmation Toast / Modal before toggling shift
  const [confirmState, setConfirmState] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmText: '',
    dateKey: null,
    shiftType: null,
    currentAbsentState: false,
    isDangerous: false,
  });

  // Save to LocalStorage whenever appData changes
  useEffect(() => {
    saveAppData(appData);
  }, [appData]);

  const { profile, attendanceRecords } = appData;

  // Month Statistics
  const monthStats = calculateMonthStats(
    selectedYear,
    selectedMonth,
    attendanceRecords,
    profile
  );

  // Month Change Handler
  const handleChangeMonth = (year, month) => {
    setSelectedYear(year);
    setSelectedMonth(month);
  };

  // Shift Toggle Handler with Pure Devanagari Names & No Hinglish
  const handleRequestShiftToggle = (dateKey, shiftType, currentAbsentState) => {
    const isMarkingAbsent = !currentAbsentState;
    const { year, month, day } = parseDateKey(dateKey);
    const displayName = getHelperDisplayName(profile.name, lang);

    const formattedDate = lang === 'hi'
      ? formatFullDateDevanagari(year, month, day)
      : new Date(year, month, day).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long' });

    const shiftName = shiftType === 'morning' 
      ? (lang === 'hi' ? 'सुबह' : 'Morning') 
      : (lang === 'hi' ? 'शाम' : 'Evening');

    if (isMarkingAbsent) {
      // Confirmation for MARKING ABSENT
      setConfirmState({
        isOpen: true,
        title: lang === 'hi' ? 'छुट्टी की पुष्टि' : 'Confirm Absence',
        message: lang === 'hi'
          ? `क्या आप ${displayName} की ${formattedDate} को '${shiftName}' की छुट्टी दर्ज करना चाहते हैं?`
          : `Are you sure you want to mark ${displayName} ABSENT for the ${shiftName} shift on ${formattedDate}?`,
        confirmText: lang === 'hi' ? 'हाँ, छुट्टी दर्ज करें' : 'Yes, Mark Absent',
        dateKey,
        shiftType,
        currentAbsentState,
        isDangerous: true,
      });
    } else {
      // Confirmation for REMOVING ABSENCE (marking present)
      setConfirmState({
        isOpen: true,
        title: lang === 'hi' ? 'हाज़री की पुष्टि' : 'Remove Absence',
        message: lang === 'hi'
          ? `क्या आप ${displayName} की ${formattedDate} की '${shiftName}' छुट्टी हटाकर उपस्थिति दर्ज करना चाहते हैं?`
          : `Are you sure you want to remove the absence and mark ${displayName} PRESENT for the ${shiftName} shift on ${formattedDate}?`,
        confirmText: lang === 'hi' ? 'हाँ, हाज़री दर्ज करें' : 'Yes, Mark Present',
        dateKey,
        shiftType,
        currentAbsentState,
        isDangerous: false,
      });
    }
  };

  const executeShiftToggle = (dateKey, shiftType, currentAbsentState) => {
    setAppData((prev) => {
      const currentRec = prev.attendanceRecords[dateKey] || { morning: false, evening: false, note: '' };
      const updatedRec = {
        ...currentRec,
        [shiftType]: !currentAbsentState,
      };

      // Clean up empty record if both morning and evening are false and no note
      const newAttendance = { ...prev.attendanceRecords };
      if (!updatedRec.morning && !updatedRec.evening && (!updatedRec.note || updatedRec.note.trim() === '')) {
        delete newAttendance[dateKey];
      } else {
        newAttendance[dateKey] = updatedRec;
      }

      return {
        ...prev,
        attendanceRecords: newAttendance,
      };
    });
  };

  // Confirm Modal Approval
  const handleConfirmShiftAction = () => {
    if (confirmState.dateKey && confirmState.shiftType) {
      executeShiftToggle(
        confirmState.dateKey,
        confirmState.shiftType,
        confirmState.currentAbsentState
      );
    }
    setConfirmState({
      isOpen: false,
      title: '',
      message: '',
      confirmText: '',
      dateKey: null,
      shiftType: null,
      currentAbsentState: false,
      isDangerous: false,
    });
  };

  // Save Absence Record & Note from AbsenceModal
  const handleSaveAbsenceRecord = (dateKey, recordData) => {
    setAppData((prev) => {
      const newAttendance = { ...prev.attendanceRecords };
      if (!recordData.morning && !recordData.evening && (!recordData.note || recordData.note.trim() === '')) {
        delete newAttendance[dateKey];
      } else {
        newAttendance[dateKey] = recordData;
      }
      return {
        ...prev,
        attendanceRecords: newAttendance,
      };
    });
  };

  // Save Helper Profile Settings
  const handleSaveProfile = (updatedProfile) => {
    setAppData((prev) => ({
      ...prev,
      profile: updatedProfile,
    }));
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${
      theme === 'dark' ? 'theme-dark bg-[#0b0f19] text-slate-50' : 'theme-light bg-[#f8fafc] text-[#0F172A]'
    }`}>
      
      {/* Navigation Bar */}
      <Navbar
        profile={profile}
        onOpenProfile={() => setIsProfileOpen(true)}
        selectedYear={selectedYear}
        selectedMonth={selectedMonth}
        onChangeMonth={handleChangeMonth}
        onOpenShare={() => setIsShareOpen(true)}
        lang={lang}
        onToggleLang={() => setLang(lang === 'hi' ? 'en' : 'hi')}
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-2.5 sm:px-4 py-4 sm:py-8">
        
        {/* Today's Quick Action Attendance Tile */}
        <TodayQuickCard
          attendanceRecords={attendanceRecords}
          onRequestShiftToggle={handleRequestShiftToggle}
          helperName={profile.name}
          lang={lang}
          theme={theme}
        />

        {/* Attendance Summary Cards Grid */}
        <QuickStatsCards
          stats={monthStats}
          theme={theme}
          lang={lang}
        />

        {/* Main Grid: Attendance Calendar & Salary Settlement */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Attendance Calendar (2 Cols on Desktop) */}
          <div className="lg:col-span-2">
            <AttendanceCalendar
              year={selectedYear}
              month={selectedMonth}
              attendanceRecords={attendanceRecords}
              onRequestShiftToggle={handleRequestShiftToggle}
              onOpenAbsenceModal={(dateKey) => setAbsenceModal({ isOpen: true, dateKey })}
              helperName={profile.name}
              lang={lang}
              theme={theme}
            />
          </div>

          {/* Salary Breakdown (1 Col on Desktop) */}
          <div>
            <SalarySettlementCard
              year={selectedYear}
              month={selectedMonth}
              stats={monthStats}
              helperName={profile.name}
              lang={lang}
              theme={theme}
            />
          </div>

        </div>

      </main>

      {/* Modals */}
      <ConfirmModal
        isOpen={confirmState.isOpen}
        title={confirmState.title}
        message={confirmState.message}
        confirmText={confirmState.confirmText || (lang === 'hi' ? 'हाँ, दर्ज करें' : 'Yes, Confirm')}
        cancelText={lang === 'hi' ? 'रद्द करें' : 'Cancel'}
        onConfirm={handleConfirmShiftAction}
        onCancel={() => setConfirmState({ isOpen: false, title: '', message: '', confirmText: '', dateKey: null, shiftType: null, currentAbsentState: false, isDangerous: false })}
        isDangerous={confirmState.isDangerous}
        theme={theme}
      />

      <AbsenceModal
        isOpen={absenceModal.isOpen}
        dateKey={absenceModal.dateKey}
        attendanceRecord={absenceModal.dateKey ? attendanceRecords[absenceModal.dateKey] : null}
        onSave={handleSaveAbsenceRecord}
        onClose={() => setAbsenceModal({ isOpen: false, dateKey: null })}
        helperName={getHelperDisplayName(profile.name, lang)}
        theme={theme}
        lang={lang}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        profile={profile}
        onSave={handleSaveProfile}
        onClose={() => setIsProfileOpen(false)}
        theme={theme}
        lang={lang}
      />

      <WhatsAppModal
        isOpen={isShareOpen}
        year={selectedYear}
        month={selectedMonth}
        data={appData}
        onClose={() => setIsShareOpen(false)}
        theme={theme}
        lang={lang}
      />

    </div>
  );
}
