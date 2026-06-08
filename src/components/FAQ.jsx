import { useState } from 'react'
import { FAQS } from '../data/data'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section className="section faq" id="faq">
      <div className="container">
        <div className="faq-header reveal">
          <div className="section-label">الأسئلة الشائعة</div>
          <h2 className="section-title">
            كل ما تريد <span className="text-gradient">معرفته</span>
          </h2>
        </div>

        <div className="faq-inner">
          {FAQS.map((f, i) => (
            <div className={`faq-item reveal${openIndex === i ? ' open' : ''}`} key={i}>
              <button className="faq-question" onClick={() => toggle(i)}>
                {f.q}
                <i className="fas fa-chevron-down"></i>
              </button>
              <div className="faq-answer">{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
