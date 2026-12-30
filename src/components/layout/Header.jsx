import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
  { label: 'Blog', href: '/blog', isPage: true },
]

const ACCENTS = [
  { name: 'blue', color: '#2f86ff', color2: '#38d6ff', rgb: '47,134,255' },
  { name: 'cyan', color: '#06d6c2', color2: '#38f0e0', rgb: '6,214,194' },
]

const applyAccent = (idx) => {
  const a = ACCENTS[idx]
  const root = document.documentElement
  root.style.setProperty('--accent', a.color)
  root.style.setProperty('--accent-2', a.color2)
  root.style.setProperty('--accent-rgb', a.rgb)
  localStorage.setItem('pf_accent', String(idx))
}

const BurgerIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M4 7h16M4 12h16M4 17h16"/>
  </svg>
)
const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18M6 6l12 12"/>
  </svg>
)

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [accentIdx, setAccentIdx] = useState(() => {
    const stored = parseInt(localStorage.getItem('pf_accent') || '0', 10)
    return isNaN(stored) ? 0 : Math.min(stored, ACCENTS.length - 1)
  })
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    applyAccent(accentIdx)
  }, [])

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  useEffect(() => {
    if (location.pathname !== '/') return
    const sections = document.querySelectorAll('section[id]')
    if (!sections.length) return
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(en => {
          if (en.isIntersecting) setActiveSection(en.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach(s => obs.observe(s))
    return () => obs.disconnect()
  }, [location.pathname])

  const selectAccent = (idx) => {
    applyAccent(idx)
    setAccentIdx(idx)
  }

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    if (href.startsWith('#')) {
      const id = href.slice(1)
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      } else {
        navigate('/' + href)
      }
    } else {
      navigate(href)
    }
  }

  return (
    <header className={`nav${isScrolled ? ' scrolled' : ''}`}>
      <a className="brand" href="#home" onClick={e => handleNavClick(e, '#home')} aria-label="Chamara Dilshan home">
        <img src="/logo.png" alt="CD" className="brand-logo" />
        <span className="bname">
          Chamara Dilshan
          <small>Software Engineer</small>
        </span>
      </a>

      <nav className={`nav-links${mobileOpen ? ' open' : ''}`} aria-label="Primary">
        {navItems.map(item => {
          const isActive = item.href.startsWith('/')
            ? location.pathname.startsWith(item.href)
            : location.pathname === '/' && activeSection === item.href.slice(1)
          return (
            <span key={item.label} className={item.isPage ? 'nav-page-wrap' : ''}>
              {item.isPage && <span className="nav-sep" aria-hidden="true" />}
              <a
                href={item.href}
                className={[isActive ? 'active' : '', item.isPage ? 'nav-page' : ''].filter(Boolean).join(' ')}
                onClick={e => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            </span>
          )
        })}
      </nav>

      <div className="nav-right">
        <div className="accent-pill" role="group" aria-label="Accent color">
          {ACCENTS.map((a, i) => (
            <button
              key={a.name}
              className={`accent-dot${accentIdx === i ? ' active' : ''}`}
              style={{ background: a.color }}
              onClick={() => selectAccent(i)}
              aria-label={a.name}
              aria-pressed={accentIdx === i}
            />
          ))}
        </div>
        <button className="nav-burger" aria-label="Menu" onClick={() => setMobileOpen(o => !o)}>
          {mobileOpen ? <CloseIcon /> : <BurgerIcon />}
        </button>
      </div>
    </header>
  )
}

export default Header
