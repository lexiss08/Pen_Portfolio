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
      className="bg-[#FAF9FC] dark:bg-[#09090B] border-t border-zinc-200/70 dark:border-[#2A2A30]/70 px-6 md:px-10 py-16 md:py-20 transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* CENTERED SECTION HEADER */}
        <div className="text-center mb-10">
          <p className="text-[#7F22FE] dark:text-[#8E51FF] text-xs font-bold tracking-[0.25em] uppercase mb-2.5">
            WHAT I WORK WITH
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-[#FFFFFF]">
            My <span className="text-[#7F22FE] dark:text-[#8E51FF]">Skills</span>
          </h2>

          <p className="text-zinc-600 dark:text-[#9F9FA9] text-sm md:text-base mt-3 max-w-2xl mx-auto">
            Technologies and tools I use in designing, developing, and
            improving digital experiences.
          </p>
        </div>

        {/* TWO-COLUMN COMPACT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="bg-white dark:bg-[#151518] border border-zinc-200 dark:border-[#2A2A30] rounded-xl p-6 hover:border-[#7F22FE]/50 dark:hover:border-[#8E51FF]/50 transition"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{group.icon}</span>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-[#FFFFFF]">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-full bg-[#F5F2FB] dark:bg-[#09090B] text-zinc-700 dark:text-[#9F9FA9] text-xs font-medium border border-violet-200/80 dark:border-[#2A2A30] hover:border-[#7F22FE]/50 dark:hover:border-[#8E51FF]/60 hover:text-[#7F22FE] dark:hover:text-[#FFFFFF] transition"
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
