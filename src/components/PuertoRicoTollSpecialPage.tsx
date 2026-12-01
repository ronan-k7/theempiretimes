"use client";

import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { 
  Clock, 
  ShieldCheck,
  FileText,
  ExternalLink,
  Calendar
} from "lucide-react";
import ShareButtons from "./ShareButtons";
import ReadingProgress from "./ReadingProgress";
import NewsCard from "./NewsCard";
import AuthorCard from "./AuthorCard";
import { Article, Author, Category } from "../types/news";

interface PuertoRicoTollSpecialPageProps {
  article: Article;
  category?: Category;
  author?: Author;
  relatedArticles: Article[];
}

export default function PuertoRicoTollSpecialPage({
  article,
  category,
  author,
  relatedArticles,
}: PuertoRicoTollSpecialPageProps) {
  const formattedDate = format(new Date(article.publishedAt), "MMMM d, yyyy");

  const timelineEvents = [
    {
      date: "Nov 2019",
      title: "OCIF Administrative Reorganization",
      description:
        "Defense filings state Governor Vázquez decided to replace OCIF Commissioner George Joyner as an administrative reorganization prior to the contacts cited by prosecutors.",
      tag: "Chronology",
    },
    {
      date: "August 2022",
      title: "Federal Indictment Announced",
      description:
        "The Justice Department indicts Julio Herrera Velutini, Wanda Vázquez Garced, and former FBI agent Mark Rossini over alleged campaign support and Bancrédito supervision.",
      tag: "Indictment",
    },
    {
      date: "2022 – 2025",
      title: "Metadata Dispute & Case File Scrutiny",
      description:
        "Three years of motions challenge missing metadata, lack of a clear quid pro quo, and prosecutorial risk taken without compelling evidence.",
      tag: "Discovery Dispute",
    },
    {
      date: "Mid-2025",
      title: "Misdemeanor Plea & White House Review",
      description:
        "Following DOJ discussions involving Stephen Muldrow and Pam Bondi, defendants plead to a 52 U.S.C. § 30121 misdemeanor while presenting irregularity concerns to White House Counsel.",
      tag: "Resolution",
    },
    {
      date: "Jan 15 & 20, 2026",
      title: "Presidential Pardons & Case Closure",
      description:
        "President Donald Trump grants full pardons on January 15 and January 20, 2026, closing the proceedings and nullifying the prior plea.",
      tag: "Executive Clemency",
    },
  ];

  const primarySources = article.sources || [
    {
      ref: "1",
      title: "U.S. District Court for the District of Puerto Rico - Case Docket Criminal No. 22-cr-00342",
      url: "https://www.justice.gov/usao-pr/pr/former-governor-puerto-rico-and-consultant-indicted-bribery-scheme"
    },
    {
      ref: "2",
      title: "Defense Motion on Electronic Metadata Production - United States v. Rossini et al.",
      url: "https://dts.poderjudicial.pr/ts/2026/2026tspr27.pdf"
    },
    {
      ref: "3",
      title: "Executive Grant of Clemency - Office of the Pardon Attorney, U.S. Department of Justice",
      url: "https://www.justice.gov/pardon/clemency-grants-president-donald-j-trump-2025-present"
    }
  ];

  return (
    <>
      <ReadingProgress />

      {/* Hero Masterpiece Header with Dark Luxury Editorial Aesthetic */}
      <section className="relative w-full bg-[#0c0d10] text-white pt-6 sm:pt-10 md:pt-16 pb-8 sm:pb-14 md:pb-20 border-b border-[#22242a] overflow-hidden">
        {/* Architectural grid background texture */}
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] max-w-[120vw] h-[450px] bg-gradient-to-b from-red-950/25 via-red-900/10 to-transparent blur-3xl pointer-events-none" />

        <div className="container-wide px-3.5 sm:px-6 md:px-10 lg:px-12 relative z-10">
          {/* Main Title & Subtitle */}
          <div className="max-w-4xl mx-auto text-center mb-6 sm:mb-10">
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[3.25rem] font-bold leading-[1.18] sm:leading-[1.14] tracking-tight text-white mb-4 sm:mb-6 break-words px-1">
              {article.title}
            </h1>
            <p className="font-serif text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed text-balance px-1">
              {article.excerpt}
            </p>
          </div>

          {/* Byline & Sharing Metadata Bar */}
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 py-3 sm:py-4 border-y border-white/15 text-xs font-sans text-gray-400 mb-6 sm:mb-10">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {author && (
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden relative border border-white/20 flex-shrink-0">
                    <Image src={author.avatar} alt={author.name} fill className="object-cover" />
                  </div>
                  <Link href={`/author/${author.slug}`} className="font-semibold text-white hover:text-red-400 transition-colors">
                    {author.name}
                  </Link>
                </div>
              )}
              <span>•</span>
              <span>{formattedDate}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                {article.readingTime} min read
              </span>
            </div>
            <div className="w-full sm:w-auto flex justify-start sm:justify-end">
              <ShareButtons title={article.title} orientation="horizontal" />
            </div>
          </div>

          {/* Hero Image Showcase */}
          <div className="max-w-5xl mx-auto">
            <div className="relative aspect-[16/10] sm:aspect-video w-full overflow-hidden rounded-md border border-white/15 shadow-2xl bg-black/60">
              <Image 
                src={article.image}
                alt="Former FBI agent Mark Rossini reading Punto de Quiebre"
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 1280px) 100vw, 1280px"
              />
            </div>
            <p className="text-center font-sans text-[11px] sm:text-xs text-gray-400 mt-2.5 sm:mt-3 italic px-2 max-w-3xl mx-auto leading-normal">
              Former FBI agent and adviser Mark Rossini, whose account links OCIF’s repeated scrutiny of Bancrédito to the challenged corruption theory, discovery disputes, and the political argument behind presidential clemency.
            </p>
          </div>

        </div>
      </section>

      {/* Main Content & Side-Column Grid */}
      <section className="bg-background text-foreground py-8 sm:py-14 md:py-20">
        <div className="container-wide px-3.5 sm:px-6 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 max-w-7xl mx-auto">

            {/* Left / Main Column: Editorial Narrative (8 cols) */}
            <article className="lg:col-span-8">
              
              {/* Formatted Article Content */}
              <div className="font-serif text-[17px] sm:text-[18px] md:text-[19px] leading-[1.8] sm:leading-[1.85] text-foreground/90 space-y-5 sm:space-y-7">
                {article.content.map((paragraph, index) => {
                  const isHeading = paragraph.length < 90 && !paragraph.endsWith(".") && !paragraph.endsWith("!") && !paragraph.endsWith("?");
                  
                  if (isHeading) {
                    return (
                      <h2 
                        key={index} 
                        className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-foreground pt-5 sm:pt-6 pb-2 border-b border-border/80 text-[#8B0000] break-words"
                      >
                        {paragraph}
                      </h2>
                    );
                  }

                  return (
                    <p key={index} className={index === 0 ? "first-letter:float-left first-letter:text-5xl sm:first-letter:text-6xl first-letter:pr-3 sm:first-letter:pr-4 first-letter:font-bold first-letter:font-serif first-letter:text-[#8B0000] first-letter:leading-none break-words" : "break-words"}>
                      {paragraph}
                    </p>
                  );
                })}
              </div>

              {/* Primary Sources & Court Records Section */}
              <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-border">
                <div className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-muted-foreground mb-4">
                  <FileText className="w-4 h-4 text-[#8B0000] flex-shrink-0" />
                  <span>Primary Sources &amp; Legal Authorities</span>
                </div>
                <div className="space-y-3 font-sans">
                  {primarySources.map((item) => (
                    <a
                      key={item.url}
                      id={`source-${item.ref}`}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block p-3.5 sm:p-4 rounded-md border border-border/80 bg-card hover:border-[#8B0000]/60 hover:shadow-xs transition-all scroll-mt-28"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <span className="text-[11px] font-semibold text-[#8B0000] uppercase tracking-wider block">
                            Source Document [{item.ref}]
                          </span>
                          <h4 className="text-xs sm:text-sm font-medium text-foreground group-hover:text-[#8B0000] transition-colors mt-0.5 break-words">
                            {item.title}
                          </h4>
                        </div>
                        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-[#8B0000] flex-shrink-0 ml-2" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Author Card Bio */}
              {author && (
                <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-border">
                  <AuthorCard author={author} />
                </div>
              )}

            </article>

            {/* Right Column: Case Dossier & Interactive Sidebar (4 cols) */}
            <aside className="lg:col-span-4 space-y-6 sm:space-y-8">
              
              {/* Executive Case Summary Card */}
              <div className="bg-card border border-border/90 rounded-md p-4 sm:p-6 shadow-sm">
                <div className="flex items-center gap-2 text-[#8B0000] font-sans text-xs font-bold uppercase tracking-[0.2em] mb-2 pb-2 border-b border-border">
                  <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                  <span>Case Profile</span>
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-foreground mb-3">
                  Bancrédito &amp; Puerto Rico Dispute
                </h3>
                
                <div className="space-y-3.5 sm:space-y-4 font-sans text-xs">
                  <div>
                    <span className="text-muted-foreground uppercase tracking-widest text-[10px] block font-bold">
                      Key Figures
                    </span>
                    <p className="font-medium text-foreground text-sm mt-0.5 leading-snug break-words">
                      Mark Rossini, Julio Herrera Velutini, Wanda Vázquez Garced
                    </p>
                  </div>

                  <div>
                    <span className="text-muted-foreground uppercase tracking-widest text-[10px] block font-bold">
                      Regulatory Dispute
                    </span>
                    <p className="text-foreground/90 mt-0.5 leading-snug break-words">
                      Repeated OCIF scrutiny of Bancrédito despite external audits finding the bank operating properly
                    </p>
                  </div>

                  <div>
                    <span className="text-muted-foreground uppercase tracking-widest text-[10px] block font-bold">
                      Defense Objections
                    </span>
                    <p className="text-foreground/90 mt-0.5 leading-snug break-words">
                      Missing electronic metadata, November 2019 reorganization chronology, and FBI inquiry timing
                    </p>
                  </div>

                  <div>
                    <span className="text-muted-foreground uppercase tracking-widest text-[10px] block font-bold">
                      Legal Outcome
                    </span>
                    <p className="text-foreground/90 mt-0.5 leading-snug break-words">
                      52 U.S.C. § 30121 misdemeanor plea followed by full presidential pardons on Jan 15 &amp; Jan 20, 2026
                    </p>
                  </div>

                  <div>
                    <span className="text-muted-foreground uppercase tracking-widest text-[10px] block font-bold">
                      Defense Position
                    </span>
                    <p className="text-[#8B0000] font-medium mt-0.5 leading-snug break-words">
                      Institutional correction closing unproven corruption charges and nullifying the plea
                    </p>
                  </div>
                </div>
              </div>

              {/* Three-Year Chronology Timeline */}
              <div className="bg-card border border-border/90 rounded-md p-4 sm:p-6 shadow-sm overflow-hidden">
                <div className="flex items-center gap-2 text-[#8B0000] font-sans text-xs font-bold uppercase tracking-[0.2em] mb-4 pb-2 border-b border-border">
                  <Calendar className="w-4 h-4 flex-shrink-0" />
                  <span>Three-Year Litigation Chronology</span>
                </div>

                <div className="relative pl-6 space-y-5 sm:space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-border">
                  {timelineEvents.map((event, idx) => (
                    <div key={idx} className="relative group">
                      <div className="absolute -left-[22px] top-1.5 w-3 h-3 rounded-full bg-[#8B0000] ring-4 ring-card" />
                      <div className="font-sans text-[10px] sm:text-[11px] font-bold text-[#8B0000] uppercase tracking-wider mb-0.5">
                        {event.date} · {event.tag}
                      </div>
                      <h4 className="font-serif text-sm sm:text-base font-bold text-foreground leading-snug break-words">
                        {event.title}
                      </h4>
                      <p className="font-sans text-xs text-muted-foreground mt-1 leading-relaxed break-words">
                        {event.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </aside>

          </div>
        </div>
      </section>

      {/* Related Investigative Coverage Section */}
      {relatedArticles.length > 0 && (
        <section className="bg-muted/20 border-t border-border py-10 sm:py-16">
          <div className="container-wide px-3.5 sm:px-6 md:px-10 lg:px-12 max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-10 pb-4 border-b border-border">
              <div>
                <span className="text-xs font-sans uppercase tracking-[0.22em] text-[#8B0000] font-bold block mb-1">
                  The Empire Times In-Depth
                </span>
                <h2 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
                  Related Investigative Coverage
                </h2>
              </div>
              <Link 
                href="/category/politics"
                className="text-xs font-sans uppercase tracking-wider font-bold text-muted-foreground hover:text-[#8B0000] transition-colors flex items-center gap-1.5"
              >
                <span>View All Politics &amp; Legal Affairs</span>
                <span>→</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              {relatedArticles.map((a) => (
                <NewsCard key={a.id} article={a} variant="hero-main" />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
