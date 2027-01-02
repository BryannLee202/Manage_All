# ManageAll — Quản lý công việc hằng ngày & Chấm công tự động

Ứng dụng **Web & Mobile PWA** cá nhân mang phong cách thiết kế **Vibrant Storybook Adventure** (bầu trời tươi sáng, minh họa 2D vector phẳng không viền, sóng lượn hữu cơ và nền ẩn dịu mắt), giúp quản lý công việc hằng ngày, tránh quên hạn nộp bài và tự động tính ngày/giờ đi làm chỉ với 1 cú chạm.

## Tính năng chính

- **Hôm nay & Radar chống trễ hạn:** Tách riêng khu vực cảnh báo việc quá hạn, hỗ trợ bật thông báo nhắc trước giờ chốt hạn trên trình duyệt.
- **Lịch đa cấp độ:** Chuyển mượt giữa **Tuần (Thứ 2 – Chủ nhật)**, **Tháng**, và **Năm (12 tháng)**.
- **Phân chia công việc chi tiết:** Ghi chú đầy đủ, phân loại (*Học tập*, *Đi làm*, *Cá nhân*, *Gấp*), đặt mức ưu tiên, chia nhỏ thành checklist việc con (`x/y`) và tự động lặp lại định kỳ.
- **Chấm công 1 chạm & Tự tính giờ/lương:** Chọn ca mẫu (*Ca sáng*, *Ca chiều*, *Ca tối*, *Full-time*) rồi ấn trực tiếp vào ngày làm trên lịch để hệ thống tự cộng tổng ngày, tổng giờ và ước tính thu nhập theo Tuần / Tháng / Năm.
- **Web & Mobile PWA:** Tương thích màn hình máy tính và điện thoại (có thanh điều hướng dưới đáy màn hình và `manifest.json` để cài ra màn hình chính).
- **Trang giới thiệu 6 phân khu (Vibrant Storybook Landing Page):** Bầu trời toàn cảnh, 4 thẻ nghiêng tương tác, 2 khối Zig-Zag kèm điện thoại viền vàng bấm thử trực tiếp, dải thống kê sóng lượn, đồi cỏ kết trang và chuyển đổi song ngữ `VI | EN`.
- **Chủ đề nền ẩn đồng bộ:** Toàn bộ 5 tab làm việc có nền sáng thoáng `#FFFFFF` / `#F7F8F6` kèm lớp vầng trời và đồi cỏ ẩn dịu mắt.
- **Lưu trữ tự động:** Mọi công việc và ca làm được lưu tức thì trên thiết bị (`localStorage`).

## Công nghệ sử dụng

- **React 19 + TypeScript + Vite 6**
- **Lucide Icons**
- **Custom CSS Design Tokens** (`Nunito`, `Quicksand`, `Be Vietnam Pro`)

## Cài đặt & Chạy dự án

```bash
# Cài đặt thư viện
npm install

# Chạy môi trường phát triển (http://localhost:5173)
npm run dev

# Build bản production
npm run build
```
