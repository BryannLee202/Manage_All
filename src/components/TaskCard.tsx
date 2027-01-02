import { useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Edit3,
  Plus,
  Repeat,
  Trash2,
} from 'lucide-react';
import { TaskCategory, TaskItem } from '../types/app';
import { formatShortDate, getWeekdayName, isTaskOverdue } from '../utils/date';

interface TaskCardProps {
  task: TaskItem;
  onToggleTask: (id: string) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
  onAddQuickSubtask: (taskId: string, title: string) => void;
  onEdit: (task: TaskItem) => void;
  onDelete: (id: string) => void;
}

const CATEGORY_META: Record<TaskCategory, { label: string; tagClass: string }> = {
  study: { label: 'Học tập', tagClass: 'tag-teal' },
  work: { label: 'Đi làm', tagClass: 'tag-honey' },
  personal: { label: 'Cá nhân', tagClass: 'tag-paper' },
  urgent: { label: 'Gấp', tagClass: 'tag-peach' },
};

const REPEAT_LABELS: Record<TaskItem['repeatRule'], string> = {
  none: '',
  daily: 'Hằng ngày',
  weekdays: 'T2–T6',
  weekly: 'Hằng tuần',
};

export function TaskCard({
  task,
  onToggleTask,
  onToggleSubtask,
  onAddQuickSubtask,
  onEdit,
  onDelete,
}: TaskCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [newSubTitle, setNewSubTitle] = useState('');

  const overdue = isTaskOverdue(task.date, task.dueTime, task.completed);
  const cat = CATEGORY_META[task.category];
  const doneSubs = task.subtasks.filter((s) => s.done).length;
  const totalSubs = task.subtasks.length;

  const handleQuickSub = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newSubTitle.trim();
    if (!trimmed) return;
    onAddQuickSubtask(task.id, trimmed);
    setNewSubTitle('');
  };

  return (
    <div
      className="paper-card-sm"
      style={{
        padding: '14px 16px',
        opacity: task.completed ? 0.78 : 1,
        borderColor: overdue ? 'var(--peach-edge)' : 'rgba(30, 43, 51, 0.08)',
        background: overdue ? '#FFF8F6' : 'var(--card)',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, flex: 1, minWidth: 0 }}>
            <button
              type="button"
              aria-label={task.completed ? 'Đánh dấu chưa xong' : 'Đánh dấu hoàn thành'}
              className={`paper-check ${task.completed ? 'checked' : ''}`}
              onClick={() => onToggleTask(task.id)}
              style={{ marginTop: 1 }}
            >
              {task.completed && <Check size={15} strokeWidth={3} />}
            </button>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
              <span className={`tag-pill ${cat.tagClass}`}>{cat.label}</span>

              {overdue && (
                <span className="tag-pill tag-peach">
                  <AlertTriangle size={12} /> Trễ hạn
                </span>
              )}

              {task.priority === 'high' && !task.completed && !overdue && (
                <span className="tag-pill tag-peach">Ưu tiên cao</span>
              )}

              {totalSubs > 0 && (
                <span className={`tag-pill ${doneSubs === totalSubs ? 'tag-teal' : 'tag-paper'}`}>
                  Việc nhỏ {doneSubs}/{totalSubs}
                </span>
              )}

              {task.repeatRule !== 'none' && (
                <span className="tag-pill tag-paper">
                  <Repeat size={11} /> {REPEAT_LABELS[task.repeatRule]}
                </span>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onEdit(task)}
              title="Sửa công việc"
              style={{ width: 32, height: 32, padding: 0 }}
            >
              <Edit3 size={14} />
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onDelete(task.id)}
              title="Xóa công việc"
              style={{ width: 32, height: 32, padding: 0, color: 'var(--peach-ink)' }}
            >
              <Trash2 size={14} />
            </button>
            <button
              type="button"
              className="chevron-circle"
              aria-label="Mở chi tiết & chia việc nhỏ"
              onClick={() => setExpanded((v) => !v)}
              style={{
                cursor: 'pointer',
                transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            >
              <ChevronDown size={16} />
            </button>
          </div>
        </div>

        <div style={{ paddingLeft: 34 }}>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.08rem',
              color: 'var(--ink)',
              textDecoration: task.completed ? 'line-through' : 'none',
              wordBreak: 'break-word',
            }}
          >
            {task.title}
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 12,
              marginTop: 4,
              fontSize: '0.86rem',
              color: overdue ? 'var(--peach-ink)' : 'var(--muted)',
              fontWeight: 600,
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Calendar size={14} /> {getWeekdayName(task.date, true)} · {formatShortDate(task.date)}
            </span>
            {task.dueTime && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Clock size={14} /> Hạn {task.dueTime}
              </span>
            )}
          </div>
        </div>
      </div>

      {expanded && (
        <div
          style={{
            marginTop: 12,
            paddingTop: 12,
            borderTop: '1.5px dashed rgba(90, 59, 40, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          {task.notes && (
            <div
              className="paper-recessed"
              style={{ padding: '10px 12px', fontSize: '0.92rem', whiteSpace: 'pre-wrap' }}
            >
              {task.notes}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--muted)' }}>
              Phân chia công việc nhỏ ({doneSubs}/{totalSubs}):
            </div>

            {task.subtasks.map((sub) => (
              <label
                key={sub.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  cursor: 'pointer',
                  padding: '6px 8px',
                  borderRadius: 10,
                  background: sub.done ? 'rgba(52, 179, 166, 0.1)' : 'rgba(255, 255, 255, 0.5)',
                }}
              >
                <button
                  type="button"
                  className={`paper-check ${sub.done ? 'checked' : ''}`}
                  style={{ width: 20, height: 20, minWidth: 20, borderRadius: 6 }}
                  onClick={() => onToggleSubtask(task.id, sub.id)}
                >
                  {sub.done && <Check size={12} strokeWidth={3} />}
                </button>
                <span
                  style={{
                    fontSize: '0.92rem',
                    textDecoration: sub.done ? 'line-through' : 'none',
                    color: sub.done ? 'var(--muted)' : 'var(--ink)',
                  }}
                >
                  {sub.title}
                </span>
              </label>
            ))}

            <form onSubmit={handleQuickSub} style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <input
                type="text"
                className="paper-input"
                placeholder="Thêm bước nhỏ (VD: Đọc đề, làm slide...)"
                value={newSubTitle}
                onChange={(e) => setNewSubTitle(e.target.value)}
                style={{ padding: '7px 12px', fontSize: '0.88rem' }}
              />
              <button type="submit" className="btn btn-secondary btn-sm">
                <Plus size={15} /> Thêm
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
