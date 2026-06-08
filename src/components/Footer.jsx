export default function Footer() {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const services = ['إصلاح الشاشات', 'تغيير البطاريات', 'إصلاح الشحن', 'إصلاح السوفتوير', 'استرجاع البيانات', 'إصلاح الكاميرا']
  const quickLinks = [
    { href: '#home', label: 'الرئيسية' }, { href: '#products', label: 'المنتجات' },
    { href: '#why-us', label: 'لماذا نحن' }, { href: '#testimonials', label: 'آراء العملاء' },
    { href: '#faq', label: 'الأسئلة الشائعة' }, { href: '#contact', label: 'تواصل معنا' },
  ]
  const socials = [
    { icon: 'fab fa-facebook-f', href: '#' }, { icon: 'fab fa-instagram', href: '#' },
    { icon: 'fab fa-tiktok', href: '#' }, { icon: 'fab fa-youtube', href: '#' },
    { icon: 'fab fa-whatsapp', href: 'https://wa.me/213555000000', color: '#25d366' },
  ]

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="logo">
              <div className="logo-icon" style={{ width: 38, height: 38, fontSize: '1rem' }}>⚡</div>
              <div className="logo-text" style={{ fontSize: '1rem' }}>الكترو <span>المخيتار</span></div>
            </div>
            <p>متخصصون في إصلاح الهواتف الذكية وبيع الإكسسوارات بخبرة تقنية تتجاوز 5 سنوات وأكثر من 5000 عملية إصلاح ناجحة.</p>
            <div className="footer-social">
              {socials.map((s, i) => (
                <a key={i} href={s.href} className="social-link" style={s.color ? { color: s.color } : {}}>
                  <i className={s.icon}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="footer-col">
            <h4>الخدمات</h4>
            <ul className="footer-links">
              {services.map((s) => <li key={s}><a href="#services" onClick={(e) => { e.preventDefault(); scrollTo('#services') }}>{s}</a></li>)}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>روابط سريعة</h4>
            <ul className="footer-links">
              {quickLinks.map((l) => (
                <li key={l.href}><a href={l.href} onClick={(e) => { e.preventDefault(); scrollTo(l.href) }}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div className="footer-col">
            <h4>ساعات العمل</h4>
            <div className="footer-hours">
              <p>السبت - الخميس <span>9:00 - 20:00</span></p>
              <p>الجمعة <span>14:00 - 20:00</span></p>
              <p style={{ marginTop: 12, color: 'var(--accent-green)', fontWeight: 700, fontSize: '0.82rem' }}>
                <i className="fas fa-circle" style={{ fontSize: '0.6rem' }}></i> متاح الآن
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 <span>الكترو المخيتار</span>. جميع الحقوق محفوظة.</p>
          <p>صُنع بـ ❤️ في <span>الجزائر</span></p>
        </div>
      </div>
    </footer>
  )
}
