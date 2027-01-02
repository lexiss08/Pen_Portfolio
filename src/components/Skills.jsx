function Skills() {
  const skillGroups = [
    {
      title: 'Frontend Development',
      icon: '💻',
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
    },
    {
      title: 'UI/UX Design',
      icon: '🎨',
      skills: ['Figma', 'Wireframing', 'Prototyping', 'Responsive Design'],
    },
    {
      title: 'Mobile Development',
      icon: '📱',
      skills: ['React Native', 'Expo'],
    },
    {
      title: 'Tools & Technologies',
      icon: '⚙️',
      skills: ['Git', 'GitHub', 'VS Code', 'MySQL', 'Java'],
    },
  ]

  return (
    <section
      id="skills"
      className="bg-[var(--bg)] border-t border-[var(--border)] px-6 md:px-10 py-16 md:py-20 transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* CENTERED SECTION HEADER */}
        <div className="text-center mb-10">
          <p className="text-[var(--highlight)] text-xs font-bold tracking-[0.25em] uppercase mb-2.5">
            WHAT I WORK WITH
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)]">
            My <span className="text-[var(--highlight)]">Skills</span>
          </h2>

          <p className="text-[var(--text-secondary)] text-sm md:text-base mt-3 max-w-2xl mx-auto">
            Technologies and tools I use in designing, developing, and
            improving digital experiences.
          </p>
        </div>

        {/* TWO-COLUMN COMPACT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 hover:border-[var(--highlight)] transition"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{group.icon}</span>
                <h3 className="text-lg font-bold text-[var(--text)]">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-full bg-[var(--bg)] text-[var(--text-secondary)] text-xs font-medium border border-[var(--border)] hover:border-[var(--highlight)] hover:text-[var(--text)] transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Skills
