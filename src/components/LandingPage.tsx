import { useState } from 'react';
import {
  ArrowDown,
  Briefcase,
  Check,
  CheckSquare,
  Clock,
  Sparkles,
} from 'lucide-react';
import { MainTab } from '../types/app';
import { LANDING_COPY, LandingLang } from '../utils/landingCopy';
import {
  HeroCardCornerArt,
  HeroScallopWave,
  ManageAllLogo,
  OrganicSectionWave,
  ShowcaseCardArt,
  SubtleGeometricBackdrop,
  SubtleHiddenHeroBackdrop,
  ZigZagSideIllustration,
} from './LandingMascot';

interface LandingPageProps {
  onEnterApp: (initialTab?: MainTab) => void;
}

export function LandingPage({ onEnterApp }: LandingPageProps) {
  const [lang, setLang] = useState<LandingLang>('vi');

  // Interactive Golden Phone 1 (Checklist)
  const [demoDoneIds, setDemoDoneIds] = useState<Record<number, boolean>>({
    1: true,
    2: false,
    3: false,
  });

  // Interactive Golden Phone 2 (1-Tap Shift Tracker)
  const [demoShifts, setDemoShifts] = useState<Record<string, boolean>>({
    T2: true,
    T3: false,
    T4: true,
    T5: false,
    T6: true,
    T7: true,
    CN: false,
  });

  const t = LANDING_COPY[lang];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleDemoTask = (id: number) => {
    setDemoDoneIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleDemoShift = (day: string) => {
    setDemoShifts((prev) => ({ ...prev, [day]: !prev[day] }));
  };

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

  const shiftDaysCount = Object.values(demoShifts).filter(Boolean).length;
  const shiftHoursCount = shiftDaysCount * 4;
  const shiftPayK = shiftHoursCount * 30;
  const doneCount = Object.values(demoDoneIds).filter(Boolean).length;

  return (
    <div className="storybook-landing">
      {/* =========================================================
          SECTION 1: CLEAN HEADER + HERO WITH SUBTLE HIDDEN BACKDROP
          ========================================================= */}
      <section id="trang-chu" className="sb-hero-wrapper">
        <SubtleHiddenHeroBackdrop />

        <div className="sb-container">
          {/* Clean Top Navigation */}
          <header className="sb-nav">
            <a
              href="#trang-chu"
              className="sb-brand"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('trang-chu');
              }}
            >
              <ManageAllLogo size={38} />
              <span>ManageAll</span>
            </a>

            <nav className="sb-nav-links" aria-label="Điều hướng trang chủ">
              <a
                href="#trang-chu"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('trang-chu');
                }}
              >
                {t.nav.home}
              </a>
              <a
                href="#kham-pha"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('kham-pha');
                }}
              >
                {t.nav.explore}
              </a>
              <a
                href="#tinh-nang"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('tinh-nang');
                }}
              >
                {t.nav.features}
              </a>
              <a
                href="#thong-ke"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('thong-ke');
                }}
              >
                {t.nav.stats}
              </a>
            </nav>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="sb-lang-toggle" role="group" aria-label="Language">
                <button
                  type="button"
                  className={`sb-lang-btn ${lang === 'vi' ? 'active' : ''}`}
                  onClick={() => setLang('vi')}
                >
                  VI
                </button>
                <button
                  type="button"
                  className={`sb-lang-btn ${lang === 'en' ? 'active' : ''}`}
                  onClick={() => setLang('en')}
                >
                  EN
                </button>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onEnterApp('today')}
              >
                {t.nav.cta}
              </button>
            </div>
          </header>

          {/* Hero Two-Column Content */}
          <div className="sb-hero-grid">
            <div className="sb-hero-copy">
              <h1 className="sb-hero-h1">
                {t.hero.pill1}
                <br />
                {t.hero.connector}{' '}
                <span className="sb-green-pill">{t.hero.pill2}</span>
                <br />
                {t.hero.tail}
              </h1>

              <p className="sb-hero-sub">{t.hero.sub}</p>

              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => onEnterApp('today')}
              >
                {t.hero.cta}
              </button>
            </div>

            {/* Hero Right: Enlarged Interactive Workspace Snapshot + Corner Stationery Art */}
            <div className="sb-hero-preview-stage">
              <div className="sb-speech-pill sb-bubble-1">{t.hero.bubbles[0]}</div>
              <div className="sb-speech-pill sb-bubble-2">{t.hero.bubbles[3]}</div>

              <div className="sb-hero-preview-card">
                <HeroCardCornerArt />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingRight: 44 }}>
                  <span className="tag-pill tag-teal">
                    <Sparkles size={13} /> {t.zigzag1.phoneTitle}
                  </span>
                  <span className="tag-pill tag-honey">
                    {shiftDaysCount} {lang === 'vi' ? 'ngày' : 'days'} · {shiftHoursCount}h
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 5 }}>
                  {weekdaysOrder.map((dKey) => {
                    const active = Boolean(demoShifts[dKey]);
                    return (
                      <button
                        key={dKey}
                        type="button"
                        onClick={() => toggleDemoShift(dKey)}
                        style={{
                          padding: '7px 0',
                          borderRadius: 10,
                          border: active ? 'none' : '1px solid rgba(30, 43, 51, 0.12)',
                          background: active ? 'var(--leaf)' : '#F7F8F6',
                          color: active ? '#ffffff' : 'var(--ink)',
                          fontFamily: 'var(--font-display)',
                          fontWeight: 800,
                          fontSize: '0.76rem',
                          cursor: 'pointer',
                        }}
                      >
                        {lang === 'vi' ? dKey : weekdaysEn[dKey]}
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {t.zigzag1.tasks.slice(0, 2).map((task) => {
                    const isDone = Boolean(demoDoneIds[task.id]);
                    return (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => toggleDemoTask(task.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 9,
                          padding: '8px 11px',
                          borderRadius: 13,
                          border: isDone
                            ? '1.5px solid rgba(92, 166, 43, 0.4)'
                            : '1px solid rgba(30, 43, 51, 0.1)',
                          background: isDone ? '#E9F3E6' : '#F7F8F6',
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                      >
                        <span
                          className={`paper-check ${isDone ? 'checked' : ''}`}
                          style={{ width: 20, height: 20, minWidth: 20, borderRadius: 99 }}
                        >
                          {isDone && <Check size={12} strokeWidth={3} />}
                        </span>
                        <span style={{ flex: 1, minWidth: 0 }}>
                          <span
                            style={{
                              display: 'block',
                              fontSize: '0.8rem',
                              fontWeight: 700,
                              color: 'var(--ink)',
                              textDecoration: isDone ? 'line-through' : 'none',
                            }}
                          >
                            {task.text}
                          </span>
                          <span style={{ fontSize: '0.7rem', color: 'var(--muted)', fontWeight: 600 }}>
                            {task.meta}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Centered Scroll Down Button */}
        <a
          href="#kham-pha"
          className="sb-scroll-cue"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('kham-pha');
          }}
        >
          <span className="sb-scroll-circle">
            <ArrowDown size={18} />
          </span>
          <span>{t.hero.scrollLabel}</span>
        </a>

        {/* Organic Scalloped Cloud Wave into Section 2 (#F7F8F6) */}
        <HeroScallopWave fill="#F7F8F6" />
      </section>

      {/* =========================================================
          SECTION 2: 4 TILTED SHOWCASE CARDS (#F7F8F6 + GEO LINES)
          ========================================================= */}
      <section id="kham-pha" className="sb-showcase-section">
        <SubtleGeometricBackdrop />

        <div className="sb-container">
          <div className="sb-section-header">
            <span className="sb-pill-eyebrow">
              <Sparkles size={14} /> {t.showcase.eyebrow}
            </span>
            <h2>{t.showcase.heading}</h2>
            <p>{t.showcase.sub}</p>
          </div>

          <div className="sb-cards-grid">
            {t.showcase.cards.map((card, idx) => (
              <article
                key={card.id}
                className="sb-tilt-card"
                role="button"
                tabIndex={0}
                onClick={() => onEnterApp(card.targetTab)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onEnterApp(card.targetTab);
                  }
                }}
              >
                <div className="sb-card-art-wrap">
                  <ShowcaseCardArt index={idx} />
                  <span className="sb-card-corner-tag">{card.tag}</span>
                </div>

                <div style={{ padding: '0 4px' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, marginBottom: 6 }}>
                    {card.title}
                  </h3>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7,
                      fontSize: '0.82rem',
                      color: 'var(--muted)',
                      fontWeight: 600,
                    }}
                  >
                    <ManageAllLogo size={20} />
                    <span>{card.subtitle}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <OrganicSectionWave topBg="#F7F8F6" bottomFill="#FFFFFF" />

      {/* =========================================================
          SECTION 3: 2 ZIG-ZAG FEATURE BLOCKS WITH GOLDEN PHONES
          ========================================================= */}
      <section id="tinh-nang" className="sb-zigzag-section">
        <div className="sb-container">
          {/* ZIG-ZAG 1: Text Left | Golden Phone + Desk Illustration Right */}
          <div className="sb-zigzag-row">
            <div className="sb-zigzag-copy">
              <span className="sb-outline-tag">
                <CheckSquare size={15} color="var(--leaf)" />
                {t.zigzag1.tag}
              </span>
              <h3>{t.zigzag1.heading}</h3>
              <p>{t.zigzag1.body}</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onEnterApp('tasks')}
              >
                {t.zigzag1.cta}
              </button>
            </div>

            <div className="sb-phone-stage">
              <div className="sb-phone-with-grass">
                <div className="sb-golden-phone">
                  <div className="sb-golden-phone-screen">
                    <div
                      style={{
                        background: 'linear-gradient(135deg, #2EA7E0 0%, #5CA62B 100%)',
                        borderRadius: 16,
                        padding: '12px 13px',
                        color: '#ffffff',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.86rem' }}>
                          {t.zigzag1.phoneTitle}
                        </span>
                        <span
                          style={{
                            background: 'rgba(255,255,255,0.24)',
                            padding: '2px 8px',
                            borderRadius: 99,
                            fontSize: '0.7rem',
                            fontWeight: 800,
                          }}
                        >
                          {doneCount}/{t.zigzag1.tasks.length}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.72rem', opacity: 0.92, marginTop: 3 }}>
                        {t.zigzag1.phoneBadge}
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                      {t.zigzag1.tasks.map((task) => {
                        const isDone = Boolean(demoDoneIds[task.id]);
                        return (
                          <button
                            key={task.id}
                            type="button"
                            onClick={() => toggleDemoTask(task.id)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 9,
                              padding: '8px 10px',
                              borderRadius: 13,
                              border: isDone
                                ? '1.5px solid rgba(92, 166, 43, 0.45)'
                                : '1.5px solid rgba(30, 43, 51, 0.1)',
                              background: isDone ? '#E9F3E6' : '#F7F8F6',
                              cursor: 'pointer',
                              textAlign: 'left',
                            }}
                          >
                            <span
                              className={`paper-check ${isDone ? 'checked' : ''}`}
                              style={{ width: 20, height: 20, minWidth: 20, borderRadius: 99 }}
                            >
                              {isDone && <Check size={12} strokeWidth={3} />}
                            </span>
                            <span style={{ flex: 1, minWidth: 0 }}>
                              <span
                                style={{
                                  display: 'block',
                                  fontSize: '0.76rem',
                                  fontWeight: 700,
                                  color: 'var(--ink)',
                                  textDecoration: isDone ? 'line-through' : 'none',
                                }}
                              >
                                {task.text}
                              </span>
                              <span
                                style={{
                                  display: 'block',
                                  fontSize: '0.67rem',
                                  fontWeight: 700,
                                  color: isDone ? 'var(--primary-ink)' : 'var(--muted)',
                                }}
                              >
                                {task.meta}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <div className="sb-meadow-pedestal" />
              </div>

              <ZigZagSideIllustration variant="tasks" />
            </div>
          </div>

          {/* ZIG-ZAG 2: Clock Illustration + Golden Phone Left | Text Right */}
          <div className="sb-zigzag-row reverse">
            <div className="sb-phone-stage">
              <ZigZagSideIllustration variant="shifts" />

              <div className="sb-phone-with-grass">
                <div className="sb-golden-phone">
                  <div className="sb-golden-phone-screen">
                    <div
                      style={{
                        background: 'linear-gradient(135deg, #5CA62B 0%, #3E8E22 100%)',
                        borderRadius: 16,
                        padding: '12px 13px',
                        color: '#ffffff',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.84rem' }}>
                          {t.zigzag2.phoneTitle}
                        </span>
                        <Clock size={15} />
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 900,
                          fontSize: '1.25rem',
                          marginTop: 4,
                        }}
                      >
                        {shiftDaysCount} {lang === 'vi' ? 'ngày' : 'days'} · {shiftHoursCount}h
                      </div>
                      <div style={{ fontSize: '0.73rem', opacity: 0.92 }}>
                        ≈ {shiftPayK.toLocaleString('vi-VN')}.000 ₫
                      </div>
                    </div>

                    <div style={{ fontSize: '0.72rem', color: 'var(--muted)', fontWeight: 600 }}>
                      {t.zigzag2.phoneSub}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
                      {weekdaysOrder.map((dKey) => {
                        const active = Boolean(demoShifts[dKey]);
                        return (
                          <button
                            key={dKey}
                            type="button"
                            onClick={() => toggleDemoShift(dKey)}
                            style={{
                              padding: '7px 0',
                              borderRadius: 10,
                              border: active ? 'none' : '1px solid rgba(30, 43, 51, 0.14)',
                              background: active ? 'var(--leaf)' : '#F7F8F6',
                              color: active ? '#ffffff' : 'var(--ink)',
                              fontFamily: 'var(--font-display)',
                              fontWeight: 800,
                              fontSize: '0.72rem',
                              cursor: 'pointer',
                            }}
                          >
                            {lang === 'vi' ? dKey : weekdaysEn[dKey]}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      style={{ width: '100%', height: 34, fontSize: '0.8rem' }}
                      onClick={() => onEnterApp('work')}
                    >
                      {t.zigzag2.cta}
                    </button>
                  </div>
                </div>
                <div className="sb-meadow-pedestal" />
              </div>
            </div>

            <div className="sb-zigzag-copy">
              <span className="sb-outline-tag">
                <Briefcase size={15} color="var(--amber-hover)" />
                {t.zigzag2.tag}
              </span>
              <h3>{t.zigzag2.heading}</h3>
              <p>{t.zigzag2.body}</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onEnterApp('work')}
              >
                {t.zigzag2.cta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 4: WAVY SAGE-GREEN STATS BAND (#E9F3E6)
          ========================================================= */}
      <OrganicSectionWave topBg="#FFFFFF" bottomFill="#E9F3E6" />

      <section id="thong-ke" className="sb-stats-band">
        <div className="sb-container">
          <div className="sb-stats-grid">
            {t.stats.items.map((st, i) => (
              <div key={i}>
                <div className="sb-stat-label">{st.label}</div>
                <div className="sb-stat-value">{st.value}</div>
                <div className="sb-stat-sub">{st.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OrganicSectionWave topBg="#E9F3E6" bottomFill="#EFF8FD" flip />

      {/* =========================================================
          SECTION 5 & 6: SUBTLE HIDDEN MEADOW CLOSING CTA & FOOTER
          ========================================================= */}
      <section id="bat-dau" className="sb-closing-meadow">
        <SubtleHiddenHeroBackdrop />

        <div className="sb-closing-cta-box">
          <h2>{t.closing.heading}</h2>
          <p>{t.closing.sub}</p>
          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={() => onEnterApp('today')}
          >
            {t.closing.cta}
          </button>
        </div>

        <footer className="sb-footer-bar">
          <div
            className="sb-container"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              fontSize: '0.86rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800 }}>
              <ManageAllLogo size={26} />
              <span>{t.closing.copyright}</span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, fontWeight: 700 }}>
              <a
                href="#trang-chu"
                style={{ color: 'var(--ink-soft)', textDecoration: 'none' }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('trang-chu');
                }}
              >
                {t.nav.home}
              </a>
              <a
                href="#kham-pha"
                style={{ color: 'var(--ink-soft)', textDecoration: 'none' }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('kham-pha');
                }}
              >
                {t.nav.explore}
              </a>
              <a
                href="#tinh-nang"
                style={{ color: 'var(--ink-soft)', textDecoration: 'none' }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('tinh-nang');
                }}
              >
                {t.nav.features}
              </a>
              <a
                href="#app"
                style={{ color: 'var(--leaf-dark)', textDecoration: 'none' }}
                onClick={(e) => {
                  e.preventDefault();
                  onEnterApp('today');
                }}
              >
                {t.nav.cta} →
              </a>
            </div>
          </div>
        </footer>
      </section>
    </div>
  );
}
