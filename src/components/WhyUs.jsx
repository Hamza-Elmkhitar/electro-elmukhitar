import { WHY_FEATURES } from '../data/data'

export default function WhyUs() {
  return (
    <section className="section why-us" id="why-us">
      <div className="container">
        <div className="why-inner">
          {/* Visual */}
          <div className="why-visual reveal">
            <img
              src="https://images.unsplash.com/photo-1581092921461-eab10380ed66?w=600&q=80"
              alt="ورشة إصلاح احترافية"
              className="why-img"
              loading="lazy"
            />
            <div className="why-stats-overlay">
              {[
                { target: 5000, label: 'عملية إصلاح' },
                { target: 3000, label: 'عميل راضٍ' },
                { target: 5, label: 'سنوات خبرة' },
              ].map((s) => (
                <div className="stat-box" key={s.label}>
                  <span className="stat-num counter" data-target={s.target}>0</span>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
              <div className="stat-box">
                <span className="stat-num">100%</span>
                <div className="stat-label">ضمان الجودة</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="why-content reveal">
            <div className="section-label">لماذا تختارنا</div>
            <h2 className="section-title">
              الثقة والجودة<br />
              <span className="text-gradient">أولويتنا دائماً</span>
            </h2>
            <p className="section-desc">
              نلتزم بتقديم أفضل خدمات صيانة الهواتف الذكية بخبرة تقنية عالية، قطع غيار أصلية،
              وضمان حقيقي على جميع الإصلاحات.
            </p>
            <div className="why-features">
              {WHY_FEATURES.map((f) => (
                <div className="why-feature" key={f.title}>
                  <div className="why-feature-icon">
                    <i className={`fas ${f.icon}`}></i>
                  </div>
                  <div className="why-feature-text">
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
