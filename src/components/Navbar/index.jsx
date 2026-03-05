import { useState, useEffect } from 'react'
import './Navbar.css'

const LINKS = [
  { label: 'Our Story',   href: '#about'        },
  { label: 'Portfolio',   href: '#portfolio'     },
  { label: 'Services',    href: '#services'      },
  { label: 'Love Notes',  href: '#testimonials'  },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <a href="#hero" className="navbar__logo">
        Makrand Parab
        <span>Photography &amp; Films</span>
      </a>

      <ul className={`navbar__links${open ? ' navbar__links--open' : ''}`}>
        {LINKS.map(l => (
          <li key={l.href}>
            <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          </li>
        ))}
        <li>
          <a href="#contact" className="navbar__book" onClick={() => setOpen(false)}>Book Us</a>
        </li>
      </ul>

      <button
        className={`navbar__ham${open ? ' navbar__ham--open' : ''}`}
        onClick={() => setOpen(o => !o)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>
    </nav>
  )
}
