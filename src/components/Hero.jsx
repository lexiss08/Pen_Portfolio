function Hero() {
  const stats = [
    { value: 'BSIT', label: 'Student' },
    { value: '2027', label: 'Expected Graduation' },
    { value: 'UI/UX', label: 'Focus' },
  ]

  return (
    <section
      id="home"
      className="relative bg-[var(--bg)] text-[var(--text)] px-6 md:px-10 pt-10 md:pt-14 pb-12 md:pb-14 overflow-x-hidden transition-colors duration-300"
    >
      {/* Very faint starfield in dark mode only */}
      <div
        className="pointer-events-none hidden dark:block absolute inset-0 starfield-bg opacity-65"
        aria-hidden="true"
      ></div>

      <div className="relative max-w-[1400px] mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* LEFT SIDE - INTRODUCTION */}
        <div className="min-w-0">
          <p className="text-[var(--highlight)] text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-4">
            HELLO, WORLD! I&apos;M
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.06] tracking-tight text-[var(--text)]">
            Alexis Kate
            <span className="block name-gradient mt-1">
              N. Pensona
            </span>
          </h1>

          <h2 className="text-xl md:text-2xl font-bold text-[var(--text)] mt-5">
            BS Information Technology Student
          </h2>

          <p className="text-[var(--text-secondary)] text-base md:text-lg leading-relaxed mt-4 max-w-xl">
            Passionate about UI/UX Design, Front-End Development, and building
            digital solutions that combine creativity and functionality.
          </p>

          {/* CTA BUTTONS */}
          <div className="flex flex-wrap gap-4 mt-7">
            <a
              href="#projects"
              className="bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] font-semibold px-7 py-3 rounded-lg transition shadow-lg shadow-[var(--accent)]/25"
            >
              Explore My Work
            </a>

            <a
              href="#contact"
              className="border border-[var(--border)] hover:border-[var(--highlight)] text-[var(--text)] hover:text-[var(--highlight)] font-semibold px-7 py-3 rounded-lg transition"
            >
              Contact Me
            </a>
          </div>

          {/* STATS ROW */}
          <div className="mt-8 pt-6 border-t border-[var(--border)] flex flex-wrap gap-x-10 gap-y-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-xl md:text-2xl font-bold text-[var(--text)]">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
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
            className="pointer-events-none absolute w-72 h-72 md:w-[24rem] md:h-[24rem] rounded-full bg-[var(--accent)]/15 dark:bg-[var(--accent)]/28 blur-3xl"
            aria-hidden="true"
          ></div>

          {/* Decorative circle */}
          <div className="absolute top-3 right-5 md:right-10 w-24 h-24 border border-[var(--frame-outline)]/50 rounded-full"></div>

          <div className="relative w-72 sm:w-80 md:w-96 max-w-full">

            {/* Offset frame */}
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-tl-[5rem] rounded-br-[5rem] rounded-tr-2xl rounded-bl-2xl border-2 border-[var(--frame-outline)]"></div>

            {/* Main portrait */}
            <div className="relative h-[340px] md:h-[400px] lg:h-[420px] overflow-hidden rounded-tl-[5rem] rounded-br-[5rem] rounded-tr-2xl rounded-bl-2xl border border-[var(--border)] bg-[var(--card)] shadow-2xl shadow-[var(--accent)]/20 dark:shadow-[var(--accent)]/35">

              <img
                src="/images/profile.jpg"
                alt="Alexis Kate Pensona"
                className="w-full h-full object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"></div>
            </div>

            {/* Floating label */}
            <div className="absolute -bottom-5 -left-3 md:-left-8 bg-[var(--card)] border border-[var(--border)] rounded-xl px-5 py-3.5 shadow-xl">
              <p className="text-xs text-[var(--highlight)] font-bold tracking-widest">
                CREATIVE DEVELOPER
              </p>

              <p className="text-[var(--text)] font-semibold mt-1">
                Design. Develop. Create.
              </p>
            </div>

            {/* Initials badge */}
            <div className="absolute top-7 -right-3 bg-[var(--accent)] rounded-full w-12 h-12 flex items-center justify-center shadow-lg shadow-[var(--accent)]/45">
              <span className="text-[var(--on-accent)] text-lg font-bold">AK</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
