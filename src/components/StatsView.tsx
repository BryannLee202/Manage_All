import { useRef, useState } from 'react';
import { Download, RotateCcw, Save, Upload } from 'lucide-react';
import { AppDataState, AppSettings } from '../types/app';
import { getTodayKey, isTaskOverdue } from '../utils/date';

interface StatsViewProps {
  data: AppDataState;
  onUpdateSettings: (settings: AppSettings) => void;
  onImportData: (imported: AppDataState) => void;
  onResetSample: () => void;
}

export function StatsView({
  data,
  onUpdateSettings,
  onImportData,
  onResetSample,
}: StatsViewProps) {
  const [userName, setUserName] = useState(data.settings.userName);
  const [hourlyRate, setHourlyRate] = useState(String(data.settings.defaultHourlyRate));
  const [targetHours, setTargetHours] = useState(String(data.settings.monthlyTargetHours));
  const [savedNotice, setSavedNotice] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `manage-all-backup-${todayKey}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as AppDataState;
        if (Array.isArray(parsed.tasks) && Array.isArray(parsed.shifts)) {
          onImportData(parsed);
        }
      } catch {
        alert('File sao lưu không đúng định dạng JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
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

      {/* Backup & Restore */}
      <section className="paper-card" style={{ padding: '20px 22px' }}>
        <h2 style={{ fontSize: '1.28rem', marginBottom: 8 }}>Sao lưu & Đồng bộ dữ liệu</h2>
        <p style={{ margin: '0 0 14px', fontSize: '0.92rem', color: 'var(--muted)' }}>
          Dữ liệu được lưu tự động trên trình duyệt. Bạn có thể tải file JSON về máy để chuyển sang điện thoại hoặc máy tính khác.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button type="button" className="btn btn-secondary" onClick={handleExport}>
            <Download size={16} /> Xuất file sao lưu (.json)
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={16} /> Nhập từ file sao lưu
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={handleImportFile}
          />
          <button type="button" className="btn btn-danger" onClick={onResetSample}>
            <RotateCcw size={16} /> Khôi phục dữ liệu mẫu
          </button>
        </div>
      </section>
    </div>
  );
}
