import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Work', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#160F1F]/95 backdrop-blur-md border-b border-[#D8BC8A]/15 font-[Arial,Helvetica,sans-serif] not-italic">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-6 flex justify-between items-center">

        {/* LOGO */}
        <a
          href="#home"
          className="text-2xl font-bold tracking-wide text-[#D8BC8A] hover:opacity-90 transition"
        >
          Alexis
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide text-[#F1E9E4]/85">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-[#D8BC8A] transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-[#D8BC8A] text-2xl focus:outline-none cursor-pointer"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="md:hidden bg-[#160F1F] border-t border-[#D8BC8A]/15 px-6 py-6">
          <div className="flex flex-col gap-5 text-sm font-medium tracking-wide text-[#F1E9E4]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#D8BC8A] transition"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
