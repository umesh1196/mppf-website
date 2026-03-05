import './About.css'

const STATS = [
  { num: '500+', label: 'Weddings' },
  { num: '10+',  label: 'Years'    },
  { num: '4.9',  label: 'Rating'   },
]

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about__grid">

        <div className="about__imgs reveal">
          <img
            className="about__img-main"
            src="/gallery/MPPF-262.jpg"
            alt="Indian wedding couple"
            loading="lazy"
          />
          <img
            className="about__img-accent"
            src="/gallery/MPPF-48.jpg"
            alt="Wedding moment"
            loading="lazy"
          />
          <span className="about__flower">✿</span>
        </div>

        <div className="about__text reveal rd2">
          <span className="sec-tag">Our Philosophy</span>
          <h2 className="sec-title">
            We capture<br /><em>magic through</em><br />the lens
          </h2>
          <div className="div-ornament" style={{ textAlign:'left', letterSpacing:'10px', padding:'16px 0' }}>✦ ✦ ✦</div>
          <p className="about__body">
            A wedding is one of life's most profound chapters — and it deserves more than
            just a record. It deserves to be felt, years later, in a single photograph.
          </p>
          <p className="about__body">
            We are a team of passionate storytellers based in Mumbai, trusted by hundreds
            of couples across India to document their most cherished moments with honesty
            and artistry.
          </p>
          <span className="about__sig">Makrand Parab</span>
          <div className="about__meta">
            {STATS.map(s => (
              <div key={s.label}>
                <div className="about__meta-num">{s.num}</div>
                <span className="about__meta-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
