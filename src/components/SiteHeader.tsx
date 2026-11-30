import { useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { business } from '../data/business'
import { catalogueUrl } from '../lib/catalogue'
import { Icon } from './Icon'

const links = [
  { id: 'about', label: 'About' },
  { id: 'location', label: 'Location' },
  { id: 'contact', label: 'Contact' },
]

export function SiteHeader({ cataloguePage }: { cataloguePage: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const home = cataloguePage ? './' : ''

  function navigateToSection(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const { hash, pathname } = event.currentTarget
    if (pathname !== window.location.pathname) return
    const section = document.getElementById(hash.slice(1))
    if (!section) return

    event.preventDefault()
    setMenuOpen(false)
    if (window.location.hash !== hash) window.history.pushState(null, '', hash)
    section.focus({ preventScroll: true })
    section.scrollIntoView({ block: 'start', behavior: 'instant' })
  }

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="shell header-inner">
        <a className="brand" href={`${home}#home`} onClick={navigateToSection}>
          <span className="brand-icon"><Icon name="mark" /></span>
          <span className="brand-name">
            <span>{business.name}</span>
            <span className="brand-name-kn" lang="kn">{business.nameKn}</span>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          ref={menuButton}
          aria-controls="site-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav id="site-navigation" aria-label="Main navigation" className="site-nav" data-open={menuOpen}>
          <a className="nav-products" href={catalogueUrl()} aria-current={cataloguePage ? 'page' : undefined}>Products</a>
          {links.map(({ id, label }) => (
            <a key={id} href={`${home}#${id}`} onClick={navigateToSection}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
