import { useEffect, useRef, useState } from 'react'
import { content, type Language } from '../data/portfolio'
import { Icon } from './Icon'

export function Header({ language, setLanguage }: { language: Language; setLanguage: (language: Language) => void }) {
  const text = content[language]
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const menuButton = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id)
    }, { rootMargin: '-15% 0px -60% 0px', threshold: 0 })
    document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') { setMenuOpen(false); menuButton.current?.focus() }
    }
    function closeOnOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 981px)')
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false) }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOnOutside)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOnOutside)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [menuOpen])

  return (
    <header className="site-header" ref={header} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false)
    }}>
      <div className="container header-inner">
        <a className="brand" href="#home" aria-label={text.a11y.home} onClick={() => setMenuOpen(false)}>
          <span className="monogram" aria-hidden="true">{text.monogram}</span>
          <span className="brand-name">{text.shortName}</span>
        </a>
        <nav id="main-navigation" className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label={text.a11y.navigation}>
          {text.nav.map((link) => <a href={`#${link.id}`} key={link.id} aria-current={activeSection === link.id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
          <a className="nav-contact" href="#contact" aria-current={activeSection === 'contact' ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{text.hero.contact}</a>
        </nav>
        <div className="header-controls">
          <div className="language-switch" role="group" aria-label={text.a11y.language}>
            <button type="button" lang="en" dir="ltr" aria-pressed={language === 'en'} onClick={() => { setLanguage('en'); setMenuOpen(false) }}>English</button>
            <span aria-hidden="true" />
            <button type="button" lang="ar" dir="rtl" aria-pressed={language === 'ar'} onClick={() => { setLanguage('ar'); setMenuOpen(false) }}>العربية</button>
          </div>
          <button className="menu-toggle" type="button" ref={menuButton} aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? text.a11y.closeMenu : text.a11y.openMenu} onClick={() => setMenuOpen((open) => !open)}>
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  )
}
