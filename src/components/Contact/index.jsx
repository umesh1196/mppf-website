import { useState } from 'react'
import './Contact.css'

const SERVICES = [
  'Wedding Photography (₹45,000/day)',
  'Wedding Films (₹80,000/day)',
  'Photo + Video Combo',
  'Pre-Wedding Shoot (₹20,000/day)',
  'Maternity / Newborn Shoot',
  'Pre-Wedding Film',
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = e => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3500)
  }

  return (
    <section id="contact" className="contact">
      <div className="contact__grid">

        <div className="reveal">
          <span className="sec-tag">Get In Touch</span>
          <h2 className="sec-title">Let's tell your<br /><em>love story</em></h2>
          <p className="contact__lead">
            Dates fill up fast — especially during wedding season. Drop us a message
            and we'll get back within 24 hours to discuss your vision and check availability.
          </p>

          {[
            { icon:'📞', label:'Call / WhatsApp',       val:<a href="tel:7021841475">+91 70218 41475</a> },
            { icon:'📷', label:'Instagram',              val:<a href="https://www.instagram.com/mppf.in" target="_blank" rel="noreferrer">@mppf.in</a> },
            { icon:'▶',  label:'Our Films on YouTube',  val:<a href="https://youtube.com/@candidmpp" target="_blank" rel="noreferrer">youtube.com/@candidmpp</a> },
            { icon:'📍', label:'Based In',               val:'Mumbai · Pan-India Available' },
          ].map(r => (
            <div key={r.label} className="contact__row">
              <div className="contact__icon">{r.icon}</div>
              <div>
                <span className="contact__label">{r.label}</span>
                <div className="contact__val">{r.val}</div>
              </div>
            </div>
          ))}

          <div className="social-row">
            <a href="https://www.instagram.com/mppf.in" target="_blank" rel="noreferrer" className="soc-btn">IG</a>
            <a href="https://youtube.com/@candidmpp"     target="_blank" rel="noreferrer" className="soc-btn">YT</a>
            <a href="https://www.wedmegood.com/profile/Makrand-parab-photography-391921" target="_blank" rel="noreferrer" className="soc-btn" style={{ fontSize:'.5rem' }}>WMG</a>
          </div>
        </div>

        <div className="reveal rd2">
          <form className="c-form" onSubmit={handleSubmit} noValidate>
            <div className="f-row">
              <div className="f-group">
                <label>Your Name</label>
                <input type="text" placeholder="Bride / Groom name" required />
              </div>
              <div className="f-group">
                <label>Phone / WhatsApp</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX" />
              </div>
            </div>
            <div className="f-group">
              <label>Email Address</label>
              <input type="email" placeholder="your@email.com" required />
            </div>
            <div className="f-row">
              <div className="f-group">
                <label>Wedding Date</label>
                <input type="date" />
              </div>
              <div className="f-group">
                <label>Venue / City</label>
                <input type="text" placeholder="Mumbai, Pune, Goa…" />
              </div>
            </div>
            <div className="f-group">
              <label>Service Required</label>
              <select>
                <option value="">Select a package</option>
                {SERVICES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="f-group">
              <label>Tell us about your wedding</label>
              <textarea placeholder="Share your vision, venue style, approx. guest count, or anything special about your day…" />
            </div>
            <button type="submit" className="f-submit" disabled={sent}>
              {sent ? 'Enquiry Sent ✓' : 'Send Enquiry →'}
            </button>
            <p className="f-note">
              We respond within 24 hours. Outstation travel &amp; stay charged separately. 50% advance to confirm booking.
            </p>
          </form>
        </div>

      </div>
    </section>
  )
}
