import { TESTIMONIALS } from '../data/data'

export default function Testimonials() {
  return (
    <section className="section" id="testimonials" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="testimonials-header reveal">
          <div className="section-label">آراء العملاء</div>
          <h2 className="section-title">
            ماذا يقول <span className="text-gradient">عملاؤنا</span>
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            أكثر من 3000 عميل راضٍ يثق بخبرتنا وجودة خدماتنا.
          </p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((t) => (
            <div className="testi-card reveal" key={t.name}>
              <div className="testi-stars">{'★'.repeat(t.stars)}</div>
              <p className="testi-text">"{t.text}"</p>
              <div className="testi-author">
                <img src={t.avatar} alt={t.name} className="testi-avatar" loading="lazy" />
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
