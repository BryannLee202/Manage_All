import { useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  Briefcase,
  CalendarDays,
  Check,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Sparkles,
  Sun,
  X,
  Zap,
} from 'lucide-react';
import { MainTab } from '../types/app';
import { LANDING_COPY, LandingLang } from '../utils/landingCopy';
import {
  CharmCheckStamp,
  CharmClockBadge,
  CharmStarPin,
  ScenicStudyBackdrop,
  TichTacMascot,
} from './LandingMascot';

interface LandingPageProps {
  onEnterApp: (initialTab?: MainTab) => void;
}

const SECTION_IDS = ['gioi-thieu', 'xem-app', 'cau-chuyen', 'hoi-dap', 'bat-dau'] as const;

export function LandingPage({ onEnterApp }: LandingPageProps) {
  const [lang, setLang] = useState<LandingLang>('vi');
  const [activeSection, setActiveSection] = useState<string>('gioi-thieu');
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [activeSlide, setActiveSlide] = useState<number>(0);

  // Interactive Live Hero Phone State
  const [demoShifts, setDemoShifts] = useState<Record<string, boolean>>({
    T2: true,
    T3: false,
    T4: false,
    T5: true,
    T6: false,
    T7: true,
    CN: false,
  });
  const [demoTasks, setDemoTasks] = useState([
    { id: 1, vi: 'Nộp báo cáo Thiết kế mạng (23:59)', en: 'Submit Network Design Report (23:59)', done: false },
    { id: 2, vi: 'Ôn nhanh 5 câu trắc nghiệm tối', en: 'Review 5 evening quiz questions', done: true },
  ]);
  const [mascotMood, setMascotMood] = useState<'default' | 'task' | 'shift'>('default');

  // Floating Assistant Helper State
  const [helperOpen, setHelperOpen] = useState(false);
  const [helperAnswer, setHelperAnswer] = useState<string | null>(null);

  const trackRef = useRef<HTMLDivElement>(null);
  const t = LANDING_COPY[lang];

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.15, 0.4, 0.7] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToSlide = (idx: number) => {
    const total = t.showcase.slides.length;
    const clamped = (idx + total) % total;
    setActiveSlide(clamped);
    const track = trackRef.current;
    if (!track) return;
    const cardWidth = 276; // 258px + 18px gap
    track.scrollTo({ left: clamped * cardWidth, behavior: 'smooth' });
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const idx = Math.round(track.scrollLeft / 276);
    if (idx >= 0 && idx < t.showcase.slides.length && idx !== activeSlide) {
      setActiveSlide(idx);
    }
  };

  const toggleDemoDay = (dayKey: string) => {
    setDemoShifts((prev) => ({ ...prev, [dayKey]: !prev[dayKey] }));
    setMascotMood('shift');
  };

  const toggleDemoTask = (id: number) => {
    setDemoTasks((prev) => prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
    setMascotMood('task');
  };

  const activeShiftDays = Object.values(demoShifts).filter(Boolean).length;
  const activeShiftHours = activeShiftDays * 4;
  const doneTaskCount = demoTasks.filter((x) => x.done).length;

  const mascotSpeech =
    mascotMood === 'task'
      ? t.hero.mascotTaskReact
      : mascotMood === 'shift'
        ? t.hero.mascotShiftReact
        : t.hero.mascotDefault;

  const railItems = [
    { id: 'gioi-thieu', label: t.rail.hero },
    { id: 'xem-app', label: t.rail.showcase },
    { id: 'cau-chuyen', label: t.rail.story },
    { id: 'hoi-dap', label: t.rail.faq },
    { id: 'bat-dau', label: t.rail.start },
  ];

  const weekdaysOrder = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  const weekdaysEn: Record<string, string> = {
    T2: 'M',
    T3: 'T',
    T4: 'W',
    T5: 'T',
    T6: 'F',
    T7: 'S',
    CN: 'S',
  };

  return (
    <div className="landing-wrap">
      <ScenicStudyBackdrop />

      {/* Sticky Header */}
      <header className="app-header">
        <div className="app-header-inner">
          <a
            href="#gioi-thieu"
            className="brand-mark"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('gioi-thieu');
            }}
          >
            <TichTacMascot size={38} />
            <span>ManageAll</span>
          </a>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="pill-switch" role="group" aria-label="Ngôn ngữ / Language">
              <button
                type="button"
                className={`pill-switch-item ${lang === 'vi' ? 'active' : ''}`}
                style={{ padding: '5px 12px', fontSize: '0.84rem' }}
                onClick={() => {
                  setLang('vi');
                  setHelperAnswer(null);
                }}
              >
                VI
              </button>
              <button
                type="button"
                className={`pill-switch-item ${lang === 'en' ? 'active' : ''}`}
                style={{ padding: '5px 12px', fontSize: '0.84rem' }}
                onClick={() => {
                  setLang('en');
                  setHelperAnswer(null);
                }}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-sm btn-sheen"
              onClick={() => onEnterApp('today')}
            >
              <Zap size={16} className="hide-xs" />
              <span>{t.headerCta}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Right Notebook Index Rail */}
      <nav className="side-rail" aria-label="Mục lục trang giới thiệu">
        {railItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`side-rail-btn ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => scrollToSection(item.id)}
            aria-label={item.label}
          >
            <span className="side-rail-tick" />
            <span className="side-rail-tooltip">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Main Container */}
      <div className="landing-container">
        {/* 1. HERO SECTION */}
        <section id="gioi-thieu" className="landing-hero">
          <div>
            <div className="hero-eyebrow">
              <Sparkles size={15} />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="hero-title">
              {t.hero.titleLine1}
              <br />
              {t.hero.titleLine2}
              <span className="accent-line">{t.hero.titleAccent}</span>
            </h1>

            <p className="hero-lead">{t.hero.lead}</p>

            <div className="hero-cta-row">
              <button
                type="button"
                className="btn btn-primary btn-lg btn-sheen"
                onClick={() => onEnterApp('today')}
              >
                <Zap size={19} />
                <span>{t.hero.primaryCta}</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-lg"
                onClick={() => scrollToSection('xem-app')}
              >
                <Eye size={19} />
                <span>{t.hero.secondaryCta}</span>
              </button>
            </div>

            <div className="hero-trust-strip">
              <span className="trust-chip">
                <CheckCircle2 size={14} color="var(--primary-ink)" /> {t.hero.trust1}
              </span>
              <span className="trust-chip">
                <CheckCircle2 size={14} color="var(--primary-ink)" /> {t.hero.trust2}
              </span>
              <span className="trust-chip">
                <CheckCircle2 size={14} color="var(--primary-ink)" /> {t.hero.trust3}
              </span>
            </div>
          </div>

          {/* Interactive Phone + Mascot Sticky-Note Stage */}
          <div className="hero-stage">
            {/* Overlapping Sticky-Note Mascot Speech */}
            <div className="mascot-note-bubble">
              <span className="washi-tape" />
              <TichTacMascot size={42} />
              <p
                style={{
                  margin: 0,
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  color: 'var(--ink)',
                  lineHeight: 1.45,
                }}
              >
                {mascotSpeech}
              </p>
            </div>

            {/* Floating Stationery Charms */}
            <div className="floating-charm charm-1">
              <CharmStarPin />
            </div>
            <div className="floating-charm charm-2">
              <CharmClockBadge />
            </div>
            <div className="floating-charm charm-3">
              <CharmCheckStamp />
            </div>

            {/* Live Interactive Phone Frame */}
            <div className="hero-phone" aria-label="Bản xem trước tương tác trực tiếp">
              <div className="hero-phone-notch" />

              <div className="hero-phone-screen">
                {/* Top Filter/Progress Chips */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                  <div
                    className="paper-card-sm"
                    style={{
                      padding: '5px 6px',
                      textAlign: 'center',
                      background: 'var(--teal-wash)',
                      borderColor: 'var(--primary-edge)',
                    }}
                  >
                    <div style={{ fontSize: '0.68rem', fontWeight: 800, color: 'var(--primary-ink)' }}>
                      {t.phone.chipStudy} {doneTaskCount}/{demoTasks.length}
                    </div>
                  </div>
                  <div
                    className="paper-card-sm"
                    style={{ padding: '5px 6px', textAlign: 'center', background: 'var(--honey-wash)' }}
                  >
                    <div style={{ fontSize: '0.68rem', fontWeight: 800, color: 'var(--honey-ink)' }}>
                      {t.phone.chipWork} {activeShiftDays}d
                    </div>
                  </div>
                  <div
                    className="paper-card-sm"
                    style={{ padding: '5px 6px', textAlign: 'center', background: 'var(--peach-wash)' }}
                  >
                    <div style={{ fontSize: '0.68rem', fontWeight: 800, color: 'var(--peach-ink)' }}>
                      {t.phone.chipUrgent} {demoTasks.length - doneTaskCount}
                    </div>
                  </div>
                </div>

                {/* Mini Sunlit Banner Card */}
                <div
                  style={{
                    background: 'linear-gradient(135deg, #2f9e66 0%, #237a4e 100%)',
                    color: '#ffffff',
                    borderRadius: 16,
                    border: '1.8px solid var(--ink-soft)',
                    padding: '10px 12px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.88rem' }}>
                      {t.phone.bannerTitle}
                    </span>
                    <span
                      style={{
                        background: 'rgba(255,255,255,0.2)',
                        padding: '2px 8px',
                        borderRadius: 99,
                        fontSize: '0.72rem',
                        fontWeight: 800,
                      }}
                    >
                      {activeShiftHours}h · {(activeShiftHours * 30).toLocaleString('vi-VN')}k
                    </span>
                  </div>
                  <div style={{ fontSize: '0.73rem', opacity: 0.92, marginTop: 2 }}>{t.phone.bannerSub}</div>
                </div>

                {/* Interactive 1-Tap Shift Week Picker */}
                <div
                  className="paper-card-sm"
                  style={{ padding: '9px 10px', background: '#fffcf5' }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 4,
                    }}
                  >
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--ink)' }}>
                      {t.phone.quickShiftTitle}
                    </span>
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--primary-ink)' }}>
                      {activeShiftDays} {lang === 'vi' ? 'ngày' : 'days'}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--muted)', marginBottom: 6 }}>
                    {t.phone.quickShiftHint}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
                    {weekdaysOrder.map((dKey) => {
                      const active = demoShifts[dKey];
                      return (
                        <button
                          key={dKey}
                          type="button"
                          onClick={() => toggleDemoDay(dKey)}
                          style={{
                            padding: '5px 0',
                            borderRadius: 9,
                            border: active ? '1.5px solid var(--primary-edge)' : '1.5px solid rgba(77,59,44,0.28)',
                            background: active ? 'var(--primary)' : '#fff',
                            color: active ? '#fff' : 'var(--ink)',
                            fontFamily: 'var(--font-display)',
                            fontWeight: 800,
                            fontSize: '0.7rem',
                            cursor: 'pointer',
                          }}
                        >
                          {lang === 'vi' ? dKey : weekdaysEn[dKey]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Interactive Mini Task Checklist */}
                <div
                  className="paper-card-sm"
                  style={{ padding: '9px 10px', display: 'flex', flexDirection: 'column', gap: 6 }}
                >
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--ink)' }}>
                    {t.phone.tasksTitle}
                  </div>
                  {demoTasks.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleDemoTask(item.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        background: item.done ? 'var(--teal-wash)' : '#ffffff',
                        border: '1.5px solid rgba(77,59,44,0.22)',
                        borderRadius: 11,
                        padding: '6px 8px',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span
                        className={`paper-check ${item.done ? 'checked' : ''}`}
                        style={{ width: 18, height: 18, minWidth: 18, borderRadius: 6 }}
                      >
                        {item.done && <Check size={11} strokeWidth={3} />}
                      </span>
                      <span
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          color: item.done ? 'var(--muted)' : 'var(--ink)',
                          textDecoration: item.done ? 'line-through' : 'none',
                        }}
                      >
                        {lang === 'vi' ? item.vi : item.en}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Phone Bottom Mini Dock + Direct Launch */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: '#fffaf0',
                    border: '1.5px solid var(--ink-soft)',
                    borderRadius: 16,
                    padding: '6px 10px',
                  }}
                >
                  <div style={{ display: 'flex', gap: 9, color: 'var(--primary-ink)' }}>
                    <Sun size={15} />
                    <CalendarDays size={15} />
                    <CheckSquare size={15} />
                    <Briefcase size={15} />
                    <BarChart3 size={15} />
                  </div>
                  <button
                    type="button"
                    onClick={() => onEnterApp('today')}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: 'var(--primary-ink)',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 800,
                      fontSize: '0.74rem',
                      cursor: 'pointer',
                      padding: 0,
                    }}
                  >
                    {t.phone.openRealApp}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. HORIZONTAL FEATURE SHOWCASE CAROUSEL */}
        <section id="xem-app" className="landing-section">
          <div className="section-head">
            <h2>{t.showcase.heading}</h2>
            <p>{t.showcase.sub}</p>
          </div>

          <div className="paper-card showcase-shell">
            <span className="washi-tape washi-tape-green" />

            <div
              ref={trackRef}
              onScroll={handleTrackScroll}
              className="showcase-track"
            >
              {t.showcase.slides.map((slide) => (
                <div key={slide.id} className="showcase-item">
                  <div
                    className="mini-device-card"
                    role="button"
                    tabIndex={0}
                    onClick={() => onEnterApp(slide.targetTab)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onEnterApp(slide.targetTab);
                      }
                    }}
                  >
                    <div>
                      <span className={`tag-pill ${slide.badgeTone}`} style={{ marginBottom: 10 }}>
                        {slide.badge}
                      </span>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {slide.previewLines.map((line, i) => (
                          <div
                            key={i}
                            style={{
                              background:
                                line.tone === 'peach'
                                  ? '#fff1ea'
                                  : line.tone === 'honey'
                                    ? '#fff9e6'
                                    : line.tone === 'teal'
                                      ? '#ebf8f0'
                                      : '#ffffff',
                              border: '1.5px solid rgba(77,59,44,0.24)',
                              borderRadius: 12,
                              padding: '8px 10px',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 2,
                            }}
                          >
                            <span
                              style={{
                                fontSize: '0.8rem',
                                fontWeight: 700,
                                color: 'var(--ink)',
                                textDecoration: line.done ? 'line-through' : 'none',
                              }}
                            >
                              {line.label}
                            </span>
                            <span
                              style={{
                                fontSize: '0.72rem',
                                fontWeight: 800,
                                color:
                                  line.tone === 'peach'
                                    ? 'var(--peach-ink)'
                                    : line.tone === 'honey'
                                      ? 'var(--honey-ink)'
                                      : 'var(--primary-ink)',
                              }}
                            >
                              {line.meta}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 800,
                        fontSize: '0.84rem',
                        color: 'var(--primary-ink)',
                      }}
                    >
                      {t.showcase.tryBtn} →
                    </span>
                  </div>

                  <div>
                    <h3 style={{ fontSize: '1.12rem', marginBottom: 4 }}>{slide.title}</h3>
                    <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted)', lineHeight: 1.5 }}>
                      {slide.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="carousel-controls">
              <button
                type="button"
                className="circle-nav-btn"
                onClick={() => scrollToSlide(activeSlide - 1)}
                aria-label="Trước"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="carousel-dots">
                {t.showcase.slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`carousel-dot ${activeSlide === idx ? 'active' : ''}`}
                    onClick={() => scrollToSlide(idx)}
                    aria-label={s.title}
                  />
                ))}
              </div>

              <button
                type="button"
                className="circle-nav-btn"
                onClick={() => scrollToSlide(activeSlide + 1)}
                aria-label="Tiếp"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </section>

        {/* 3. STORY / VALUE CARDS */}
        <section id="cau-chuyen" className="landing-section">
          <div className="section-head">
            <h2>{t.story.heading}</h2>
            <p>{t.story.sub}</p>
          </div>

          <div className="grid-3">
            {t.story.cards.map((card, i) => (
              <article
                key={i}
                className="paper-card"
                style={{ padding: '26px 22px', display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                <span className={`washi-tape ${i === 1 ? 'washi-tape-green' : ''}`} />
                <div>
                  <span className={`tag-pill ${card.tagClass}`}>{card.tag}</span>
                </div>
                <h3 style={{ fontSize: '1.24rem', fontWeight: 800 }}>{card.title}</h3>
                <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.96rem', lineHeight: 1.62 }}>
                  {card.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 4. SINGLE-OPEN FAQ ACCORDION */}
        <section id="hoi-dap" className="landing-section">
          <div className="section-head">
            <h2>{t.faq.heading}</h2>
            <p>{t.faq.sub}</p>
          </div>

          <div className="faq-stack">
            {t.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <details
                  key={idx}
                  className="paper-details"
                  open={isOpen}
                >
                  <summary
                    onClick={(e) => {
                      e.preventDefault();
                      setOpenFaq((curr) => (curr === idx ? -1 : idx));
                    }}
                  >
                    <span>{item.q}</span>
                    <span className="chevron-circle">
                      <ChevronDown size={16} />
                    </span>
                  </summary>
                  {isOpen && (
                    <div
                      style={{
                        padding: '0 18px 16px',
                        color: 'var(--muted)',
                        fontSize: '0.96rem',
                        lineHeight: 1.62,
                        borderTop: '1.5px dashed rgba(77, 59, 44, 0.18)',
                        paddingTop: 12,
                      }}
                    >
                      {item.a}
                    </div>
                  )}
                </details>
              );
            })}
          </div>
        </section>

        {/* 5. CLOSING NOTEBOOK CTA */}
        <section id="bat-dau" className="landing-section">
          <div
            className="paper-card"
            style={{
              padding: '36px 26px',
              textAlign: 'center',
              background: 'linear-gradient(180deg, #fffaf0 0%, #f3e6cb 100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <span className="washi-tape washi-tape-green" />
            <TichTacMascot size={62} />
            <span className="tag-pill tag-honey">{t.closing.tag}</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', maxWidth: 640 }}>{t.closing.heading}</h2>
            <p style={{ margin: '0 0 6px', color: 'var(--muted)', maxWidth: 520, fontWeight: 600 }}>
              {t.closing.sub}
            </p>
            <button
              type="button"
              className="btn btn-primary btn-lg btn-sheen"
              onClick={() => onEnterApp('today')}
            >
              <Zap size={19} />
              <span>{t.closing.cta}</span>
            </button>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="landing-footer">
        <div
          className="landing-container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <div>
            <div className="brand-mark" style={{ fontSize: '1.3rem', marginBottom: 4 }}>
              <TichTacMascot size={30} />
              <span>ManageAll</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted)', fontWeight: 600 }}>
              {t.footer.tagline}
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: '0.9rem', fontWeight: 700 }}>
            {railItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                style={{ color: 'var(--ink-soft)', textDecoration: 'none' }}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div style={{ width: '100%', fontSize: '0.82rem', color: 'var(--muted)', marginTop: 4 }}>
            © {new Date().getFullYear()} ManageAll · {t.footer.madeFor}
          </div>
        </div>
      </footer>

      {/* Bottom-Right Interactive Mascot Assistant ("Hỏi Tích Tắc") */}
      {helperOpen && (
        <div className="paper-card assistant-popover">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <TichTacMascot size={32} />
              <strong style={{ fontFamily: 'var(--font-display)', color: 'var(--ink)' }}>
                {t.assistant.title}
              </strong>
            </div>
            <button
              type="button"
              onClick={() => setHelperOpen(false)}
              style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--muted)' }}
              aria-label="Đóng hộp thoại trợ lý"
            >
              <X size={18} />
            </button>
          </div>

          <div
            className="paper-recessed"
            style={{ padding: '10px 12px', fontSize: '0.88rem', color: 'var(--ink)', marginBottom: 10 }}
          >
            {helperAnswer || t.assistant.greeting}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ justifyContent: 'flex-start' }}
              onClick={() => setHelperAnswer(t.assistant.a1)}
            >
              {t.assistant.q1}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ justifyContent: 'flex-start' }}
              onClick={() => setHelperAnswer(t.assistant.a2)}
            >
              {t.assistant.q2}
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onEnterApp('today')}
            >
              <Zap size={15} /> {t.assistant.openBtn}
            </button>
          </div>
        </div>
      )}

      <div className="assistant-launcher">
        <button
          type="button"
          className="assistant-pill-label"
          onClick={() => setHelperOpen((v) => !v)}
        >
          {t.assistant.pill}
        </button>
        <button
          type="button"
          className="assistant-avatar-btn"
          onClick={() => setHelperOpen((v) => !v)}
          aria-label={t.assistant.pill}
        >
          <TichTacMascot size={42} />
          <span className="assistant-online-dot" />
        </button>
      </div>
    </div>
  );
}
