function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[var(--bg)] border-t border-[var(--border)] px-6 md:px-10 py-8 transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto">

        {/* TOP FOOTER */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-5 pb-6">

          {/* LOGO */}
          <a href="#home" className="text-xl font-bold">
            <span className="text-[var(--highlight)]">ALEXIS</span>
            <span className="text-[var(--text)]">.DEV</span>
          </a>

          {/* NAVIGATION */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-[var(--text-secondary)]">
            <a href="#home" className="hover:text-[var(--highlight)] transition">Home</a>
            <a href="#about" className="hover:text-[var(--highlight)] transition">About</a>
            <a href="#skills" className="hover:text-[var(--highlight)] transition">Skills</a>
            <a href="#projects" className="hover:text-[var(--highlight)] transition">Projects</a>
            <a href="#research" className="hover:text-[var(--highlight)] transition">Research</a>
            <a href="#contact" className="hover:text-[var(--highlight)] transition">Contact</a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/lexiss08"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-full border border-[var(--border)] flex items-center justify-center text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--highlight)] hover:border-[var(--highlight)] transition"
            >
              GH
            </a>

            <a
              href="mailto:alexiskatepensona@gmail.com"
              aria-label="Email"
              className="w-9 h-9 rounded-full border border-[var(--border)] flex items-center justify-center text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--highlight)] hover:border-[var(--highlight)] transition"
            >
              @
            </a>
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div className="border-t border-[var(--border)] pt-5 flex flex-col md:flex-row justify-between items-center gap-3 text-xs sm:text-sm text-[var(--text-secondary)]">
          <p>
            © {currentYear} Alexis Kate N. Pensona. All rights reserved.
          </p>

          <a
            href="#home"
            className="hover:text-[var(--highlight)] transition"
          >
            Back to top ↑
          </a>
        </div>

      </div>
    </footer>
  )
}

export default Footer
