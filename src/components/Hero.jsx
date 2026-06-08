export default function Hero() {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="home">
      <div className="hero-bg-grid"></div>
      <div className="hero-glow-1"></div>
      <div className="hero-glow-2"></div>

      <div className="container">
        <div className="hero-content">
          {/* Text */}
          <div className="hero-text">
            <div className="hero-badge">
              <i className="fas fa-bolt" style={{ color: 'var(--accent-green)' }}></i>
              خبرة تقنية موثوقة منذ 2019
            </div>
            <h1 className="hero-title">
              حلول احترافية<br />
              <span className="text-gradient">لإصلاح هاتفك</span><br />
              وكل ما تحتاجه
            </h1>
            <p className="hero-desc">
              إصلاح الشاشات، البطاريات، منافذ الشحن، السوفت وير، وبيع أحدث الإكسسوارات
              وقطع الغيار. جميع الخدمات في مكان واحد بضمان حقيقي.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={() => scrollTo('#contact')}>
                <i className="fas fa-wrench"></i> احجز إصلاح الآن
              </button>
              <button className="btn btn-secondary" onClick={() => scrollTo('#products')}>
                <i className="fas fa-shopping-bag"></i> تصفح المنتجات
              </button>
            </div>
            <div className="hero-stats">
              {[
                { num: '+5000', label: 'عملية إصلاح' },
                { num: '+3000', label: 'عميل راضٍ' },
                { num: '+5', label: 'سنوات خبرة' },
              ].map((s) => (
                <div className="hero-stat-item" key={s.label}>
                  <div className="hero-stat-num">{s.num}</div>
                  <div className="hero-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="hero-visual">
            <div className="hero-phone-wrapper">
              <img
                src="https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80"
                alt="إصلاح هواتف ذكية"
                className="hero-phone-img"
                loading="eager"
              />
              <div className="hero-floating-card card-1">
                <div className="fc-icon"><i className="fas fa-check"></i></div>
                <div>
                  <div className="fc-text">إصلاح سريع</div>
                  <div className="fc-sub">30 دقيقة - ساعة</div>
                </div>
              </div>
              <div className="hero-floating-card card-2">
                <div className="fc-icon"><i className="fas fa-shield-alt"></i></div>
                <div>
                  <div className="fc-text">ضمان 3 أشهر</div>
                  <div className="fc-sub">على جميع الإصلاحات</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
