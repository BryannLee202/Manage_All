import { useState } from 'react';
import { Save } from 'lucide-react';
import { AppDataState, AppSettings } from '../types/app';
import { getTodayKey, isTaskOverdue } from '../utils/date';

interface StatsViewProps {
  data: AppDataState;
  onUpdateSettings: (settings: AppSettings) => void;
}

export function StatsView({
  data,
  onUpdateSettings,
}: StatsViewProps) {
  const [userName, setUserName] = useState(data.settings.userName);
  const [hourlyRate, setHourlyRate] = useState(String(data.settings.defaultHourlyRate));
  const [targetHours, setTargetHours] = useState(String(data.settings.monthlyTargetHours));
  const [savedNotice, setSavedNotice] = useState(false);

  const todayKey = getTodayKey();
  const monthPrefix = todayKey.slice(0, 7);

  const totalTasks = data.tasks.length;
  const completedTasks = data.tasks.filter((t) => t.completed).length;
  const overdueTasks = data.tasks.filter((t) => isTaskOverdue(t.date, t.dueTime, t.completed)).length;
  const completionPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const monthHours = data.shifts
    .filter((s) => s.date.startsWith(monthPrefix))
    .reduce((sum, s) => sum + s.hours, 0);
  const target = Math.max(1, data.settings.monthlyTargetHours || 100);
  const targetPct = Math.min(100, Math.round((monthHours / target) * 100));

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings({
      ...data.settings,
      userName: userName.trim() || 'Bạn',
      defaultHourlyRate: Math.max(0, Number(hourlyRate) || 0),
      monthlyTargetHours: Math.max(1, Number(targetHours) || 100),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Progress Overview */}
      <div className="grid-2">
        <div className="paper-card" style={{ padding: '18px 20px' }}>
          <span className="tag-pill tag-teal" style={{ marginBottom: 8 }}>Hiệu suất công việc</span>
          <h2 style={{ fontSize: '1.5rem', marginBottom: 6 }}>
            {completedTasks}/{totalTasks} việc đã xong ({completionPct}%)
          </h2>
          <p style={{ margin: '0 0 12px', fontSize: '0.9rem', color: 'var(--muted)' }}>
            Hiện có <strong>{overdueTasks}</strong> việc quá hạn cần ưu tiên xử lý.
          </p>
          <div
            style={{
              height: 14,
              borderRadius: 999,
              background: 'var(--paper-lo)',
              border: '1.5px solid var(--ink-soft)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${completionPct}%`,
                height: '100%',
                background: 'var(--primary)',
                transition: 'width 0.3s ease',
              }}
            />
          </div>
        </div>

        <div className="paper-card" style={{ padding: '18px 20px' }}>
          <span className="tag-pill tag-honey" style={{ marginBottom: 8 }}>Mục tiêu giờ làm tháng này</span>
          <h2 style={{ fontSize: '1.5rem', marginBottom: 6 }}>
            {monthHours} / {target} giờ ({targetPct}%)
          </h2>
          <p style={{ margin: '0 0 12px', fontSize: '0.9rem', color: 'var(--muted)' }}>
            Tự động tổng hợp từ tất cả các ngày bạn đã ấn chọn.
          </p>
          <div
            style={{
              height: 14,
              borderRadius: 999,
              background: 'var(--paper-lo)',
              border: '1.5px solid var(--ink-soft)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${targetPct}%`,
                height: '100%',
                background: 'var(--honey-edge)',
                transition: 'width 0.3s ease',
              }}
            />
          </div>
        </div>
      </div>

      {/* User Settings */}
      <section className="paper-card" style={{ padding: '20px 22px' }}>
        <h2 style={{ fontSize: '1.28rem', marginBottom: 14 }}>Cài đặt cá nhân & Mức lương</h2>
        <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="grid-3">
            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
                Tên hiển thị
              </label>
              <input
                type="text"
                className="paper-input"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
                Đơn giá giờ mặc định (VNĐ/h)
              </label>
              <input
                type="number"
                min="0"
                step="1000"
                className="paper-input"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(e.target.value)}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
                Mục tiêu giờ làm / tháng
              </label>
              <input
                type="number"
                min="1"
                className="paper-input"
                value={targetHours}
                onChange={(e) => setTargetHours(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button type="submit" className="btn btn-primary">
              <Save size={16} /> Lưu cài đặt
            </button>
            {savedNotice && (
              <span className="tag-pill tag-teal">Đã lưu!</span>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
