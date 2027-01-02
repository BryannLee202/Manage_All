import { useState } from 'react';
import { Briefcase, ChevronLeft, ChevronRight, MousePointerClick, Plus, Trash2 } from 'lucide-react';
import { CalendarGranularity, ShiftPreset, TaskItem, WorkShift } from '../types/app';
import {
  addDays,
  formatDisplayDate,
  formatShortDate,
  getMonthGrid,
  getTodayKey,
  getWeekDays,
  getWeekdayName,
  parseDateKey,
} from '../utils/date';
import { TaskCard } from './TaskCard';

interface CalendarViewProps {
  tasks: TaskItem[];
  shifts: WorkShift[];
  presets: ShiftPreset[];
  onQuickAddShift: (dateKey: string, preset: ShiftPreset) => void;
  onDeleteShift: (id: string) => void;
  onOpenNewTask: (dateKey?: string) => void;
  onOpenNewShift: (dateKey?: string) => void;
  onToggleTask: (id: string) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
  onAddQuickSubtask: (taskId: string, title: string) => void;
  onEditTask: (task: TaskItem) => void;
  onDeleteTask: (id: string) => void;
}

const MONTH_NAMES = [
  'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4',
  'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8',
  'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12',
];

export function CalendarView({
  tasks,
  shifts,
  presets,
  onQuickAddShift,
  onDeleteShift,
  onOpenNewTask,
  onOpenNewShift,
  onToggleTask,
  onToggleSubtask,
  onAddQuickSubtask,
  onEditTask,
  onDeleteTask,
}: CalendarViewProps) {
  const todayKey = getTodayKey();
  const [granularity, setGranularity] = useState<CalendarGranularity>('month');
  const [anchorDate, setAnchorDate] = useState<string>(todayKey);
  const [selectedDate, setSelectedDate] = useState<string>(todayKey);
  const [quickShiftMode, setQuickShiftMode] = useState(false);
  const [activePresetId, setActivePresetId] = useState(presets[0]?.id || 'morning');

  const activePreset = presets.find((p) => p.id === activePresetId) || presets[0];
  const anchorParsed = parseDateKey(anchorDate);
  const currentYear = anchorParsed.getFullYear();
  const currentMonth = anchorParsed.getMonth();

  const weekDays = getWeekDays(anchorDate);
  const monthCells = getMonthGrid(currentYear, currentMonth);

  const navigatePeriod = (delta: number) => {
    if (granularity === 'week') {
      setAnchorDate((prev) => addDays(prev, delta * 7));
    } else if (granularity === 'month') {
      const d = new Date(currentYear, currentMonth + delta, 1);
      setAnchorDate(
        `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`
      );
    } else {
      setAnchorDate(`${currentYear + delta}-01-01`);
    }
  };

  const handleDayClick = (dateKey: string) => {
    setSelectedDate(dateKey);
    if (quickShiftMode && activePreset) {
      onQuickAddShift(dateKey, activePreset);
    }
  };

  const selectedTasks = tasks.filter((t) => t.date === selectedDate);
  const selectedShifts = shifts.filter((s) => s.date === selectedDate);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Top Toolbar */}
      <div
        className="paper-card"
        style={{
          padding: '14px 18px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div className="pill-switch">
          <button
            type="button"
            className={`pill-switch-item ${granularity === 'week' ? 'active' : ''}`}
            onClick={() => setGranularity('week')}
          >
            Tuần (T2–CN)
          </button>
          <button
            type="button"
            className={`pill-switch-item ${granularity === 'month' ? 'active' : ''}`}
            onClick={() => setGranularity('month')}
          >
            Tháng
          </button>
          <button
            type="button"
            className={`pill-switch-item ${granularity === 'year' ? 'active' : ''}`}
            onClick={() => setGranularity('year')}
          >
            Năm
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ width: 34, padding: 0 }}
            onClick={() => navigatePeriod(-1)}
            aria-label="Trước"
          >
            <ChevronLeft size={18} />
          </button>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '1.02rem',
              minWidth: 128,
              textAlign: 'center',
              color: 'var(--ink)',
            }}
          >
            {granularity === 'week' && `${formatShortDate(weekDays[0])} – ${formatShortDate(weekDays[6])}`}
            {granularity === 'month' && `${MONTH_NAMES[currentMonth]} ${currentYear}`}
            {granularity === 'year' && `Năm ${currentYear}`}
          </span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ width: 34, padding: 0 }}
            onClick={() => navigatePeriod(1)}
            aria-label="Sau"
          >
            <ChevronRight size={18} />
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setAnchorDate(todayKey);
              setSelectedDate(todayKey);
            }}
          >
            Hôm nay
          </button>
        </div>
      </div>

      {/* Quick 1-Tap Shift Toggle Bar (for Week & Month) */}
      {granularity !== 'year' && (
        <div
          className="paper-card-sm"
          style={{
            padding: '12px 16px',
            background: quickShiftMode ? 'var(--teal-wash)' : 'var(--card)',
            borderColor: quickShiftMode ? 'var(--primary-edge)' : 'rgba(30, 43, 51, 0.08)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className={`btn btn-sm ${quickShiftMode ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setQuickShiftMode((v) => !v)}
            >
              <MousePointerClick size={16} />
              {quickShiftMode ? 'Đang bật: Ấn ngày để chấm công' : 'Chế độ chấm công 1 chạm'}
            </button>
            <span style={{ fontSize: '0.86rem', color: 'var(--ink-soft)', fontWeight: 600 }}>
              {quickShiftMode
                ? 'Nhấn vào bất kỳ ngày nào trên lịch để tự cộng thêm ca làm!'
                : 'Bật để ấn chọn ngày làm cực nhanh trên lịch.'}
            </span>
          </div>

          {quickShiftMode && (
            <select
              className="paper-select"
              style={{ width: 'auto', padding: '6px 12px', fontSize: '0.88rem' }}
              value={activePresetId}
              onChange={(e) => setActivePresetId(e.target.value)}
            >
              {presets.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.hours}h)
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      {/* WEEK VIEW */}
      {granularity === 'week' && (
        <div className="grid-2" style={{ gap: 12 }}>
          {weekDays.map((dayKey) => {
            const dayTasks = tasks.filter((t) => t.date === dayKey);
            const dayShifts = shifts.filter((s) => s.date === dayKey);
            const dayHours = dayShifts.reduce((s, x) => s + x.hours, 0);
            const isToday = dayKey === todayKey;
            const isSelected = dayKey === selectedDate;

            return (
              <div
                key={dayKey}
                className="paper-card-sm"
                onClick={() => handleDayClick(dayKey)}
                style={{
                  padding: 14,
                  cursor: 'pointer',
                  borderColor: isSelected ? 'var(--primary-edge)' : 'rgba(30, 43, 51, 0.08)',
                  background: isToday ? '#F3FAF0' : 'var(--card)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className={`tag-pill ${isToday ? 'tag-teal' : 'tag-paper'}`}>
                      {getWeekdayName(dayKey)} · {formatShortDate(dayKey)}
                    </span>
                    {dayHours > 0 && (
                      <span className="tag-pill tag-honey">
                        <Briefcase size={11} /> {dayHours}h
                      </span>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: 6 }} onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      style={{ height: 30, padding: '0 10px', fontSize: '0.8rem' }}
                      onClick={() => onOpenNewTask(dayKey)}
                    >
                      + Việc
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      style={{ height: 30, padding: '0 10px', fontSize: '0.8rem' }}
                      onClick={() => onOpenNewShift(dayKey)}
                    >
                      + Ca
                    </button>
                  </div>
                </div>

                {dayTasks.length === 0 && dayShifts.length === 0 ? (
                  <div style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>Trống lịch</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {dayTasks.map((t) => (
                      <div
                        key={t.id}
                        style={{
                          fontSize: '0.88rem',
                          fontWeight: 700,
                          textDecoration: t.completed ? 'line-through' : 'none',
                          color: t.completed ? 'var(--muted)' : 'var(--ink)',
                        }}
                      >
                        • {t.title} {t.dueTime ? `(${t.dueTime})` : ''}
                      </div>
                    ))}
                    {dayShifts.map((s) => (
                      <div key={s.id} style={{ fontSize: '0.84rem', color: 'var(--primary-ink)', fontWeight: 700 }}>
                        ⏱ {s.shiftName} ({s.hours}h)
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* MONTH VIEW */}
      {granularity === 'month' && (
        <div className="paper-card" style={{ padding: 14 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
              gap: 6,
              marginBottom: 8,
              textAlign: 'center',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '0.88rem',
              color: 'var(--muted)',
            }}
          >
            {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((w) => (
              <div key={w}>{w}</div>
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
              gap: 6,
            }}
          >
            {monthCells.map((cell) => {
              const dayNum = Number(cell.dateKey.slice(8, 10));
              const dayTasks = tasks.filter((t) => t.date === cell.dateKey);
              const pendingTasks = dayTasks.filter((t) => !t.completed).length;
              const dayShifts = shifts.filter((s) => s.date === cell.dateKey);
              const dayHours = dayShifts.reduce((s, x) => s + x.hours, 0);
              const isToday = cell.dateKey === todayKey;
              const isSelected = cell.dateKey === selectedDate;

              return (
                <button
                  key={cell.dateKey}
                  type="button"
                  onClick={() => handleDayClick(cell.dateKey)}
                  style={{
                    minHeight: 74,
                    padding: '6px 6px',
                    borderRadius: 14,
                    border: isSelected
                      ? '2px solid var(--primary-edge)'
                      : '1px solid rgba(30, 43, 51, 0.1)',
                    background: isSelected
                      ? 'var(--teal-wash)'
                      : isToday
                        ? '#FFF7DF'
                        : cell.inMonth
                          ? '#FFFFFF'
                          : 'rgba(235, 240, 236, 0.6)',
                    opacity: cell.inMonth ? 1 : 0.55,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    textAlign: 'left',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 800,
                      fontSize: '0.9rem',
                      color: isToday ? 'var(--primary-ink)' : 'var(--ink)',
                    }}
                  >
                    {dayNum}
                  </span>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3, width: '100%' }}>
                    {dayHours > 0 && (
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 800,
                          background: 'var(--honey-wash)',
                          color: 'var(--honey-ink)',
                          padding: '1px 5px',
                          borderRadius: 6,
                          width: 'fit-content',
                        }}
                      >
                        {dayHours}h
                      </span>
                    )}
                    {pendingTasks > 0 && (
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 800,
                          background: 'var(--peach-wash)',
                          color: 'var(--peach-ink)',
                          padding: '1px 5px',
                          borderRadius: 6,
                          width: 'fit-content',
                        }}
                      >
                        {pendingTasks} việc
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* YEAR VIEW */}
      {granularity === 'year' && (
        <div className="grid-3">
          {MONTH_NAMES.map((name, idx) => {
            const prefix = `${currentYear}-${String(idx + 1).padStart(2, '0')}`;
            const mTasks = tasks.filter((t) => t.date.startsWith(prefix));
            const mDone = mTasks.filter((t) => t.completed).length;
            const mShifts = shifts.filter((s) => s.date.startsWith(prefix));
            const mHours = mShifts.reduce((s, x) => s + x.hours, 0);
            const mDays = new Set(mShifts.map((s) => s.date)).size;

            return (
              <button
                key={name}
                type="button"
                className="paper-card-sm"
                onClick={() => {
                  setAnchorDate(`${prefix}-01`);
                  setGranularity('month');
                }}
                style={{
                  padding: '16px 18px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '1.15rem' }}>{name}</h3>
                  <span className="tag-pill tag-teal">{mHours}h làm</span>
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--muted)', fontWeight: 600 }}>
                  Công việc: <strong>{mDone}/{mTasks.length}</strong> hoàn thành
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--muted)', fontWeight: 600 }}>
                  Ngày đi làm: <strong>{mDays} ngày</strong> ({mShifts.length} ca)
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Selected Day Detail Drawer */}
      {granularity !== 'year' && (
        <section className="paper-card" style={{ padding: '18px 20px' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              marginBottom: 14,
            }}
          >
            <h2 style={{ fontSize: '1.22rem' }}>Chi tiết {formatDisplayDate(selectedDate)}</h2>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenNewTask(selectedDate)}>
                <Plus size={15} /> Thêm việc
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => onOpenNewShift(selectedDate)}>
                <Briefcase size={15} /> Thêm ca làm
              </button>
            </div>
          </div>

          {selectedShifts.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
              {selectedShifts.map((s) => (
                <div
                  key={s.id}
                  className="tag-pill tag-honey"
                  style={{ padding: '6px 12px', fontSize: '0.86rem' }}
                >
                  <Briefcase size={13} />
                  <span>
                    {s.shiftName}: {s.startTime}–{s.endTime} ({s.hours}h)
                  </span>
                  <button
                    type="button"
                    onClick={() => onDeleteShift(s.id)}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      cursor: 'pointer',
                      color: 'var(--peach-ink)',
                      display: 'inline-flex',
                      padding: 0,
                      marginLeft: 4,
                    }}
                    title="Xóa ca"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {selectedTasks.length === 0 ? (
            <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.92rem' }}>
              Chưa có công việc nào trong ngày này.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {selectedTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggleTask={onToggleTask}
                  onToggleSubtask={onToggleSubtask}
                  onAddQuickSubtask={onAddQuickSubtask}
                  onEdit={onEditTask}
                  onDelete={onDeleteTask}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
