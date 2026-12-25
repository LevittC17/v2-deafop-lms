import { useEffect, useRef, useState } from 'react'
import './SiteHeader.css'

export type AuthView = 'signin' | 'signup'
export type ThemeMode = 'light' | 'dark'

type SiteHeaderProps = {
  theme: ThemeMode
  onToggleTheme: () => void
  onAuth: (view: AuthView) => void
  onQuickSearch: () => void
}

export function SiteHeader({ theme, onToggleTheme, onAuth, onQuickSearch }: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isMoreOpen, setIsMoreOpen] = useState(false)
  const [showThemeGuide, setShowThemeGuide] = useState(false)
  const [isGuideDismissed, setIsGuideDismissed] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isGuideDismissed || theme === 'dark') return
    const timer = window.setTimeout(() => {
      setShowThemeGuide(true)
    }, 900)
    return () => window.clearTimeout(timer)
  }, [isGuideDismissed, theme])

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsMoreOpen(false)
      }
    }
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMoreOpen(false)
        setIsMenuOpen(false)
        setShowThemeGuide(false)
        setIsGuideDismissed(true)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const dismissGuide = () => {
    setShowThemeGuide(false)
    setIsGuideDismissed(true)
  }

  const handleThemeSwitch = () => {
    dismissGuide()
    onToggleTheme()
  }

  const closeAllMenus = () => {
    setIsMenuOpen(false)
    setIsMoreOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="brand-link" href="#top" aria-label="DEAFOP Shule home" onClick={closeAllMenus}>
          <img
            src="/assets/deafop-logo-transparent.png"
            alt="DEAFOP, Deaf Outreach Program"
            width={156}
            height={38}
          />
          <span className="brand-tag">Shule</span>
        </a>

        <nav className={`site-nav${isMenuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a className="site-nav__link" href="#catalogue" onClick={closeAllMenus}>
            Catalogue
          </a>
          <a className="site-nav__link" href="#inside-shule" onClick={closeAllMenus}>
            Inside Shule
          </a>
          <a
            className="site-nav__link"
            href="https://shule.deafopkenya.org/life-employability-skills/"
            target="_blank"
            rel="noreferrer"
            onClick={closeAllMenus}
          >
            Life &amp; Employability
          </a>

          <div
            className="nav-dropdown"
            ref={dropdownRef}
            onMouseEnter={() => {
              if (window.matchMedia('(hover: hover)').matches) setIsMoreOpen(true)
            }}
            onMouseLeave={() => {
              if (window.matchMedia('(hover: hover)').matches) setIsMoreOpen(false)
            }}
          >
            <button
              className="site-nav__link nav-dropdown__trigger"
              type="button"
              aria-expanded={isMoreOpen}
              aria-controls="more-learning-dropdown"
              onClick={() => setIsMoreOpen((open) => !open)}
            >
              More learning
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={isMoreOpen ? 'is-rotated' : undefined}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            <div className="nav-dropdown__menu" id="more-learning-dropdown" hidden={!isMoreOpen}>
              <a
                href="https://shule.deafopkenya.org/academic-learning/"
                target="_blank"
                rel="noreferrer"
                onClick={closeAllMenus}
              >
                Academic Learning
              </a>
              <a
                href="https://shule.deafopkenya.org/language-communication/"
                target="_blank"
                rel="noreferrer"
                onClick={closeAllMenus}
              >
                Language &amp; Communication
              </a>
              <a
                href="https://shule.deafopkenya.org/cse-learning-media/"
                target="_blank"
                rel="noreferrer"
                onClick={closeAllMenus}
              >
                CSE Learning Media
              </a>
            </div>
          </div>

          <div className="site-nav__mobile-actions">
            <button
              className="btn btn-secondary"
              type="button"
              onClick={() => {
                closeAllMenus()
                onAuth('signin')
              }}
            >
              Sign in
            </button>
            <button
              className="btn btn-primary"
              type="button"
              onClick={() => {
                closeAllMenus()
                onAuth('signup')
              }}
            >
              Start learning
            </button>
          </div>
        </nav>

        <div className="site-header__actions">
          <button
            className="header-search-btn"
            type="button"
            onClick={() => {
              closeAllMenus()
              onQuickSearch()
            }}
            aria-label="Jump to course search"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span>Search</span>
          </button>

          <div className="theme-toggle-wrap">
            <button
              className={`theme-toggle-btn${showThemeGuide ? ' is-highlighted' : ''}`}
              type="button"
              onClick={handleThemeSwitch}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode (V2)' : 'Switch to dark mode (V3)'}
            >
              {theme === 'dark' ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2" />
                  <path d="M12 20v2" />
                  <path d="m4.93 4.93 1.41 1.41" />
                  <path d="m17.66 17.66 1.41 1.41" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                  <path d="m6.34 17.66-1.41 1.41" />
                  <path d="m19.07 4.93-1.41 1.41" />
                </svg>
              ) : (
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            {showThemeGuide && theme === 'light' && (
              <div className="theme-coachmark" role="status" aria-live="polite">
                <div className="theme-coachmark__top">
                  <span className="theme-coachmark__eyebrow">Version 3 preview</span>
                  <button
                    type="button"
                    className="theme-coachmark__close"
                    onClick={dismissGuide}
                    aria-label="Dismiss dark mode tip"
                  >
                    ×
                  </button>
                </div>
                <p className="theme-coachmark__title">Try Obsidian Studio (Dark Mode)</p>
                <p className="theme-coachmark__copy">
                  Switch themes here to preview our third layout with a centered cinema stage and Bento spotlight.
                </p>
                <div className="theme-coachmark__actions">
                  <button type="button" className="theme-coachmark__cta" onClick={handleThemeSwitch}>
                    Try dark mode <span aria-hidden="true">→</span>
                  </button>
                  <button type="button" className="theme-coachmark__skip" onClick={dismissGuide}>
                    Got it
                  </button>
                </div>
              </div>
            )}
          </div>

          <button className="btn btn-ghost btn-sm header-signin" type="button" onClick={() => onAuth('signin')}>
            Sign in
          </button>
          <button className="btn btn-primary btn-sm header-signup" type="button" onClick={() => onAuth('signup')}>
            Start learning
          </button>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className={`menu-toggle__bars${isMenuOpen ? ' is-open' : ''}`} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  )
}
