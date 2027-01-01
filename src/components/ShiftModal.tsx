import { useState } from 'react';
import { X } from 'lucide-react';
import { ShiftPreset, WorkShift } from '../types/app';
import { calculateHoursBetween, getTodayKey } from '../utils/date';
import { generateId } from '../utils/storage';

interface ShiftModalProps {
  initialShift?: WorkShift | null;
  defaultDate?: string;
  presets: ShiftPreset[];
  defaultHourlyRate: number;
  onSave: (shift: WorkShift) => void;
  onClose: () => void;
}

export function ShiftModal({
  initialShift,
  defaultDate,
  presets,
  defaultHourlyRate,
  onSave,
  onClose,
}: ShiftModalProps) {
  const [date, setDate] = useState(initialShift?.date || defaultDate || getTodayKey());
  const [shiftName, setShiftName] = useState(initialShift?.shiftName || presets[0]?.name || 'Ca làm');
  const [startTime, setStartTime] = useState(initialShift?.startTime || presets[0]?.startTime || '08:00');
  const [endTime, setEndTime] = useState(initialShift?.endTime || presets[0]?.endTime || '12:00');
  const [hours, setHours] = useState<number>(
    initialShift?.hours ?? calculateHoursBetween(startTime, endTime)
  );
  const [hourlyRate, setHourlyRate] = useState<string>(
    initialShift?.hourlyRate !== undefined ? String(initialShift.hourlyRate) : ''
  );
  const [note, setNote] = useState(initialShift?.note || '');

  const applyPreset = (p: ShiftPreset) => {
    setShiftName(p.name);
    setStartTime(p.startTime);
    setEndTime(p.endTime);
    setHours(p.hours);
  };

  const handleTimeChange = (newStart: string, newEnd: string) => {
    setStartTime(newStart);
    setEndTime(newEnd);
    setHours(calculateHoursBetween(newStart, newEnd));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedRate = hourlyRate.trim() ? Number(hourlyRate) : undefined;
    const saved: WorkShift = {
      id: initialShift?.id || generateId('shift'),
      date,
      shiftName: shiftName.trim() || 'Ca làm',
      startTime,
      endTime,
      hours: Number(hours) || 0,
      hourlyRate: parsedRate,
      note: note.trim(),
    };
    onSave(saved);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="paper-card modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h2 style={{ fontSize: '1.35rem' }}>
            {initialShift ? 'Sửa ca làm việc' : 'Chấm công / Thêm ngày làm'}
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

        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--muted)', marginBottom: 8 }}>
            Chọn nhanh ca mẫu:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {presets.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`btn btn-sm ${shiftName === p.name ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => applyPreset(p)}
              >
                {p.name} ({p.hours}h)
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="grid-2">
            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
                Ngày làm việc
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
                Tên ca
              </label>
              <input
                type="text"
                className="paper-input"
                value={shiftName}
                onChange={(e) => setShiftName(e.target.value)}
              />
            </div>
          </div>

          <div className="grid-3">
            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
                Giờ vào
              </label>
              <input
                type="time"
                className="paper-input"
                value={startTime}
                onChange={(e) => handleTimeChange(e.target.value, endTime)}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
                Giờ ra
              </label>
              <input
                type="time"
                className="paper-input"
                value={endTime}
                onChange={(e) => handleTimeChange(startTime, e.target.value)}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
                Tổng giờ (tự tính)
              </label>
              <input
                type="number"
                step="0.25"
                min="0"
                max="24"
                className="paper-input"
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
              Đơn giá giờ riêng (VNĐ/giờ — bỏ trống dùng mặc định {defaultHourlyRate.toLocaleString('vi-VN')}đ)
            </label>
            <input
              type="number"
              min="0"
              step="1000"
              className="paper-input"
              placeholder={String(defaultHourlyRate)}
              value={hourlyRate}
              onChange={(e) => setHourlyRate(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, marginBottom: 6, fontSize: '0.9rem' }}>
              Ghi chú ca làm
            </label>
            <input
              type="text"
              className="paper-input"
              placeholder="VD: Tăng ca, đổi ca cho bạn..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Hủy
            </button>
            <button type="submit" className="btn btn-primary">
              {initialShift ? 'Cập nhật ca' : 'Lưu ngày làm'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
