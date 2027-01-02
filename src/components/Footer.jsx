function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#F4F6FA] dark:bg-[#05070D] border-t border-[#D3DBE7] dark:border-[#22304A] px-6 md:px-10 py-8 transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto">

        {/* TOP FOOTER */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-5 pb-6">

          {/* LOGO */}
          <a href="#home" className="text-xl font-bold">
            <span className="text-[#1C4FC9] dark:text-[#7FB2FF]">ALEXIS</span>
            <span className="text-[#0E1626] dark:text-[#EEF2F8]">.DEV</span>
          </a>

          {/* NAVIGATION */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-[#51607A] dark:text-[#93A1B8]">
            <a href="#home" className="hover:text-[#1C4FC9] dark:hover:text-[#7FB2FF] transition">Home</a>
            <a href="#about" className="hover:text-[#1C4FC9] dark:hover:text-[#7FB2FF] transition">About</a>
            <a href="#skills" className="hover:text-[#1C4FC9] dark:hover:text-[#7FB2FF] transition">Skills</a>
            <a href="#projects" className="hover:text-[#1C4FC9] dark:hover:text-[#7FB2FF] transition">Projects</a>
            <a href="#research" className="hover:text-[#1C4FC9] dark:hover:text-[#7FB2FF] transition">Research</a>
            <a href="#contact" className="hover:text-[#1C4FC9] dark:hover:text-[#7FB2FF] transition">Contact</a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/your-username"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-full border border-[#D3DBE7] dark:border-[#22304A] flex items-center justify-center text-xs font-semibold text-[#51607A] dark:text-[#93A1B8] hover:text-[#1C4FC9] dark:hover:text-[#7FB2FF] hover:border-[#1C4FC9] dark:hover:border-[#7FB2FF] transition"
            >
              GH
            </a>

            <a
              href="mailto:alexiskatepensona@gmail.com"
              aria-label="Email"
              className="w-9 h-9 rounded-full border border-[#D3DBE7] dark:border-[#22304A] flex items-center justify-center text-xs font-semibold text-[#51607A] dark:text-[#93A1B8] hover:text-[#1C4FC9] dark:hover:text-[#7FB2FF] hover:border-[#1C4FC9] dark:hover:border-[#7FB2FF] transition"
            >
              @
            </a>
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div className="border-t border-[#D3DBE7] dark:border-[#22304A] pt-5 flex flex-col md:flex-row justify-between items-center gap-3 text-xs sm:text-sm text-[#51607A] dark:text-[#93A1B8]">
          <p>
            © {currentYear} Alexis Kate N. Pensona. All rights reserved.
          </p>

          <a
            href="#home"
            className="hover:text-[#1C4FC9] dark:hover:text-[#7FB2FF] transition"
          >
            Back to top ↑
          </a>
        </div>

      </div>
    </footer>
  )
}

export default Footer
