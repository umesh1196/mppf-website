import './Footer.css'

const NAV   = ['Our Story','Portfolio','Services','Love Notes','Book Us']
const HREFS = ['#about','#portfolio','#services','#testimonials','#contact']

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">

        <div className="footer__brand">
          <a href="#hero" className="footer__logo">
            Makrand Parab
            <span>Photography &amp; Films</span>
          </a>
          <p>Documenting love at 24 frames per second. Mumbai-based, available pan-India.</p>
        </div>

        <div className="footer__col">
          <h4>Navigate</h4>
          {NAV.map((l,i) => <a key={l} href={HREFS[i]}>{l}</a>)}
        </div>

        <div className="footer__col">
          <h4>Connect</h4>
          <a href="https://www.instagram.com/mppf.in" target="_blank" rel="noreferrer">Instagram @mppf.in</a>
          <a href="https://youtube.com/@candidmpp"    target="_blank" rel="noreferrer">YouTube @candidmpp</a>
          <a href="tel:7021841475">+91 70218 41475</a>
          <a href="https://www.mppf.in/about-7"       target="_blank" rel="noreferrer">Terms &amp; Conditions</a>
        </div>

      </div>

      <div className="footer__bottom">
        <span className="footer__copy">© 2025 Makrand Parab Photography &amp; Films · Mumbai</span>
        <span className="footer__copy">Made with <span style={{ color:'var(--blush-dk)' }}>♥</span> for love stories</span>
      </div>
    </footer>
  )
}
