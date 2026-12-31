function About() {
  const pillars = [
    {
      number: '01',
      title: 'UI/UX Design',
      description: 'Creating organized and user-friendly interfaces.',
    },
    {
      number: '02',
      title: 'Development',
      description: 'Building web and mobile applications.',
    },
    {
      number: '03',
      title: 'Problem Solving',
      description: 'Understanding needs and developing solutions.',
    },
    {
      number: '04',
      title: 'Continuous Learning',
      description: 'Exploring technologies and improving my skills.',
    },
  ]

  return (
    <section
      id="about"
      className="py-16 md:py-20 px-6 md:px-10 bg-[#F3F0FA] dark:bg-[#09090B] border-t border-zinc-200/70 dark:border-[#2A2A30]/70 transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* CENTERED SECTION HEADER */}
        <div className="text-center mb-10">
          <p className="text-[#7F22FE] dark:text-[#8E51FF] text-xs font-bold tracking-[0.25em] uppercase mb-2.5">
            GET TO KNOW ME
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-[#FFFFFF]">
            About <span className="text-[#7F22FE] dark:text-[#8E51FF]">Me</span>
          </h2>

          <p className="text-zinc-600 dark:text-[#9F9FA9] text-sm md:text-base leading-relaxed mt-4 max-w-3xl mx-auto">
            I am Alexis Kate N. Pensona, a BS Information Technology student at
            the University of Science and Technology of Southern Philippines,
            focused on UI/UX Design, Front-End Development, and building web and
            mobile applications that turn ideas into practical digital
            experiences.
          </p>
        </div>

        {/* FOUR COMPACT NUMBERED CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="p-5 rounded-xl bg-white dark:bg-[#151518] border border-zinc-200 dark:border-[#2A2A30] hover:border-[#7F22FE]/50 dark:hover:border-[#8E51FF]/50 transition"
            >
              <span className="text-2xl font-bold text-[#7F22FE] dark:text-[#8E51FF]">
                {pillar.number}
              </span>
              <h3 className="text-base font-bold text-zinc-900 dark:text-[#FFFFFF] mt-2.5">
                {pillar.title}
              </h3>
              <p className="text-zinc-600 dark:text-[#9F9FA9] text-sm mt-1.5 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default About
