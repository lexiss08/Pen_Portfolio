import { useState } from 'react'
import { researchPaper } from '../data/capstone'

function ExternalLinkIcon() {
  return (
    <svg
      className="w-3.5 h-3.5 shrink-0"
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

function getInitials(fullName) {
  const parts = fullName
    .split(/\s+/)
    .filter((part) => part.length > 0 && !part.endsWith('.'))
  if (parts.length === 0) return 'AU'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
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
  const isLongAbstract = abstractText.length > 420
  const displayedAbstract =
    isLongAbstract && !expandAbstract
      ? `${abstractText.slice(0, 420).trimEnd()}...`
      : abstractText

  return (
    <section
      id="research"
      className="bg-gradient-to-b from-[#7F22FE]/[0.08] via-[#F3F0FA] to-[#FAF9FC] dark:from-[#7F22FE]/[0.14] dark:via-[#120D1D] dark:to-[#09090B] border-y border-violet-200/70 dark:border-[#2A2A30] px-6 md:px-10 py-16 md:py-20 transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* CENTERED SECTION HEADER */}
        <div className="text-center mb-12">
          <p className="text-[#7F22FE] dark:text-[#8E51FF] text-xs font-bold tracking-[0.25em] uppercase mb-2.5">
            ACADEMIC RESEARCH
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-[#FFFFFF]">
            Capstone Research{' '}
            <span className="text-[#7F22FE] dark:text-[#8E51FF]">Paper</span>
          </h2>

          <p className="text-zinc-600 dark:text-[#9F9FA9] text-sm md:text-base mt-3 max-w-2xl mx-auto">
            Published research study supporting the{' '}
            {researchPaper.associatedSystem} veterinary clinic management
            system.
          </p>
        </div>

        {/* MAIN HIGHLIGHT ROW: PAPER SHEET (LEFT) + PROBLEM/SOLUTION/AUTHORS (RIGHT) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">

          {/* LEFT - LIGHT "PAPER" SHEET WITH PURPLE TOP EDGE & OFFSET SHADOW */}
          <div className="lg:col-span-7 pr-2.5 pb-2.5">
            <div className="relative">
              {/* Purple offset shadow */}
              <div
                className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-xl bg-[#7F22FE]/25 dark:bg-[#7F22FE]/30 border border-[#8E51FF]/35"
                aria-hidden="true"
              ></div>

              {/* Light academic paper sheet */}
              <article className="relative bg-[#FFFFFF] text-zinc-900 rounded-xl border border-zinc-200 border-t-4 border-t-[#7F22FE] p-6 md:p-8 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-zinc-200">
                  <p className="text-xs font-bold tracking-wider uppercase text-[#7F22FE]">
                    Cognizance Journal of Multidisciplinary Studies
                  </p>
                  <span className="text-xs font-semibold text-zinc-500">
                    Vol. 6, Issue 5 · May 2026
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-zinc-900 leading-snug mt-5">
                  {researchPaper.title}
                </h3>

                <div className="mt-5">
                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-500 mb-2">
                    Abstract
                  </p>

                  <p className="text-zinc-700 text-sm md:text-base leading-relaxed whitespace-pre-line">
                    {displayedAbstract}
                  </p>

                  {isLongAbstract && (
                    <button
                      type="button"
                      onClick={() => setExpandAbstract((prev) => !prev)}
                      className="mt-3 text-sm font-bold text-[#7F22FE] hover:underline transition cursor-pointer"
                    >
                      {expandAbstract ? 'Show Less' : 'Read Full Abstract →'}
                    </button>
                  )}
                </div>

                {/* PAPER DOCUMENT ACTIONS */}
                <div className="flex flex-wrap gap-2.5 mt-6 pt-5 border-t border-zinc-200">
                  {hasPdf && (
                    <>
                      <button
                        type="button"
                        onClick={() => setShowPdfPreview((prev) => !prev)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#7F22FE] hover:bg-[#6e1ae0] text-[#FFFFFF] text-xs sm:text-sm font-semibold transition cursor-pointer"
                      >
                        <DocumentIcon />
                        <span>
                          {showPdfPreview ? 'Hide PDF Preview' : 'Preview PDF'}
                        </span>
                      </button>

                      <a
                        href={researchPaper.pdfPath}
                        download={researchPaper.pdfFileName}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#7F22FE]/40 hover:border-[#7F22FE] hover:bg-[#7F22FE]/10 text-[#7F22FE] text-xs sm:text-sm font-semibold transition"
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
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 text-zinc-800 text-xs sm:text-sm font-semibold transition"
                      >
                        <span>{item.label}</span>
                        <ExternalLinkIcon />
                      </a>
                    ))}
                </div>
              </article>
            </div>
          </div>

          {/* RIGHT - THE PROBLEM, THE SOLUTION, AND AUTHORS */}
          <div className="lg:col-span-5 flex flex-col gap-4">

            {/* THE PROBLEM CARD */}
            <div className="bg-white dark:bg-[#151518] border border-zinc-200 dark:border-[#2A2A30] rounded-xl p-5">
              <p className="text-[#7F22FE] dark:text-[#8E51FF] text-xs font-bold tracking-[0.2em] uppercase mb-2">
                The Problem
              </p>
              <p className="text-zinc-600 dark:text-[#9F9FA9] text-sm leading-relaxed">
                Paper-based patient records, manual appointment scheduling, and
                limited client communication create operational delays and make
                ongoing pet health monitoring difficult in rural veterinary
                clinics.
              </p>
            </div>

            {/* THE SOLUTION CARD */}
            <div className="bg-white dark:bg-[#151518] border border-zinc-200 dark:border-[#2A2A30] rounded-xl p-5">
              <p className="text-[#7F22FE] dark:text-[#8E51FF] text-xs font-bold tracking-[0.2em] uppercase mb-2">
                The Solution
              </p>
              <p className="text-zinc-600 dark:text-[#9F9FA9] text-sm leading-relaxed">
                One unified web and mobile system combining electronic health
                records, automated scheduling, pet monitoring, real-time
                telemedicine, and SMS notifications for faster, proactive care.
              </p>
            </div>

            {/* AUTHORS CARD WITH INITIALS IN CIRCLES */}
            <div className="bg-white dark:bg-[#151518] border border-zinc-200 dark:border-[#2A2A30] rounded-xl p-5">
              <p className="text-[#7F22FE] dark:text-[#8E51FF] text-xs font-bold tracking-[0.2em] uppercase mb-3.5">
                Authors
              </p>

              <ul className="space-y-2.5">
                {researchPaper.authors.map((author) => (
                  <li
                    key={author.name}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg border ${
                      author.highlight
                        ? 'bg-[#7F22FE]/10 border-[#7F22FE]/40 dark:bg-[#7F22FE]/15 dark:border-[#8E51FF]/50'
                        : 'bg-[#FAF9FC] border-zinc-200 dark:bg-[#09090B] dark:border-[#2A2A30]'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        author.highlight
                          ? 'bg-[#7F22FE] text-[#FFFFFF]'
                          : 'bg-zinc-200 dark:bg-[#2A2A30] text-zinc-700 dark:text-[#FFFFFF]'
                      }`}
                    >
                      {getInitials(author.name)}
                    </span>

                    <div className="min-w-0">
                      <p className="text-sm font-bold text-zinc-900 dark:text-[#FFFFFF] truncate">
                        {author.name}
                      </p>
                      {author.role && (
                        <p
                          className={`text-xs ${
                            author.highlight
                              ? 'text-[#7F22FE] dark:text-[#8E51FF] font-semibold'
                              : 'text-zinc-500 dark:text-[#9F9FA9]'
                          }`}
                        >
                          {author.role}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* INLINE PDF PREVIEWER */}
        {hasPdf && showPdfPreview && (
          <div className="mt-7 rounded-xl border border-[#7F22FE]/40 bg-white dark:bg-[#151518] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 bg-[#FAF9FC] dark:bg-[#151518] border-b border-zinc-200 dark:border-[#2A2A30]">
              <div className="flex items-center gap-2 text-sm text-zinc-900 dark:text-[#FFFFFF] font-semibold">
                <DocumentIcon />
                <span className="truncate">{researchPaper.pdfFileName}</span>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <a
                  href={researchPaper.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#7F22FE] dark:text-[#8E51FF] hover:underline font-semibold"
                >
                  Open Fullscreen ↗
                </a>
                <button
                  type="button"
                  onClick={() => setShowPdfPreview(false)}
                  className="px-2.5 py-1 rounded-md bg-zinc-200 hover:bg-zinc-300 dark:bg-[#2A2A30] dark:hover:bg-zinc-700 text-zinc-800 dark:text-[#FFFFFF] transition cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>

            <iframe
              src={researchPaper.pdfPath}
              title={researchPaper.title}
              className="w-full h-[520px] md:h-[640px] bg-white dark:bg-[#09090B]"
            />
          </div>
        )}

        {/* KEYWORDS AS PILLS */}
        {researchPaper.keywords.length > 0 && (
          <div className="mt-8">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-500 dark:text-[#9F9FA9] mb-3 text-center">
              Keywords
            </p>

            <div className="flex flex-wrap justify-center gap-2">
              {researchPaper.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="px-3.5 py-1.5 rounded-full bg-white dark:bg-[#151518] text-zinc-700 dark:text-[#FFFFFF] text-xs font-medium border border-zinc-200 dark:border-[#2A2A30]"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* PUBLICATION DETAILS & INDEXED COPIES */}
        <div className="mt-6 bg-white dark:bg-[#151518] border border-zinc-200 dark:border-[#2A2A30] rounded-xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#7F22FE] dark:text-[#8E51FF]">
              Publication Details
            </h4>

            {hasIndexedLinks && (
              <div className="flex flex-wrap gap-2">
                {researchPaper.indexedLinks.map((repo) => (
                  <a
                    key={repo.url}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F2FB] dark:bg-[#09090B] border border-violet-200/80 dark:border-[#2A2A30] hover:border-[#7F22FE] dark:hover:border-[#8E51FF] text-zinc-700 dark:text-[#9F9FA9] hover:text-[#7F22FE] dark:hover:text-[#FFFFFF] text-xs font-medium transition"
                  >
                    <span>{repo.label}</span>
                    <ExternalLinkIcon />
                  </a>
                ))}
              </div>
            )}
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {researchPaper.details.map((item) => (
              <div
                key={item.label}
                className="p-3.5 rounded-lg bg-[#FAF9FC] dark:bg-[#09090B] border border-zinc-200/80 dark:border-[#2A2A30]"
              >
                <dt className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-[#9F9FA9]">
                  {item.label}
                </dt>
                <dd className="text-sm text-zinc-900 dark:text-[#FFFFFF] mt-1 leading-relaxed break-words">
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#7F22FE] dark:text-[#8E51FF] hover:underline underline-offset-4 transition"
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

      </div>
    </section>
  )
}

export default Research
