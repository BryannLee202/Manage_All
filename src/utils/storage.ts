import { AppDataState, ShiftPreset, TaskItem, WorkShift } from '../types/app';
import { addDays, getTodayKey } from './date';

const STORAGE_KEY = 'manage_all_paper_v1';

export const DEFAULT_PRESETS: ShiftPreset[] = [
  { id: 'morning', name: 'Ca sáng', startTime: '08:00', endTime: '12:00', hours: 4 },
  { id: 'afternoon', name: 'Ca chiều', startTime: '13:30', endTime: '17:30', hours: 4 },
  { id: 'evening', name: 'Ca tối', startTime: '18:00', endTime: '22:00', hours: 4 },
  { id: 'fulltime', name: 'Full-time', startTime: '08:00', endTime: '17:00', hours: 8 },
];

export function createSampleData(): AppDataState {
  const today = getTodayKey();
  const yesterday = addDays(today, -1);
  const tomorrow = addDays(today, 1);
  const inTwoDays = addDays(today, 2);

  const sampleTasks: TaskItem[] = [
    {
      id: 't-sample-1',
      title: 'Nộp bài tập lớn môn Thiết kế mạng',
      notes: 'Kiểm tra lại bảng chia IP VLSM, file .pkt và xuất báo cáo PDF trước giờ chốt.',
      date: today,
      dueTime: '23:59',
      category: 'study',
      priority: 'high',
      completed: false,
      subtasks: [
        { id: 'st-1', title: 'Kiểm tra cấu hình OSPF & NAT', done: true },
        { id: 'st-2', title: 'Chụp màn hình ping thông toàn mạng', done: false },
        { id: 'st-3', title: 'Nộp lên LMS trước 23:59', done: false },
      ],
      repeatRule: 'none',
      reminderMinutesBefore: 60,
      createdAt: new Date().toISOString(),
    },
    {
      id: 't-sample-2',
      title: 'Ôn tập & ghi chú bài giảng buổi tối',
      notes: 'Tóm tắt lại các ý chính trong 20 phút, đánh dấu phần chưa hiểu.',
      date: today,
      dueTime: '20:30',
      category: 'study',
      priority: 'medium',
      completed: false,
      subtasks: [
        { id: 'st-4', title: 'Đọc lại slide chương 4', done: true },
        { id: 'st-5', title: 'Làm 5 câu trắc nghiệm nhanh', done: false },
      ],
      repeatRule: 'daily',
      reminderMinutesBefore: 30,
      createdAt: new Date().toISOString(),
    },
    {
      id: 't-sample-3',
      title: 'Báo cáo tiến độ tuần (nhớ không để trễ!)',
      notes: 'Gửi tin nhắn tổng hợp đầu việc đã làm cho nhóm.',
      date: yesterday,
      dueTime: '18:00',
      category: 'work',
      priority: 'high',
      completed: false,
      subtasks: [],
      repeatRule: 'weekly',
      createdAt: new Date().toISOString(),
    },
    {
      id: 't-sample-4',
      title: 'Chuẩn bị tài liệu thuyết trình nhóm',
      notes: 'Phân chia slide cho các thành viên và chốt kịch bản nói.',
      date: tomorrow,
      dueTime: '14:00',
      category: 'study',
      priority: 'medium',
      completed: false,
      subtasks: [
        { id: 'st-6', title: 'Tạo khung 8 slide chính', done: false },
      ],
      repeatRule: 'none',
      createdAt: new Date().toISOString(),
    },
    {
      id: 't-sample-5',
      title: 'Dọn bàn học & chuẩn bị đồ đi làm',
      notes: 'Sạc laptop, bình nước, thẻ nhân viên.',
      date: inTwoDays,
      dueTime: '21:00',
      category: 'personal',
      priority: 'low',
      completed: true,
      completedAt: new Date().toISOString(),
      subtasks: [],
      repeatRule: 'none',
      createdAt: new Date().toISOString(),
    },
  ];

  const sampleShifts: WorkShift[] = [
    {
      id: 's-sample-1',
      date: addDays(today, -3),
      shiftName: 'Ca chiều',
      startTime: '13:30',
      endTime: '17:30',
      hours: 4,
      note: 'Làm đúng giờ',
    },
    {
      id: 's-sample-2',
      date: addDays(today, -1),
      shiftName: 'Full-time',
      startTime: '08:00',
      endTime: '17:00',
      hours: 8,
      note: 'Trực quầy + kiểm kê',
    },
    {
      id: 's-sample-3',
      date: today,
      shiftName: 'Ca sáng',
      startTime: '08:00',
      endTime: '12:00',
      hours: 4,
      note: 'Ca sáng cuối tuần',
    },
  ];

  return {
    tasks: sampleTasks,
    shifts: sampleShifts,
    presets: DEFAULT_PRESETS,
    settings: {
      userName: 'Lê Minh Tài',
      defaultHourlyRate: 30000,
      defaultPresetId: 'morning',
      notificationsEnabled: false,
      monthlyTargetHours: 100,
    },
  };
}

export function loadAppData(): AppDataState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = createSampleData();
      saveAppData(initial);
      return initial;
    }
    const parsed = JSON.parse(raw) as Partial<AppDataState>;
    return {
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
      shifts: Array.isArray(parsed.shifts) ? parsed.shifts : [],
      presets: Array.isArray(parsed.presets) && parsed.presets.length > 0 ? parsed.presets : DEFAULT_PRESETS,
      settings: {
        userName: parsed.settings?.userName || 'Bạn',
        defaultHourlyRate: typeof parsed.settings?.defaultHourlyRate === 'number' ? parsed.settings.defaultHourlyRate : 30000,
        defaultPresetId: parsed.settings?.defaultPresetId || 'morning',
        notificationsEnabled: Boolean(parsed.settings?.notificationsEnabled),
        monthlyTargetHours: typeof parsed.settings?.monthlyTargetHours === 'number' ? parsed.settings.monthlyTargetHours : 100,
      },
    };
  } catch {
    return createSampleData();
  }
}

export function saveAppData(data: AppDataState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}

export function generateId(prefix = 'id'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
