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
      className="py-16 md:py-20 px-6 md:px-10 bg-[var(--bg-alt)] border-t border-[var(--border)] transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* CENTERED SECTION HEADER */}
        <div className="text-center mb-10">
          <p className="text-[var(--highlight)] text-xs font-bold tracking-[0.25em] uppercase mb-2.5">
            GET TO KNOW ME
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)]">
            About <span className="text-[var(--highlight)]">Me</span>
          </h2>

          <p className="text-[var(--text-secondary)] text-sm md:text-base leading-relaxed mt-4 max-w-3xl mx-auto">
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
              className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--highlight)] transition"
            >
              <span className="text-2xl font-bold text-[var(--highlight)]">
                {pillar.number}
              </span>
              <h3 className="text-base font-bold text-[var(--text)] mt-2.5">
                {pillar.title}
              </h3>
              <p className="text-[var(--text-secondary)] text-sm mt-1.5 leading-relaxed">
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
