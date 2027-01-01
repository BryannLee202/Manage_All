import { useState } from 'react';
import { Briefcase, CalendarCheck, ChevronLeft, ChevronRight, Clock, Edit3, Plus, Trash2, Wallet } from 'lucide-react';
import { ShiftPreset, WorkShift } from '../types/app';
import {
  formatCurrencyVND,
  formatShortDate,
  getMonthGrid,
  getTodayKey,
  getWeekDays,
  getWeekdayName,
} from '../utils/date';

interface WorkViewProps {
  shifts: WorkShift[];
  presets: ShiftPreset[];
  defaultHourlyRate: number;
  onQuickAddShift: (dateKey: string, preset: ShiftPreset) => void;
  onOpenNewShift: (dateKey?: string) => void;
  onEditShift: (shift: WorkShift) => void;
  onDeleteShift: (id: string) => void;
}

const MONTH_NAMES = [
  'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4',
  'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8',
  'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12',
];

export function WorkView({
  shifts,
  presets,
  defaultHourlyRate,
  onQuickAddShift,
  onOpenNewShift,
  onEditShift,
  onDeleteShift,
}: WorkViewProps) {
  const todayKey = getTodayKey();
  const [viewYear, setViewYear] = useState(Number(todayKey.slice(0, 4)));
  const [viewMonth, setViewMonth] = useState(Number(todayKey.slice(5, 7)) - 1);
  const [selectedPresetId, setSelectedPresetId] = useState(presets[0]?.id || 'morning');

  const activePreset = presets.find((p) => p.id === selectedPresetId) || presets[0];
  const monthPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}`;
  const yearPrefix = `${viewYear}-`;
  const weekSet = new Set(getWeekDays(todayKey));

  const calcStats = (list: WorkShift[]) => {
    const days = new Set(list.map((s) => s.date)).size;
    const hours = Math.round(list.reduce((sum, s) => sum + s.hours, 0) * 100) / 100;
    const income = list.reduce((sum, s) => sum + s.hours * (s.hourlyRate ?? defaultHourlyRate), 0);
    return { days, hours, income };
  };

  const weekStats = calcStats(shifts.filter((s) => weekSet.has(s.date)));
  const monthShifts = shifts
    .filter((s) => s.date.startsWith(monthPrefix))
    .sort((a, b) => b.date.localeCompare(a.date));
  const monthStats = calcStats(monthShifts);
  const yearStats = calcStats(shifts.filter((s) => s.date.startsWith(yearPrefix)));

  const cells = getMonthGrid(viewYear, viewMonth);

  const changeMonth = (delta: number) => {
    const d = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* KPI Summary Cards */}
      <div className="grid-3">
        <div className="paper-card" style={{ padding: '16px 18px' }}>
          <span className="tag-pill tag-teal" style={{ marginBottom: 8 }}>
            <Clock size={12} /> Tuần này
          </span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 800, color: 'var(--ink)' }}>
            {weekStats.days} ngày · {weekStats.hours} giờ
          </div>
          {defaultHourlyRate > 0 && (
            <div style={{ fontSize: '0.88rem', color: 'var(--muted)', fontWeight: 700, marginTop: 4 }}>
              Ước tính: {formatCurrencyVND(weekStats.income)}
            </div>
          )}
        </div>

        <div className="paper-card" style={{ padding: '16px 18px', background: '#fffaf0' }}>
          <span className="tag-pill tag-honey" style={{ marginBottom: 8 }}>
            <CalendarCheck size={12} /> {MONTH_NAMES[viewMonth]} {viewYear}
          </span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 800, color: 'var(--ink)' }}>
            {monthStats.days} ngày · {monthStats.hours} giờ
          </div>
          {defaultHourlyRate > 0 && (
            <div style={{ fontSize: '0.88rem', color: 'var(--honey-ink)', fontWeight: 700, marginTop: 4 }}>
              Ước tính: {formatCurrencyVND(monthStats.income)}
            </div>
          )}
        </div>

        <div className="paper-card" style={{ padding: '16px 18px' }}>
          <span className="tag-pill tag-paper" style={{ marginBottom: 8 }}>
            <Wallet size={12} /> Cả năm {viewYear}
          </span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 800, color: 'var(--ink)' }}>
            {yearStats.days} ngày · {yearStats.hours} giờ
          </div>
          {defaultHourlyRate > 0 && (
            <div style={{ fontSize: '0.88rem', color: 'var(--muted)', fontWeight: 700, marginTop: 4 }}>
              Ước tính: {formatCurrencyVND(yearStats.income)}
            </div>
          )}
        </div>
      </div>

      {/* 1-Tap Attendance Calendar */}
      <section className="paper-card" style={{ padding: '18px 20px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            marginBottom: 14,
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.25rem' }}>Ấn chọn ngày làm để tự động tính giờ</h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: 'var(--muted)' }}>
              Chọn ca mẫu bên dưới rồi ấn thẳng vào từng ngày trên lịch — hệ thống tự cộng ngày & giờ làm.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ width: 34, padding: 0 }}
              onClick={() => changeMonth(-1)}
            >
              <ChevronLeft size={16} />
            </button>
            <strong style={{ minWidth: 120, textAlign: 'center', fontFamily: 'var(--font-display)' }}>
              {MONTH_NAMES[viewMonth]} {viewYear}
            </strong>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ width: 34, padding: 0 }}
              onClick={() => changeMonth(1)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14, alignItems: 'center' }}>
          <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--muted)' }}>Ca đang chọn:</span>
          {presets.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`btn btn-sm ${selectedPresetId === p.id ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSelectedPresetId(p.id)}
            >
              {p.name} ({p.hours}h)
            </button>
          ))}
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => onOpenNewShift(todayKey)}>
            <Plus size={15} /> Nhập ca tùy chỉnh
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
            gap: 6,
            marginBottom: 6,
            textAlign: 'center',
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '0.85rem',
            color: 'var(--muted)',
          }}
        >
          {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 6 }}>
          {cells.map((cell) => {
            const dayNum = Number(cell.dateKey.slice(8, 10));
            const dayShifts = shifts.filter((s) => s.date === cell.dateKey);
            const dayHours = dayShifts.reduce((sum, s) => sum + s.hours, 0);
            const hasShift = dayShifts.length > 0;

            return (
              <button
                key={cell.dateKey}
                type="button"
                onClick={() => activePreset && onQuickAddShift(cell.dateKey, activePreset)}
                title={`Ấn để thêm ${activePreset?.name} (${activePreset?.hours}h) vào ${formatShortDate(cell.dateKey)}`}
                style={{
                  minHeight: 62,
                  padding: 6,
                  borderRadius: 14,
                  border: hasShift ? '2px solid var(--primary-edge)' : '1.5px solid rgba(90, 59, 40, 0.25)',
                  background: hasShift
                    ? 'var(--teal-wash)'
                    : cell.inMonth
                      ? '#fffcf5'
                      : 'rgba(234, 217, 188, 0.45)',
                  opacity: cell.inMonth ? 1 : 0.5,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                }}
              >
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.88rem' }}>
                  {dayNum}
                </span>
                {hasShift ? (
                  <span
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      background: 'var(--primary)',
                      color: '#fff',
                      padding: '1px 6px',
                      borderRadius: 8,
                    }}
                  >
                    +{dayHours}h
                  </span>
                ) : (
                  <span style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>+ ca</span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Shift History Table */}
      <section className="paper-card" style={{ padding: '18px 20px' }}>
        <h2 style={{ fontSize: '1.2rem', marginBottom: 12 }}>
          Chi tiết các ca trong {MONTH_NAMES[viewMonth]} ({monthShifts.length} ca)
        </h2>

        {monthShifts.length === 0 ? (
          <p style={{ margin: 0, color: 'var(--muted)' }}>
            Chưa có ca làm nào trong tháng này. Hãy ấn chọn một ngày ở lịch phía trên!
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {monthShifts.map((shift) => {
              const rate = shift.hourlyRate ?? defaultHourlyRate;
              const pay = shift.hours * rate;
              return (
                <div
                  key={shift.id}
                  className="paper-card-sm"
                  style={{
                    padding: '10px 14px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                    <span className="tag-pill tag-teal">
                      <Briefcase size={12} /> {getWeekdayName(shift.date, true)} · {formatShortDate(shift.date)}
                    </span>
                    <strong style={{ color: 'var(--ink)' }}>
                      {shift.shiftName} ({shift.startTime}–{shift.endTime})
                    </strong>
                    <span className="tag-pill tag-honey">{shift.hours} giờ</span>
                    {rate > 0 && (
                      <span style={{ fontSize: '0.86rem', color: 'var(--muted)', fontWeight: 700 }}>
                        {formatCurrencyVND(pay)}
                      </span>
                    )}
                    {shift.note && (
                      <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>— {shift.note}</span>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      style={{ width: 32, padding: 0 }}
                      onClick={() => onEditShift(shift)}
                      title="Sửa ca"
                    >
                      <Edit3 size={14} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      style={{ width: 32, padding: 0, color: 'var(--peach-ink)' }}
                      onClick={() => onDeleteShift(shift.id)}
                      title="Xóa ca"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
