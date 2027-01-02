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
      className="bg-[#F4F6FA] dark:bg-[#05070D] border-t border-[#D3DBE7] dark:border-[#22304A] px-6 md:px-10 py-16 md:py-20 transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* CENTERED SECTION HEADER */}
        <div className="text-center mb-10">
          <p className="text-[#1C4FC9] dark:text-[#7FB2FF] text-xs font-bold tracking-[0.25em] uppercase mb-2.5">
            WHAT I WORK WITH
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-[#0E1626] dark:text-[#EEF2F8]">
            My <span className="inline-block heading-gradient">Skills</span>
          </h2>

          <p className="text-[#51607A] dark:text-[#93A1B8] text-sm md:text-base mt-3 max-w-2xl mx-auto">
            Technologies and tools I use in designing, developing, and
            improving digital experiences.
          </p>
        </div>

        {/* TWO-COLUMN COMPACT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="bg-[#FFFFFF] dark:bg-[#0B111D] border border-[#D3DBE7] dark:border-[#22304A] rounded-xl p-6 hover:border-[#1C4FC9] dark:hover:border-[#7FB2FF] transition"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{group.icon}</span>
                <h3 className="text-lg font-bold text-[#0E1626] dark:text-[#EEF2F8]">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-full bg-[#F4F6FA] dark:bg-[#05070D] text-[#51607A] dark:text-[#93A1B8] text-xs font-medium border border-[#D3DBE7] dark:border-[#22304A] hover:border-[#1C4FC9] dark:hover:border-[#7FB2FF] hover:text-[#1C4FC9] dark:hover:text-[#EEF2F8] transition"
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
