import { MainTab } from '../types/app';

export type LandingLang = 'vi' | 'en';

export interface StorybookCardItem {
  id: string;
  targetTab: MainTab;
  tag: string;
  image: string;
  title: string;
  subtitle: string;
}

export interface LandingTranslation {
  nav: {
    home: string;
    explore: string;
    features: string;
    stats: string;
    cta: string;
  };
  hero: {
    pill1: string;
    connector: string;
    pill2: string;
    tail: string;
    sub: string;
    cta: string;
    scrollLabel: string;
    bubbles: string[];
  };
  showcase: {
    eyebrow: string;
    heading: string;
    sub: string;
    cards: StorybookCardItem[];
  };
  zigzag1: {
    tag: string;
    heading: string;
    body: string;
    cta: string;
    phoneTitle: string;
    phoneBadge: string;
    tasks: { id: number; text: string; meta: string; done: boolean }[];
  };
  zigzag2: {
    tag: string;
    heading: string;
    body: string;
    cta: string;
    phoneTitle: string;
    phoneSub: string;
  };
  stats: {
    items: { label: string; value: string; sub: string }[];
  };
  closing: {
    heading: string;
    sub: string;
    cta: string;
    copyright: string;
  };
}

export const LANDING_COPY: Record<LandingLang, LandingTranslation> = {
  vi: {
    nav: {
      home: 'Trang chủ',
      explore: 'Khám phá',
      features: 'Tính năng',
      stats: 'Thống kê',
      cta: 'Mở sổ việc',
    },
    hero: {
      pill1: 'Ghi việc gọn gàng,',
      connector: 'chấm công',
      pill2: '1 chạm',
      tail: 'không lo trễ hạn.',
      sub: 'Biến bài tập trên trường và lịch đi làm thêm thành một hành trình nhẹ nhàng — ấn chọn ngày là tự ra tổng giờ & lương.',
      cta: 'Bắt đầu ngay',
      scrollLabel: 'Cuộn xuống',
      bubbles: [
        '✓ Nộp bài đúng giờ',
        '+4h Ca sáng',
        'Lịch Thứ 2 – CN',
        'Tự tính lương tháng',
      ],
    },
    showcase: {
      eyebrow: '4 Trụ cột hằng ngày',
      heading: 'Khám phá các ngăn thông minh trong ManageAll',
      sub: 'Mỗi tấm thẻ mở ra đúng một công cụ giúp bạn làm chủ thời gian học tập và đi làm từ Thứ 2 đến hết năm.',
      cards: [
        {
          id: 'c-today',
          targetTab: 'today',
          tag: 'Chống quên',
          image: '/illustrations/card-1.jpg',
          title: 'Radar Cảnh Báo & Nhắc Trước Giờ Chốt Hạn',
          subtitle: 'Tách riêng bài tập sắp hạn & báo chuông sớm',
        },
        {
          id: 'c-cal',
          targetTab: 'calendar',
          tag: 'Đa tầng',
          image: '/illustrations/card-2.jpg',
          title: 'Lịch Trình Xuyên Suốt Tuần · Tháng · 12 Tháng',
          subtitle: 'Theo dõi mọi thứ trong tuần và kế hoạch năm',
        },
        {
          id: 'c-work',
          targetTab: 'work',
          tag: '1 Chạm',
          image: '/illustrations/card-3.jpg',
          title: 'Ấn Chọn Ngày Đi Làm, Tự Cộng Giờ & Lương',
          subtitle: 'Khỏi đếm lịch giấy hay cộng nhầm ca cuối tháng',
        },
        {
          id: 'c-tasks',
          targetTab: 'tasks',
          tag: 'Hiệu suất',
          image: '/illustrations/card-4.jpg',
          title: 'Chia Nhỏ Bài Lớn Thành Checklist Từng Bước',
          subtitle: 'Ghi chú đầy đủ & tự động lặp lại hằng tuần',
        },
      ],
    },
    zigzag1: {
      tag: 'Phân chia công việc',
      heading: 'Chia nhỏ đầu việc & Nhắc hạn để không bao giờ nộp trễ',
      body: 'Ghi chú rõ ràng từng yêu cầu bài tập, bẻ nhỏ thành các bước checklist trực quan và bật chuông nhắc trước 15 phút đến 1 ngày. Bấm thử vào màn hình điện thoại bên cạnh để trải nghiệm ngay!',
      cta: 'Vào ghi việc ngay',
      phoneTitle: 'Việc cần làm hôm nay',
      phoneBadge: 'Đúng tiến độ',
      tasks: [
        { id: 1, text: 'Kiểm tra bảng chia IP VLSM', meta: 'Hoàn thành', done: true },
        { id: 2, text: 'Nộp báo cáo Thiết kế mạng', meta: 'Hạn 23:59 tối nay', done: false },
        { id: 3, text: 'Soạn 8 slide thuyết trình nhóm', meta: 'Bước 2/3', done: false },
      ],
    },
    zigzag2: {
      tag: 'Chấm công tự động',
      heading: 'Có thêm ngày đi làm? Chỉ cần chạm chọn là tự tính xong',
      body: 'Dù bạn làm ca sáng, ca chiều, ca tối hay full-time 8 tiếng, chỉ cần chạm vào ngày đó trên lịch. Tổng số ngày công, tổng số giờ làm và tiền lương ước tính của cả tuần, tháng, năm sẽ tự động cập nhật.',
      cta: 'Mở bảng chấm công',
      phoneTitle: 'Chấm công nhanh (+4h/ca)',
      phoneSub: 'Chạm thử các thứ để xem giờ & lương tự nhảy:',
    },
    stats: {
      items: [
        { label: 'Thao tác chấm công', value: '1 Chạm', sub: 'Tự cộng ngày, giờ & lương' },
        { label: 'Tầm nhìn kế hoạch', value: '3 Cấp lịch', sub: 'Tuần (T2–CN) · Tháng · Năm' },
        { label: 'Lưu trữ & Nhắc hạn', value: '100%', sub: 'Tự lưu tức thì trên thiết bị' },
      ],
    },
    closing: {
      heading: 'Bắt đầu ngày mới gọn việc cùng ManageAll',
      sub: 'Không cần đăng ký rườm rà — mở sổ ra là ghi việc, xếp lịch tuần và chấm công tính giờ được ngay trên cả máy tính lẫn điện thoại.',
      cta: 'Mở sổ ManageAll ngay',
      copyright: 'ManageAll — Nền tảng quản lý công việc & chấm công cá nhân.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      explore: 'Explore',
      features: 'Features',
      stats: 'Highlights',
      cta: 'Open App',
    },
    hero: {
      pill1: 'Plan Tasks, Log Shifts',
      connector: 'and',
      pill2: 'Beat Deadlines',
      tail: 'every day.',
      sub: 'Turn daily assignments and part-time shifts into an effortless adventure — tap any work day to auto-sum your hours and pay.',
      cta: 'Get Started',
      scrollLabel: 'Scroll down',
      bubbles: [
        '✓ On-time submission',
        '+4h Morning Shift',
        'Mon – Sun Planner',
        'Auto Pay Calculator',
      ],
    },
    showcase: {
      eyebrow: '4 Daily Pillars',
      heading: 'Explore awesome tools built into ManageAll',
      sub: 'Everything you need to stay ahead of coursework and part-time work from Monday through the entire year.',
      cards: [
        {
          id: 'c-today',
          targetTab: 'today',
          tag: 'Radar',
          image: '/illustrations/card-1.jpg',
          title: 'Overdue Radar & Early Deadline Alerts',
          subtitle: 'Spot urgent assignments before it is too late',
        },
        {
          id: 'c-cal',
          targetTab: 'calendar',
          tag: 'Planner',
          image: '/illustrations/card-2.jpg',
          title: 'Seamless Week · Month · 12-Month Views',
          subtitle: 'See every weekday and full-year milestone',
        },
        {
          id: 'c-work',
          targetTab: 'work',
          tag: '1-Tap',
          image: '/illustrations/card-3.jpg',
          title: 'Tap Work Days to Auto-Calculate Hours & Pay',
          subtitle: 'Zero manual counting at the end of the month',
        },
        {
          id: 'c-tasks',
          targetTab: 'tasks',
          tag: 'Subtasks',
          image: '/illustrations/card-4.jpg',
          title: 'Break Big Projects into Step-by-Step Checklists',
          subtitle: 'Detailed notes & automatic weekly repeats',
        },
      ],
    },
    zigzag1: {
      tag: 'Smart Checklists',
      heading: 'Break tasks into clear steps & never miss a due time',
      body: 'Jot down assignment details, split big tasks into bite-sized subtasks, and receive early browser reminders. Try checking off an item on the golden phone right now!',
      cta: 'Start Planning',
      phoneTitle: 'Today’s Checklist',
      phoneBadge: 'On Track',
      tasks: [
        { id: 1, text: 'Verify VLSM IP table', meta: 'Completed', done: true },
        { id: 2, text: 'Submit Network Design report', meta: 'Due 23:59 tonight', done: false },
        { id: 3, text: 'Draft 8 team presentation slides', meta: 'Step 2/3', done: false },
      ],
    },
    zigzag2: {
      tag: '1-Tap Attendance',
      heading: 'Picked up an extra shift? Tap once and watch hours add up',
      body: 'Whether you work 4-hour morning shifts or 8-hour full days, simply tap the date on your calendar. Total work days, hours, and estimated earnings update across Week, Month, and Year automatically.',
      cta: 'Track My Shifts',
      phoneTitle: 'Quick Shift Log (+4h)',
      phoneSub: 'Tap weekdays below to test live hour math:',
    },
    stats: {
      items: [
        { label: 'Attendance Logging', value: '1-Tap', sub: 'Auto-sums days, hours & pay' },
        { label: 'Planning Horizons', value: '3 Views', sub: 'Week (Mon–Sun) · Month · Year' },
        { label: 'Auto-Save & Alerts', value: '100%', sub: 'Instant local browser storage' },
      ],
    },
    closing: {
      heading: 'Start your productive journey with ManageAll',
      sub: 'No sign-up required — organize daily tasks, view your full-year calendar, and auto-track work hours on desktop and mobile.',
      cta: 'Launch ManageAll',
      copyright: 'ManageAll — Personal Daily Task & Work-Shift Companion.',
    },
  },
};
