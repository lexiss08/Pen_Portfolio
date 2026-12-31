import { capstoneProject } from '../data/capstone'

function ExternalLinkIcon() {
  return (
    <svg
      className="w-4 h-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

function DocumentIcon() {
  return (
    <svg
      className="w-4 h-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      className="w-4 h-4 text-[#7F22FE] dark:text-[#8E51FF] shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function Projects() {
  const otherProjects = [
    {
      title: 'Cemetery Management System',
      category: 'Web-Based Application',
      description:
        'A cemetery management system designed to organize cemetery records, locate grave plots, manage announcements, and provide SMS notifications for residents.',
      technologies: ['PHP', 'MySQL', 'HTML', 'CSS'],
      role: 'Academic Project',
    },
    {
      title: 'USTP Secure Voting System',
      category: 'Web-Based Application',
      description:
        'A secure online voting system designed for student organizations, supporting voter authentication, election management, and reliable vote recording.',
      technologies: ['PHP', 'MySQL', 'HTML', 'CSS'],
      role: 'Academic Project',
    },
    {
      title: 'GainTrack',
      category: 'Mobile Application',
      description:
        'A fitness-related application concept focused on helping users organize and track their fitness activities and progress.',
      technologies: ['React Native', 'Expo', 'JavaScript'],
      role: 'Personal Project',
    },
    {
      title: 'ElectraPay',
      category: 'Business & System Concept',
      description:
        'An online electricity bill payment concept designed to provide households with a convenient way to pay their electricity bills digitally.',
      technologies: ['UI/UX Design', 'System Analysis', 'Research'],
      role: 'Academic Business Concept',
    },
  ]

  return (
    <section
      id="projects"
      className="bg-[#FAF9FC] dark:bg-[#09090B] border-t border-zinc-200/70 dark:border-[#2A2A30]/70 px-6 md:px-10 py-16 md:py-20 transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* CENTERED SECTION HEADER */}
        <div className="text-center mb-10">
          <p className="text-[#7F22FE] dark:text-[#8E51FF] text-xs font-bold tracking-[0.25em] uppercase mb-2.5">
            MY RECENT WORK
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-[#FFFFFF]">
            Featured <span className="text-[#7F22FE] dark:text-[#8E51FF]">Projects</span>
          </h2>

          <p className="text-zinc-600 dark:text-[#9F9FA9] text-sm md:text-base mt-3 max-w-2xl mx-auto">
            Academic and capstone projects showcasing my work in interface
            design, web and mobile development, and problem-solving.
          </p>
        </div>

        {/* FUREVER PAW CARE - COMPACT FEATURED CARD WITH PURPLE TOP BORDER */}
        <article className="mb-6 bg-white dark:bg-[#151518] border border-zinc-200 dark:border-[#2A2A30] border-t-4 border-t-[#7F22FE] rounded-xl p-6 md:p-8 shadow-sm dark:shadow-none">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">

            {/* LEFT - DESCRIPTION, ROLE, TECH TAGS, BUTTONS */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-[#7F22FE]/10 dark:bg-[#7F22FE]/20 border border-[#7F22FE]/30 text-[#7F22FE] dark:text-[#8E51FF] text-xs font-bold tracking-wider uppercase">
                  {capstoneProject.badge}
                </span>

                <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-[#09090B] border border-zinc-200 dark:border-[#2A2A30] text-zinc-600 dark:text-[#9F9FA9] text-xs font-medium">
                  {capstoneProject.category}
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-[#FFFFFF]">
                {capstoneProject.title}
              </h3>

              <p className="text-zinc-600 dark:text-[#9F9FA9] text-sm md:text-base leading-relaxed mt-3">
                {capstoneProject.description}
              </p>

              <p className="text-xs md:text-sm text-zinc-500 dark:text-[#9F9FA9] mt-4">
                Role:{' '}
                <span className="text-zinc-900 dark:text-[#FFFFFF] font-semibold">
                  {capstoneProject.role}
                </span>
              </p>

              {/* TECH TAGS */}
              <div className="flex flex-wrap gap-2 mt-4">
                {capstoneProject.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="px-3.5 py-1 rounded-full bg-[#F5F2FB] dark:bg-[#09090B] text-[#7F22FE] dark:text-[#8E51FF] text-xs font-medium border border-violet-200/80 dark:border-[#2A2A30]"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* BUTTONS */}
              <div className="flex flex-wrap gap-3 mt-6">
                <a
                  href={capstoneProject.links.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7F22FE] hover:bg-[#6e1ae0] text-[#FFFFFF] text-sm font-semibold transition"
                >
                  <span>Live Website</span>
                  <ExternalLinkIcon />
                </a>

                <a
                  href={capstoneProject.links.adminDashboard}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-100 hover:bg-zinc-200/80 dark:bg-[#09090B] dark:hover:bg-[#1e1e24] border border-zinc-300 dark:border-[#2A2A30] hover:border-[#7F22FE] dark:hover:border-[#8E51FF] text-zinc-900 dark:text-[#FFFFFF] text-sm font-semibold transition"
                >
                  <span>Admin Dashboard</span>
                  <ExternalLinkIcon />
                </a>

                <a
                  href="#research"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#7F22FE]/40 dark:border-[#8E51FF]/40 hover:border-[#7F22FE] dark:hover:border-[#8E51FF] hover:bg-[#7F22FE]/10 text-[#7F22FE] dark:text-[#8E51FF] text-sm font-semibold transition"
                >
                  <DocumentIcon />
                  <span>Research Paper</span>
                </a>
              </div>
            </div>

            {/* RIGHT - SIX FEATURES IN A TWO-COLUMN GRID */}
            <div className="lg:col-span-6">
              <p className="text-[#7F22FE] dark:text-[#8E51FF] text-xs font-bold tracking-[0.2em] uppercase mb-3">
                Main Features
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {capstoneProject.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2.5 px-4 py-3 rounded-lg bg-[#F8F6FC] dark:bg-[#09090B] border border-violet-200/70 dark:border-[#2A2A30] text-zinc-800 dark:text-[#FFFFFF] text-sm font-medium"
                  >
                    <CheckIcon />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </article>

        {/* TWO SMALL SIDE-BY-SIDE CARDS (NO LARGE NUMBER BANNERS) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {otherProjects.map((project) => (
            <article
              key={project.title}
              className="bg-white dark:bg-[#151518] border border-zinc-200 dark:border-[#2A2A30] hover:border-[#7F22FE]/50 dark:hover:border-[#8E51FF]/50 rounded-xl p-6 transition flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-[#7F22FE] dark:text-[#8E51FF] text-xs font-bold tracking-[0.18em] uppercase mb-2">
                  {project.category}
                </span>

                <h3 className="text-xl font-bold text-zinc-900 dark:text-[#FFFFFF]">
                  {project.title}
                </h3>

                <p className="text-zinc-600 dark:text-[#9F9FA9] text-sm leading-relaxed mt-2.5">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-zinc-200/80 dark:border-[#2A2A30]">
                <p className="text-xs text-zinc-500 dark:text-[#9F9FA9] mb-3">
                  Role:{' '}
                  <span className="text-zinc-900 dark:text-[#FFFFFF] font-medium">
                    {project.role}
                  </span>
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="px-3 py-1 rounded-full bg-[#F5F2FB] dark:bg-[#09090B] text-[#7F22FE] dark:text-[#8E51FF] text-xs font-medium border border-violet-200/80 dark:border-[#2A2A30]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Projects
