export type TaskCategory = 'study' | 'work' | 'personal' | 'urgent';
export type TaskPriority = 'high' | 'medium' | 'low';
export type RepeatRule = 'none' | 'daily' | 'weekdays' | 'weekly';

export interface SubtaskItem {
  id: string;
  title: string;
  done: boolean;
}

export interface TaskItem {
  id: string;
  title: string;
  notes: string;
  date: string; // YYYY-MM-DD
  dueTime?: string; // HH:mm
  category: TaskCategory;
  priority: TaskPriority;
  completed: boolean;
  completedAt?: string;
  subtasks: SubtaskItem[];
  repeatRule: RepeatRule;
  reminderMinutesBefore?: number;
  createdAt: string;
}

export interface WorkShift {
  id: string;
  date: string; // YYYY-MM-DD
  shiftName: string;
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  hours: number;
  hourlyRate?: number;
  note: string;
}

export interface ShiftPreset {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  hours: number;
}

export interface AppSettings {
  userName: string;
  defaultHourlyRate: number;
  defaultPresetId: string;
  notificationsEnabled: boolean;
  monthlyTargetHours: number;
}

export type MainTab = 'today' | 'calendar' | 'tasks' | 'work' | 'stats';
export type CalendarGranularity = 'week' | 'month' | 'year';

export interface AppDataState {
  tasks: TaskItem[];
  shifts: WorkShift[];
  presets: ShiftPreset[];
  settings: AppSettings;
}
