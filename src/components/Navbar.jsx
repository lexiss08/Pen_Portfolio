import { useEffect, useState } from 'react'

function SunIcon() {
  return (
    <svg
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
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
  )
}

function MoonIcon() {
  return (
    <svg
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  )
}

const navLinks = [
  { id: 'home', name: 'Home', href: '#home' },
  { id: 'about', name: 'About', href: '#about' },
  { id: 'skills', name: 'Skills', href: '#skills' },
  { id: 'projects', name: 'Projects', href: '#projects' },
  { id: 'research', name: 'Research', href: '#research' },
  { id: 'contact', name: 'Contact', href: '#contact' },
]

function Navbar({ theme = 'dark', onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    )

    sections.forEach((section) => observer.observe(section))

    const handleScrollTop = () => {
      if (window.scrollY < 80) {
        setActiveSection('home')
      }
    }

    window.addEventListener('scroll', handleScrollTop, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScrollTop)
    }
  }, [])

  const isDark = theme === 'dark'

  return (
    <header className="sticky top-0 left-0 w-full z-50 bg-[var(--bg)]/95 backdrop-blur-lg border-b border-[var(--border)] transition-colors duration-300">
      <nav className="max-w-[1400px] mx-auto px-6 md:px-10 py-4 flex items-center justify-between gap-6">

        {/* LOGO */}
        <a
          href="#home"
          onClick={() => setActiveSection('home')}
          className="text-xl font-bold tracking-wide shrink-0"
        >
          <span className="text-[var(--highlight)]">ALEXIS</span>
          <span className="text-[var(--text)]">.DEV</span>
        </a>

        {/* DESKTOP NAVIGATION (CENTERED, 16px, ACTIVE SECTION HIGHLIGHT) */}
        <div className="hidden md:flex items-center justify-center gap-7 lg:gap-9 text-[16px] font-medium">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setActiveSection(link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 transition ${
                  isActive
                    ? 'text-[var(--highlight)] font-semibold after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-[var(--highlight)]'
                    : 'text-[var(--text)]/85 hover:text-[var(--highlight)]'
                }`}
              >
                {link.name}
              </a>
            )
          })}
        </div>

        {/* DESKTOP ACTIONS */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--text)] hover:border-[var(--highlight)] hover:text-[var(--highlight)] flex items-center justify-center transition cursor-pointer"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          <a
            href="#contact"
            onClick={() => setActiveSection('contact')}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-sm font-semibold transition"
          >
            Let&apos;s Talk
          </a>
        </div>

        {/* MOBILE CONTROLS */}
        <div className="md:hidden flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--text)] flex items-center justify-center transition cursor-pointer"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[var(--text)] text-2xl focus:outline-none cursor-pointer px-1"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="md:hidden bg-[var(--bg)] border-t border-[var(--border)] px-6 py-5 transition-colors duration-300">
          <div className="flex flex-col gap-4 text-[16px] font-medium">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => {
                    setActiveSection(link.id)
                    setMenuOpen(false)
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={
                    isActive
                      ? 'text-[var(--highlight)] font-semibold'
                      : 'text-[var(--text)]/85 hover:text-[var(--highlight)] transition'
                  }
                >
                  {link.name}
                </a>
              )
            })}

            <a
              href="#contact"
              onClick={() => {
                setActiveSection('contact')
                setMenuOpen(false)
              }}
              className="bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] font-semibold text-center py-2.5 rounded-lg transition mt-1"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
