import testimonials from '../../data/testimonials'
import couples from '../../data/couples'
import './Testimonials.css'

export default function Testimonials() {
  return (
    <section id="testimonials" className="testi">
      <div className="testi__header">
        <span className="sec-tag" style={{ justifyContent:'center' }}>Love Notes</span>
        <h2 className="sec-title">What our <em>couples say</em></h2>
      </div>

      <div className="testi__grid">
        {testimonials.map((t, i) => (
          <div key={t.id} className={`testi-card reveal${i===1?' rd1':i===2?' rd2':''}`}>
            <div className="testi-q">"</div>
            <div className="testi-stars">★★★★★</div>
            <p className="testi-text">{t.quote}</p>
            <span className="testi-author">{t.author}</span>
            <span className="testi-tag">{t.tag}</span>
          </div>
        ))}
      </div>

      <div className="div-ornament" style={{ margin:'32px 0 16px' }}>✦ ✦ ✦</div>
      <p className="testi__sub">Some of the couples we've had the honour to photograph</p>

      <div className="couples-row reveal">
        {couples.map(c => (
          <div key={c} className="couple-chip">{c}</div>
        ))}
      </div>
    </section>
  )
}
