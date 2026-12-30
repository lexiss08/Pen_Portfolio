import { useState } from 'react'
import { capstoneProject, researchPaper } from '../data/capstone'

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

function DownloadIcon() {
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
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  )
}

function Research() {
  const [showPdfPreview, setShowPdfPreview] = useState(false)
  const [expandAbstract, setExpandAbstract] = useState(false)

  const hasExternalLinks =
    Array.isArray(researchPaper.externalLinks) &&
    researchPaper.externalLinks.length > 0
  const hasIndexedLinks =
    Array.isArray(researchPaper.indexedLinks) &&
    researchPaper.indexedLinks.length > 0
  const hasPdf = Boolean(researchPaper.pdfPath)

  const abstractText = researchPaper.abstract?.trim() || ''
  const isLongAbstract = abstractText.length > 520
  const displayedAbstract =
    isLongAbstract && !expandAbstract
      ? `${abstractText.slice(0, 520).trimEnd()}...`
      : abstractText

  return (
    <section
      id="research"
      className="bg-[#F3F0FA] dark:bg-zinc-900/50 border-y border-zinc-200/80 dark:border-white/5 px-6 md:px-10 py-24 transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* SECTION HEADER */}
        <div className="text-center mb-16">
          <p className="text-[#7F22FE] dark:text-violet-400 text-sm font-semibold tracking-[0.25em] mb-3">
            ACADEMIC RESEARCH
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white">
            Capstone{' '}
            <span className="text-[#7F22FE] dark:text-violet-400">
              Research Paper
            </span>
          </h2>

          <p className="text-zinc-600 dark:text-zinc-400 mt-5 max-w-2xl mx-auto">
            Published research paper and documentation supporting the{' '}
            {researchPaper.associatedSystem} veterinary clinic management
            system.
          </p>
        </div>

        {/* RESEARCH PAPER CARD */}
        <article className="relative bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-lg shadow-violet-500/5 dark:shadow-2xl dark:shadow-black/30">
          {/* Top Accent */}
          <div className="h-1 w-full bg-gradient-to-r from-[#7F22FE] via-purple-500 to-violet-400"></div>

          <div className="p-7 md:p-10">
            {/* PAPER HEADER */}
            <div className="pb-7 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="px-3 py-1 rounded-full bg-[#7F22FE]/10 dark:bg-violet-500/15 border border-[#7F22FE]/30 dark:border-violet-500/35 text-[#7F22FE] dark:text-violet-300 text-xs font-semibold tracking-wider uppercase">
                  {researchPaper.documentType}
                </span>

                <a
                  href="#projects"
                  className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:border-[#7F22FE]/50 dark:hover:border-violet-500/50 text-zinc-700 dark:text-zinc-300 hover:text-[#7F22FE] dark:hover:text-violet-300 text-xs font-medium transition"
                >
                  System: {researchPaper.associatedSystem}
                </a>

                {researchPaper.publicationNote && (
                  <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-xs">
                    {researchPaper.publicationNote}
                  </span>
                )}
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white leading-snug">
                {researchPaper.title}
              </h3>
            </div>

            {/* BODY GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-7">
              {/* LEFT - ABSTRACT, KEYWORDS & ACCESS */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                {/* ABSTRACT */}
                <div className="bg-[#F8F6FC] dark:bg-zinc-950/70 border border-violet-200/70 dark:border-zinc-800 rounded-xl p-6">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <h4 className="text-sm font-semibold tracking-[0.2em] uppercase text-[#7F22FE] dark:text-violet-400">
                      Abstract
                    </h4>
                  </div>

                  {abstractText ? (
                    <>
                      <p className="text-zinc-700 dark:text-zinc-300 text-sm md:text-base leading-relaxed whitespace-pre-line">
                        {displayedAbstract}
                      </p>

                      {isLongAbstract && (
                        <button
                          type="button"
                          onClick={() => setExpandAbstract((prev) => !prev)}
                          className="mt-4 text-sm font-medium text-[#7F22FE] dark:text-violet-400 hover:underline transition cursor-pointer"
                        >
                          {expandAbstract
                            ? 'Show Less'
                            : 'Read Full Abstract'}
                        </button>
                      )}
                    </>
                  ) : (
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed">
                      The official abstract from the{' '}
                      <span className="text-zinc-900 dark:text-zinc-200 font-medium">
                        {researchPaper.associatedSystem}
                      </span>{' '}
                      capstone research manuscript will be displayed here once
                      added.
                    </p>
                  )}
                </div>

                {/* KEYWORDS */}
                {researchPaper.keywords.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-500 mb-3">
                      Keywords
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {researchPaper.keywords.map((keyword) => (
                        <span
                          key={keyword}
                          className="px-3 py-1.5 rounded-lg bg-[#F5F2FB] dark:bg-zinc-800/90 text-zinc-700 dark:text-zinc-300 text-xs border border-violet-200/80 dark:border-zinc-700"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* PAPER ACCESS: PDF PREVIEW/DOWNLOAD & PUBLISHED LINKS */}
                <div className="bg-[#F8F6FC] dark:bg-zinc-950/70 border border-violet-200/70 dark:border-zinc-800 rounded-xl p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <h4 className="text-sm font-semibold tracking-[0.2em] uppercase text-[#7F22FE] dark:text-violet-400">
                      Paper Access & Downloads
                    </h4>
                    <span className="text-xs font-medium text-[#7F22FE] dark:text-violet-300/90">
                      Open Access PDF Available
                    </span>
                  </div>

                  {/* PRIMARY PDF & JOURNAL ACTIONS */}
                  <div className="flex flex-wrap gap-3">
                    {hasPdf && (
                      <>
                        <button
                          type="button"
                          onClick={() => setShowPdfPreview((prev) => !prev)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7F22FE] hover:bg-[#6e1ae0] text-white text-sm font-medium transition cursor-pointer"
                        >
                          <DocumentIcon />
                          <span>
                            {showPdfPreview
                              ? 'Hide PDF Preview'
                              : 'Preview PDF'}
                          </span>
                        </button>

                        <a
                          href={researchPaper.pdfPath}
                          download={researchPaper.pdfFileName}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#7F22FE]/40 dark:border-violet-500/40 hover:border-[#7F22FE] dark:hover:border-violet-400 hover:bg-[#7F22FE]/10 dark:hover:bg-violet-500/10 text-[#7F22FE] dark:text-violet-300 text-sm font-medium transition"
                        >
                          <DownloadIcon />
                          <span>Download PDF</span>
                        </a>
                      </>
                    )}

                    {hasExternalLinks &&
                      researchPaper.externalLinks.map((item) => (
                        <a
                          key={item.url}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-zinc-100 dark:bg-zinc-800 dark:hover:bg-zinc-700 border border-zinc-300 dark:border-zinc-700 hover:border-[#7F22FE]/50 dark:hover:border-violet-500/50 text-zinc-900 dark:text-zinc-100 text-sm font-medium transition"
                        >
                          <span>{item.label}</span>
                          <ExternalLinkIcon />
                        </a>
                      ))}

                    {!hasExternalLinks && !hasPdf && (
                      <a
                        href={capstoneProject.links.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#7F22FE]/40 dark:border-violet-500/40 hover:border-[#7F22FE] dark:hover:border-violet-400 hover:bg-[#7F22FE]/10 dark:hover:bg-violet-500/10 text-[#7F22FE] dark:text-violet-300 text-sm font-medium transition"
                      >
                        <span>Explore Live System</span>
                        <ExternalLinkIcon />
                      </a>
                    )}
                  </div>

                  {/* INDEXED & REPOSITORY LINKS */}
                  {hasIndexedLinks && (
                    <div className="mt-5 pt-5 border-t border-zinc-200 dark:border-zinc-800/80">
                      <p className="text-xs font-semibold tracking-[0.18em] uppercase text-zinc-500 mb-3">
                        Indexed & Repository Copies
                      </p>

                      <div className="flex flex-wrap gap-2.5">
                        {researchPaper.indexedLinks.map((repo) => (
                          <a
                            key={repo.url}
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white dark:bg-zinc-900 hover:bg-[#7F22FE]/10 dark:hover:bg-violet-500/10 border border-zinc-200 dark:border-zinc-800 hover:border-[#7F22FE]/40 dark:hover:border-violet-500/40 text-zinc-700 dark:text-zinc-300 hover:text-[#7F22FE] dark:hover:text-violet-300 text-xs font-medium transition"
                          >
                            <span>{repo.label}</span>
                            <ExternalLinkIcon />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT - AUTHORS & RESEARCH DETAILS */}
              <aside className="lg:col-span-4 flex flex-col gap-6">
                {/* AUTHORS */}
                <div className="bg-[#F8F6FC] dark:bg-zinc-950/70 border border-violet-200/70 dark:border-zinc-800 rounded-xl p-6">
                  <h4 className="text-sm font-semibold tracking-[0.2em] uppercase text-[#7F22FE] dark:text-violet-400 mb-4">
                    Authors
                  </h4>

                  <ul className="space-y-2.5">
                    {researchPaper.authors.map((author) => (
                      <li
                        key={author.name}
                        className={`px-3.5 py-2.5 rounded-lg border ${
                          author.highlight
                            ? 'bg-[#7F22FE]/10 border-[#7F22FE]/35 dark:bg-violet-500/10 dark:border-violet-500/35'
                            : 'bg-white border-zinc-200/80 dark:bg-zinc-900/70 dark:border-zinc-800'
                        }`}
                      >
                        <p className="text-sm font-medium text-zinc-900 dark:text-white">
                          {author.name}
                        </p>
                        {author.role && (
                          <p
                            className={`text-xs mt-0.5 ${
                              author.highlight
                                ? 'text-[#7F22FE] dark:text-violet-300 font-medium'
                                : 'text-zinc-500'
                            }`}
                          >
                            {author.role}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* PUBLICATION & RESEARCH DETAILS */}
                <div className="bg-[#F8F6FC] dark:bg-zinc-950/70 border border-violet-200/70 dark:border-zinc-800 rounded-xl p-6">
                  <h4 className="text-sm font-semibold tracking-[0.2em] uppercase text-[#7F22FE] dark:text-violet-400 mb-4">
                    Publication Details
                  </h4>

                  <dl className="space-y-3.5">
                    {researchPaper.details.map((item) => (
                      <div
                        key={item.label}
                        className="pb-3 border-b border-zinc-200/80 dark:border-zinc-800/80 last:border-b-0 last:pb-0"
                      >
                        <dt className="text-xs uppercase tracking-wider text-zinc-500">
                          {item.label}
                        </dt>
                        <dd className="text-sm text-zinc-800 dark:text-zinc-200 mt-1 leading-relaxed break-words">
                          {item.href ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#7F22FE] dark:text-violet-400 hover:underline underline-offset-4 transition"
                            >
                              {item.value}
                            </a>
                          ) : (
                            item.value
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </aside>
            </div>

            {/* INLINE PDF PREVIEWER */}
            {hasPdf && showPdfPreview && (
              <div className="mt-8 rounded-xl border border-[#7F22FE]/30 dark:border-violet-500/30 bg-zinc-100 dark:bg-zinc-950 overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
                  <div className="flex items-center gap-2 text-sm text-zinc-900 dark:text-zinc-200 font-medium">
                    <DocumentIcon />
                    <span className="truncate">
                      {researchPaper.pdfFileName}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs">
                    <a
                      href={researchPaper.pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#7F22FE] dark:text-violet-400 hover:underline transition"
                    >
                      Open Fullscreen ↗
                    </a>
                    <button
                      type="button"
                      onClick={() => setShowPdfPreview(false)}
                      className="px-2.5 py-1 rounded-md bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>

                <iframe
                  src={researchPaper.pdfPath}
                  title={researchPaper.title}
                  className="w-full h-[540px] md:h-[680px] bg-white dark:bg-zinc-950"
                />

                <div className="px-5 py-3 bg-white dark:bg-zinc-900/80 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400 flex flex-wrap items-center justify-between gap-2">
                  <span>
                    If the inline preview does not render in your browser, you
                    can open or download the PDF directly.
                  </span>
                  <a
                    href={researchPaper.pdfPath}
                    download={researchPaper.pdfFileName}
                    className="text-[#7F22FE] dark:text-violet-400 hover:underline font-medium"
                  >
                    Download PDF
                  </a>
                </div>
              </div>
            )}
          </div>
        </article>
      </div>
    </section>
  )
}

export default Research
