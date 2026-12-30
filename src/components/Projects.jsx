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
      className="w-4 h-4 text-[#7F22FE] dark:text-violet-400 shrink-0"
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
      number: '02',
      title: 'Cemetery Management System',
      category: 'Web-Based Application',
      description:
        'A cemetery management system designed to organize cemetery records, locate grave plots, manage announcements, and provide SMS notifications for residents.',
      technologies: ['PHP', 'MySQL', 'HTML', 'CSS'],
      role: 'Academic Project',
      gradient: 'from-blue-600 to-purple-500',
    },
    {
      number: '03',
      title: 'USTP Secure Voting System',
      category: 'Web-Based Application',
      description:
        'A secure online voting system designed for student organizations, supporting voter authentication, election management, and reliable vote recording.',
      technologies: ['PHP', 'MySQL', 'HTML', 'CSS'],
      role: 'Academic Project',
      gradient: 'from-cyan-600 to-blue-500',
    },
    {
      number: '04',
      title: 'GainTrack',
      category: 'Mobile Application',
      description:
        'A fitness-related application concept focused on helping users organize and track their fitness activities and progress.',
      technologies: ['React Native', 'Expo', 'JavaScript'],
      role: 'Personal Project',
      gradient: 'from-orange-500 to-red-500',
    },
    {
      number: '05',
      title: 'ElectraPay',
      category: 'Business & System Concept',
      description:
        'An online electricity bill payment concept designed to provide households with a convenient way to pay their electricity bills digitally.',
      technologies: ['UI/UX Design', 'System Analysis', 'Research'],
      role: 'Academic Business Concept',
      gradient: 'from-yellow-500 to-orange-500',
    },
  ]

  return (
    <section
      id="projects"
      className="bg-[#FAF9FC] dark:bg-zinc-950 px-6 md:px-10 py-24 transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* SECTION HEADER */}
        <div className="text-center mb-16">
          <p className="text-[#7F22FE] dark:text-purple-400 text-sm font-semibold tracking-[0.25em] mb-3">
            MY RECENT WORK
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white">
            Featured <span className="text-[#7F22FE] dark:text-purple-400">Projects</span>
          </h2>

          <p className="text-zinc-600 dark:text-zinc-400 mt-5 max-w-2xl mx-auto">
            A collection of academic and personal projects that showcase my
            experience in development, design, and problem-solving.
          </p>
        </div>

        {/* FEATURED CAPSTONE SPOTLIGHT */}
        <article className="relative mb-14 bg-white dark:bg-zinc-900/70 border border-violet-300/80 dark:border-violet-500/35 rounded-2xl overflow-hidden shadow-lg shadow-violet-500/10 dark:shadow-2xl dark:shadow-violet-950/25">
          {/* Top Accent Bar */}
          <div className="h-1.5 w-full bg-gradient-to-r from-[#7F22FE] via-purple-500 to-pink-500"></div>

          {/* Ambient Violet Glow */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#7F22FE]/10 blur-3xl"
            aria-hidden="true"
          ></div>

          <div className="relative p-7 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* LEFT COLUMN - OVERVIEW, ROLE & ACTIONS */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full bg-[#7F22FE]/10 dark:bg-violet-500/15 border border-[#7F22FE]/30 dark:border-violet-500/35 text-[#7F22FE] dark:text-violet-300 text-xs font-semibold tracking-wider uppercase">
                    {capstoneProject.badge}
                  </span>

                  <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800/90 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-xs font-medium">
                    {capstoneProject.category}
                  </span>
                </div>

                <span className="text-[#7F22FE] dark:text-violet-400 text-sm font-semibold tracking-wider">
                  {capstoneProject.number}
                </span>
              </div>

              <h3 className="text-2xl md:text-4xl font-bold text-zinc-900 dark:text-white tracking-tight">
                {capstoneProject.title}
              </h3>

              <p className="text-[#7F22FE] dark:text-violet-300/90 text-sm md:text-base mt-2.5 leading-relaxed font-medium dark:font-normal">
                {capstoneProject.subtitle}
              </p>

              <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed mt-4">
                {capstoneProject.description}
              </p>

              {/* ROLE CALLOUT */}
              <div className="mt-5 px-4 py-3 rounded-xl bg-[#F8F6FC] dark:bg-zinc-950/70 border border-violet-200/70 dark:border-zinc-800 text-sm">
                <span className="text-zinc-500 font-medium">Role: </span>
                <span className="text-zinc-900 dark:text-zinc-200 font-medium">
                  {capstoneProject.role}
                </span>
              </div>

              {/* TECHNOLOGIES */}
              <div className="flex flex-wrap gap-2 mt-5">
                {capstoneProject.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="px-3 py-1.5 rounded-lg bg-[#F5F2FB] dark:bg-zinc-800 text-[#7F22FE] dark:text-purple-300 text-xs font-medium border border-violet-200/80 dark:border-zinc-700"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* ACTION LINKS */}
              <div className="flex flex-wrap gap-3 mt-7">
                <a
                  href={capstoneProject.links.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7F22FE] hover:bg-[#6e1ae0] text-white text-sm font-medium transition"
                >
                  <span>Live Website</span>
                  <ExternalLinkIcon />
                </a>

                <a
                  href={capstoneProject.links.adminDashboard}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-100 hover:bg-zinc-200/80 dark:bg-zinc-800 dark:hover:bg-zinc-700/90 border border-zinc-300 dark:border-zinc-700 hover:border-[#7F22FE]/50 dark:hover:border-violet-500/50 text-zinc-900 dark:text-zinc-100 text-sm font-medium transition"
                >
                  <span>Admin Dashboard</span>
                  <ExternalLinkIcon />
                </a>

                <a
                  href="#research"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#7F22FE]/40 dark:border-violet-500/40 hover:border-[#7F22FE] dark:hover:border-violet-400 hover:bg-[#7F22FE]/10 dark:hover:bg-violet-500/10 text-[#7F22FE] dark:text-violet-300 text-sm font-medium transition"
                >
                  <DocumentIcon />
                  <span>Research Paper</span>
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN - MAIN FEATURES */}
            <div className="lg:col-span-5 bg-[#F8F6FC] dark:bg-zinc-950/70 border border-violet-200/70 dark:border-zinc-800 rounded-xl p-6">
              <div className="flex items-center justify-between gap-2 mb-5">
                <p className="text-[#7F22FE] dark:text-violet-400 text-xs font-semibold tracking-[0.2em] uppercase">
                  Main Features
                </p>
                <span className="text-zinc-500 text-xs">
                  {capstoneProject.features.length} Core Modules
                </span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {capstoneProject.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-zinc-800/90 text-zinc-800 dark:text-zinc-200 text-sm"
                  >
                    <CheckIcon />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* OTHER PROJECTS SUBHEADER */}
        <div className="flex items-center gap-4 mb-8">
          <h3 className="text-sm font-semibold tracking-[0.2em] uppercase text-zinc-500 dark:text-zinc-400">
            Other Academic & Personal Projects
          </h3>
          <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800"></div>
        </div>

        {/* PROJECT CARDS (2x2 GRID) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {otherProjects.map((project) => (
            <div
              key={project.number}
              className="group bg-white dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm dark:shadow-none hover:border-[#7F22FE]/50 dark:hover:border-purple-500/50 hover:-translate-y-1 transition duration-300"
            >
              {/* PROJECT VISUAL */}
              <div
                className={`relative h-52 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}
              >
                <div className="absolute inset-0 bg-black/10"></div>

                <span className="relative text-white/90 text-7xl md:text-8xl font-black opacity-30 group-hover:scale-110 transition duration-500">
                  {project.number}
                </span>

                <span className="absolute bottom-4 left-5 text-white text-xs font-semibold tracking-widest uppercase">
                  {project.category}
                </span>
              </div>

              {/* PROJECT DETAILS */}
              <div className="p-7">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <h3 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-white group-hover:text-[#7F22FE] dark:group-hover:text-purple-400 transition">
                    {project.title}
                  </h3>

                  <span className="text-[#7F22FE] dark:text-purple-400 text-sm font-semibold">
                    {project.number}
                  </span>
                </div>

                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                <p className="text-zinc-500 text-xs mb-4">
                  Role:{' '}
                  <span className="text-zinc-800 dark:text-zinc-300">
                    {project.role}
                  </span>
                </p>

                {/* TECHNOLOGIES */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="px-3 py-1.5 rounded-lg bg-[#F5F2FB] dark:bg-zinc-800 text-[#7F22FE] dark:text-purple-300 text-xs font-medium border border-violet-200/80 dark:border-zinc-700"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM MESSAGE */}
        <div className="text-center mt-14">
          <p className="text-zinc-500 text-sm">
            More projects and creative works will be added soon.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Projects
