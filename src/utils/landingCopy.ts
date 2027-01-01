import { MainTab } from '../types/app';

export type LandingLang = 'vi' | 'en';

export interface ShowcaseSlide {
  id: string;
  targetTab: MainTab;
  badge: string;
  badgeTone: 'tag-teal' | 'tag-honey' | 'tag-peach' | 'tag-paper';
  title: string;
  caption: string;
  previewLines: { label: string; meta: string; done?: boolean; tone?: string }[];
}

export interface LandingTranslation {
  headerCta: string;
  rail: {
    hero: string;
    showcase: string;
    story: string;
    faq: string;
    start: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    titleAccent: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    trust1: string;
    trust2: string;
    trust3: string;
    mascotDefault: string;
    mascotTaskReact: string;
    mascotShiftReact: string;
  };
  phone: {
    chipStudy: string;
    chipWork: string;
    chipUrgent: string;
    bannerTitle: string;
    bannerSub: string;
    quickShiftTitle: string;
    quickShiftHint: string;
    tasksTitle: string;
    openRealApp: string;
  };
  showcase: {
    heading: string;
    sub: string;
    tryBtn: string;
    slides: ShowcaseSlide[];
  };
  story: {
    heading: string;
    sub: string;
    cards: {
      tag: string;
      tagClass: 'tag-peach' | 'tag-teal' | 'tag-honey';
      title: string;
      body: string;
    }[];
  };
  faq: {
    heading: string;
    sub: string;
    items: { q: string; a: string }[];
  };
  closing: {
    tag: string;
    heading: string;
    sub: string;
    cta: string;
  };
  assistant: {
    pill: string;
    title: string;
    greeting: string;
    q1: string;
    a1: string;
    q2: string;
    a2: string;
    openBtn: string;
  };
  footer: {
    tagline: string;
    madeFor: string;
  };
}

export const LANDING_COPY: Record<LandingLang, LandingTranslation> = {
  vi: {
    headerCta: 'Mở sổ việc',
    rail: {
      hero: 'Giới thiệu',
      showcase: 'Ngó thử sổ',
      story: 'Vì sao khác biệt',
      faq: 'Hỏi đáp',
      start: 'Bắt đầu',
    },
    hero: {
      eyebrow: 'Sổ tay việc hằng ngày & Chấm công 1 chạm',
      titleLine1: 'Ghi việc gọn gàng,',
      titleLine2: 'ấn ngày tính giờ,',
      titleAccent: 'không lo trễ hạn.',
      lead: 'Không bảng biểu rườm rà hay sợ quên bài sát nút — ghi chú từng bước nhỏ, trải lịch từ Thứ 2 đến cả năm và tự cộng ngày giờ đi làm chỉ bằng một cú chạm.',
      primaryCta: 'Vào sổ việc ngay',
      secondaryCta: 'Ngó thử bên trong',
      trust1: 'Tự lưu ngay trên máy',
      trust2: 'Chấm công 1 chạm tự tính lương',
      trust3: 'Cài được như App điện thoại',
      mascotDefault: '“Ấn thử vào ô T4 hoặc tích xong bài tập trên điện thoại kìa — Tích Tắc cộng giờ liền cho bạn!”',
      mascotTaskReact: '“Tuyệt cú mèo! Đánh dấu xong việc nhìn nhẹ cả đầu ha!”',
      mascotShiftReact: '“Đã cộng/bớt ca 4 tiếng! Cuối tháng khỏi ngồi đếm lịch giấy nữa nha!”',
    },
    phone: {
      chipStudy: 'Học tập',
      chipWork: 'Đi làm',
      chipUrgent: 'Sắp hạn',
      bannerTitle: 'Sổ Hôm Nay · T7 02/01',
      bannerSub: 'Mọi hạn nộp bài & ca làm trong tầm mắt',
      quickShiftTitle: 'Ấn chọn ngày đi làm (+4h/ca)',
      quickShiftHint: 'Chạm thử vào các thứ bên dưới:',
      tasksTitle: 'Đầu việc trong ngày',
      openRealApp: 'Mở toàn màn hình →',
    },
    showcase: {
      heading: 'Ngó thử 5 ngăn trong cuốn sổ ManageAll',
      sub: 'Mỗi ngăn giải quyết đúng một nỗi lo hằng ngày: quên bài, rối lịch tuần/tháng, hoặc không nhớ tháng này đã đi làm bao nhiêu tiếng.',
      tryBtn: 'Mở ngăn này',
      slides: [
        {
          id: 's-today',
          targetTab: 'today',
          badge: 'Ngăn 1 · Hôm nay',
          badgeTone: 'tag-peach',
          title: 'Radar tách riêng việc trễ hạn',
          caption: 'Việc quá hạn được ghim nổi lên đầu kèm chuông nhắc trước 15 phút – 1 ngày để không bao giờ nộp trễ.',
          previewLines: [
            { label: 'Nộp báo cáo Thiết kế mạng', meta: 'Hạn 23:59', tone: 'peach' },
            { label: 'Ôn 5 câu trắc nghiệm tối', meta: 'Xong 2/2', done: true },
            { label: 'Ca sáng hôm nay', meta: '+4 giờ', tone: 'teal' },
          ],
        },
        {
          id: 's-cal',
          targetTab: 'calendar',
          badge: 'Ngăn 2 · Lịch đa tầng',
          badgeTone: 'tag-teal',
          title: 'Từ Thứ 2 – CN đến cả Năm dài',
          caption: 'Chuyển mượt giữa Lịch Tuần, Lịch Tháng và Tổng quan 12 Tháng để sắp xếp kế hoạch dài hơi.',
          previewLines: [
            { label: 'Thứ 2 · Họp nhóm đồ án', meta: '2 việc' },
            { label: 'Thứ 4 · Ca chiều + Ôn bài', meta: '4h làm', tone: 'honey' },
            { label: 'Thứ 7 · Chốt bài tập tuần', meta: 'Hoàn tất', done: true },
          ],
        },
        {
          id: 's-work',
          targetTab: 'work',
          badge: 'Ngăn 3 · Chấm công',
          badgeTone: 'tag-honey',
          title: 'Ấn ngày nào, tự cộng giờ ngày đó',
          caption: 'Chọn sẵn Ca sáng, Ca chiều hay Full-time rồi chạm thẳng vào ngày đi làm — tự tính tổng ngày, giờ và lương.',
          previewLines: [
            { label: 'Tuần này', meta: '3 ngày · 16 giờ', tone: 'teal' },
            { label: 'Tháng 01/2027', meta: '14 ngày · 64 giờ', tone: 'honey' },
            { label: 'Ước tính thu nhập', meta: '1.920.000 ₫' },
          ],
        },
        {
          id: 's-tasks',
          targetTab: 'tasks',
          badge: 'Ngăn 4 · Chia việc nhỏ',
          badgeTone: 'tag-teal',
          title: 'Bẻ bài lớn thành từng bước dễ làm',
          caption: 'Ghi chú chi tiết, chia checklist bước 1-2-3 và cài tự động lặp lại hằng ngày hoặc mỗi thứ trong tuần.',
          previewLines: [
            { label: '1. Kiểm tra bảng chia VLSM', meta: 'Đã xong', done: true },
            { label: '2. Chụp kết quả ping thông', meta: 'Đã xong', done: true },
            { label: '3. Nộp file lên hệ thống LMS', meta: 'Còn lại', tone: 'honey' },
          ],
        },
        {
          id: 's-stats',
          targetTab: 'stats',
          badge: 'Ngăn 5 · Thống kê & Lưu trữ',
          badgeTone: 'tag-paper',
          title: 'Theo dõi mục tiêu & Sao lưu an toàn',
          caption: 'Xem tiến độ giờ làm trong tháng và xuất file JSON mang sang điện thoại hoặc máy tính khác dễ dàng.',
          previewLines: [
            { label: 'Tiến độ công việc', meta: '82% hoàn thành', tone: 'teal' },
            { label: 'Mục tiêu 100h/tháng', meta: 'Đạt 64/100h', tone: 'honey' },
            { label: 'Sao lưu JSON 1 chạm', meta: 'An toàn 100%' },
          ],
        },
      ],
    },
    story: {
      heading: 'Chuyện đằng sau cuốn sổ ManageAll',
      sub: 'Sinh ra từ chính cảnh vừa đi học vừa đi làm: bài tập thì hay quên hạn, còn ngày công đi làm thì cuối tháng cộng hoài vẫn lộn.',
      cards: [
        {
          tag: 'Không sợ quên bài',
          tagClass: 'tag-peach',
          title: 'Nhìn một giây là biết việc nào cần cứu gấp',
          body: 'Thay vì nhồi mọi thứ vào một danh sách trắng trơn dễ trôi mất, ManageAll tách riêng khung Cảnh báo trễ hạn màu cam đào và nhắc chuông trước giờ chốt.',
        },
        {
          tag: 'Đi làm rõ ràng',
          tagClass: 'tag-teal',
          title: 'Có thêm ngày làm? Ấn chọn là tự tính xong',
          body: 'Hôm nay phát sinh thêm ca tối hay đổi sang ca 8 tiếng, bạn chỉ cần chạm đúng ngày đó trên lịch. Tổng số ngày, tổng số tiếng của tuần, tháng, năm nhảy số ngay lập tức.',
        },
        {
          tag: 'Cảm giác giấy ấm',
          tagClass: 'tag-honey',
          title: 'Mở sổ mỗi ngày thấy nhẹ nhàng như lật giấy thật',
          body: 'Nền giấy chấm bi dịu mắt, thẻ giấy dày có độ lún khi bấm và bạn cú nhỏ Tích Tắc đồng hành giúp việc ghi chép mỗi ngày bớt khô khan, áp lực.',
        },
      ],
    },
    faq: {
      heading: 'Hỏi nhanh đáp gọn',
      sub: 'Vài điều bạn có thể thắc mắc trước khi bắt đầu cuốn sổ của riêng mình.',
      items: [
        {
          q: 'Mình dùng trên cả máy tính lẫn điện thoại được không?',
          a: 'Được luôn! Giao diện tự động co giãn mượt mà: trên máy tính có thanh điều hướng ngang rộng rãi, còn trên điện thoại sẽ chuyển thành thanh Dock 5 nút dưới đáy màn hình. Bạn có thể bấm "Thêm vào màn hình chính" (Add to Home Screen) để mở full màn hình y hệt ứng dụng cài từ chợ App.',
        },
        {
          q: 'Làm sao để tính ngày đi làm nhanh nhất khi lịch làm thay đổi liên tục?',
          a: 'Bạn chỉ cần vào tab "Chấm công" (hoặc bật nút "Chế độ chấm công 1 chạm" ngay trên Lịch Tháng), chọn loại ca (Ca sáng 4h, Ca chiều 4h, Full-time 8h...) rồi ấn thẳng vào các ngày bạn đi làm. Hệ thống tự cộng dồn số ngày, số giờ và tiền lương ước tính.',
        },
        {
          q: 'Nếu có ca làm số tiếng lẻ (ví dụ 5.5 tiếng) hay mức lương riêng thì sao?',
          a: 'Ngoài các nút bấm 1 chạm, bạn có thể bấm "+ Nhập ca tùy chỉnh", chọn giờ vào – giờ ra để máy tự trừ ra số giờ chính xác (hỗ trợ cả ca qua đêm) và điền đơn giá lương riêng cho ca tăng ca đó.',
        },
        {
          q: 'Dữ liệu công việc của mình được lưu ở đâu, tắt trình duyệt có mất không?',
          a: 'Mọi thay đổi đều được lưu tự động ngay lập tức vào bộ nhớ trình duyệt trên thiết bị của bạn (localStorage), tắt máy mở lại vẫn còn nguyên. Khi muốn đổi máy, bạn vào tab "Thống kê" bấm Xuất file sao lưu (.json) là mang đi đâu cũng được.',
        },
      ],
    },
    closing: {
      tag: 'Bắt đầu miễn phí · Không cần tạo tài khoản',
      heading: 'Xếp gọn việc hôm nay, cuối tháng thảnh thơi đếm giờ công!',
      sub: 'Cuốn sổ đã kẻ sẵn lịch tuần, lịch tháng và các nút chấm công nhanh cho bạn rồi.',
      cta: 'Mở sổ ManageAll ngay',
    },
    assistant: {
      pill: 'Hỏi Tích Tắc',
      title: 'Cú nhỏ Tích Tắc trực sổ',
      greeting: 'Chào bạn! Cần mình chỉ nhanh cách chia việc hay tính giờ đi làm không nè?',
      q1: 'Cách chấm công 1 chạm?',
      a1: 'Bạn vào mục "Chấm công", chọn ca mẫu (VD: Ca sáng 4h) rồi ấn thẳng vào các ô ngày trên lịch tháng — tổng ngày, tổng giờ và lương sẽ tự nhảy ngay!',
      q2: 'Cài làm App điện thoại thế nào?',
      a2: 'Trên điện thoại, mở trang này bằng Safari (iPhone) hoặc Chrome (Android), bấm nút Chia sẻ / Menu 3 chấm rồi chọn "Thêm vào màn hình chính" là có icon App riêng liền!',
      openBtn: 'Vào dùng sổ luôn',
    },
    footer: {
      tagline: 'Sổ tay quản lý công việc hằng ngày, chống trễ hạn & chấm công tự động.',
      madeFor: 'Thiết kế riêng với phong cách Sổ Tay Nắng Sớm (Sunlit Matcha Journal).',
    },
  },
  en: {
    headerCta: 'Open Planner',
    rail: {
      hero: 'Intro',
      showcase: 'Inside the App',
      story: 'Why ManageAll',
      faq: 'FAQ',
      start: 'Get Started',
    },
    hero: {
      eyebrow: 'Daily Task Journal & 1-Tap Shift Tracker',
      titleLine1: 'Plan tasks cleanly,',
      titleLine2: 'tap days to log hours,',
      titleAccent: 'never miss a deadline.',
      lead: 'No cluttered spreadsheets or late submissions — break big assignments into bite-sized steps, browse Monday-to-Year calendars, and auto-calculate work days & hours in one tap.',
      primaryCta: 'Open My Planner',
      secondaryCta: 'Peek Inside',
      trust1: 'Auto-saved locally',
      trust2: '1-Tap shift & pay calculator',
      trust3: 'Installable Mobile PWA',
      mascotDefault: '“Try tapping Wed or checking off a task on the phone preview — I’ll update your hours instantly!”',
      mascotTaskReact: '“Awesome! Checking off a task feels so refreshing!”',
      mascotShiftReact: '“Shift updated (+4h)! No more counting paper calendars at month-end!”',
    },
    phone: {
      chipStudy: 'Study',
      chipWork: 'Work',
      chipUrgent: 'Due Soon',
      bannerTitle: 'Today’s Journal · Sat 02/01',
      bannerSub: 'Deadlines & work shifts at a glance',
      quickShiftTitle: 'Tap work days (+4h/shift)',
      quickShiftHint: 'Tap any weekday pill below:',
      tasksTitle: 'Today’s Checklist',
      openRealApp: 'Launch Full Workspace →',
    },
    showcase: {
      heading: 'Peek inside 5 pockets of ManageAll',
      sub: 'Built around real student & part-time pain points: missed deadlines, messy schedules, and lost track of work hours.',
      tryBtn: 'Try this view',
      slides: [
        {
          id: 's-today',
          targetTab: 'today',
          badge: 'Pocket 1 · Today',
          badgeTone: 'tag-peach',
          title: 'Overdue Radar & Early Reminders',
          caption: 'Overdue tasks stand out at the very top with browser reminders 15m to 1 day before deadline.',
          previewLines: [
            { label: 'Submit Network Design Report', meta: 'Due 23:59', tone: 'peach' },
            { label: 'Evening lecture review', meta: 'Done 2/2', done: true },
            { label: 'Morning work shift', meta: '+4 hrs', tone: 'teal' },
          ],
        },
        {
          id: 's-cal',
          targetTab: 'calendar',
          badge: 'Pocket 2 · Multi-Calendar',
          badgeTone: 'tag-teal',
          title: 'From Monday–Sunday to Full Year',
          caption: 'Switch seamlessly between Week, Month, and 12-Month Year overview cards.',
          previewLines: [
            { label: 'Mon · Project team sync', meta: '2 tasks' },
            { label: 'Wed · Afternoon shift + Study', meta: '4h work', tone: 'honey' },
            { label: 'Sat · Weekly assignment wrap', meta: 'Completed', done: true },
          ],
        },
        {
          id: 's-work',
          targetTab: 'work',
          badge: 'Pocket 3 · Shift Tracker',
          badgeTone: 'tag-honey',
          title: 'Tap a date, auto-sum hours & pay',
          caption: 'Pick Morning, Afternoon, or Full-time and tap dates on the calendar to auto-total days, hours, and earnings.',
          previewLines: [
            { label: 'This Week', meta: '3 days · 16 hrs', tone: 'teal' },
            { label: 'January 2027', meta: '14 days · 64 hrs', tone: 'honey' },
            { label: 'Estimated Pay', meta: '1,920,000 VND' },
          ],
        },
        {
          id: 's-tasks',
          targetTab: 'tasks',
          badge: 'Pocket 4 · Subtasks',
          badgeTone: 'tag-teal',
          title: 'Break big work into clear steps',
          caption: 'Attach notes, build x/y subtask checklists, and auto-repeat tasks daily, on weekdays, or weekly.',
          previewLines: [
            { label: '1. Verify VLSM IP table', meta: 'Done', done: true },
            { label: '2. Capture ping screenshots', meta: 'Done', done: true },
            { label: '3. Upload report to LMS', meta: 'Pending', tone: 'honey' },
          ],
        },
        {
          id: 's-stats',
          targetTab: 'stats',
          badge: 'Pocket 5 · Stats & Backup',
          badgeTone: 'tag-paper',
          title: 'Monthly goals & 1-click JSON backup',
          caption: 'Track monthly work-hour targets and export/import JSON backups across laptop and phone.',
          previewLines: [
            { label: 'Task Completion', meta: '82% finished', tone: 'teal' },
            { label: 'Monthly 100h Goal', meta: '64 / 100 hrs', tone: 'honey' },
            { label: 'JSON Backup / Restore', meta: '100% portable' },
          ],
        },
      ],
    },
    story: {
      heading: 'Why we crafted ManageAll',
      sub: 'Born from juggling classes and shifts — where forgetting one deadline hurts, and counting work hours by hand always goes wrong.',
      cards: [
        {
          tag: 'Zero Missed Deadlines',
          tagClass: 'tag-peach',
          title: 'Spot urgent work in one second',
          body: 'Instead of burying urgent assignments in a plain list, ManageAll highlights overdue items in warm coral-peach and sends early reminders.',
        },
        {
          tag: 'Effortless Shift Math',
          tagClass: 'tag-teal',
          title: 'Picked up an extra shift? Just tap the day',
          body: 'Tap any calendar cell to log a 4h or 8h shift. Weekly, monthly, and yearly day/hour totals update automatically.',
        },
        {
          tag: 'Tactile Dot-Journal',
          tagClass: 'tag-honey',
          title: 'Calm, warm cardstock instead of cold tables',
          body: 'Dot-grid oat paper, pressable 3D buttons, and Tích Tắc the owl make daily planning feel cozy and motivating.',
        },
      ],
    },
    faq: {
      heading: 'Frequently Asked Questions',
      sub: 'Quick answers before you open your personal notebook.',
      items: [
        {
          q: 'Can I use ManageAll on both my laptop and phone?',
          a: 'Yes! On desktop you get a spacious top pill bar; on mobile it transforms into a thumb-friendly 5-tab bottom dock. You can also Add to Home Screen on iOS/Android to run it full-screen like a native app.',
        },
        {
          q: 'What is the fastest way to log extra work days?',
          a: 'Open the "Work" tab (or enable 1-Tap Shift Mode on the Month Calendar), choose a shift preset (4h Morning, 8h Full-time...), and tap any date cell. Total days, hours, and estimated pay update instantly.',
        },
        {
          q: 'Can I log custom hours or overtime rates?',
          a: 'Absolutely. Click "+ Custom Shift" to pick exact start and end times (including overnight shifts) and optionally enter a custom hourly rate.',
        },
        {
          q: 'Where is my data stored?',
          a: 'Everything saves automatically right in your browser (localStorage) — no sign-up required. You can export a .json backup anytime in the Stats tab to move data between devices.',
        },
      ],
    },
    closing: {
      tag: '100% Free · Instant Start · No Sign-up Needed',
      heading: 'Organize today’s tasks and let your work hours count themselves!',
      sub: 'Your weekly planner, deadline radar, and 1-tap attendance sheet are ready.',
      cta: 'Launch ManageAll Now',
    },
    assistant: {
      pill: 'Ask Tích Tắc',
      title: 'Tích Tắc · Desk Companion',
      greeting: 'Hi there! Want a quick tip on splitting tasks or 1-tap shift tracking?',
      q1: 'How does 1-tap shift tracking work?',
      a1: 'Go to the Work tab, pick a preset shift (like Morning 4h), and tap any date on the calendar — days, hours, and pay add up automatically!',
      q2: 'How do I install it on my phone?',
      a2: 'Open this link in Safari (iOS) or Chrome (Android), tap Share / Menu, and select "Add to Home Screen" for a standalone app icon!',
      openBtn: 'Enter Workspace Now',
    },
    footer: {
      tagline: 'Personal daily task planner, deadline radar & 1-tap shift calculator.',
      madeFor: 'Crafted in the Sunlit Matcha Journal aesthetic.',
    },
  },
};
