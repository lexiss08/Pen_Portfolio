function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-[#FAF9FC] dark:bg-[#09090B] text-zinc-900 dark:text-[#FFFFFF] font-[Arial,Helvetica,sans-serif] not-italic px-6 md:px-10 pt-28 pb-20 overflow-x-hidden transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* LEFT SIDE - INTRODUCTION */}
        <div className="min-w-0">
          <p className="text-[#7F22FE] dark:text-[#8E51FF] text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-5">
            HELLO, WORLD! I&apos;M
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight text-zinc-900 dark:text-[#FFFFFF]">
            Alexis Kate
            <span className="block text-[#7F22FE] dark:text-[#8E51FF] mt-1">
              N. Pensona
            </span>
          </h1>

          <h2 className="text-xl md:text-2xl font-semibold text-zinc-800 dark:text-[#FFFFFF]/90 mt-7">
            BS Information Technology Student
          </h2>

          <p className="text-zinc-600 dark:text-[#9F9FA9] text-base md:text-lg leading-relaxed mt-5 max-w-xl">
            Passionate about UI/UX Design, Front-End Development, and building
            digital solutions that combine creativity and functionality.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="#projects"
              className="bg-[#7F22FE] hover:bg-[#6e1ae0] text-[#FFFFFF] font-semibold px-7 py-3.5 rounded-lg transition shadow-lg shadow-[#7F22FE]/25"
            >
              Explore My Work
            </a>

            <a
              href="#contact"
              className="border border-zinc-300 dark:border-[#9F9FA9]/40 hover:border-[#7F22FE] dark:hover:border-[#8E51FF] text-zinc-800 dark:text-[#FFFFFF] hover:text-[#7F22FE] dark:hover:text-[#8E51FF] font-semibold px-7 py-3.5 rounded-lg transition"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* RIGHT SIDE - PROFILE IMAGE */}
        <div className="relative flex justify-center md:justify-end items-center py-10">

          {/* Soft purple glow behind photo */}
          <div
            className="pointer-events-none absolute w-80 h-80 md:w-[26rem] md:h-[26rem] rounded-full bg-[#7F22FE]/15 dark:bg-[#7F22FE]/20 blur-3xl"
            aria-hidden="true"
          ></div>

          {/* Decorative circle */}
          <div className="absolute top-5 right-5 md:right-10 w-24 h-24 border border-[#7F22FE]/30 dark:border-[#8E51FF]/35 rounded-full"></div>

          <div className="relative w-72 sm:w-80 md:w-96 lg:w-[26rem] max-w-full">

            {/* Offset frame */}
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-tl-[5rem] rounded-br-[5rem] rounded-tr-2xl rounded-bl-2xl border-2 border-[#7F22FE]/55 dark:border-[#8E51FF]/60"></div>

            {/* Main portrait */}
            <div className="relative h-[380px] md:h-[460px] lg:h-[480px] overflow-hidden rounded-tl-[5rem] rounded-br-[5rem] rounded-tr-2xl rounded-bl-2xl border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-zinc-900 shadow-2xl shadow-[#7F22FE]/20 dark:shadow-[#7F22FE]/25">

              <img
                src="/images/profile.jpg"
                alt="Alexis Kate Pensona"
                className="w-full h-full object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/25 dark:from-[#09090B]/40 via-transparent to-transparent"></div>
            </div>

            {/* Floating label */}
            <div className="absolute -bottom-6 -left-3 md:-left-8 bg-white dark:bg-zinc-900 border border-[#7F22FE]/30 dark:border-[#8E51FF]/35 rounded-xl px-5 py-4 shadow-xl">
              <p className="text-xs text-[#7F22FE] dark:text-[#8E51FF] font-semibold tracking-widest">
                CREATIVE DEVELOPER
              </p>

              <p className="text-zinc-900 dark:text-[#FFFFFF] font-semibold mt-1">
                Design. Develop. Create.
              </p>
            </div>

            {/* Initials badge */}
            <div className="absolute top-8 -right-3 bg-[#7F22FE] rounded-full w-12 h-12 flex items-center justify-center shadow-lg shadow-[#7F22FE]/50">
              <span className="text-[#FFFFFF] text-lg font-bold">AK</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
