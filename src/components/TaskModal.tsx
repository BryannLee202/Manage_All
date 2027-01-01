import { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { RepeatRule, SubtaskItem, TaskCategory, TaskItem, TaskPriority } from '../types/app';
import { getTodayKey } from '../utils/date';
import { generateId } from '../utils/storage';

interface TaskModalProps {
  initialTask?: TaskItem | null;
  defaultDate?: string;
  onSave: (task: TaskItem) => void;
  onClose: () => void;
}

export function TaskModal({ initialTask, defaultDate, onSave, onClose }: TaskModalProps) {
  const [title, setTitle] = useState(initialTask?.title || '');
  const [notes, setNotes] = useState(initialTask?.notes || '');
  const [date, setDate] = useState(initialTask?.date || defaultDate || getTodayKey());
  const [dueTime, setDueTime] = useState(initialTask?.dueTime || '23:59');
  const [category, setCategory] = useState<TaskCategory>(initialTask?.category || 'study');
  const [priority, setPriority] = useState<TaskPriority>(initialTask?.priority || 'medium');
  const [repeatRule, setRepeatRule] = useState<RepeatRule>(initialTask?.repeatRule || 'none');
  const [reminderMinutesBefore, setReminderMinutesBefore] = useState<number>(
    initialTask?.reminderMinutesBefore ?? 60
  );
  const [subtasks, setSubtasks] = useState<SubtaskItem[]>(initialTask?.subtasks || []);
  const [subInput, setSubInput] = useState('');

  const addSubtask = () => {
    const t = subInput.trim();
    if (!t) return;
    setSubtasks((prev) => [...prev, { id: generateId('sub'), title: t, done: false }]);
    setSubInput('');
  };

  const removeSubtask = (id: string) => {
    setSubtasks((prev) => prev.filter((s) => s.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const saved: TaskItem = {
      id: initialTask?.id || generateId('task'),
      title: title.trim(),
      notes: notes.trim(),
      date,
      dueTime: dueTime || undefined,
      category,
      priority,
      completed: initialTask?.completed ?? false,
      completedAt: initialTask?.completedAt,
      subtasks,
      repeatRule,
      reminderMinutesBefore,
      createdAt: initialTask?.createdAt || new Date().toISOString(),
    };
    onSave(saved);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="paper-card modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h2 style={{ fontSize: '1.35rem' }}>
            {initialTask ? 'Chỉnh sửa công việc' : 'Thêm công việc mới'}
          </h2>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ width: 36, padding: 0 }}
            onClick={onClose}
            aria-label="Đóng"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
              Tên công việc / Bài tập *
            </label>
            <input
              type="text"
              required
              className="paper-input"
              placeholder="VD: Nộp bài tập Thiết kế mạng, Soạn slide..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="grid-2">
            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
                Ngày thực hiện / Hạn nộp
              </label>
              <input
                type="date"
                required
                className="paper-input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
                Giờ chốt hạn
              </label>
              <input
                type="time"
                className="paper-input"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
              />
            </div>
          </div>

          <div className="grid-2">
            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
                Phân loại
              </label>
              <select
                className="paper-select"
                value={category}
                onChange={(e) => setCategory(e.target.value as TaskCategory)}
              >
                <option value="study">Học tập / Nộp bài</option>
                <option value="work">Đi làm</option>
                <option value="personal">Cá nhân</option>
                <option value="urgent">Gấp / Quan trọng</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
                Mức độ ưu tiên
              </label>
              <select
                className="paper-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
              >
                <option value="high">Cao (Không được quên)</option>
                <option value="medium">Trung bình</option>
                <option value="low">Thấp</option>
              </select>
            </div>
          </div>

          <div className="grid-2">
            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
                Lặp lại định kỳ
              </label>
              <select
                className="paper-select"
                value={repeatRule}
                onChange={(e) => setRepeatRule(e.target.value as RepeatRule)}
              >
                <option value="none">Không lặp</option>
                <option value="daily">Hằng ngày</option>
                <option value="weekdays">Thứ 2 – Thứ 6</option>
                <option value="weekly">Hằng tuần (đúng thứ này)</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
                Nhắc trước hạn
              </label>
              <select
                className="paper-select"
                value={reminderMinutesBefore}
                onChange={(e) => setReminderMinutesBefore(Number(e.target.value))}
              >
                <option value={15}>15 phút trước</option>
                <option value={30}>30 phút trước</option>
                <option value={60}>1 tiếng trước</option>
                <option value={180}>3 tiếng trước</option>
                <option value={1440}>1 ngày trước</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
              Ghi chú chi tiết
            </label>
            <textarea
              rows={3}
              className="paper-textarea"
              placeholder="Ghi rõ yêu cầu, link nộp bài, tài liệu cần mang theo..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
              Chia nhỏ đầu việc (Checklist)
            </label>
            <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <input
                type="text"
                className="paper-input"
                placeholder="VD: Bước 1 - Đọc yêu cầu đề..."
                value={subInput}
                onChange={(e) => setSubInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addSubtask();
                  }
                }}
              />
              <button type="button" className="btn btn-secondary" onClick={addSubtask}>
                <Plus size={16} /> Thêm
              </button>
            </div>

            {subtasks.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {subtasks.map((s, idx) => (
                  <div
                    key={s.id}
                    className="paper-recessed"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '6px 12px',
                      fontSize: '0.9rem',
                    }}
                  >
                    <span>
                      {idx + 1}. {s.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeSubtask(s.id)}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                        color: 'var(--peach-ink)',
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Hủy
            </button>
            <button type="submit" className="btn btn-primary">
              {initialTask ? 'Lưu thay đổi' : 'Lưu công việc'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
