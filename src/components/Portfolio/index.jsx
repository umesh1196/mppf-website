import gallery from '../../data/gallery'
import './Portfolio.css'

export default function Portfolio() {
  return (
    <section id="portfolio" className="portfolio">
      <div className="portfolio__top reveal">
        <div>
          <span className="sec-tag">Portfolio</span>
          <h2 className="sec-title">Frames we <em>treasure</em></h2>
        </div>
        <a
          href="https://www.instagram.com/mppf.in"
          target="_blank"
          rel="noreferrer"
          className="btn-outline"
        >
          Follow on Instagram ↗
        </a>
      </div>

      <div className="portfolio__masonry">
        {gallery.map((item, i) => (
          <div
            key={item.id}
            className={`g-item reveal${i % 3 === 1 ? ' rd1' : i % 3 === 2 ? ' rd2' : ''}`}
          >
            <img src={item.src} alt={item.label} loading="lazy" />
            <div className="g-overlay">
              <span className="g-label">{item.label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
