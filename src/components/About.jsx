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
      className="py-16 md:py-20 px-6 md:px-10 bg-[#ECF1F8] dark:bg-[#080C15] border-t border-[#D3DBE7] dark:border-[#22304A] transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* CENTERED SECTION HEADER */}
        <div className="text-center mb-10">
          <p className="text-[#1C4FC9] dark:text-[#7FB2FF] text-xs font-bold tracking-[0.25em] uppercase mb-2.5">
            GET TO KNOW ME
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-[#0E1626] dark:text-[#EEF2F8]">
            About <span className="inline-block heading-gradient">Me</span>
          </h2>

          <p className="text-[#51607A] dark:text-[#93A1B8] text-sm md:text-base leading-relaxed mt-4 max-w-3xl mx-auto">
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
              className="p-5 rounded-xl bg-[#FFFFFF] dark:bg-[#0B111D] border border-[#D3DBE7] dark:border-[#22304A] hover:border-[#1C4FC9] dark:hover:border-[#7FB2FF] transition"
            >
              <span className="text-2xl font-bold text-[#1C4FC9] dark:text-[#7FB2FF]">
                {pillar.number}
              </span>
              <h3 className="text-base font-bold text-[#0E1626] dark:text-[#EEF2F8] mt-2.5">
                {pillar.title}
              </h3>
              <p className="text-[#51607A] dark:text-[#93A1B8] text-sm mt-1.5 leading-relaxed">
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
