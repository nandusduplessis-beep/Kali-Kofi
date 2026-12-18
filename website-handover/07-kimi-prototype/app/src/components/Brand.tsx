import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { generalWhatsAppUrl } from '../lib/order'

export function BrandHeader() {
  const [menuOpenKey, setMenuOpenKey] = useState<string | null>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const wasOpen = useRef(false)
  const location = useLocation()
  const menuOpen = menuOpenKey === location.key

  useEffect(() => {
    if (menuOpen) {
      wasOpen.current = true
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      closeButtonRef.current?.focus()

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          setMenuOpenKey(null)
          return
        }
        if (event.key !== 'Tab' || !panelRef.current) return

        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
        )
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (!first || !last) return

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }

      document.addEventListener('keydown', handleKeyDown)
      return () => {
        document.body.style.overflow = previousOverflow
        document.removeEventListener('keydown', handleKeyDown)
      }
    }

    if (wasOpen.current) {
      wasOpen.current = false
      menuButtonRef.current?.focus()
    }
  }, [menuOpen])

  return (
    <>
      <header className="brand-header">
        <div className="header-inner">
          <nav className="desktop-nav desktop-nav-left" aria-label="Primary navigation">
            <Link to="/" aria-current={location.pathname === '/' ? 'page' : undefined}>Home</Link>
            <Link to="/#origin">Origin</Link>
          </nav>

          <button
            ref={menuButtonRef}
            className="icon-button menu-button"
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpenKey(location.key)}
          >
            <Menu aria-hidden="true" size={24} strokeWidth={1.5} />
          </button>

          <Link className="header-logo" to="/" aria-label="Kali Kofi home">
            <img className="header-mark" src="/assets/brand-mark.svg" alt="" width="263" height="264" />
            <img className="header-wordmark" src="/assets/wordmark.svg" alt="" />
            <span>Malawi</span>
          </Link>

          <nav className="desktop-nav desktop-nav-right" aria-label="Coffee navigation">
            <Link to="/phoka-misuku" aria-current={location.pathname.replace(/\/+$/, '') === '/phoka-misuku' ? 'page' : undefined}>The coffee</Link>
            <Link className="nav-order" to="/phoka-misuku#order">Order <ArrowUpRight aria-hidden="true" size={15} /></Link>
          </nav>

          <Link className="icon-button bag-button" to="/phoka-misuku#order" aria-label="Order coffee">
            <ShoppingBag aria-hidden="true" size={23} strokeWidth={1.5} />
          </Link>
        </div>
      </header>

      {menuOpen && (
        <div className="menu-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setMenuOpenKey(null)
        }}>
          <div
            ref={panelRef}
            id="site-menu"
            className="menu-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="menu-topline">
              <img src="/assets/brand-mark.svg" alt="" width="263" height="264" />
              <button ref={closeButtonRef} className="icon-button" type="button" aria-label="Close menu" onClick={() => setMenuOpenKey(null)}>
                <X aria-hidden="true" size={25} strokeWidth={1.5} />
              </button>
            </div>
            <nav className="menu-links" aria-label="Menu navigation">
              <Link to="/">Home <span>01</span></Link>
              <Link to="/#origin">Our origin <span>02</span></Link>
              <Link to="/phoka-misuku">Phoka &amp; Misuku <span>03</span></Link>
              <Link to="/phoka-misuku#order">Order coffee <span>04</span></Link>
            </nav>
            <div className="menu-footer">
              <p>100% Arabica · Single origin</p>
              <p>Product of Malawi · Roasted and Packed in South Africa</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export function BrandFooter() {
  return (
    <footer className="brand-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img className="footer-mark" src="/assets/brand-mark.svg" alt="" width="263" height="264" />
          <img className="footer-wordmark" src="/assets/wordmark.svg" alt="Kali Kofi" />
          <p>Kultivating a life worth living.</p>
        </div>
        <div className="footer-links">
          <span className="footer-label">Explore</span>
          <Link to="/">Home</Link>
          <Link to="/#origin">Origin</Link>
          <Link to="/phoka-misuku">Phoka &amp; Misuku</Link>
        </div>
        <div className="footer-links">
          <span className="footer-label">Order</span>
          <Link to="/phoka-misuku#order">Choose your coffee</Link>
          <a href={generalWhatsAppUrl()} target="_blank" rel="noreferrer">
            WhatsApp Kali Kofi <ArrowUpRight aria-hidden="true" size={15} />
          </a>
          <p>Availability, final total and collection/delivery are confirmed in WhatsApp.</p>
        </div>
      </div>
      <div className="footer-base">
        <span>Product of Malawi</span>
        <span>Roasted and Packed in South Africa</span>
      </div>
    </footer>
  )
}
