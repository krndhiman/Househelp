// LocalStorage helper & data calculations for Househelp Attendance Tracker

const STORAGE_KEY = 'househelp_app_data_v2';

export const DEFAULT_PROFILE = {
  name: 'Sangeeta',
  salary: 2500,
  deductionPolicy: 'pro_rata', // 'pro_rata' (shift-wise based on days in month) or 'fixed_shift'
  fixedShiftDeduction: 40, // ₹ per missed shift if fixed
  currencySymbol: '₹',
  joiningDate: '2026-01-01',
};

export const FULL_MONTHS_HI = [
  'जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
  'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'
];

export const FULL_WEEKDAYS_HI = [
  'रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'
];

export function getHelperDisplayName(name = 'Sangeeta', lang = 'hi') {
  if (lang === 'hi') {
    if (!name || name.trim().toLowerCase() === 'sangeeta') {
      return 'संगीता';
    }
  }
  return name || 'Sangeeta';
}

export function formatFullDateDevanagari(year, month, day) {
  const dateObj = new Date(year, month, day);
  const weekdayName = FULL_WEEKDAYS_HI[dateObj.getDay()];
  const monthName = FULL_MONTHS_HI[month];
  return `${weekdayName}, ${day} ${monthName}`;
}

export const INITIAL_DATA = {
  profile: DEFAULT_PROFILE,
  // Absences store: key format "YYYY-MM-DD"
  // Value: { morning: false (present) | true (absent), evening: false | true, note: string }
  // DEFAULT IS PRESENT everywhere! We only store non-standard statuses.
  attendanceRecords: {
    '2026-08-01': { morning: false, evening: true, note: 'Shaam ka kaam - told in advance' },
    '2026-07-15': { morning: true, evening: true, note: 'Viral fever leave' },
  },
};

export function loadAppData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_DATA;
    const parsed = JSON.parse(raw);
    return {
      profile: { ...DEFAULT_PROFILE, ...(parsed.profile || {}) },
      attendanceRecords: parsed.attendanceRecords || {},
    };
  } catch (err) {
    console.error('Error loading app data:', err);
    return INITIAL_DATA;
  }
}

export function saveAppData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('Error saving app data:', err);
  }
}

// Helpers for date calculations
export function getDaysInMonth(year, month) {
  // month is 0-indexed (0 = Jan, 11 = Dec)
  return new Date(year, month + 1, 0).getDate();
}

export function formatDateKey(year, month, day) {
  const y = String(year);
  const m = String(month + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split('-').map(Number);
  return { year, month: month - 1, day };
}

// Calculate summary stats for a month shift-wise
export function calculateMonthStats(year, month, attendanceRecords, profile) {
  const daysCount = getDaysInMonth(year, month);
  const totalShifts = daysCount * 2; // Morning & Evening (2 shifts per day)

  let morningAbsences = 0;
  let eveningAbsences = 0;
  let totalAbsences = 0;

  for (let d = 1; d <= daysCount; d++) {
    const key = formatDateKey(year, month, d);
    const rec = attendanceRecords[key];
    if (rec) {
      if (rec.morning) morningAbsences++;
      if (rec.evening) eveningAbsences++;
    }
  }

  totalAbsences = morningAbsences + eveningAbsences;
  const presentShifts = totalShifts - totalAbsences;

  const baseSalary = Number(profile.salary) || 0;
  let ratePerShift = 0;
  let earnedSalary = 0;
  let totalDeduction = 0;

  if (profile.deductionPolicy === 'fixed_shift') {
    ratePerShift = Number(profile.fixedShiftDeduction) || 0;
    totalDeduction = Math.round(totalAbsences * ratePerShift);
    earnedSalary = Math.max(0, baseSalary - totalDeduction);
  } else {
    // Shift-wise Pro-rata Formula: (Base Salary / Total Shifts in Month) * Present Shifts
    ratePerShift = baseSalary / (totalShifts || 1);
    earnedSalary = Math.round(ratePerShift * presentShifts);
    totalDeduction = Math.max(0, baseSalary - earnedSalary);
  }

  const netPayable = Math.max(0, earnedSalary);

  return {
    daysCount,
    totalShifts,
    morningAbsences,
    eveningAbsences,
    totalAbsences,
    presentShifts,
    baseSalary,
    ratePerShift: Number(ratePerShift.toFixed(2)),
    deductionPerShift: Math.round(ratePerShift),
    totalDeduction,
    earnedSalary,
    netPayable,
  };
}

export function generateWhatsAppReport(year, month, data) {
  const { profile } = data;
  const helperDisplayName = getHelperDisplayName(profile.name, 'hi');
  const monthName = FULL_MONTHS_HI[month] || new Date(year, month, 1).toLocaleString('default', { month: 'long' });
  const stats = calculateMonthStats(year, month, data.attendanceRecords, data.profile);

  let text = `📋 *${helperDisplayName.toUpperCase()} KA HISAAB (ATTENDANCE REPORT)*\n`;
  text += `📅 *Mahina (Month):* ${monthName} ${year}\n`;
  text += `-----------------------------------\n`;
  text += `💰 *Monthly Base Salary:* ₹${profile.salary}\n`;
  text += `📊 *Total Shifts:* ${stats.totalShifts} (${stats.daysCount} days × 2 shifts/day)\n`;
  text += `✅ *Present Shifts:* ${stats.presentShifts} shifts\n`;
  text += `☀️ *Subah Chutti:* ${stats.morningAbsences}\n`;
  text += `🌙 *Shaam Chutti:* ${stats.eveningAbsences}\n`;
  text += `❌ *Kul Chutti:* ${stats.totalAbsences} shifts\n`;

  if (stats.totalDeduction > 0) {
    text += `🔻 *Chutti Katoutie:* ₹${stats.totalDeduction}\n`;
  }

  text += `-----------------------------------\n`;
  text += `✅ *NET PAYABLE SALARY:* ₹${stats.netPayable}\n`;
  text += `-----------------------------------\n`;
  text += `Dated: ${new Date().toLocaleDateString('en-IN')}`;

  return text;
}
