import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Research', href: '#research' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#09090B]/90 backdrop-blur-lg border-b border-white/10 font-[Arial,Helvetica,sans-serif] not-italic">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-5 flex items-center justify-between gap-6">

        {/* LOGO */}
        <a href="#home" className="text-xl font-bold tracking-wide shrink-0">
          <span className="text-[#8E51FF]">ALEXIS</span>
          <span className="text-[#FFFFFF]">.DEV</span>
        </a>

        {/* DESKTOP NAVIGATION (CENTERED) */}
        <div className="hidden md:flex items-center justify-center gap-7 lg:gap-9 text-sm font-medium text-[#9F9FA9]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-[#8E51FF] transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* DESKTOP BUTTON */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-[#7F22FE] hover:bg-[#6e1ae0] text-[#FFFFFF] text-sm font-semibold transition shrink-0"
        >
          Let&apos;s Talk
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-[#FFFFFF] text-2xl focus:outline-none cursor-pointer"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="md:hidden bg-[#09090B] border-t border-white/10 px-6 py-6">
          <div className="flex flex-col gap-5 text-sm font-medium text-[#9F9FA9]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#8E51FF] transition"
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
