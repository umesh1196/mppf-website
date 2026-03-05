import './Hero.css'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__left">
        <span className="hero__eyebrow">Mumbai · Pan-India</span>
        <h1 className="hero__h1">
          Where love<br />
          <em>tells its own</em><br />
          story
        </h1>
        <p className="hero__desc">
          Timeless wedding photography &amp; cinematic films, captured with warmth, care,
          and a genuine love for love. Based in Mumbai, available across India.
        </p>
        <div className="hero__btns">
          <a href="#portfolio" className="btn-fill">View Portfolio</a>
          <a href="#contact"   className="btn-outline">Check Availability</a>
        </div>
      </div>

      <div className="hero__right">
        <img
          src="/hero.jpg"
          alt="Indian wedding photography by Makrand Parab"
        />
        <div className="hero__badge">
          <div className="hero__badge-num">4.9 ★</div>
          <span className="hero__badge-label">Rated on WedMeGood</span>
        </div>
      </div>
    </section>
  )
}
