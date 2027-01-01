import { useEffect, useState } from 'react';
import {
  BarChart3,
  Briefcase,
  CalendarDays,
  CheckSquare,
  Home,
  Plus,
  Sun,
} from 'lucide-react';
import { CalendarView } from './components/CalendarView';
import { TichTacMascot } from './components/LandingMascot';
import { LandingPage } from './components/LandingPage';
import { ShiftModal } from './components/ShiftModal';
import { StatsView } from './components/StatsView';
import { TaskModal } from './components/TaskModal';
import { TasksView } from './components/TasksView';
import { TodayView } from './components/TodayView';
import { WorkView } from './components/WorkView';
import {
  AppDataState,
  AppSettings,
  MainTab,
  ShiftPreset,
  TaskItem,
  WorkShift,
} from './types/app';
import { addDays, formatShortDate, getTodayKey, isTaskOverdue } from './utils/date';
import { createSampleData, generateId, loadAppData, saveAppData } from './utils/storage';

type ViewMode = 'landing' | 'app';

function getInitialModeFromHash(): ViewMode {
  return window.location.hash.startsWith('#app') ? 'app' : 'landing';
}

export function App() {
  const [data, setData] = useState<AppDataState>(() => loadAppData());
  const [viewMode, setViewMode] = useState<ViewMode>(() => getInitialModeFromHash());
  const [activeTab, setActiveTab] = useState<MainTab>('today');
  const [toast, setToast] = useState<string | null>(null);

  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<TaskItem | null>(null);
  const [taskDefaultDate, setTaskDefaultDate] = useState<string>(getTodayKey());

  const [shiftModalOpen, setShiftModalOpen] = useState(false);
  const [editingShift, setEditingShift] = useState<WorkShift | null>(null);
  const [shiftDefaultDate, setShiftDefaultDate] = useState<string>(getTodayKey());

  useEffect(() => {
    saveAppData(data);
  }, [data]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash.startsWith('#app')) {
        setViewMode('app');
      } else if (window.location.hash === '' || window.location.hash === '#landing') {
        setViewMode('landing');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const enterApp = (initialTab: MainTab = 'today') => {
    setActiveTab(initialTab);
    setViewMode('app');
    if (!window.location.hash.startsWith('#app')) {
      window.history.pushState(null, '', '#app');
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const returnToLanding = () => {
    setViewMode('landing');
    window.history.pushState(null, '', window.location.pathname);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  // Reminder checker for upcoming tasks
  useEffect(() => {
    if (!data.settings.notificationsEnabled || typeof Notification === 'undefined') return;
    const notifiedIds = new Set<string>();

    const checkReminders = () => {
      if (Notification.permission !== 'granted') return;
      const now = new Date();
      const todayKey = getTodayKey();

      data.tasks.forEach((task) => {
        if (task.completed || task.date !== todayKey || !task.dueTime || !task.reminderMinutesBefore) return;
        if (notifiedIds.has(task.id)) return;

        const [hh, mm] = task.dueTime.split(':').map(Number);
        const due = new Date(now);
        due.setHours(hh || 23, mm || 59, 0, 0);
        const diffMins = (due.getTime() - now.getTime()) / 60000;

        if (diffMins > 0 && diffMins <= task.reminderMinutesBefore) {
          notifiedIds.add(task.id);
          new Notification(`Sắp đến hạn: ${task.title}`, {
            body: `Hạn chót ${task.dueTime} hôm nay. Đừng quên nộp/hoàn thành nhé!`,
          });
        }
      });
    };

    checkReminders();
    const timer = setInterval(checkReminders, 60000);
    return () => clearInterval(timer);
  }, [data.tasks, data.settings.notificationsEnabled]);

  const handleEnableNotifications = async () => {
    if (typeof Notification === 'undefined') {
      showToast('Trình duyệt này chưa hỗ trợ thông báo đẩy.');
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      setData((prev) => ({
        ...prev,
        settings: { ...prev.settings, notificationsEnabled: true },
      }));
      showToast('Đã bật thông báo nhắc hạn công việc!');
    } else {
      showToast('Bạn chưa cấp quyền thông báo trên trình duyệt.');
    }
  };

  // Task handlers
  const handleSaveTask = (task: TaskItem) => {
    setData((prev) => {
      const exists = prev.tasks.some((t) => t.id === task.id);
      return {
        ...prev,
        tasks: exists ? prev.tasks.map((t) => (t.id === task.id ? task : t)) : [task, ...prev.tasks],
      };
    });
    setTaskModalOpen(false);
    setEditingTask(null);
    showToast('Đã lưu công việc.');
  };

  const handleToggleTask = (id: string) => {
    setData((prev) => {
      const target = prev.tasks.find((t) => t.id === id);
      if (!target) return prev;
      const nextCompleted = !target.completed;
      const updatedTasks = prev.tasks.map((t) =>
        t.id === id
          ? { ...t, completed: nextCompleted, completedAt: nextCompleted ? new Date().toISOString() : undefined }
          : t
      );

      if (nextCompleted && target.repeatRule !== 'none') {
        let nextDate = addDays(target.date, 1);
        if (target.repeatRule === 'weekly') {
          nextDate = addDays(target.date, 7);
        } else if (target.repeatRule === 'weekdays') {
          let d = addDays(target.date, 1);
          const dayNum = new Date(`${d}T00:00:00`).getDay();
          if (dayNum === 6) d = addDays(d, 2);
          if (dayNum === 0) d = addDays(d, 1);
          nextDate = d;
        }
        const alreadySpawned = prev.tasks.some(
          (t) => t.title === target.title && t.date === nextDate && !t.completed
        );
        if (!alreadySpawned) {
          updatedTasks.unshift({
            ...target,
            id: generateId('task'),
            date: nextDate,
            completed: false,
            completedAt: undefined,
            subtasks: target.subtasks.map((s) => ({ ...s, id: generateId('sub'), done: false })),
            createdAt: new Date().toISOString(),
          });
        }
      }

      return { ...prev, tasks: updatedTasks };
    });
  };

  const handleToggleSubtask = (taskId: string, subtaskId: string) => {
    setData((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === taskId
          ? {
              ...t,
              subtasks: t.subtasks.map((s) => (s.id === subtaskId ? { ...s, done: !s.done } : s)),
            }
          : t
      ),
    }));
  };

  const handleAddQuickSubtask = (taskId: string, title: string) => {
    setData((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === taskId
          ? { ...t, subtasks: [...t.subtasks, { id: generateId('sub'), title, done: false }] }
          : t
      ),
    }));
  };

  const handleDeleteTask = (id: string) => {
    setData((prev) => ({ ...prev, tasks: prev.tasks.filter((t) => t.id !== id) }));
    showToast('Đã xóa công việc.');
  };

  // Shift handlers
  const handleQuickAddShift = (dateKey: string, preset: ShiftPreset) => {
    const newShift: WorkShift = {
      id: generateId('shift'),
      date: dateKey,
      shiftName: preset.name,
      startTime: preset.startTime,
      endTime: preset.endTime,
      hours: preset.hours,
      note: '',
    };
    setData((prev) => ({ ...prev, shifts: [newShift, ...prev.shifts] }));
    showToast(`Đã thêm ${preset.name} (${preset.hours}h) vào ${formatShortDate(dateKey)}`);
  };

  const handleSaveShift = (shift: WorkShift) => {
    setData((prev) => {
      const exists = prev.shifts.some((s) => s.id === shift.id);
      return {
        ...prev,
        shifts: exists ? prev.shifts.map((s) => (s.id === shift.id ? shift : s)) : [shift, ...prev.shifts],
      };
    });
    setShiftModalOpen(false);
    setEditingShift(null);
    showToast('Đã lưu ca làm việc.');
  };

  const handleDeleteShift = (id: string) => {
    setData((prev) => ({ ...prev, shifts: prev.shifts.filter((s) => s.id !== id) }));
    showToast('Đã xóa ca làm.');
  };

  const openNewTask = (dateKey?: string) => {
    setEditingTask(null);
    setTaskDefaultDate(dateKey || getTodayKey());
    setTaskModalOpen(true);
  };

  const openEditTask = (task: TaskItem) => {
    setEditingTask(task);
    setTaskModalOpen(true);
  };

  const openNewShift = (dateKey?: string) => {
    setEditingShift(null);
    setShiftDefaultDate(dateKey || getTodayKey());
    setShiftModalOpen(true);
  };

  const openEditShift = (shift: WorkShift) => {
    setEditingShift(shift);
    setShiftModalOpen(true);
  };

  const handleUpdateSettings = (settings: AppSettings) => {
    setData((prev) => ({ ...prev, settings }));
  };

  const handleImportData = (imported: AppDataState) => {
    setData(imported);
    showToast('Đã khôi phục dữ liệu từ file sao lưu!');
  };

  const handleResetSample = () => {
    const fresh = createSampleData();
    setData(fresh);
    showToast('Đã khôi phục dữ liệu mẫu.');
  };

  if (viewMode === 'landing') {
    return <LandingPage onEnterApp={enterApp} />;
  }

  const urgentCount = data.tasks.filter(
    (t) => !t.completed && (t.date === getTodayKey() || isTaskOverdue(t.date, t.dueTime, t.completed))
  ).length;

  const navItems: { id: MainTab; label: string; icon: typeof Sun; badge?: number }[] = [
    { id: 'today', label: 'Hôm nay', icon: Sun, badge: urgentCount > 0 ? urgentCount : undefined },
    { id: 'calendar', label: 'Lịch', icon: CalendarDays },
    { id: 'tasks', label: 'Công việc', icon: CheckSquare },
    { id: 'work', label: 'Chấm công', icon: Briefcase },
    { id: 'stats', label: 'Thống kê', icon: BarChart3 },
  ];

  return (
    <div>
      {/* Sticky Frosted Header */}
      <header className="app-header">
        <div className="app-header-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <a
              href="/"
              className="brand-mark"
              title="Về trang giới thiệu"
              onClick={(e) => {
                e.preventDefault();
                returnToLanding();
              }}
            >
              <TichTacMascot size={36} />
              <span>ManageAll</span>
            </a>

            <button
              type="button"
              className="btn btn-secondary btn-sm hide-xs"
              style={{ height: 32, padding: '0 12px', fontSize: '0.82rem' }}
              onClick={returnToLanding}
            >
              <Home size={14} /> Giới thiệu
            </button>
          </div>

          <nav className="desktop-nav pill-switch" aria-label="Điều hướng chính">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`pill-switch-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                {item.label}
                {item.badge ? ` (${item.badge})` : ''}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => openNewTask(getTodayKey())}
          >
            <Plus size={16} /> <span className="hide-xs">Thêm việc</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        {activeTab === 'today' && (
          <TodayView
            userName={data.settings.userName}
            tasks={data.tasks}
            shifts={data.shifts}
            presets={data.presets}
            notificationsEnabled={data.settings.notificationsEnabled}
            onEnableNotifications={handleEnableNotifications}
            onQuickAddShift={handleQuickAddShift}
            onOpenNewTask={openNewTask}
            onOpenNewShift={openNewShift}
            onToggleTask={handleToggleTask}
            onToggleSubtask={handleToggleSubtask}
            onAddQuickSubtask={handleAddQuickSubtask}
            onEditTask={openEditTask}
            onDeleteTask={handleDeleteTask}
          />
        )}

        {activeTab === 'calendar' && (
          <CalendarView
            tasks={data.tasks}
            shifts={data.shifts}
            presets={data.presets}
            onQuickAddShift={handleQuickAddShift}
            onDeleteShift={handleDeleteShift}
            onOpenNewTask={openNewTask}
            onOpenNewShift={openNewShift}
            onToggleTask={handleToggleTask}
            onToggleSubtask={handleToggleSubtask}
            onAddQuickSubtask={handleAddQuickSubtask}
            onEditTask={openEditTask}
            onDeleteTask={handleDeleteTask}
          />
        )}

        {activeTab === 'tasks' && (
          <TasksView
            tasks={data.tasks}
            onOpenNewTask={openNewTask}
            onToggleTask={handleToggleTask}
            onToggleSubtask={handleToggleSubtask}
            onAddQuickSubtask={handleAddQuickSubtask}
            onEditTask={openEditTask}
            onDeleteTask={handleDeleteTask}
          />
        )}

        {activeTab === 'work' && (
          <WorkView
            shifts={data.shifts}
            presets={data.presets}
            defaultHourlyRate={data.settings.defaultHourlyRate}
            onQuickAddShift={handleQuickAddShift}
            onOpenNewShift={openNewShift}
            onEditShift={openEditShift}
            onDeleteShift={handleDeleteShift}
          />
        )}

        {activeTab === 'stats' && (
          <StatsView
            data={data}
            onUpdateSettings={handleUpdateSettings}
            onImportData={handleImportData}
            onResetSample={handleResetSample}
          />
        )}
      </main>

      {/* Mobile Bottom Dock */}
      <nav className="mobile-dock" aria-label="Thanh điều hướng di động">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              className={`mobile-dock-btn ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={20} />
              <span>{item.label}</span>
              {item.badge && <span className="dock-badge">{item.badge}</span>}
            </button>
          );
        })}
      </nav>

      {/* Toast Notification */}
      {toast && (
        <div
          className="paper-card-sm"
          style={{
            position: 'fixed',
            bottom: 84,
            right: 20,
            zIndex: 90,
            padding: '10px 16px',
            background: 'var(--ink)',
            color: '#fff',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '0.92rem',
          }}
        >
          {toast}
        </div>
      )}

      {/* Modals */}
      {taskModalOpen && (
        <TaskModal
          initialTask={editingTask}
          defaultDate={taskDefaultDate}
          onSave={handleSaveTask}
          onClose={() => {
            setTaskModalOpen(false);
            setEditingTask(null);
          }}
        />
      )}

      {shiftModalOpen && (
        <ShiftModal
          initialShift={editingShift}
          defaultDate={shiftDefaultDate}
          presets={data.presets}
          defaultHourlyRate={data.settings.defaultHourlyRate}
          onSave={handleSaveShift}
          onClose={() => {
            setShiftModalOpen(false);
            setEditingShift(null);
          }}
        />
      )}
    </div>
  );
}

export default App;
