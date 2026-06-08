import { OFFERS } from '../data/data'

const items = [...OFFERS, ...OFFERS] // duplicate for seamless loop

export default function OffersBar() {
  return (
    <div className="offers-bar">
      <div className="marquee-track">
        {items.map((o, i) => (
          <div className="marquee-item" key={i}>
            <i className={`fas ${o.icon}`}></i>
            {o.text}
            <span className="marquee-sep">✦</span>
          </div>
        ))}
      </div>
    </div>
  )
}
