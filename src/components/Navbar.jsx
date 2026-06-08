import { useState, useEffect } from 'react'

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#services', label: 'الخدمات' },
    { href: '#products', label: 'المنتجات' },
    { href: '#why-us', label: 'لماذا نحن' },
    { href: '#testimonials', label: 'آراء العملاء' },
    { href: '#faq', label: 'الأسئلة الشائعة' },
    { href: '#contact', label: 'تواصل معنا' },
  ]

  const handleLink = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="container">
          <div className="navbar-inner">
            <a href="#" className="logo" onClick={(e) => handleLink(e, '#home')}>
              <div className="logo-icon">⚡</div>
              <div className="logo-text">الكترو <span>المخيتار</span></div>
            </a>

            <ul className="nav-links">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={(e) => handleLink(e, l.href)}>{l.label}</a>
                </li>
              ))}
            </ul>

            <div className="nav-actions">
              <button className="theme-toggle" onClick={toggleTheme} title="تغيير المظهر">
                <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
              </button>
              <a href="#contact" className="btn btn-primary" onClick={(e) => handleLink(e, '#contact')}
                style={{ padding: '10px 22px', fontSize: '0.85rem' }}>
                احجز إصلاح
              </a>
            </div>

            <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={(e) => handleLink(e, l.href)}>{l.label}</a>
            </li>
          ))}
          <li>
            <a href="https://wa.me/213555000000" style={{ color: 'var(--accent-green)' }}>
              <i className="fab fa-whatsapp"></i> واتساب
            </a>
          </li>
        </ul>
      </div>
    </>
  )
}
