import services from '../../data/services'
import './Services.css'

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="services__head">
        <span className="sec-tag reveal">What We Offer</span>
        <h2 className="sec-title reveal" style={{ color:'var(--cream)' }}>
          Crafted for <em style={{ color:'var(--blush)' }}>every story</em>
        </h2>
        <p className="services__lead reveal">
          From grand celebrations to intimate ceremonies — we bring the same warmth,
          creativity, and passion to every wedding we photograph.
        </p>
      </div>

      <div className="services__grid">
        {services.map((s, i) => (
          <div key={s.id} className={`srv-card reveal${i===1?' rd1':i===2?' rd2':''}`}>
            <span className="srv-icon">{s.icon}</span>
            <div className="srv-name">{s.name}</div>
            <p className="srv-desc">{s.desc}</p>
            <ul className="srv-list">
              {s.features.map(f => <li key={f}>{f}</li>)}
            </ul>
            <div className="srv-price">
              <span className="srv-price-label">Starting at</span>
              <span className="srv-price-val">
                {s.price} <span className="srv-price-note">{s.unit}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
