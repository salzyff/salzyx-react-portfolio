import { useEffect, useRef, useState } from 'react'
import { WHATSAPP_URL } from '../lib/contact'
import { useScrolled } from '../hooks'
import { ArrowUpRight, Close, Menu } from './Icons'

const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'capabilities', label: 'What I do' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export default function Header({ activeSection, projectCount }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef(null)
  const toggleRef = useRef(null)
  const scrolled = useScrolled(6)

  useEffect(() => {
    if (!menuOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setMenuOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 920) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header ref={headerRef} className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="page-width header-inner">
        <a className="brand" href="#top" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            S<span>.</span>
          </span>
          <span className="brand-text">
            <strong>Salam Akapo</strong>
            <small>Full-stack developer</small>
          </span>
          <span className="sr-only">— back to top</span>
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <Close size={22} /> : <Menu size={22} />}
        </button>

        <nav
          id="site-menu"
          className={`main-nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                className={`nav-link${isActive ? ' is-active' : ''}`}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={closeMenu}
              >
                {item.label}
                {item.id === 'work' && <sup>{projectCount}</sup>}
              </a>
            )
          })}
          <a
            className="btn btn-ink btn-sm nav-cta"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Let’s talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </div>
    </header>
  )
}
