function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-[#160F1F] text-[#F1E9E4] font-[Arial,Helvetica,sans-serif] not-italic px-6 md:px-12 lg:px-20 pt-28 pb-20 overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-14 lg:gap-20 items-center">

        {/* LEFT SIDE - INTRODUCTION */}
        <div className="min-w-0">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight text-[#F1E9E4]">
            Alexis Kate
            <span className="block text-[#D8BC8A] mt-1">
              Pensona
            </span>
          </h1>

          <p className="text-[#F1E9E4]/80 text-lg md:text-xl leading-relaxed mt-7 max-w-xl">
            I design and build friendly web and mobile interfaces. BSIT
            student at USTP, graduating 2027, looking for an internship or OJT.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="#projects"
              className="bg-[#D8BC8A] hover:bg-[#e4cca0] text-[#160F1F] font-bold text-sm md:text-base tracking-wide px-8 py-4 rounded-none transition"
            >
              See my work
            </a>

            <a
              href="mailto:alexiskatepensona@gmail.com"
              className="border border-[#D8BC8A] text-[#D8BC8A] hover:bg-[#D8BC8A]/10 font-bold text-sm md:text-base tracking-wide px-8 py-4 rounded-none transition"
            >
              Email me
            </a>
          </div>
        </div>

        {/* RIGHT SIDE - PROFILE IMAGE */}
        <div className="relative flex justify-center md:justify-end items-center py-10">

          {/* Background glow */}
          <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-violet-600/10 blur-3xl"></div>

          {/* Decorative circle */}
          <div className="absolute top-5 right-5 md:right-10 w-24 h-24 border border-violet-500/30 rounded-full"></div>

          <div className="relative w-72 sm:w-80 md:w-96 max-w-full">

            {/* Offset frame */}
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-tl-[5rem] rounded-br-[5rem] rounded-tr-2xl rounded-bl-2xl border-2 border-violet-500/60"></div>

            {/* Main portrait */}
            <div className="relative h-[380px] md:h-[460px] overflow-hidden rounded-tl-[5rem] rounded-br-[5rem] rounded-tr-2xl rounded-bl-2xl border border-white/10 bg-zinc-900 shadow-2xl shadow-violet-900/30">

              <img
                src="/images/profile.jpg"
                alt="Alexis Kate Pensona"
                className="w-full h-full object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent"></div>
            </div>

            {/* Floating label */}
            <div className="absolute -bottom-6 -left-3 md:-left-8 bg-zinc-900 border border-violet-500/30 rounded-xl px-5 py-4 shadow-xl">
              <p className="text-xs text-violet-400 tracking-widest">
                CREATIVE DEVELOPER
              </p>

              <p className="text-white font-semibold mt-1">
                Design. Develop. Create.
              </p>
            </div>

            {/* Initials badge */}
            <div className="absolute top-8 -right-3 bg-violet-600 rounded-full w-12 h-12 flex items-center justify-center shadow-lg shadow-violet-900/50">
              <span className="text-white text-lg font-bold">AK</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
