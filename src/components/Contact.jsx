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
      className="bg-[#F4F6FA] dark:bg-[#05070D] px-6 md:px-10 py-16 md:py-20 transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* CENTERED SECTION HEADER */}
        <div className="text-center mb-10">
          <p className="text-[#1C4FC9] dark:text-[#7FB2FF] text-xs font-bold tracking-[0.25em] uppercase mb-2.5">
            LET&apos;S CONNECT
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-[#0E1626] dark:text-[#EEF2F8]">
            Get In <span className="inline-block heading-gradient">Touch</span>
          </h2>

          <p className="text-[#51607A] dark:text-[#93A1B8] text-sm md:text-base mt-3 max-w-2xl mx-auto">
            I&apos;m open to internship opportunities, collaborations, and
            conversations about design and development. Feel free to reach out!
          </p>
        </div>

        {/* TWO EQUAL CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">

          {/* LEFT CARD - CONTACT DETAILS */}
          <div className="bg-[#FFFFFF] dark:bg-[#0B111D] border border-[#D3DBE7] dark:border-[#22304A] rounded-xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-[#0E1626] dark:text-[#EEF2F8] mb-3">
                Let&apos;s work together.
              </h3>

              <p className="text-[#51607A] dark:text-[#93A1B8] text-sm md:text-base leading-relaxed mb-6">
                Whether you have an opportunity, a project idea, or simply want
                to connect, I would be happy to hear from you.
              </p>
            </div>

            <div className="space-y-4">
              {contactDetails.map((contact) => (
                <div key={contact.label} className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#2459E0]/10 border border-[#2459E0]/25 flex items-center justify-center text-[#1C4FC9] dark:text-[#7FB2FF] text-lg shrink-0">
                    {contact.icon}
                  </div>

                  <div className="min-w-0">
                    <p className="text-[#51607A] dark:text-[#93A1B8] text-xs uppercase tracking-wider">
                      {contact.label}
                    </p>

                    {contact.link ? (
                      <a
                        href={contact.link}
                        target={contact.label === 'GitHub' ? '_blank' : undefined}
                        rel={contact.label === 'GitHub' ? 'noreferrer' : undefined}
                        className="text-sm md:text-base font-medium text-[#0E1626] dark:text-[#EEF2F8] hover:text-[#1C4FC9] dark:hover:text-[#7FB2FF] transition break-all"
                      >
                        {contact.value}
                      </a>
                    ) : (
                      <p className="text-sm md:text-base font-medium text-[#0E1626] dark:text-[#EEF2F8]">
                        {contact.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT CARD - INTERNSHIP & OJT OPPORTUNITIES */}
          <div className="relative bg-[#FFFFFF] dark:bg-[#0B111D] border border-[#D3DBE7] dark:border-[#22304A] border-t-4 border-t-[#2459E0] rounded-xl p-6 md:p-8 flex flex-col justify-between overflow-hidden">
            <div
              className="pointer-events-none absolute w-48 h-48 bg-[#2459E0]/10 rounded-full blur-3xl -top-10 -right-10"
              aria-hidden="true"
            ></div>

            <div className="relative">
              <p className="text-[#1C4FC9] dark:text-[#7FB2FF] font-bold text-xs tracking-[0.2em] uppercase mb-3">
                CURRENTLY LOOKING FOR
              </p>

              <h3 className="text-2xl md:text-3xl font-bold text-[#0E1626] dark:text-[#EEF2F8] leading-tight mb-4">
                Internship &amp; OJT Opportunities
              </h3>

              <p className="text-[#51607A] dark:text-[#93A1B8] text-sm md:text-base leading-relaxed mb-7">
                Interested in opportunities related to UI/UX Design,
                Front-End Development, and Quality Assurance where I can
                continue learning and contribute my skills.
              </p>
            </div>

            <div className="relative">
              <a
                href="mailto:alexiskatepensona@gmail.com"
                className="inline-flex items-center gap-2.5 px-7 py-3 rounded-lg bg-[#2459E0] hover:bg-[#1C4FC9] text-[#FFFFFF] text-sm font-semibold transition shadow-lg shadow-[#2459E0]/25"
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
