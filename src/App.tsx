import { useMemo, useState, type FormEvent } from 'react'
import {
  DAYS,
  NAV,
  REVIEWS,
  SERVICES,
  SERVICES_OPTIONS,
  STATS,
  TIMES,
  WHY_POINTS,
} from './data'
import {
  CalendarIcon,
  CheckIcon,
  Chevron,
  CloseIcon,
  FitLogo,
  HandArrow,
  MenuIcon,
  PhoneIcon,
  PinIcon,
  SendIcon,
  StarIcon,
  serviceGlyph,
} from './components/Icons'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('الرئيسية')
  const [reviewIndex, setReviewIndex] = useState(0)
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({
    service: '',
    day: '',
    time: '',
  })

  const visibleReviews = useMemo(() => {
    return [0, 1, 2].map((offset) => REVIEWS[(reviewIndex + offset) % REVIEWS.length])
  }, [reviewIndex])

  const go = (id: string, label?: string) => {
    setMenuOpen(false)
    if (label) setActive(label)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.service || !form.day || !form.time) return
    setDone(true)
  }

  return (
    <div className="page">
      <header className="header">
        <div className="header__inner">
          <a
            href="#home"
            className="brand"
            onClick={(e) => {
              e.preventDefault()
              go('home', 'الرئيسية')
            }}
          >
            <FitLogo />
            <span>
              <strong>FitZone</strong>
              <small>FITNESS CENTER</small>
            </span>
          </a>

          <nav className={`nav${menuOpen ? ' is-open' : ''}`} aria-label="القائمة">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={`#${item.href}`}
                className={active === item.label ? 'is-active' : ''}
                onClick={(e) => {
                  e.preventDefault()
                  go(item.href, item.label)
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button type="button" className="btn btn--red header__cta" onClick={() => go('booking', 'الأسعار')}>
            <CalendarIcon />
            احجز الآن
          </button>

          <button
            type="button"
            className="burger"
            aria-label="القائمة"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero__bg">
            <img src="/images/hero-couple.jpg" alt="رياضي ورياضية في الجيم" />
            <div className="hero__shade" />
          </div>

          <div className="hero__content">
            <p className="hero__eyebrow">كن أقوى.. كن أكثر صحة</p>
            <h1>
              مع مركزنا الرياضي <span>حقق أهدافك</span>
            </h1>
            <p className="hero__desc">
              بيئة رياضية متكاملة.. مدربين محترفين وأحدث الأجهزة الرياضية
            </p>
            <div className="hero__cta-wrap">
              <button type="button" className="btn btn--red btn--lg" onClick={() => go('booking')}>
                <CalendarIcon />
                احجز الآن
              </button>
              <HandArrow className="hero__arrow" />
            </div>
          </div>

          <div className="hero__swoosh" aria-hidden>
            <span>Stronger Than Yesterday</span>
          </div>
        </section>

        <section className="section services" id="services">
          <div className="section__head">
            <h2>خدماتنا</h2>
            <p>برامج متنوعة تناسب كل المستويات لتحقيق أفضل النتائج</p>
          </div>
          <div className="services__grid">
            {SERVICES.map((s) => (
              <article key={s.title} className="service-card">
                <img src={s.image} alt={s.title} loading="lazy" />
                <div className="service-card__body">
                  <h3>{s.title}</h3>
                  <span className="service-card__icon">{serviceGlyph(s.icon)}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section about" id="about">
          <div className="section__head">
            <h2>لماذا تختارنا ؟</h2>
          </div>
          <div className="about__grid">
            <ul className="why-list">
              {WHY_POINTS.map((point) => (
                <li key={point}>
                  <span className="why-list__check">
                    <CheckIcon size={16} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="stats">
              {STATS.map((stat) => (
                <div key={stat.value} className="stat-card">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="about__media">
              <img src="/images/athlete-back.jpg" alt="رياضي محترف" loading="lazy" />
            </div>
          </div>
        </section>

        <section className="section booking" id="booking">
          <div className="booking__panel">
            <div className="booking__media">
              <img src="/images/booking.jpg" alt="معدات رياضية" loading="lazy" />
            </div>
            <form className="booking__form" onSubmit={submit}>
              <h2>احجز موعدك الآن</h2>

              <label className="select">
                <span className="sr-only">اختر الخدمة</span>
                <select
                  required
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  <option value="" disabled>
                    اختر الخدمة
                  </option>
                  {SERVICES_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </label>

              <label className="select">
                <span className="sr-only">اختر اليوم</span>
                <select
                  required
                  value={form.day}
                  onChange={(e) => setForm({ ...form, day: e.target.value })}
                >
                  <option value="" disabled>
                    اختر اليوم
                  </option>
                  {DAYS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>

              <label className="select">
                <span className="sr-only">اختر الوقت</span>
                <select
                  required
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                >
                  <option value="" disabled>
                    اختر الوقت
                  </option>
                  {TIMES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>

              <button type="submit" className="btn btn--red btn--wide">
                <SendIcon />
                حجز الموعد
              </button>
              {done && <p className="form-ok">تم حجز الموعد بنجاح</p>}
            </form>
          </div>
        </section>

        <section className="section reviews" id="reviews">
          <div className="section__head">
            <h2>أراء عملائنا</h2>
          </div>
          <div className="reviews__wrap">
            <button
              type="button"
              className="reviews__arrow"
              aria-label="السابق"
              onClick={() => setReviewIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)}
            >
              <Chevron dir="right" />
            </button>

            <div className="reviews__track">
              {visibleReviews.map((r) => (
                <article key={r.name + r.text} className="review-card">
                  <div className="review-card__stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon key={i} />
                    ))}
                  </div>
                  <p>{r.text}</p>
                  <div className="review-card__user">
                    <img src={r.avatar} alt={r.name} />
                    <strong>{r.name}</strong>
                  </div>
                </article>
              ))}
            </div>

            <button
              type="button"
              className="reviews__arrow"
              aria-label="التالي"
              onClick={() => setReviewIndex((i) => (i + 1) % REVIEWS.length)}
            >
              <Chevron dir="left" />
            </button>
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="footer__top">
          <div className="brand brand--footer">
            <FitLogo size={40} />
            <span>
              <strong>FitZone</strong>
              <small>FITNESS CENTER</small>
            </span>
          </div>

          <div className="footer__meta">
            <div className="footer__social">
              {['f', 'ig', 'yt', 'tt'].map((s) => (
                <a key={s} href="#contact" aria-label={s}>
                  {s === 'f' ? 'f' : s === 'ig' ? '◎' : s === 'yt' ? '▶' : '♪'}
                </a>
              ))}
            </div>
            <div className="footer__info">
              <span>
                <PinIcon /> 123 شارع الرياض، القاهرة
              </span>
              <span>
                <PhoneIcon /> 01012345678
              </span>
            </div>
          </div>
        </div>
        <div className="footer__copy">جميع الحقوق محفوظة FitZone 2024 ©</div>
      </footer>

    </div>
  )
}
