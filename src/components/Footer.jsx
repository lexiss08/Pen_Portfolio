function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#FAF9FC] dark:bg-[#09090B] border-t border-zinc-200 dark:border-[#2A2A30] px-6 md:px-10 py-8 transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto">

        {/* TOP FOOTER */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-5 pb-6">

          {/* LOGO */}
          <a href="#home" className="text-xl font-bold">
            <span className="text-[#7F22FE] dark:text-[#8E51FF]">ALEXIS</span>
            <span className="text-zinc-900 dark:text-[#FFFFFF]">.DEV</span>
          </a>

          {/* NAVIGATION */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-zinc-600 dark:text-[#9F9FA9]">
            <a href="#home" className="hover:text-[#7F22FE] dark:hover:text-[#8E51FF] transition">Home</a>
            <a href="#about" className="hover:text-[#7F22FE] dark:hover:text-[#8E51FF] transition">About</a>
            <a href="#skills" className="hover:text-[#7F22FE] dark:hover:text-[#8E51FF] transition">Skills</a>
            <a href="#projects" className="hover:text-[#7F22FE] dark:hover:text-[#8E51FF] transition">Projects</a>
            <a href="#research" className="hover:text-[#7F22FE] dark:hover:text-[#8E51FF] transition">Research</a>
            <a href="#contact" className="hover:text-[#7F22FE] dark:hover:text-[#8E51FF] transition">Contact</a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/your-username"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-full border border-zinc-300 dark:border-[#2A2A30] flex items-center justify-center text-xs font-semibold text-zinc-600 dark:text-[#9F9FA9] hover:text-[#7F22FE] dark:hover:text-[#8E51FF] hover:border-[#7F22FE] dark:hover:border-[#8E51FF] transition"
            >
              GH
            </a>

            <a
              href="mailto:alexiskatepensona@gmail.com"
              aria-label="Email"
              className="w-9 h-9 rounded-full border border-zinc-300 dark:border-[#2A2A30] flex items-center justify-center text-xs font-semibold text-zinc-600 dark:text-[#9F9FA9] hover:text-[#7F22FE] dark:hover:text-[#8E51FF] hover:border-[#7F22FE] dark:hover:border-[#8E51FF] transition"
            >
              @
            </a>
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div className="border-t border-zinc-200 dark:border-[#2A2A30] pt-5 flex flex-col md:flex-row justify-between items-center gap-3 text-xs sm:text-sm text-zinc-500 dark:text-[#9F9FA9]">
          <p>
            © {currentYear} Alexis Kate N. Pensona. All rights reserved.
          </p>

          <a
            href="#home"
            className="hover:text-[#7F22FE] dark:hover:text-[#8E51FF] transition"
          >
            Back to top ↑
          </a>
        </div>

      </div>
    </footer>
  )
}

export default Footer
