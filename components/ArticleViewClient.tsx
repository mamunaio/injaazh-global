"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Suspense, useRef, useState, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Clock,
  ChevronDown,
  Share2,
  Calendar,
  User,
  Globe,
  Link2,
  Quote,
  MoveRight,
  Sparkles
} from "lucide-react";
import type { EditorialArticle as InsightArticle } from "@/app/insights/editorial";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import { insightArrow, insightArrowMotion, insightCard, insightFocus, insightText, insightTitle } from "@/components/ui/insightStyles";

const articleAction = `group/control inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full border border-black/10 bg-white px-4 py-2 font-mono text-sm text-neutral-700 shadow-sm backdrop-blur-xl transition-colors duration-300 hover:border-black/30 hover:bg-neutral-50 hover:text-neutral-950 motion-reduce:transition-none dark:border-white/10 dark:bg-[#0E0E14]/90 dark:text-neutral-200 dark:shadow-md dark:hover:border-white/30 dark:hover:bg-white/10 dark:hover:text-white ${insightFocus}`;
const articleActionIcon = "h-4 w-4 shrink-0 text-[#6324FC] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/control:translate-x-0.5 motion-safe:group-focus-visible/control:translate-x-0.5 dark:text-[#00E5FF]";

function InsightsBackLink({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className={articleAction}
    >
      <ArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0 text-[#6324FC] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/control:-translate-x-1 motion-safe:group-focus-visible/control:-translate-x-1 dark:text-[#00E5FF]" />
      BACK TO INSIGHTS
    </Link>
  );
}

function getArchiveFilters(value: string | null) {
  const from = new URLSearchParams(value ?? "");
  const filters = new URLSearchParams();
  for (const key of ["q", "category"]) {
    const filter = from.get(key);
    if (filter) filters.set(key, filter);
  }
  return filters.toString();
}

function InsightsReturnLink() {
  const query = getArchiveFilters(useSearchParams().get("from"));
  return <InsightsBackLink href={query ? `/insights?${query}` : "/insights"} />;
}

function NextArticleCard({ article, href }: { article: InsightArticle; href: string }) {
  return (
    <Link
      href={href}
      aria-label={`Next article: ${article.title}`}
      className={`block rounded-3xl ${insightFocus}`}
    >
      <CardSpotlight showBrackets={false} elevation="subtle" className={`grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] ${insightCard}`}>
        <div className="relative aspect-[16/8] overflow-hidden md:aspect-auto md:min-h-48">
          <Image src={article.heroImage.url} alt="" fill sizes="(min-width: 768px) 34vw, 100vw" className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
        </div>
        <div className="relative z-10 flex min-w-0 flex-col justify-center gap-3 p-4 sm:p-8">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#6324FC] dark:text-[#C7B5FF]">Next Article</span>
          <h2 className={`font-heading text-xl leading-tight tracking-tight [overflow-wrap:anywhere] transition-colors group-hover:text-[#6324FC] sm:text-3xl dark:group-hover:text-[#00E5FF] ${insightTitle}`}>{article.title}</h2>
          <div className="mt-2 flex items-center justify-between gap-4 border-t border-black/10 pt-4 text-sm text-neutral-700 dark:border-white/10 dark:text-neutral-300">
            <span className="inline-flex items-center gap-2"><Clock aria-hidden="true" className="h-4 w-4" />{article.readTime}</span>
            <span className={insightArrow}>
              <MoveRight aria-hidden="true" className={insightArrowMotion} />
            </span>
          </div>
        </div>
      </CardSpotlight>
    </Link>
  );
}

function NextArticleReturnLink({ article }: { article: InsightArticle }) {
  const query = getArchiveFilters(useSearchParams().get("from"));
  const href = `/insights/${article.slug}${query ? `?from=${encodeURIComponent(query)}` : ""}`;
  return <NextArticleCard article={article} href={href} />;
}

const articlePanel = `p-4 sm:p-5 ${insightCard}`;

interface ArticleViewClientProps {
  article: InsightArticle;
  nextArticle: InsightArticle;
}

type MarkdownBlock =
  | { type: "code"; lang: string; code: string }
  | { type: "math"; formula: string }
  | { type: "blockquote"; lines: string[] }
  | { type: "ol"; items: string[] }
  | { type: "ul"; items: string[] }
  | { type: "p"; text: string };

function parseMarkdownBlocks(raw: string): MarkdownBlock[] {
  const lines = raw.split(/\r?\n/);
  const blocks: MarkdownBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === '') {
      i++;
      continue;
    }

    // 1. Fenced Code Block
    const codeMatch = line.match(/^```(\w*)/);
    if (codeMatch) {
      const lang = codeMatch[1] || '';
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].match(/^```\s*$/)) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++; // consume closing ```
      blocks.push({ type: 'code', lang, code: codeLines.join('\n') });
      continue;
    }

    // 2. Block Math: $$...$$
    if (line.trim().startsWith('$$')) {
      const trimmed = line.trim();
      if (trimmed.length > 2 && trimmed.endsWith('$$') && trimmed !== '$$') {
        const formula = trimmed.slice(2, -2).trim();
        blocks.push({ type: 'math', formula });
        i++;
        continue;
      }
      const mathLines: string[] = [];
      const afterOpening = trimmed.slice(2).trim();
      if (afterOpening) mathLines.push(afterOpening);
      i++;
      while (i < lines.length && !lines[i].trim().endsWith('$$')) {
        mathLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) {
        const closingLine = lines[i].trim();
        const beforeClosing = closingLine.slice(0, -2).trim();
        if (beforeClosing) mathLines.push(beforeClosing);
        i++;
      }
      blocks.push({ type: 'math', formula: mathLines.join('\n') });
      continue;
    }

    // 3. Blockquote: lines starting with >
    if (line.trim().startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({ type: 'blockquote', lines: quoteLines });
      continue;
    }

    // 4. Ordered List: lines starting with 1. 2. etc.
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      let currentItem = line.replace(/^\s*\d+\.\s+/, '');
      i++;
      while (i < lines.length) {
        const nextLine = lines[i];
        if (nextLine.trim() === '') {
          if (i + 1 < lines.length && /^\s*\d+\.\s+/.test(lines[i + 1])) {
            i++;
            continue;
          }
          break;
        }
        if (/^\s*\d+\.\s+/.test(nextLine)) {
          items.push(currentItem);
          currentItem = nextLine.replace(/^\s*\d+\.\s+/, '');
          i++;
        } else if (/^\s+/.test(nextLine) || !/^(?:[#\d>]|```|\$\$)/.test(nextLine.trim())) {
          currentItem += ' ' + nextLine.trim();
          i++;
        } else {
          break;
        }
      }
      items.push(currentItem);
      blocks.push({ type: 'ol', items });
      continue;
    }

    // 5. Unordered List: lines starting with - or * or +
    if (/^\s*[-*+]\s+/.test(line)) {
      const items: string[] = [];
      let currentItem = line.replace(/^\s*[-*+]\s+/, '');
      i++;
      while (i < lines.length) {
        const nextLine = lines[i];
        if (nextLine.trim() === '') {
          if (i + 1 < lines.length && /^\s*[-*+]\s+/.test(lines[i + 1])) {
            i++;
            continue;
          }
          break;
        }
        if (/^\s*[-*+]\s+/.test(nextLine)) {
          items.push(currentItem);
          currentItem = nextLine.replace(/^\s*[-*+]\s+/, '');
          i++;
        } else if (/^\s+/.test(nextLine) || !/^(?:[#\d>]|```|\$\$)/.test(nextLine.trim())) {
          currentItem += ' ' + nextLine.trim();
          i++;
        } else {
          break;
        }
      }
      items.push(currentItem);
      blocks.push({ type: 'ul', items });
      continue;
    }

    // 6. Regular Paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].match(/^```/) &&
      !lines[i].trim().startsWith('$$') &&
      !lines[i].trim().startsWith('>') &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !/^\s*[-*+]\s+/.test(lines[i])
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    blocks.push({ type: 'p', text: paraLines.join('\n') });
  }

  return blocks;
}

function renderInlineMarkdown(text: string): ReactNode[] {
  const pattern = /(`[^`\n]+`)|(\$[^$\n]+\$)|(\*\*\*[^*]+\*\*\*)|(\*\*[^*]+\*\*)|(\*[^*\n]+\*)|(\[[^\]]+\]\([^)]+\))/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const matchedStr = match[0];
    const key = `${match.index}-${matchedStr.slice(0, 10)}`;

    if (matchedStr.startsWith("`") && matchedStr.endsWith("`")) {
      const code = matchedStr.slice(1, -1);
      nodes.push(
        <code
          key={key}
          className="rounded border border-black/10 bg-white px-1.5 py-0.5 font-mono text-[0.88em] text-[#075869] dark:border-white/10 dark:bg-white/[0.08] dark:text-[#00E5FF]"
        >
          {code}
        </code>
      );
    } else if (matchedStr.startsWith("$") && matchedStr.endsWith("$")) {
      const math = matchedStr.slice(1, -1);
      nodes.push(
        <code
          key={key}
          className="mx-0.5 rounded border border-[#6324FC]/30 bg-[#6324FC]/10 px-1.5 py-0.5 font-mono text-[0.9em] text-[#4515B0] [overflow-wrap:anywhere] dark:text-[#C7B5FF]"
        >
          {math}
        </code>
      );
    } else if (matchedStr.startsWith("***") && matchedStr.endsWith("***")) {
      const inner = matchedStr.slice(3, -3);
      nodes.push(
        <strong key={key} className={`font-semibold ${insightTitle}`}>
          <em className="italic">{renderInlineMarkdown(inner)}</em>
        </strong>
      );
    } else if (matchedStr.startsWith("**") && matchedStr.endsWith("**")) {
      const inner = matchedStr.slice(2, -2);
      nodes.push(
        <strong key={key} className={`font-semibold ${insightTitle}`}>
          {renderInlineMarkdown(inner)}
        </strong>
      );
    } else if (matchedStr.startsWith("*") && matchedStr.endsWith("*")) {
      const inner = matchedStr.slice(1, -1);
      nodes.push(
        <em key={key} className={`italic ${insightText}`}>
          {renderInlineMarkdown(inner)}
        </em>
      );
    } else if (matchedStr.startsWith("[") && matchedStr.includes("](")) {
      const linkMatch = matchedStr.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const linkText = linkMatch[1];
        const linkUrl = linkMatch[2];
        const isSafeUrl = /^(https?:\/\/|\/)/i.test(linkUrl) && !linkUrl.toLowerCase().startsWith("javascript:");
        if (isSafeUrl) {
          nodes.push(
            <a
              key={key}
              href={linkUrl}
              target={linkUrl.startsWith("http") ? "_blank" : undefined}
              rel={linkUrl.startsWith("http") ? "noopener noreferrer" : undefined}
              className={`rounded-sm text-[#5320CA] underline underline-offset-2 transition-colors hover:text-[#361181] dark:text-[#C7B5FF] dark:hover:text-[#00E5FF] ${insightFocus}`}
            >
              {linkText}
            </a>
          );
        } else {
          nodes.push(linkText);
        }
      } else {
        nodes.push(matchedStr);
      }
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function renderMarkdownBlock(block: MarkdownBlock, index: number): ReactNode {
  switch (block.type) {
    case "code":
      return (
        <div key={index} className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-[#0c0c12] shadow-2xl">
          <div className="flex items-center justify-between px-5 py-2.5 bg-[#15151D] border-b border-white/10 text-xs font-mono text-neutral-300">
            <span className="uppercase tracking-widest text-[11px] text-[#C7B5FF] font-heading font-semibold">
              {block.lang || "code"}
            </span>
            <span className="text-[10px] tracking-wider text-neutral-300">READ-ONLY</span>
          </div>
          <pre tabIndex={0} aria-label="Code example" className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-neutral-100 selection:bg-[#6324FC] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#00E5FF] md:p-6 md:text-base">
            <code>{block.code}</code>
          </pre>
        </div>
      );

    case "math":
      return (
        <div
          key={index}
          className="my-8 p-4 md:p-8 bg-white border border-[#6324FC]/30 rounded-2xl text-center [overflow-wrap:anywhere] font-mono text-neutral-800 dark:bg-[#0A0A0E] dark:text-[#00E5FF] text-lg md:text-xl tracking-wide shadow-inner"
        >
          <div className="text-[10px] uppercase font-heading tracking-[0.2em] text-[#5320CA] mb-2 dark:text-[#C7B5FF] select-none">
            Mathematical Specification
          </div>
          <div className="py-2">{block.formula}</div>
        </div>
      );

    case "blockquote":
      return (
        <blockquote
          key={index}
          className="relative p-4 md:p-8 bg-white dark:bg-[#0A0A0E] border-l-4 border-[#6324FC] rounded-r-2xl my-8 text-neutral-800 dark:text-neutral-100 italic space-y-2"
        >
          {block.lines.map((line, lIdx) => (
            <p key={lIdx} className="leading-relaxed">
              {renderInlineMarkdown(line)}
            </p>
          ))}
        </blockquote>
      );

    case "ol":
      return (
        <ol key={index} className="list-decimal pl-6 space-y-3 my-6 text-neutral-800 dark:text-neutral-200 marker:text-[#6324FC] marker:font-heading">
          {block.items.map((item, iIdx) => (
            <li key={iIdx} className="pl-2 leading-relaxed">
              {renderInlineMarkdown(item)}
            </li>
          ))}
        </ol>
      );

    case "ul":
      return (
        <ul key={index} className="list-disc pl-6 space-y-3 my-6 text-neutral-800 dark:text-neutral-200 marker:text-[#6324FC]">
          {block.items.map((item, iIdx) => (
            <li key={iIdx} className="pl-2 leading-relaxed">
              {renderInlineMarkdown(item)}
            </li>
          ))}
        </ul>
      );

    case "p":
    default:
      return (
        <p key={index} className={`leading-relaxed ${insightText}`}>
          {renderInlineMarkdown(block.text)}
        </p>
      );
  }
}

export default function ArticleViewClient({ article, nextArticle }: ArticleViewClientProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const titleBreak = article.title.indexOf(": ");
  const titleLead = titleBreak < 0 ? article.title : article.title.slice(0, titleBreak + 1);
  const titleDetail = titleBreak < 0 ? "" : article.title.slice(titleBreak + 2);
  const [tocOpen, setTocOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "manual">("idle");
  const canonicalUrl = article.canonicalUrl;
  const linkedIn = `https://www.linkedin.com/sharing/share-offsite/?${new URLSearchParams({ url: canonicalUrl })}`;
  const twitter = `https://twitter.com/intent/tweet?${new URLSearchParams({ url: canonicalUrl, text: article.title })}`;

  async function copyArticleLink() {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("manual");
    }
  }

  return (
    <main
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#F5F5F0] text-neutral-900 selection:bg-[#6324FC] selection:text-neutral-50 dark:bg-[#060608] dark:text-white"
    >
      {/* 0. Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#6324FC] z-[210] origin-left"
        style={{ scaleX }}
      />

      <section aria-labelledby="article-heading" className="relative isolate overflow-hidden border-b border-black/5 px-5 pb-6 pt-24 sm:px-6 sm:pb-12 sm:pt-32 md:pt-40 lg:px-12 dark:border-white/5">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[500px] w-[1100px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#6324FC]/15 via-[#00E5FF]/10 to-transparent blur-[140px]" />
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 sm:mb-8">
            <div className="flex min-w-0 flex-wrap items-center gap-2.5">
              <Suspense fallback={<InsightsBackLink href="/insights" />}>
                <InsightsReturnLink />
              </Suspense>
              <span className={`inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 font-mono text-xs uppercase tracking-wider dark:border-white/10 dark:bg-[#0D0D14] ${insightText}`}>
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[#6324FC] shadow-[0_0_10px_#6324FC]" />
                {article.category}
              </span>
            </div>
            <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-sm ${insightText}`}>
              <span className="inline-flex items-center gap-2">
                <Calendar aria-hidden="true" className="h-4 w-4 text-[#6324FC] dark:text-[#C7B5FF]" />
                {article.publishedAt ? <time dateTime={article.publishedAt}>{article.formattedDate}</time> : <span>{article.formattedDate}</span>}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock aria-hidden="true" className="h-4 w-4 text-[#08788B] dark:text-[#00E5FF]" />
                {article.readTime}
              </span>
            </div>
          </div>

          <h1 id="article-heading" className={`mb-4 max-w-6xl font-heading sm:mb-5 text-[clamp(2rem,7.5vw,4rem)] leading-[0.98] tracking-tighter [overflow-wrap:anywhere] lg:text-[clamp(4rem,5.2vw,5.5rem)] ${insightTitle}`}>
            {titleLead}
            {titleDetail && <>{" "}<span className="block italic text-[#6324FC] dark:text-[#A889FF]">{titleDetail}</span></>}
          </h1>
          <div className="mb-4 border-b border-black/10 pb-4 sm:mb-8 sm:pb-8 dark:border-white/10">
            <p className={`max-w-3xl border-l-2 border-[#6324FC]/50 pl-4 text-sm leading-relaxed sm:pl-6 sm:text-lg lg:text-xl ${insightText}`}>
              {article.cardExcerpt}
            </p>
          </div>

          <CardSpotlight showBrackets={false} className="rounded-2xl border border-black/10 bg-white p-2 shadow-xl backdrop-blur-2xl md:rounded-3xl md:p-3 dark:border-white/10 dark:bg-[#12121A]/80 dark:shadow-[0_10px_10px_rgba(0,0,0,0.2)]">
            <figure className="relative z-20 overflow-hidden rounded-xl">
              <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100 sm:aspect-[16/8] lg:aspect-[16/7] dark:bg-[#111118]">
                <Image src={article.heroImage.url} alt={article.heroImage.alt} fill sizes="(min-width: 1496px) 1376px, (min-width: 1024px) calc(100vw - 120px), calc(100vw - 64px)" className="object-cover" priority />
              </div>
              {article.heroImage.caption && (
                <figcaption className={`border-t border-black/10 px-3 py-3 text-sm sm:px-4 dark:border-white/10 ${insightText}`}>
                  {article.heroImage.caption}
                </figcaption>
              )}
            </figure>
          </CardSpotlight>
        </div>
      </section>

      {/* 2. Editorial Content Layout */}
      <section className="relative z-20 max-w-[1400px] mx-auto px-4 py-8 sm:px-6 sm:py-12 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-12 xl:gap-12">
          <aside className="grid min-w-0 gap-4 md:grid-cols-2 xl:sticky xl:top-28 xl:col-span-4 xl:max-h-[calc(100svh-8rem)] xl:grid-cols-1 xl:self-start xl:overflow-y-auto xl:p-1">
            <CardSpotlight showBrackets={false} elevation="subtle" className={articlePanel}>
              <div className="flex items-center gap-3">
                <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-neutral-100 dark:bg-white/10">
                  {article.author.avatarUrl ? (
                    <Image src={article.author.avatarUrl} alt="" fill sizes="44px" className="object-cover" />
                  ) : <User aria-hidden="true" className="h-5 w-5 text-[#6324FC]" />}
                </div>
                <div className="min-w-0">
                  <p className="font-heading text-base text-neutral-900 dark:text-white"><a href={article.author.profileUrl}>{article.author.name}</a></p>
                  <p className="text-sm text-neutral-700 dark:text-neutral-300">{article.author.role}</p>
                </div>
              </div>
              <p className="mt-3 flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                <Calendar aria-hidden="true" className="h-4 w-4" />
                {article.publishedAt ? <time dateTime={article.publishedAt}>{article.formattedDate}</time> : <span>{article.formattedDate}</span>}
              </p>
            </CardSpotlight>

            <CardSpotlight showBrackets={false} elevation="subtle" className={`md:order-first md:col-span-2 xl:order-none xl:col-auto ${articlePanel}`}>
              <nav aria-label="On this page" className="relative z-20">
                <h2 className="mb-2 hidden font-heading text-lg xl:block">On this page</h2>
                <button
                  type="button"
                  aria-expanded={tocOpen}
                  aria-controls="article-contents"
                  onClick={() => setTocOpen(!tocOpen)}
                  className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-lg px-2 text-left font-heading text-lg xl:hidden ${insightFocus}`}
                >
                  On this page
                  <ChevronDown aria-hidden="true" className={`h-5 w-5 shrink-0 text-[#6324FC] motion-safe:transition-transform dark:text-[#C7B5FF] ${tocOpen ? "rotate-180" : ""}`} />
                </button>
                <ol id="article-contents" className={`space-y-1 xl:mt-0 xl:block ${tocOpen ? "mt-2 block" : "hidden"}`}>
                  {article.sections.map((section, index) => section.heading && (
                    <li key={index}>
                      <a href={`#section-${index + 1}`} className="flex min-h-11 items-center gap-2 rounded-lg px-2 py-2 text-sm leading-snug text-neutral-700 hover:bg-neutral-100 hover:text-[#6324FC] focus-visible:outline-2 focus-visible:outline-[#6324FC] [overflow-wrap:anywhere] dark:text-neutral-300 dark:hover:bg-white/10 dark:hover:text-[#00E5FF] dark:focus-visible:outline-[#00E5FF]">
                        {section.heading}
                      </a>
                    </li>
                  ))}
                  {article.keyTakeaways.length > 0 && (
                    <li><a href="#key-takeaways" className="flex min-h-11 items-center rounded-lg px-2 py-2 text-sm text-neutral-700 hover:bg-neutral-100 hover:text-[#6324FC] focus-visible:outline-2 focus-visible:outline-[#6324FC] dark:text-neutral-300 dark:hover:bg-white/10 dark:hover:text-[#00E5FF] dark:focus-visible:outline-[#00E5FF]">Key Takeaways</a></li>
                  )}
                </ol>
              </nav>
            </CardSpotlight>

            <CardSpotlight showBrackets={false} elevation="subtle" className={articlePanel}>
              <h2 className="mb-3 font-heading text-lg">Share this article</h2>
              <div className="flex flex-wrap gap-2">
                <a href={linkedIn} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn (opens in a new tab)" className={articleAction}><Link2 aria-hidden="true" className={articleActionIcon} />LinkedIn</a>
                <a href={twitter} target="_blank" rel="noopener noreferrer" aria-label="Share on X (opens in a new tab)" className={articleAction}><Globe aria-hidden="true" className={articleActionIcon} />X</a>
                <button type="button" onClick={copyArticleLink} className={articleAction}><Share2 aria-hidden="true" className={articleActionIcon} />Copy link</button>
              </div>
              <div role="status" className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">
                {copyStatus === "copied" && "Article link copied."}
                {copyStatus === "manual" && "Copy the article link below."}
              </div>
              {copyStatus === "manual" && (
                <input aria-label="Article link" readOnly value={canonicalUrl} onFocus={(event) => event.currentTarget.select()} className="mt-2 w-full rounded-lg border border-black/15 bg-neutral-50 p-2 text-base text-neutral-900 focus-visible:outline-2 focus-visible:outline-[#6324FC] dark:border-white/15 dark:bg-[#111118] dark:text-white" />
              )}
            </CardSpotlight>
          </aside>

          {/* Right Column: Editorial Body & Narrative */}
          <div className="mx-auto w-full min-w-0 max-w-3xl space-y-8 sm:space-y-12 xl:col-span-8 xl:max-w-none">
            {/* Overview Pull-Quote */}
            <div className="relative pl-4 sm:pl-8 md:pl-12 border-l-2 border-[#6324FC]/40">
              <Quote className="absolute -top-6 -left-4 w-12 h-12 text-[#6324FC] opacity-20 pointer-events-none" />
              <p className="font-sans font-light text-xl leading-snug text-neutral-900 italic tracking-tight sm:text-2xl dark:text-neutral-100">
                &quot;{renderInlineMarkdown(article.overview)}&quot;
              </p>
            </div>

            {/* Article Sections */}
            <article className="min-w-0 max-w-none space-y-10 font-sans leading-relaxed text-neutral-800 [overflow-wrap:anywhere] sm:space-y-14 dark:text-neutral-200">
              {article.sections.map((sec, secIdx) => (
                <section key={secIdx} className="min-w-0 space-y-5">
                  {sec.heading && (
                    <h2 id={`section-${secIdx + 1}`} tabIndex={-1} className="scroll-mt-28 font-heading text-2xl leading-tight tracking-tight text-neutral-900 sm:text-3xl dark:text-white">
                      {sec.heading}
                    </h2>
                  )}

                  {/* Render markdown blocks cleanly */}
                  <div className="space-y-5 text-base leading-relaxed sm:text-lg">
                    {parseMarkdownBlocks(sec.content).map((block, bIdx) =>
                      renderMarkdownBlock(block, bIdx)
                    )}
                  </div>

                  {secIdx === 2 && (
                    <figure className="overflow-hidden rounded-2xl border border-black/10 bg-white dark:border-white/10 dark:bg-[#0A0A0E]">
                      <div className="relative aspect-video">
                        <Image src={article.heroImage.url} alt={article.heroImage.alt} fill sizes="(min-width: 1024px) 65vw, 100vw" className="object-cover" />
                      </div>
                      <figcaption className="px-4 py-3 text-sm text-neutral-700 dark:text-neutral-300">{article.heroImage.caption}</figcaption>
                    </figure>
                  )}
                </section>
              ))}

              {/* Key Takeaways Section */}
              {article.keyTakeaways && article.keyTakeaways.length > 0 && (
                <CardSpotlight showBrackets={false} elevation="subtle" className={`p-5 sm:p-8 ${insightCard}`}>
                  <div className="flex items-center gap-3 mb-8">
                    <Sparkles className="w-5 h-5 text-[#6324FC]" />
                    <h2 id="key-takeaways" tabIndex={-1} className="scroll-mt-28 font-heading text-xl text-neutral-900 dark:text-white">Key Takeaways</h2>
                  </div>

                  <div className="space-y-6">
                    {article.keyTakeaways.map((takeaway, tIdx) => (
                      <div key={tIdx} className="flex items-start gap-3 text-base leading-relaxed text-neutral-800 dark:text-neutral-200">
                        <span className="w-2 h-2 rounded-full bg-[#6324FC] mt-2.5 shrink-0" />
                        <span className="flex-1 font-light">{renderInlineMarkdown(takeaway)}</span>
                      </div>
                    ))}
                  </div>
                </CardSpotlight>
              )}
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-12 sm:px-6 lg:px-12">
        <Suspense fallback={<NextArticleCard article={nextArticle} href={`/insights/${nextArticle.slug}`} />}>
          <NextArticleReturnLink article={nextArticle} />
        </Suspense>
      </section>
    </main>
  );
}
