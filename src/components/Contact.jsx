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
      value: 'github.com/your-username',
      icon: '⌘',
      link: 'https://github.com/your-username',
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
      className="bg-[#FAF9FC] dark:bg-[#09090B] px-6 md:px-10 py-16 md:py-20 transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* CENTERED SECTION HEADER */}
        <div className="text-center mb-10">
          <p className="text-[#7F22FE] dark:text-[#8E51FF] text-xs font-bold tracking-[0.25em] uppercase mb-2.5">
            LET&apos;S CONNECT
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-[#FFFFFF]">
            Get In <span className="text-[#7F22FE] dark:text-[#8E51FF]">Touch</span>
          </h2>

          <p className="text-zinc-600 dark:text-[#9F9FA9] text-sm md:text-base mt-3 max-w-2xl mx-auto">
            I&apos;m open to internship opportunities, collaborations, and
            conversations about design and development. Feel free to reach out!
          </p>
        </div>

        {/* TWO EQUAL CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">

          {/* LEFT CARD - CONTACT DETAILS */}
          <div className="bg-white dark:bg-[#151518] border border-zinc-200 dark:border-[#2A2A30] rounded-xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-[#FFFFFF] mb-3">
                Let&apos;s work together.
              </h3>

              <p className="text-zinc-600 dark:text-[#9F9FA9] text-sm md:text-base leading-relaxed mb-6">
                Whether you have an opportunity, a project idea, or simply want
                to connect, I would be happy to hear from you.
              </p>
            </div>

            <div className="space-y-4">
              {contactDetails.map((contact) => (
                <div key={contact.label} className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#7F22FE]/10 border border-[#7F22FE]/25 flex items-center justify-center text-[#7F22FE] dark:text-[#8E51FF] text-lg shrink-0">
                    {contact.icon}
                  </div>

                  <div className="min-w-0">
                    <p className="text-zinc-500 dark:text-[#9F9FA9] text-xs uppercase tracking-wider">
                      {contact.label}
                    </p>

                    {contact.link ? (
                      <a
                        href={contact.link}
                        target={contact.label === 'GitHub' ? '_blank' : undefined}
                        rel={contact.label === 'GitHub' ? 'noreferrer' : undefined}
                        className="text-sm md:text-base font-medium text-zinc-900 dark:text-[#FFFFFF] hover:text-[#7F22FE] dark:hover:text-[#8E51FF] transition break-all"
                      >
                        {contact.value}
                      </a>
                    ) : (
                      <p className="text-sm md:text-base font-medium text-zinc-900 dark:text-[#FFFFFF]">
                        {contact.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT CARD - INTERNSHIP & OJT OPPORTUNITIES */}
          <div className="relative bg-white dark:bg-[#151518] border border-zinc-200 dark:border-[#2A2A30] border-t-4 border-t-[#7F22FE] rounded-xl p-6 md:p-8 flex flex-col justify-between overflow-hidden">
            <div
              className="pointer-events-none absolute w-48 h-48 bg-[#7F22FE]/10 rounded-full blur-3xl -top-10 -right-10"
              aria-hidden="true"
            ></div>

            <div className="relative">
              <p className="text-[#7F22FE] dark:text-[#8E51FF] font-bold text-xs tracking-[0.2em] uppercase mb-3">
                CURRENTLY LOOKING FOR
              </p>

              <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-[#FFFFFF] leading-tight mb-4">
                Internship &amp; OJT Opportunities
              </h3>

              <p className="text-zinc-600 dark:text-[#9F9FA9] text-sm md:text-base leading-relaxed mb-7">
                Interested in opportunities related to UI/UX Design,
                Front-End Development, and Quality Assurance where I can
                continue learning and contribute my skills.
              </p>
            </div>

            <div className="relative">
              <a
                href="mailto:alexiskatepensona@gmail.com"
                className="inline-flex items-center gap-2.5 px-7 py-3 rounded-lg bg-[#7F22FE] hover:bg-[#6e1ae0] text-[#FFFFFF] text-sm font-semibold transition shadow-lg shadow-[#7F22FE]/25"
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
