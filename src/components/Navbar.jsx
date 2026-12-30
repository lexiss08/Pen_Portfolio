import { useState } from 'react'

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

function Navbar({ theme = 'dark', onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Research', href: '#research' },
    { name: 'Contact', href: '#contact' },
  ]

  const isDark = theme === 'dark'

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#FAF9FC]/90 dark:bg-[#09090B]/90 backdrop-blur-lg border-b border-zinc-200/80 dark:border-white/10 font-[Arial,Helvetica,sans-serif] not-italic transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-5 flex items-center justify-between gap-6">

        {/* LOGO */}
        <a href="#home" className="text-xl font-bold tracking-wide shrink-0">
          <span className="text-[#7F22FE] dark:text-[#8E51FF]">ALEXIS</span>
          <span className="text-zinc-900 dark:text-[#FFFFFF]">.DEV</span>
        </a>

        {/* DESKTOP NAVIGATION (CENTERED) */}
        <div className="hidden md:flex items-center justify-center gap-7 lg:gap-9 text-sm font-medium text-zinc-600 dark:text-[#9F9FA9]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-[#7F22FE] dark:hover:text-[#8E51FF] transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* DESKTOP ACTIONS */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-[#F1E9E4] hover:border-[#7F22FE] dark:hover:border-[#8E51FF] hover:text-[#7F22FE] dark:hover:text-[#8E51FF] flex items-center justify-center transition cursor-pointer"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          <a
            href="#contact"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-[#7F22FE] hover:bg-[#6e1ae0] text-[#FFFFFF] text-sm font-semibold transition"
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
            className="w-9 h-9 rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-[#FFFFFF] flex items-center justify-center transition cursor-pointer"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-zinc-900 dark:text-[#FFFFFF] text-2xl focus:outline-none cursor-pointer px-1"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="md:hidden bg-[#FAF9FC] dark:bg-[#09090B] border-t border-zinc-200 dark:border-white/10 px-6 py-6 transition-colors duration-300">
          <div className="flex flex-col gap-5 text-sm font-medium text-zinc-700 dark:text-[#9F9FA9]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#7F22FE] dark:hover:text-[#8E51FF] transition"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="bg-[#7F22FE] hover:bg-[#6e1ae0] text-[#FFFFFF] font-semibold text-center py-3 rounded-lg transition mt-1"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
