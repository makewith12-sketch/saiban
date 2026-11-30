import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ClockIcon,
  CalendarDaysIcon,
  ShareIcon,
  CheckIcon,
  BookOpenIcon,
} from '@heroicons/react/24/outline';
import { InteriorPage, ScopeNote } from '../components/InteriorPage';
import {
  DEFAULT_ARTICLES,
  fetchArticleBySlug,
  fetchPublishedArticles,
  type ArticleRecord,
} from '../lib/articlesStore';
import {
  buildUniqueArticleImageMap,
  UNIQUE_INDIAN_BLOG_IMAGES,
} from '../lib/articleImages';

function renderInlineText(text: string): ReactNode {
  const cleaned = text.replace(/\*\*/g, '').trim();
  const labelMatch = cleaned.match(/^([A-Z][A-Za-z0-9\s.&/-]{2,38}):\s+(.+)$/);
  if (labelMatch) {
    return (
      <>
        <strong className="font-semibold text-[#0a192f]">{labelMatch[1]}:</strong>{' '}
        <span className="font-normal text-slate-600">{labelMatch[2]}</span>
      </>
    );
  }
  return cleaned;
}

function preprocessContentToSections(rawContent: string): string[] {
  let text = rawContent
    .replace(/<h[1-3][^>]*>(.*?)<\/h[1-3]>/gi, '\n\n## $1\n\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<li[^>]*>(.*?)<\/li>/gi, '\n* $1')
    .replace(/<[^>]+>/g, '')
    .replace(/\*\*/g, '')
    .trim();

  text = text.replace(/\s+(\d+\.\s+[A-Z])/g, '\n\n$1');
  text = text.replace(/\s+\*\s+([A-Z][^*\n]{2,45}:)/g, '\n* $1');

  const rawBlocks = text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  const finalBlocks: string[] = [];

  for (const block of rawBlocks) {
    const numberedInlineMatch = block.match(
      /^(\d+\.\s+(?:[A-Z0-9][a-zA-Z0-9'’()-]*\s+|(?:or|and|of|the|in|to|for|with|on|at|a|an|vs\.?)\s+){1,9}[A-Z0-9][a-zA-Z0-9'’()-]*)\s+([\s\S]+)$/
    );

    if (numberedInlineMatch) {
      finalBlocks.push(`## ${numberedInlineMatch[1].trim()}`);
      finalBlocks.push(numberedInlineMatch[2].trim());
      continue;
    }

    if (/^\d+\.\s+/.test(block) && !block.includes('\n') && block.length < 95) {
      finalBlocks.push(`## ${block}`);
      continue;
    }

    finalBlocks.push(block);
  }

  return finalBlocks;
}

function renderFormattedBody(content: string) {
  if (!content) return null;

  const blocks = preprocessContentToSections(content);

  return blocks.map((block, index) => {
    const trimmed = block.trim();

    if (trimmed.startsWith('## ') || trimmed.startsWith('### ')) {
      return (
        <h2
          key={index}
          className="mt-10 sm:mt-12 mb-3.5 text-xl sm:text-[1.45rem] font-bold tracking-tight text-[#0a192f] leading-snug"
        >
          {trimmed.replace(/^#{2,3}\s+/, '')}
        </h2>
      );
    }

    const lines = trimmed
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const isBulletList =
      lines.length > 0 &&
      lines.every((l) => l.startsWith('* ') || l.startsWith('- ') || l.startsWith('• '));

    if (isBulletList) {
      return (
        <ul
          key={index}
          className="my-5 sm:my-6 space-y-3.5 rounded-2xl bg-slate-50/80 border border-slate-100 p-5 sm:p-6"
        >
          {lines.map((line, i) => {
            const clean = line.replace(/^[\*\-•]\s+/, '');
            return (
              <li
                key={i}
                className="flex items-start gap-3 text-[15px] sm:text-[16px] font-normal leading-[1.75] text-slate-600"
              >
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0052cc]" />
                <span className="min-w-0 break-words">{renderInlineText(clean)}</span>
              </li>
            );
          })}
        </ul>
      );
    }

    return (
      <p
        key={index}
        className="my-4 sm:my-5 text-[15.5px] sm:text-[16.5px] font-normal leading-[1.85] text-slate-600 break-words"
      >
        {trimmed}
      </p>
    );
  });
}

export default function ArticleDetailPage({ slug }: { slug: string }) {
  const [article, setArticle] = useState<ArticleRecord | null>(null);
  const [allArticles, setAllArticles] = useState<ArticleRecord[]>(DEFAULT_ARTICLES);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);

    Promise.all([fetchArticleBySlug(slug), fetchPublishedArticles()]).then(
      ([foundArticle, fetchedAll]) => {
        if (!active) return;
        const catalog = fetchedAll.length > 0 ? fetchedAll : DEFAULT_ARTICLES;
        setAllArticles(catalog);
        setArticle(foundArticle ?? catalog.find((a) => a.slug === slug) ?? null);
        setLoading(false);
      }
    );

    return () => {
      active = false;
    };
  }, [slug]);

  const imageMap = useMemo(() => {
    const list =
      article && !allArticles.some((a) => a.slug === article.slug)
        ? [article, ...allArticles]
        : allArticles;
    return buildUniqueArticleImageMap(list);
  }, [allArticles, article]);

  const related = useMemo(
    () => allArticles.filter((a) => a.slug !== slug).slice(0, 3),
    [allArticles, slug]
  );

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <InteriorPage>
        <div className="mx-auto max-w-3xl px-4 py-16 sm:py-24 sm:px-6 lg:px-8 animate-pulse">
          <div className="h-4 w-36 rounded bg-slate-200 mb-6" />
          <div className="h-10 sm:h-12 w-4/5 rounded bg-slate-200 mb-4" />
          <div className="h-5 w-2/3 rounded bg-slate-200 mb-8" />
          <div className="aspect-[16/9] w-full rounded-2xl sm:rounded-3xl bg-slate-200" />
        </div>
      </InteriorPage>
    );
  }

  if (!article) {
    return (
      <InteriorPage>
        <div className="mx-auto max-w-2xl px-4 py-20 sm:py-28 text-center sm:px-6">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 text-[#0052cc]">
            <BookOpenIcon className="h-7 w-7" />
          </span>
          <h1 className="mt-6 text-xl sm:text-2xl font-bold text-[#0a192f]">
            Article not found
          </h1>
          <p className="mt-2 text-xs sm:text-sm font-normal text-slate-500">
            The article may have been moved or unpublished. Return to the Knowledge Centre on the
            home page.
          </p>
          <a
            href="/#articles"
            className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0052cc] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#003d8f]"
          >
            <ArrowLeftIcon className="h-4 w-4" /> Back to Knowledge Centre
          </a>
        </div>
      </InteriorPage>
    );
  }

  const formattedDate = new Date(article.created_at).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const heroImageSrc = imageMap[article.slug] || UNIQUE_INDIAN_BLOG_IMAGES[0];

  return (
    <InteriorPage>
      <article className="bg-white pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 overflow-x-clip font-sans">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Top Action Bar */}
          <div className="mb-7 sm:mb-9 flex items-center justify-between gap-3">
            <a
              href="/#articles"
              className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0a192f] shadow-2xs transition hover:border-[#0052cc] hover:text-[#0052cc]"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5 stroke-[2]" />
              <span>Back to articles</span>
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
            >
              {copied ? (
                <>
                  <CheckIcon className="h-3.5 w-3.5 text-[#558b2f]" />
                  <span>Link copied</span>
                </>
              ) : (
                <>
                  <ShareIcon className="h-3.5 w-3.5" />
                  <span>Share guide</span>
                </>
              )}
            </button>
          </div>

          {/* Category & Meta */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs">
            <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold tracking-wide text-[#0052cc]">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 font-normal text-slate-500">
              <ClockIcon className="h-4 w-4 text-slate-400" />
              {article.read_time}
            </span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1.5 font-normal text-slate-500">
              <CalendarDaysIcon className="h-4 w-4 text-slate-400" />
              {formattedDate}
            </span>
          </div>

          {/* Title & Excerpt */}
          <h1 className="mt-4 sm:mt-5 text-[1.85rem] sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.18] tracking-tight text-[#0a192f] break-words">
            {article.title}
          </h1>
          <p className="mt-4 text-base sm:text-[18px] font-normal leading-[1.7] text-slate-500">
            {article.excerpt}
          </p>

          {/* Author Strip */}
          <div className="mt-6 sm:mt-7 flex items-center gap-3.5 border-y border-slate-100 py-4">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0a192f] text-xs font-bold text-[#a9d56c]">
              {article.author_name
                .split(' ')
                .slice(0, 2)
                .map((n) => n[0])
                .join('')}
            </div>
            <div className="min-w-0">
              <div className="truncate text-[13px] font-semibold text-[#0a192f]">
                {article.author_name}
              </div>
              <div className="truncate text-xs font-normal text-slate-500">
                {article.author_role}
              </div>
            </div>
          </div>

          {/* Cover Image */}
          <div className="my-8 sm:my-10 aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-slate-100 shadow-xs">
            <img
              src={heroImageSrc}
              alt={article.title}
              onError={(e) => {
                e.currentTarget.src = UNIQUE_INDIAN_BLOG_IMAGES[0];
              }}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Section-Wise Blog Body */}
          <div className="max-w-[68ch] font-normal text-slate-600">
            {renderFormattedBody(article.content)}
          </div>

          {/* Regulatory Note */}
          <div className="mt-12 sm:mt-14">
            <ScopeNote>
              <div>
                <strong className="block text-xs sm:text-sm font-semibold">
                  Educational &amp; advisory note
                </strong>
                <span className="font-normal">
                  This guide is published for informational clarity. Final credit appraisal,
                  interest rates, sanction terms, and disbursal conditions are determined by the
                  respective lending institution.
                </span>
              </div>
            </ScopeNote>
          </div>

          {/* Consultation Banner */}
          <div className="mt-8 sm:mt-10 flex flex-col items-stretch sm:items-center justify-between gap-5 rounded-2xl sm:rounded-3xl bg-[#0a192f] p-6 sm:p-8 text-white sm:flex-row">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[.16em] text-[#a9d56c]">
                Need structured guidance?
              </div>
              <h2 className="mt-1.5 text-lg sm:text-xl font-bold">
                Discuss your funding requirement with Saiban
              </h2>
              <p className="mt-1 text-xs sm:text-[13px] font-normal leading-6 text-slate-300">
                Get clarity on lender fit, documentation readiness, and proposal structuring.
              </p>
            </div>
            <a
              href="/apply"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0052cc] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#003d8f]"
            >
              Start an enquiry <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </article>

      {/* Related Guides */}
      {related.length > 0 && (
        <section className="border-t border-slate-200 bg-[#f8f9fc] py-12 sm:py-16 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[.16em] text-[#558b2f]">
                  Continue reading
                </div>
                <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#0a192f]">
                  More from the Knowledge Centre
                </h2>
              </div>
              <a
                href="/#articles"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0052cc] hover:underline"
              >
                All home articles <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
              {related.map((item, idx) => (
                <a
                  key={item.id}
                  href={`/insights/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={
                        imageMap[item.slug] ||
                        UNIQUE_INDIAN_BLOG_IMAGES[(idx + 1) % UNIQUE_INDIAN_BLOG_IMAGES.length]
                      }
                      alt={item.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src =
                          UNIQUE_INDIAN_BLOG_IMAGES[(idx + 1) % UNIQUE_INDIAN_BLOG_IMAGES.length];
                      }}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="font-semibold text-[#0052cc]">{item.category}</span>
                      <span className="text-slate-300">•</span>
                      <span className="font-normal text-slate-400">{item.read_time}</span>
                    </div>
                    <h3 className="mt-2 text-base font-bold leading-snug text-[#0a192f] group-hover:text-[#0052cc]">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs font-normal leading-5 text-slate-500">
                      {item.excerpt}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </InteriorPage>
  );
}