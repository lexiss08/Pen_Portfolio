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
      className="bg-gradient-to-b from-[#2459E0]/[0.07] via-[#ECF1F8] to-[#F4F6FA] dark:from-[#2459E0]/[0.14] dark:via-[#080E1B] dark:to-[#05070D] border-y border-[#D3DBE7] dark:border-[#22304A] px-6 md:px-10 py-16 md:py-20 transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* CENTERED SECTION HEADER */}
        <div className="text-center mb-12">
          <p className="text-[#1C4FC9] dark:text-[#7FB2FF] text-xs font-bold tracking-[0.25em] uppercase mb-2.5">
            ACADEMIC RESEARCH
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-[#0E1626] dark:text-[#EEF2F8]">
            Capstone{' '}
            <span className="inline-block heading-gradient">Research Paper</span>
          </h2>

          <p className="text-[#51607A] dark:text-[#93A1B8] text-sm md:text-base mt-3 max-w-2xl mx-auto">
            Published research study supporting the{' '}
            {researchPaper.associatedSystem} veterinary clinic management
            system.
          </p>
        </div>

        {/* MAIN HIGHLIGHT ROW: PAPER SHEET (LEFT) + PROBLEM/SOLUTION/AUTHORS (RIGHT) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">

          {/* LEFT - LIGHT "PAPER" SHEET WITH BLUE TOP EDGE & OFFSET SHADOW */}
          <div className="lg:col-span-7 pr-2.5 pb-2.5">
            <div className="relative">
              {/* Soft blue offset shadow */}
              <div
                className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-xl bg-[#2459E0]/20 dark:bg-[#2459E0]/30 border border-[#7FB2FF]/35"
                aria-hidden="true"
              ></div>

              {/* Light academic paper sheet */}
              <article className="relative bg-[#FFFFFF] text-[#0E1626] rounded-xl border border-[#D3DBE7] border-t-4 border-t-[#2459E0] p-6 md:p-8 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D3DBE7]">
                  <p className="text-xs font-bold tracking-wider uppercase text-[#1C4FC9]">
                    Cognizance Journal of Multidisciplinary Studies
                  </p>
                  <span className="text-xs font-semibold text-[#51607A]">
                    Vol. 6, Issue 5 · May 2026
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-[#0E1626] leading-snug mt-5">
                  {researchPaper.title}
                </h3>

                <div className="mt-5">
                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#51607A] mb-2">
                    Abstract
                  </p>

                  <p className="text-[#51607A] text-sm md:text-base leading-relaxed whitespace-pre-line">
                    {displayedAbstract}
                  </p>

                  {isLongAbstract && (
                    <button
                      type="button"
                      onClick={() => setExpandAbstract((prev) => !prev)}
                      className="mt-3 text-sm font-bold text-[#1C4FC9] hover:underline transition cursor-pointer"
                    >
                      {expandAbstract ? 'Show Less' : 'Read Full Abstract →'}
                    </button>
                  )}
                </div>

                {/* PAPER DOCUMENT ACTIONS */}
                <div className="flex flex-wrap gap-2.5 mt-6 pt-5 border-t border-[#D3DBE7]">
                  {hasPdf && (
                    <>
                      <button
                        type="button"
                        onClick={() => setShowPdfPreview((prev) => !prev)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2459E0] hover:bg-[#1C4FC9] text-[#FFFFFF] text-xs sm:text-sm font-semibold transition cursor-pointer"
                      >
                        <DocumentIcon />
                        <span>
                          {showPdfPreview ? 'Hide PDF Preview' : 'Preview PDF'}
                        </span>
                      </button>

                      <a
                        href={researchPaper.pdfPath}
                        download={researchPaper.pdfFileName}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#2459E0]/40 hover:border-[#1C4FC9] hover:bg-[#2459E0]/10 text-[#1C4FC9] text-xs sm:text-sm font-semibold transition"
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
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F4F6FA] hover:bg-[#E7ECF5] border border-[#D3DBE7] text-[#0E1626] text-xs sm:text-sm font-semibold transition"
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
            <div className="bg-[#FFFFFF] dark:bg-[#0B111D] border border-[#D3DBE7] dark:border-[#22304A] rounded-xl p-5">
              <p className="text-[#1C4FC9] dark:text-[#7FB2FF] text-xs font-bold tracking-[0.2em] uppercase mb-2">
                The Problem
              </p>
              <p className="text-[#51607A] dark:text-[#93A1B8] text-sm leading-relaxed">
                Paper-based patient records, manual appointment scheduling, and
                limited client communication create operational delays and make
                ongoing pet health monitoring difficult in rural veterinary
                clinics.
              </p>
            </div>

            {/* THE SOLUTION CARD */}
            <div className="bg-[#FFFFFF] dark:bg-[#0B111D] border border-[#D3DBE7] dark:border-[#22304A] rounded-xl p-5">
              <p className="text-[#1C4FC9] dark:text-[#7FB2FF] text-xs font-bold tracking-[0.2em] uppercase mb-2">
                The Solution
              </p>
              <p className="text-[#51607A] dark:text-[#93A1B8] text-sm leading-relaxed">
                One unified web and mobile system combining electronic health
                records, automated scheduling, pet monitoring, real-time
                telemedicine, and SMS notifications for faster, proactive care.
              </p>
            </div>

            {/* AUTHORS CARD WITH INITIALS IN CIRCLES */}
            <div className="bg-[#FFFFFF] dark:bg-[#0B111D] border border-[#D3DBE7] dark:border-[#22304A] rounded-xl p-5">
              <p className="text-[#1C4FC9] dark:text-[#7FB2FF] text-xs font-bold tracking-[0.2em] uppercase mb-3.5">
                Authors
              </p>

              <ul className="space-y-2.5">
                {researchPaper.authors.map((author) => (
                  <li
                    key={author.name}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg border ${
                      author.highlight
                        ? 'bg-[#2459E0]/10 border-[#2459E0]/40 dark:bg-[#2459E0]/15 dark:border-[#7FB2FF]/50'
                        : 'bg-[#F4F6FA] border-[#D3DBE7] dark:bg-[#05070D] dark:border-[#22304A]'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        author.highlight
                          ? 'bg-[#2459E0] text-[#FFFFFF]'
                          : 'bg-[#D3DBE7] dark:bg-[#22304A] text-[#0E1626] dark:text-[#EEF2F8]'
                      }`}
                    >
                      {getInitials(author.name)}
                    </span>

                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#0E1626] dark:text-[#EEF2F8] truncate">
                        {author.name}
                      </p>
                      {author.role && (
                        <p
                          className={`text-xs ${
                            author.highlight
                              ? 'text-[#1C4FC9] dark:text-[#7FB2FF] font-semibold'
                              : 'text-[#51607A] dark:text-[#93A1B8]'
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
          <div className="mt-7 rounded-xl border border-[#2459E0]/40 bg-[#FFFFFF] dark:bg-[#0B111D] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 bg-[#F4F6FA] dark:bg-[#0B111D] border-b border-[#D3DBE7] dark:border-[#22304A]">
              <div className="flex items-center gap-2 text-sm text-[#0E1626] dark:text-[#EEF2F8] font-semibold">
                <DocumentIcon />
                <span className="truncate">{researchPaper.pdfFileName}</span>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <a
                  href={researchPaper.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1C4FC9] dark:text-[#7FB2FF] hover:underline font-semibold"
                >
                  Open Fullscreen ↗
                </a>
                <button
                  type="button"
                  onClick={() => setShowPdfPreview(false)}
                  className="px-2.5 py-1 rounded-md bg-[#D3DBE7] hover:bg-[#c3cddc] dark:bg-[#22304A] dark:hover:bg-[#2c3d5e] text-[#0E1626] dark:text-[#EEF2F8] transition cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>

            <iframe
              src={researchPaper.pdfPath}
              title={researchPaper.title}
              className="w-full h-[520px] md:h-[640px] bg-[#FFFFFF] dark:bg-[#05070D]"
            />
          </div>
        )}

        {/* KEYWORDS AS PILLS */}
        {researchPaper.keywords.length > 0 && (
          <div className="mt-8">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#51607A] dark:text-[#93A1B8] mb-3 text-center">
              Keywords
            </p>

            <div className="flex flex-wrap justify-center gap-2">
              {researchPaper.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF] dark:bg-[#0B111D] text-[#0E1626] dark:text-[#EEF2F8] text-xs font-medium border border-[#D3DBE7] dark:border-[#22304A]"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* PUBLICATION DETAILS & INDEXED COPIES */}
        <div className="mt-6 bg-[#FFFFFF] dark:bg-[#0B111D] border border-[#D3DBE7] dark:border-[#22304A] rounded-xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#1C4FC9] dark:text-[#7FB2FF]">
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
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F6FA] dark:bg-[#05070D] border border-[#D3DBE7] dark:border-[#22304A] hover:border-[#1C4FC9] dark:hover:border-[#7FB2FF] text-[#51607A] dark:text-[#93A1B8] hover:text-[#1C4FC9] dark:hover:text-[#EEF2F8] text-xs font-medium transition"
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
                className="p-3.5 rounded-lg bg-[#F4F6FA] dark:bg-[#05070D] border border-[#D3DBE7] dark:border-[#22304A]"
              >
                <dt className="text-[11px] font-bold uppercase tracking-wider text-[#51607A] dark:text-[#93A1B8]">
                  {item.label}
                </dt>
                <dd className="text-sm text-[#0E1626] dark:text-[#EEF2F8] mt-1 leading-relaxed break-words">
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1C4FC9] dark:text-[#7FB2FF] hover:underline underline-offset-4 transition"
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
