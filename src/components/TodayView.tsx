import { AlertTriangle, Bell, Briefcase, CheckCircle2, Plus, Sparkles } from 'lucide-react';
import { ShiftPreset, TaskItem, WorkShift } from '../types/app';
import { formatDisplayDate, getTodayKey, isTaskOverdue } from '../utils/date';
import { TaskCard } from './TaskCard';

interface TodayViewProps {
  userName: string;
  tasks: TaskItem[];
  shifts: WorkShift[];
  presets: ShiftPreset[];
  notificationsEnabled: boolean;
  onEnableNotifications: () => void;
  onQuickAddShift: (dateKey: string, preset: ShiftPreset) => void;
  onOpenNewTask: (dateKey?: string) => void;
  onOpenNewShift: (dateKey?: string) => void;
  onToggleTask: (id: string) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
  onAddQuickSubtask: (taskId: string, title: string) => void;
  onEditTask: (task: TaskItem) => void;
  onDeleteTask: (id: string) => void;
}

export function TodayView({
  userName,
  tasks,
  shifts,
  presets,
  notificationsEnabled,
  onEnableNotifications,
  onQuickAddShift,
  onOpenNewTask,
  onOpenNewShift,
  onToggleTask,
  onToggleSubtask,
  onAddQuickSubtask,
  onEditTask,
  onDeleteTask,
}: TodayViewProps) {
  const todayKey = getTodayKey();
  const monthPrefix = todayKey.slice(0, 7);

  const overdueTasks = tasks.filter(
    (t) => t.date < todayKey && !t.completed
  );
  const todayTasks = tasks.filter((t) => t.date === todayKey);
  const doneTodayCount = todayTasks.filter((t) => t.completed).length;

  const todayShifts = shifts.filter((s) => s.date === todayKey);
  const todayHours = todayShifts.reduce((sum, s) => sum + s.hours, 0);

  const monthShifts = shifts.filter((s) => s.date.startsWith(monthPrefix));
  const monthHours = monthShifts.reduce((sum, s) => sum + s.hours, 0);
  const monthDays = new Set(monthShifts.map((s) => s.date)).size;

  const overdueTodayCount = todayTasks.filter((t) => isTaskOverdue(t.date, t.dueTime, t.completed)).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Hero Summary Card */}
      <section
        className="paper-card"
        style={{
          padding: '22px 24px',
          background: 'linear-gradient(135deg, #EBF8FE 0%, #FFFFFF 55%, #F2F9EE 100%)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <div>
            <span className="tag-pill tag-honey" style={{ marginBottom: 8 }}>
              <Sparkles size={13} /> {formatDisplayDate(todayKey)}
            </span>
            <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.05rem)', fontWeight: 800 }}>
              Chào {userName}, hôm nay mình{' '}
              <span style={{ color: 'var(--primary-ink)' }}>gọn việc</span> nhé!
            </h1>
            <p style={{ margin: '6px 0 0', color: 'var(--muted)', fontSize: '0.96rem' }}>
              Hôm nay có <strong>{todayTasks.length}</strong> đầu việc (đã xong{' '}
              <strong>{doneTodayCount}</strong>) và{' '}
              <strong>{todayHours} giờ</strong> làm việc được ghi nhận.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {!notificationsEnabled && (
              <button type="button" className="btn btn-secondary" onClick={onEnableNotifications}>
                <Bell size={17} /> Bật nhắc hạn
              </button>
            )}
            <button type="button" className="btn btn-primary btn-sheen" onClick={() => onOpenNewTask(todayKey)}>
              <Plus size={18} /> Thêm việc hôm nay
            </button>
          </div>
        </div>
      </section>

      {/* Overdue Alert Radar */}
      {(overdueTasks.length > 0 || overdueTodayCount > 0) && (
        <section
          className="paper-card"
          style={{
            padding: '16px 20px',
            background: '#FFF5F2',
            borderColor: 'var(--peach-edge)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: overdueTasks.length > 0 ? 12 : 0 }}>
            <span className="tag-pill tag-peach">
              <AlertTriangle size={14} /> Cảnh báo trễ hạn
            </span>
            <strong style={{ color: 'var(--peach-ink)', fontSize: '0.96rem' }}>
              Bạn có {overdueTasks.length + overdueTodayCount} việc quá hạn chưa hoàn thành!
            </strong>
          </div>

          {overdueTasks.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {overdueTasks.map((task) => (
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

      {/* Quick 1-Tap Work Shift Check-in */}
      <section className="paper-card" style={{ padding: '18px 20px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            marginBottom: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="tag-pill tag-teal">
              <Briefcase size={13} /> Chấm công nhanh hôm nay
            </span>
            <span style={{ fontSize: '0.9rem', color: 'var(--muted)', fontWeight: 700 }}>
              Tháng này: {monthDays} ngày · {monthHours} giờ
            </span>
          </div>

          <button type="button" className="btn btn-secondary btn-sm" onClick={() => onOpenNewShift(todayKey)}>
            + Nhập giờ tùy chỉnh
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {presets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onQuickAddShift(todayKey, preset)}
            >
              <Plus size={15} /> {preset.name} ({preset.hours}h)
            </button>
          ))}
        </div>

        {todayShifts.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
            {todayShifts.map((s) => (
              <span key={s.id} className="tag-pill tag-teal">
                <CheckCircle2 size={13} /> {s.shiftName}: {s.startTime}–{s.endTime} ({s.hours}h)
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Today's Tasks List */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: '1.3rem' }}>
            Việc cần làm hôm nay ({doneTodayCount}/{todayTasks.length})
          </h2>
        </div>

        {todayTasks.length === 0 ? (
          <div className="paper-card" style={{ padding: '28px 20px', textAlign: 'center' }}>
            <p style={{ margin: '0 0 12px', color: 'var(--muted)', fontWeight: 600 }}>
              Hôm nay chưa có đầu việc nào được ghi chú.
            </p>
            <button type="button" className="btn btn-primary" onClick={() => onOpenNewTask(todayKey)}>
              <Plus size={17} /> Ghi chú việc đầu tiên
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {todayTasks.map((task) => (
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
    </div>
  );
}
