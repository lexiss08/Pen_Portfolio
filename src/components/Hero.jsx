function Hero() {
  const stats = [
    { value: 'BSIT', label: 'Student' },
    { value: '2027', label: 'Expected Graduation' },
    { value: 'UI/UX', label: 'Focus' },
  ]

  return (
    <section
      id="home"
      className="relative bg-[#F4F6FA] dark:bg-[#05070D] text-[#0E1626] dark:text-[#EEF2F8] px-6 md:px-10 pt-24 md:pt-28 pb-12 md:pb-14 overflow-x-hidden transition-colors duration-300"
    >
      {/* Very faint starfield in dark mode only */}
      <div
        className="pointer-events-none hidden dark:block absolute inset-0 starfield-bg opacity-65"
        aria-hidden="true"
      ></div>

      <div className="relative max-w-[1400px] mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* LEFT SIDE - INTRODUCTION */}
        <div className="min-w-0">
          <p className="text-[#1C4FC9] dark:text-[#7FB2FF] text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-4">
            HELLO, WORLD! I&apos;M
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.06] tracking-tight text-[#0E1626] dark:text-[#EEF2F8]">
            Alexis Kate
            <span className="block heading-gradient mt-1">
              N. Pensona
            </span>
          </h1>

          <h2 className="text-xl md:text-2xl font-bold text-[#0E1626]/90 dark:text-[#EEF2F8]/90 mt-5">
            BS Information Technology Student
          </h2>

          <p className="text-[#51607A] dark:text-[#93A1B8] text-base md:text-lg leading-relaxed mt-4 max-w-xl">
            Passionate about UI/UX Design, Front-End Development, and building
            digital solutions that combine creativity and functionality.
          </p>

          {/* CTA BUTTONS */}
          <div className="flex flex-wrap gap-4 mt-7">
            <a
              href="#projects"
              className="bg-[#2459E0] hover:bg-[#1C4FC9] text-[#FFFFFF] font-semibold px-7 py-3 rounded-lg transition shadow-lg shadow-[#2459E0]/25"
            >
              Explore My Work
            </a>

            <a
              href="#contact"
              className="border border-[#D3DBE7] dark:border-[#22304A] hover:border-[#1C4FC9] dark:hover:border-[#7FB2FF] text-[#0E1626] dark:text-[#EEF2F8] hover:text-[#1C4FC9] dark:hover:text-[#7FB2FF] font-semibold px-7 py-3 rounded-lg transition"
            >
              Contact Me
            </a>
          </div>

          {/* STATS ROW */}
          <div className="mt-8 pt-6 border-t border-[#D3DBE7] dark:border-[#22304A] flex flex-wrap gap-x-10 gap-y-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-xl md:text-2xl font-bold text-[#0E1626] dark:text-[#EEF2F8]">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-[#51607A] dark:text-[#93A1B8] mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE - PROFILE IMAGE */}
        <div className="relative flex justify-center md:justify-end items-center py-6 md:py-4">

          {/* Soft blue glow behind photo */}
          <div
            className="pointer-events-none absolute w-72 h-72 md:w-[24rem] md:h-[24rem] rounded-full bg-[#2459E0]/12 dark:bg-[#2459E0]/25 blur-3xl"
            aria-hidden="true"
          ></div>

          {/* Decorative circle */}
          <div className="absolute top-3 right-5 md:right-10 w-24 h-24 border border-[#8D9AB0]/55 dark:border-[#C0CAD9]/40 rounded-full"></div>

          <div className="relative w-72 sm:w-80 md:w-96 max-w-full">

            {/* Offset frame (silver in dark mode, #8D9AB0 in light mode) */}
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-tl-[5rem] rounded-br-[5rem] rounded-tr-2xl rounded-bl-2xl border-2 border-[#8D9AB0] dark:border-[#C0CAD9]"></div>

            {/* Main portrait */}
            <div className="relative h-[340px] md:h-[400px] lg:h-[420px] overflow-hidden rounded-tl-[5rem] rounded-br-[5rem] rounded-tr-2xl rounded-bl-2xl border border-[#D3DBE7] dark:border-[#22304A] bg-[#FFFFFF] dark:bg-[#0B111D] shadow-2xl shadow-[#2459E0]/15 dark:shadow-[#2459E0]/30">

              <img
                src="/images/profile.jpg"
                alt="Alexis Kate Pensona"
                className="w-full h-full object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/30 via-transparent to-transparent"></div>
            </div>

            {/* Floating label */}
            <div className="absolute -bottom-5 -left-3 md:-left-8 bg-[#FFFFFF] dark:bg-[#0B111D] border border-[#D3DBE7] dark:border-[#22304A] rounded-xl px-5 py-3.5 shadow-xl">
              <p className="text-xs text-[#1C4FC9] dark:text-[#7FB2FF] font-bold tracking-widest">
                CREATIVE DEVELOPER
              </p>

              <p className="text-[#0E1626] dark:text-[#EEF2F8] font-semibold mt-1">
                Design. Develop. Create.
              </p>
            </div>

            {/* Initials badge */}
            <div className="absolute top-7 -right-3 bg-[#2459E0] rounded-full w-12 h-12 flex items-center justify-center shadow-lg shadow-[#2459E0]/45">
              <span className="text-[#FFFFFF] text-lg font-bold">AK</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
