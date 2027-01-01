export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function getTodayKey(): string {
  return toDateKey(new Date());
}

export function addDays(dateKey: string, days: number): string {
  const d = parseDateKey(dateKey);
  d.setDate(d.getDate() + days);
  return toDateKey(d);
}

/**
 * Returns Monday-based week dates (7 days: T2 -> CN) containing `anchorKey`.
 */
export function getWeekDays(anchorKey: string): string[] {
  const d = parseDateKey(anchorKey);
  const day = d.getDay(); // 0=Sun, 1=Mon ... 6=Sat
  const diffToMonday = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diffToMonday);
  const result: string[] = [];
  for (let i = 0; i < 7; i++) {
    const item = new Date(d);
    item.setDate(d.getDate() + i);
    result.push(toDateKey(item));
  }
  return result;
}

/**
 * Returns a 42-cell (6 weeks x 7 days, Mon-Sun) grid for a given year & month (0-indexed month).
 */
export function getMonthGrid(year: number, monthIndex: number): { dateKey: string; inMonth: boolean }[] {
  const firstDay = new Date(year, monthIndex, 1);
  const startDayOfWeek = firstDay.getDay(); // 0=Sun
  const diffToMonday = startDayOfWeek === 0 ? -6 : 1 - startDayOfWeek;
  const gridStart = new Date(year, monthIndex, 1 + diffToMonday);

  const cells: { dateKey: string; inMonth: boolean }[] = [];
  for (let i = 0; i < 42; i++) {
    const cellDate = new Date(gridStart);
    cellDate.setDate(gridStart.getDate() + i);
    cells.push({
      dateKey: toDateKey(cellDate),
      inMonth: cellDate.getMonth() === monthIndex,
    });
  }
  return cells;
}

const VI_WEEKDAYS = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
const VI_WEEKDAYS_SHORT = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

export function getWeekdayName(dateKey: string, short = false): string {
  const d = parseDateKey(dateKey);
  return short ? VI_WEEKDAYS_SHORT[d.getDay()] : VI_WEEKDAYS[d.getDay()];
}

export function formatDisplayDate(dateKey: string): string {
  const d = parseDateKey(dateKey);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${getWeekdayName(dateKey)}, ${dd}/${mm}/${yyyy}`;
}

export function formatShortDate(dateKey: string): string {
  const d = parseDateKey(dateKey);
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function calculateHoursBetween(startTime: string, endTime: string): number {
  const [sh, sm] = startTime.split(':').map(Number);
  const [eh, em] = endTime.split(':').map(Number);
  if (Number.isNaN(sh) || Number.isNaN(sm) || Number.isNaN(eh) || Number.isNaN(em)) return 0;
  let startMins = sh * 60 + sm;
  let endMins = eh * 60 + em;
  if (endMins <= startMins) {
    endMins += 24 * 60; // overnight shift support
  }
  return Math.round(((endMins - startMins) / 60) * 100) / 100;
}

export function isTaskOverdue(dateKey: string, dueTime: string | undefined, completed: boolean): boolean {
  if (completed) return false;
  const now = new Date();
  const todayKey = toDateKey(now);
  if (dateKey < todayKey) return true;
  if (dateKey > todayKey) return false;
  if (!dueTime) return false;
  const [hh, mm] = dueTime.split(':').map(Number);
  const due = new Date(now);
  due.setHours(hh || 23, mm || 59, 0, 0);
  return now.getTime() > due.getTime();
}

export function formatCurrencyVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
}
