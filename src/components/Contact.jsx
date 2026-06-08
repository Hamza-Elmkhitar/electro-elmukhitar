import { useState } from 'react'

export default function Contact({ showToast }) {
  const [form, setForm] = useState({ name: '', phone: '', device: '', problem: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    showToast()
    setForm({ name: '', phone: '', device: '', problem: '' })
  }

  const contactItems = [
    { href: 'tel:+213555000000', icon: 'fa-phone', iconClass: 'ci-blue', label: 'رقم الهاتف', value: '+213 555 000 000' },
    { href: 'https://wa.me/213555000000', icon: 'fab fa-whatsapp', iconClass: 'ci-green', label: 'واتساب', value: '+213 555 000 000' },
    { href: 'mailto:info@electro-mukhaytar.dz', icon: 'fa-envelope', iconClass: 'ci-purple', label: 'البريد الإلكتروني', value: 'info@electro-mukhaytar.dz' },
    { href: null, icon: 'fa-location-dot', iconClass: 'ci-orange', label: 'العنوان', value: 'شارع الاستقلال، الجزائر' },
  ]

  return (
    <section className="section contact" id="contact" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }} className="reveal">
          <div className="section-label">تواصل معنا</div>
          <h2 className="section-title">
            احجز موعدك <span className="text-gradient">الآن</span>
          </h2>
        </div>

        <div className="contact-inner">
          {/* Form */}
          <div className="contact-form reveal">
            <h3>أرسل طلب الإصلاح</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>الاسم الكامل</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="أدخل اسمك" required />
              </div>
              <div className="form-group">
                <label>رقم الهاتف</label>
                <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="0555 000 000" required />
              </div>
              <div className="form-group">
                <label>نوع الهاتف</label>
                <select name="device" value={form.device} onChange={handleChange} required>
                  <option value="">اختر ماركة الهاتف</option>
                  {['Samsung', 'iPhone / Apple', 'Xiaomi / Redmi', 'Huawei / Honor', 'OPPO / Realme', 'Nokia', 'أخرى'].map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>وصف المشكلة</label>
                <textarea name="problem" value={form.problem} onChange={handleChange} placeholder="اشرح مشكلة هاتفك بالتفصيل..." required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <i className="fas fa-paper-plane"></i> إرسال الطلب
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="contact-info-col reveal">
            <h3 className="contact-info-title">
              معلومات <span style={{ color: 'var(--accent-blue)' }}>التواصل</span>
            </h3>
            <p className="contact-info-desc">نحن هنا لمساعدتك في أي وقت. تواصل معنا عبر أي من القنوات التالية.</p>

            {contactItems.map((item) => {
              const Tag = item.href ? 'a' : 'div'
              const props = item.href ? { href: item.href } : {}
              return (
                <Tag key={item.label} className="contact-item" {...props}>
                  <div className={`contact-item-icon ${item.iconClass}`}>
                    <i className={item.icon.startsWith('fab') ? item.icon : `fas ${item.icon}`}></i>
                  </div>
                  <div className="contact-item-text">
                    <h4>{item.label}</h4>
                    <p>{item.value}</p>
                  </div>
                </Tag>
              )
            })}

            <div className="map-placeholder">
              <i className="fas fa-map-location-dot"></i>
              <p style={{ fontWeight: 700 }}>الكترو المخيتار</p>
              <p>شارع الاستقلال، الجزائر العاصمة</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
