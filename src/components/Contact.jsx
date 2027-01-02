function Contact() {
  const contactDetails = [
    {
      label: 'Email',
      value: 'alexiskatepensona@gmail.com',
      icon: '✉',
      link: 'mailto:alexiskatepensona@gmail.com',
    },
    {
      label: 'GitHub',
      value: 'github.com/lexiss08',
      icon: '⌘',
      link: 'https://github.com/lexiss08',
    },
    {
      label: 'Location',
      value: 'Balingasag, Misamis Oriental',
      icon: '⌖',
      link: null,
    },
  ]

  return (
    <section
      id="contact"
      className="bg-[var(--bg)] px-6 md:px-10 py-16 md:py-20 transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* CENTERED SECTION HEADER */}
        <div className="text-center mb-10">
          <p className="text-[var(--highlight)] text-xs font-bold tracking-[0.25em] uppercase mb-2.5">
            LET&apos;S CONNECT
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)]">
            Get In <span className="text-[var(--highlight)]">Touch</span>
          </h2>

          <p className="text-[var(--text-secondary)] text-sm md:text-base mt-3 max-w-2xl mx-auto">
            I&apos;m open to internship opportunities, collaborations, and
            conversations about design and development. Feel free to reach out!
          </p>
        </div>

        {/* TWO EQUAL CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">

          {/* LEFT CARD - CONTACT DETAILS */}
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-[var(--text)] mb-3">
                Let&apos;s work together.
              </h3>

              <p className="text-[var(--text-secondary)] text-sm md:text-base leading-relaxed mb-6">
                Whether you have an opportunity, a project idea, or simply want
                to connect, I would be happy to hear from you.
              </p>
            </div>

            <div className="space-y-4">
              {contactDetails.map((contact) => (
                <div key={contact.label} className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[var(--accent)]/12 border border-[var(--accent)]/30 flex items-center justify-center text-[var(--highlight)] text-lg shrink-0">
                    {contact.icon}
                  </div>

                  <div className="min-w-0">
                    <p className="text-[var(--text-secondary)] text-xs uppercase tracking-wider">
                      {contact.label}
                    </p>

                    {contact.link ? (
                      <a
                        href={contact.link}
                        target={contact.label === 'GitHub' ? '_blank' : undefined}
                        rel={contact.label === 'GitHub' ? 'noreferrer' : undefined}
                        className="text-sm md:text-base font-medium text-[var(--text)] hover:text-[var(--highlight)] transition break-all"
                      >
                        {contact.value}
                      </a>
                    ) : (
                      <p className="text-sm md:text-base font-medium text-[var(--text)]">
                        {contact.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT CARD - INTERNSHIP & OJT OPPORTUNITIES */}
          <div className="relative bg-[var(--card)] border border-[var(--border)] border-t-4 border-t-[var(--accent)] rounded-xl p-6 md:p-8 flex flex-col justify-between overflow-hidden">
            <div
              className="pointer-events-none absolute w-48 h-48 bg-[var(--accent)]/12 rounded-full blur-3xl -top-10 -right-10"
              aria-hidden="true"
            ></div>

            <div className="relative">
              <p className="text-[var(--highlight)] font-bold text-xs tracking-[0.2em] uppercase mb-3">
                CURRENTLY LOOKING FOR
              </p>

              <h3 className="text-2xl md:text-3xl font-bold text-[var(--text)] leading-tight mb-4">
                Internship &amp; OJT Opportunities
              </h3>

              <p className="text-[var(--text-secondary)] text-sm md:text-base leading-relaxed mb-7">
                Interested in opportunities related to UI/UX Design,
                Front-End Development, and Quality Assurance where I can
                continue learning and contribute my skills.
              </p>
            </div>

            <div className="relative">
              <a
                href="mailto:alexiskatepensona@gmail.com"
                className="inline-flex items-center gap-2.5 px-7 py-3 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-sm font-semibold transition shadow-lg shadow-[var(--accent)]/25"
              >
                <span>Email Me</span>
                <span>→</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
