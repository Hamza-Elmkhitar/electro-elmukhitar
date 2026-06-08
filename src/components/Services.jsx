import { SERVICES } from '../data/data'

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="services-header reveal">
          <div className="section-label">خدماتنا</div>
          <h2 className="section-title">
            كل ما يحتاجه هاتفك في <span className="text-gradient">مكان واحد</span>
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            نقدم خدمات صيانة شاملة واحترافية لجميع أنواع الهواتف الذكية بأسرع وقت وأعلى جودة.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((s) => (
            <div className="service-card reveal" key={s.title}>
              <div className="service-icon">
                <i className={`fas ${s.icon}`}></i>
              </div>
              <div className="service-title">{s.title}</div>
              <div className="service-desc">{s.desc}</div>
              <div className="service-arrow">اعرف أكثر ←</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
