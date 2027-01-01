import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { TaskCategory, TaskItem } from '../types/app';
import { getTodayKey, isTaskOverdue } from '../utils/date';
import { TaskCard } from './TaskCard';

interface TasksViewProps {
  tasks: TaskItem[];
  onOpenNewTask: (dateKey?: string) => void;
  onToggleTask: (id: string) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
  onAddQuickSubtask: (taskId: string, title: string) => void;
  onEditTask: (task: TaskItem) => void;
  onDeleteTask: (id: string) => void;
}

type StatusFilter = 'pending' | 'overdue' | 'completed' | 'all';

export function TasksView({
  tasks,
  onOpenNewTask,
  onToggleTask,
  onToggleSubtask,
  onAddQuickSubtask,
  onEditTask,
  onDeleteTask,
}: TasksViewProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | TaskCategory>('all');
  const [status, setStatus] = useState<StatusFilter>('pending');

  const filtered = tasks
    .filter((t) => {
      if (category !== 'all' && t.category !== category) return false;
      if (status === 'pending' && t.completed) return false;
      if (status === 'completed' && !t.completed) return false;
      if (status === 'overdue' && !isTaskOverdue(t.date, t.dueTime, t.completed)) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const matchTitle = t.title.toLowerCase().includes(q);
        const matchNotes = t.notes.toLowerCase().includes(q);
        if (!matchTitle && !matchNotes) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      return `${a.date} ${a.dueTime || '23:59'}`.localeCompare(`${b.date} ${b.dueTime || '23:59'}`);
    });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="paper-card" style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <h1 style={{ fontSize: '1.45rem' }}>Tất cả công việc & Ghi chú</h1>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenNewTask(getTodayKey())}>
            <Plus size={16} /> Thêm việc mới
          </button>
        </div>

        <div style={{ position: 'relative' }}>
          <Search
            size={17}
            style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }}
          />
          <input
            type="text"
            className="paper-input"
            style={{ paddingLeft: 38 }}
            placeholder="Tìm theo tên công việc hoặc ghi chú..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between' }}>
          <div className="pill-switch">
            {(
              [
                ['pending', 'Chưa xong'],
                ['overdue', 'Quá hạn'],
                ['completed', 'Đã xong'],
                ['all', 'Tất cả'],
              ] as [StatusFilter, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`pill-switch-item ${status === key ? 'active' : ''}`}
                onClick={() => setStatus(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <select
            className="paper-select"
            style={{ width: 'auto', padding: '6px 14px' }}
            value={category}
            onChange={(e) => setCategory(e.target.value as 'all' | TaskCategory)}
          >
            <option value="all">Mọi phân loại</option>
            <option value="study">Học tập / Nộp bài</option>
            <option value="work">Đi làm</option>
            <option value="personal">Cá nhân</option>
            <option value="urgent">Gấp / Quan trọng</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="paper-card" style={{ padding: '28px 20px', textAlign: 'center', color: 'var(--muted)' }}>
          Không có công việc nào khớp bộ lọc hiện tại.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map((task) => (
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
    </div>
  );
}
