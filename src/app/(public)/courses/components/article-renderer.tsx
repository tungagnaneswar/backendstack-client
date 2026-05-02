"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/ui/motion-wrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Clock,
  BookOpen,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Clipboard,
  Check,
  List,
  User,
  Calendar,
  Lightbulb,
  HelpCircle,
  Wrench,
  Globe,
  Code2,
  Star,
  AlertTriangle,
  MessageSquare,
  FileText,
  Zap,
  X,
  ArrowUp,
} from "lucide-react";
import { getCourseBySlug } from "@/content/courses";
import type { Article } from "@/content/articles";
import { useProgress } from "@/hooks/useProgress";

// Map section titles to icons for visual identification
const sectionIconMap: Record<string, React.ElementType> = {
  "Easy Introduction": Lightbulb,
  "What is it?": HelpCircle,
  "Why it is important?": Star,
  "How it works": Wrench,
  "Real-world example": Globe,
  "Code example": Code2,
  "Key advantages": Zap,
  "Common mistakes": AlertTriangle,
  "Interview questions": MessageSquare,
  "Quick summary": FileText,
  "FAQ": HelpCircle,
};

function getSectionIcon(title: string): React.ElementType {
  return sectionIconMap[title] || BookOpen;
}

// Simple markdown-to-JSX renderer
function renderMarkdown(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Code blocks
    if (line.startsWith("```")) {
      const lang = line.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      elements.push(
        <div key={key++} className="my-6 group relative">
          {lang && (
            <div className="flex items-center justify-between px-4 py-2.5 bg-neutral-800 border border-neutral-700/50 rounded-t-xl">
              <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                {lang}
              </span>
              <CopyButton text={codeLines.join("\n")} />
            </div>
          )}
          <pre
            className={`bg-neutral-900 text-neutral-100 p-5 overflow-x-auto text-[13.5px] leading-relaxed font-mono ${lang
              ? "rounded-b-xl border border-t-0 border-neutral-700/50"
              : "rounded-xl border border-neutral-700/50"
              }`}
          >
            <code>{codeLines.join("\n")}</code>
          </pre>
        </div>
      );
      continue;
    }

    // Empty line
    if (line.trim() === "") {
      i++;
      continue;
    }

    // H3
    if (line.startsWith("### ")) {
      elements.push(
        <h3
          key={key++}
          className="text-[19px] font-bold text-neutral-900 mt-10 mb-4 tracking-tight"
        >
          {renderInline(line.slice(4))}
        </h3>
      );
      i++;
      continue;
    }

    // H4
    if (line.startsWith("#### ")) {
      elements.push(
        <h4
          key={key++}
          className="text-[16px] font-semibold text-neutral-800 mt-8 mb-3"
        >
          {renderInline(line.slice(5))}
        </h4>
      );
      i++;
      continue;
    }

    // Blockquote
    if (line.startsWith("> ")) {
      const quoteLines: string[] = [line.slice(2)];
      i++;
      while (i < lines.length && lines[i].startsWith("> ")) {
        quoteLines.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <blockquote
          key={key++}
          className="my-6 border-l-[3px] border-neutral-900 bg-neutral-50 pl-5 pr-4 py-4 rounded-r-lg text-[15px] text-neutral-700 leading-relaxed italic"
        >
          {renderInline(quoteLines.join(" "))}
        </blockquote>
      );
      continue;
    }

    // Table
    if (line.includes("|") && line.trim().startsWith("|")) {
      const tableLines: string[] = [line];
      i++;
      while (i < lines.length && lines[i].includes("|") && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i]);
        i++;
      }

      const rows = tableLines
        .filter((l) => !l.match(/^\|\s*[-:]+/)) // skip separator row
        .map((l) =>
          l
            .split("|")
            .filter((c) => c.trim() !== "")
            .map((c) => c.trim())
        );

      if (rows.length > 0) {
        const headerRow = rows[0];
        const bodyRows = rows.slice(1);
        elements.push(
          <div key={key++} className="my-6 overflow-x-auto rounded-xl border border-neutral-200/80">
            <table className="w-full text-[14px]">
              <thead>
                <tr className="bg-neutral-50">
                  {headerRow.map((cell, ci) => (
                    <th
                      key={ci}
                      className="px-4 py-3 text-left font-semibold text-neutral-700 border-b border-neutral-200/80"
                    >
                      {renderInline(cell)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bodyRows.map((row, ri) => (
                  <tr
                    key={ri}
                    className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50/50 transition-colors"
                  >
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className="px-4 py-3 text-neutral-600"
                      >
                        {renderInline(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        continue;
      }
    }

    // Unordered list
    if (line.startsWith("- ")) {
      const listItems: string[] = [line.slice(2)];
      i++;
      while (i < lines.length && lines[i].startsWith("- ")) {
        listItems.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <ul key={key++} className="my-4 space-y-2.5">
          {listItems.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-[15px] text-neutral-700 leading-relaxed"
            >
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-neutral-400 shrink-0" />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s/.test(line)) {
      const listItems: string[] = [line.replace(/^\d+\.\s/, "")];
      i++;
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        listItems.push(lines[i].replace(/^\d+\.\s/, ""));
        i++;
      }
      elements.push(
        <ol key={key++} className="my-4 space-y-2.5 counter-reset-list">
          {listItems.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-[15px] text-neutral-700 leading-relaxed"
            >
              <span className="mt-0.5 w-6 h-6 rounded-full bg-neutral-100 flex items-center justify-center shrink-0 text-[12px] font-semibold text-neutral-500">
                {idx + 1}
              </span>
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Regular paragraph
    elements.push(
      <p
        key={key++}
        className="text-[15.5px] text-neutral-700 leading-[1.85] mb-4"
      >
        {renderInline(line)}
      </p>
    );
    i++;
  }

  return elements;
}

// Render inline markdown: bold, italic, code, links
function renderInline(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let remaining = text;
  let key = 0;

  while (remaining.length > 0) {
    // Bold + italic
    const boldItalicMatch = remaining.match(/\*\*\*(.*?)\*\*\*/);
    // Bold
    const boldMatch = remaining.match(/\*\*(.*?)\*\*/);
    // Italic
    const italicMatch = remaining.match(/\*(.*?)\*/);
    // Inline code
    const codeMatch = remaining.match(/`(.*?)`/);
    // Markdown links [text](url)
    const linkMatch = remaining.match(/\[([^\]]+)\]\(([^)]+)\)/);

    // Find earliest match
    const matches = [
      boldItalicMatch ? { type: "bolditalic", match: boldItalicMatch } : null,
      boldMatch ? { type: "bold", match: boldMatch } : null,
      italicMatch ? { type: "italic", match: italicMatch } : null,
      codeMatch ? { type: "code", match: codeMatch } : null,
      linkMatch ? { type: "link", match: linkMatch } : null,
    ]
      .filter(Boolean)
      .sort((a, b) => a!.match.index! - b!.match.index!);

    if (matches.length === 0) {
      parts.push(remaining);
      break;
    }

    const earliest = matches[0]!;
    const idx = earliest.match.index!;

    // Add text before match
    if (idx > 0) {
      parts.push(remaining.slice(0, idx));
    }

    switch (earliest.type) {
      case "bolditalic":
        parts.push(
          <strong key={key++} className="font-bold italic text-neutral-900">
            {earliest.match[1]}
          </strong>
        );
        break;
      case "bold":
        parts.push(
          <strong key={key++} className="font-semibold text-neutral-900">
            {earliest.match[1]}
          </strong>
        );
        break;
      case "italic":
        parts.push(
          <em key={key++} className="italic text-neutral-600">
            {earliest.match[1]}
          </em>
        );
        break;
      case "code":
        parts.push(
          <code
            key={key++}
            className="px-1.5 py-0.5 bg-neutral-100 text-neutral-800 rounded-md text-[13.5px] font-mono border border-neutral-200/60"
          >
            {earliest.match[1]}
          </code>
        );
        break;
      case "link":
        parts.push(
          <a
            key={key++}
            href={earliest.match[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-600 hover:text-violet-800 underline underline-offset-2 decoration-violet-300 hover:decoration-violet-500 transition-colors"
          >
            {earliest.match[1]}
          </a>
        );
        break;
    }

    remaining = remaining.slice(idx + earliest.match[0].length);
  }

  return parts;
}

// Copy button for code blocks
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium text-neutral-400 hover:text-white hover:bg-neutral-700 transition-all duration-200"
    >
      {copied ? (
        <>
          <Check className="w-3 h-3" />
          Copied
        </>
      ) : (
        <>
          <Clipboard className="w-3 h-3" />
          Copy
        </>
      )}
    </button>
  );
}

export function ArticleRenderer({ article, courseArticles = [], courseSlug = "" }: { article: Article, courseArticles?: Article[], courseSlug?: string }) {
  // Resolve course title for breadcrumb
  const courseData = courseSlug ? getCourseBySlug(courseSlug) : null;
  const courseTitle = courseData?.title || courseSlug;
  const { completeLesson, isLessonCompleted } = useProgress();
  const [activeSection, setActiveSection] = useState(article.sections[0]?.id || "");
  const [showTocMobile, setShowTocMobile] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [readProgress, setReadProgress] = useState(0);
  const [visitedSections, setVisitedSections] = useState<Set<string>>(new Set());
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  
  const isCompleted = isLessonCompleted(courseSlug, article.slug);

  // Next/Previous lesson navigation
  const currentIndex = useMemo(() => courseArticles.findIndex(a => a.slug === article.slug), [courseArticles, article.slug]);
  const prevArticle = currentIndex > 0 ? courseArticles[currentIndex - 1] : null;
  const nextArticle = currentIndex < courseArticles.length - 1 ? courseArticles[currentIndex + 1] : null;

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    setReadProgress(Math.min((scrollY / docHeight) * 100, 100));
    setShowScrollTop(scrollY > 500);

    // Determine active section
    const offsets = article.sections
      .map((s) => ({
        id: s.id,
        top: sectionRefs.current[s.id]?.offsetTop || 0,
      }))
      .sort((a, b) => a.top - b.top);

    for (let i = offsets.length - 1; i >= 0; i--) {
      if (scrollY >= offsets[i].top - 160) {
        setActiveSection(offsets[i].id);
        setVisitedSections(prev => new Set([...prev, offsets[i].id]));
        break;
      }
    }
  }, [article.sections]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Keyboard navigation between sections
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const currentIdx = article.sections.findIndex(s => s.id === activeSection);
      if (e.key === "ArrowDown" && currentIdx < article.sections.length - 1) {
        e.preventDefault();
        scrollToSection(article.sections[currentIdx + 1].id);
      } else if (e.key === "ArrowUp" && currentIdx > 0) {
        e.preventDefault();
        scrollToSection(article.sections[currentIdx - 1].id);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSection, article.sections]);

  const scrollToSection = (id: string) => {
    const el = sectionRefs.current[id];
    if (el) {
      window.scrollTo({ top: el.offsetTop - 120, behavior: "smooth" });
      setShowTocMobile(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const completionPercent = Math.round((visitedSections.size / article.sections.length) * 100);

  return (
    <>

      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-violet-600 via-violet-500 to-indigo-500 transition-all duration-150 ease-out"
          style={{ width: `${readProgress}%` }}
        />
      </div>


      {/* Hero Section */}
      <section className="pt-28 pb-12 lg:pt-36 lg:pb-16 border-b border-neutral-100 bg-gradient-to-b from-neutral-50/80 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            {/* Breadcrumb */}
            {courseSlug && (
              <nav className="flex items-center gap-2 text-[13px] text-neutral-400 mb-6" aria-label="Breadcrumb">
                <Link href="/courses" className="hover:text-neutral-600 transition-colors">Courses</Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <Link href={`/courses/${courseSlug}`} className="hover:text-neutral-600 transition-colors">{courseTitle}</Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-neutral-600 font-medium truncate max-w-[200px]">{article.title}</span>
              </nav>
            )}

            <div className="flex items-center gap-3 mb-5">
              <Badge className="bg-violet-100 text-violet-700 border-0 text-[11px] font-semibold px-3 py-1 rounded-full">
                {article.category}
              </Badge>
              {currentIndex >= 0 && (
                <span className="text-[12px] text-neutral-400 font-medium">
                  Lesson {currentIndex + 1} of {courseArticles.length}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-neutral-900 tracking-tight leading-[1.15] mb-5">
              {article.title}
            </h1>

            <p className="text-[17px] text-neutral-500 leading-relaxed max-w-3xl mb-8">
              {article.description}
            </p>

            <div className="flex flex-wrap items-center gap-5 text-[13px] text-neutral-400">
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                {article.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {article.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime}
              </span>
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                {article.sections.length} sections
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Content Area */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-12 relative">
            {/* Left Sidebar (Course Lessons Desktop) */}
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-28">
                <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest mb-4">
                  Course Lessons
                </p>
                <nav className="space-y-1 max-h-[calc(100vh-10rem)] overflow-y-auto pr-1">
                  {courseArticles.map((a, idx) => {
                    const isActive = a.slug === article.slug;
                    return (
                      <Link
                        key={a.slug}
                        href={`/courses/${courseSlug}/${a.slug}`}
                        className={`block w-full text-left px-3 py-2 rounded-lg text-[13px] transition-all duration-200 ${isActive
                          ? "bg-violet-50 text-violet-700 font-semibold"
                          : "text-neutral-500 hover:text-neutral-700 hover:bg-neutral-50"
                        }`}
                      >
                        <span className="font-medium mr-1.5">{idx + 1}.</span> {a.title}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Mobile TOC toggle */}
            <button
              onClick={() => setShowTocMobile(!showTocMobile)}
              className="fixed bottom-20 right-4 z-40 lg:hidden w-12 h-12 rounded-full bg-neutral-900 text-white shadow-xl flex items-center justify-center hover:bg-neutral-800 transition-colors"
              aria-label="Table of contents"
            >
              <List className="w-5 h-5" />
            </button>

            {/* Mobile TOC overlay */}
            <AnimatePresence>
              {showTocMobile && (
                <div className="fixed inset-0 z-50 lg:hidden">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/30 backdrop-blur-sm"
                    onClick={() => setShowTocMobile(false)}
                  />
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 pb-10 max-h-[70vh] overflow-y-auto shadow-2xl"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest">
                        On this page
                      </p>
                      <button onClick={() => setShowTocMobile(false)} className="p-1 rounded-lg hover:bg-neutral-100 transition-colors">
                        <X className="w-4 h-4 text-neutral-400" />
                      </button>
                    </div>
                    <nav className="space-y-1">
                      {article.sections.map((section) => {
                        const Icon = getSectionIcon(section.title);
                        const isVisited = visitedSections.has(section.id);
                        return (
                          <button
                            key={section.id}
                            onClick={() => scrollToSection(section.id)}
                            className={`flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-lg text-[14px] transition-all duration-200 ${activeSection === section.id
                              ? "bg-violet-50 text-violet-700 font-semibold"
                              : isVisited
                                ? "text-neutral-600 hover:bg-neutral-50"
                                : "text-neutral-400 hover:text-neutral-600 hover:bg-neutral-50"
                              }`}
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            <span className="flex-1">{section.title}</span>
                            {isVisited && activeSection !== section.id && (
                              <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </nav>
                    <div className="mt-4 pt-4 border-t border-neutral-100">
                      <div className="flex items-center justify-between text-[12px] text-neutral-400">
                        <span>{visitedSections.size} of {article.sections.length} sections read</span>
                        <span className="font-semibold text-neutral-600">{completionPercent}%</span>
                      </div>
                      <div className="mt-2 w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                        <div className="h-full bg-violet-500 rounded-full transition-all duration-500" style={{ width: `${completionPercent}%` }} />
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* Main Article Content */}
            <article className="flex-1 min-w-0 max-w-3xl">
              {article.sections.map((section, idx) => {
                const SectionIcon = getSectionIcon(section.title);
                return (
                  <motion.div
                    key={section.id}
                    id={section.id}
                    ref={(el) => {
                      sectionRefs.current[section.id] = el;
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className={`${idx > 0 ? "mt-16 pt-16 border-t border-neutral-100" : ""}`}
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-violet-50 text-violet-600">
                        <SectionIcon className="w-[18px] h-[18px]" />
                      </span>
                      <div className="flex items-center gap-2.5">
                        <span className="text-[12px] font-semibold text-neutral-400">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h2 className="text-[26px] font-bold text-neutral-900 tracking-tight">
                          {section.title}
                        </h2>
                      </div>
                    </div>

                    <div className="article-content">
                      {renderMarkdown(section.content)}
                    </div>
                  </motion.div>
                );
              })}

              {/* End Card */}
              <div className="mt-20 p-10 rounded-[2.5rem] border border-indigo-100 bg-gradient-to-br from-indigo-50/50 via-white to-white text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-100/30 rounded-full blur-3xl -mr-16 -mt-16" />
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-2xl ${isCompleted ? 'bg-emerald-500' : 'bg-gradient-to-br from-violet-600 to-indigo-600'} flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-500/20`}>
                    {isCompleted ? <Check className="w-8 h-8 text-white" /> : <BookOpen className="w-8 h-8 text-white" />}
                  </div>
                  
                  <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">
                    {isCompleted ? "Lesson Mastered! 🏆" : "You made it to the end! 🎉"}
                  </h3>
                  
                  <p className="text-[16px] text-slate-500 max-w-md mx-auto leading-relaxed mb-8">
                    {isCompleted 
                      ? "You've already earned 50 XP for this lesson. Great job staying consistent!"
                      : `Mastered the concepts? Click below to claim your 50 XP and update your Gnan Score.`}
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    {!isCompleted ? (
                      <Button 
                        onClick={() => completeLesson(courseSlug, article.slug)}
                        className="w-full sm:w-auto px-8 py-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-[15px] shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-1"
                      >
                        <Zap className="w-4 h-4 mr-2 fill-current" />
                        Complete Lesson & Claim XP
                      </Button>
                    ) : nextArticle ? (
                      <Link
                        href={`/courses/${courseSlug}/${nextArticle.slug}`}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white text-[15px] font-bold rounded-2xl hover:bg-slate-800 transition-all duration-300 shadow-md hover:-translate-y-1"
                      >
                        Next Lesson: {nextArticle.title.split('–')[0]}
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    ) : (
                      <Link
                        href={`/courses/${courseSlug}`}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white text-[15px] font-bold rounded-2xl hover:bg-slate-800 transition-all duration-300 shadow-md hover:-translate-y-1"
                      >
                        Back to Course Overview
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>

              {/* Next / Previous Lesson Navigation */}
              {(prevArticle || nextArticle) && (
                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {prevArticle ? (
                    <Link
                      href={`/courses/${courseSlug}/${prevArticle.slug}`}
                      className="group flex items-center gap-3 p-5 rounded-2xl border border-neutral-200/60 hover:border-violet-200 hover:bg-violet-50/30 transition-all duration-300"
                    >
                      <ChevronLeft className="w-5 h-5 text-neutral-400 group-hover:text-violet-500 transition-colors shrink-0" />
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1">Previous</p>
                        <p className="text-[14px] font-semibold text-neutral-700 group-hover:text-violet-700 transition-colors truncate">{prevArticle.title}</p>
                      </div>
                    </Link>
                  ) : <div />}
                  {nextArticle && (
                    <Link
                      href={`/courses/${courseSlug}/${nextArticle.slug}`}
                      className="group flex items-center justify-end gap-3 p-5 rounded-2xl border border-neutral-200/60 hover:border-violet-200 hover:bg-violet-50/30 transition-all duration-300 text-right"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1">Next</p>
                        <p className="text-[14px] font-semibold text-neutral-700 group-hover:text-violet-700 transition-colors truncate">{nextArticle.title}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-neutral-400 group-hover:text-violet-500 transition-colors shrink-0" />
                    </Link>
                  )}
                </div>
              )}
            </article>

            {/* Right Sidebar (TOC & Progress Desktop) */}
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-28">
                <div className="mb-8">
                  <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest mb-4">
                    On this page
                  </p>
                  <nav className="space-y-0.5">
                    {article.sections.map((section) => {
                      const Icon = getSectionIcon(section.title);
                      const isVisited = visitedSections.has(section.id);
                      return (
                        <button
                          key={section.id}
                          onClick={() => scrollToSection(section.id)}
                          className={`flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-lg text-[13px] transition-all duration-200 group ${activeSection === section.id
                            ? "bg-violet-50 text-violet-700 font-semibold"
                            : isVisited
                              ? "text-neutral-600 hover:text-neutral-800 hover:bg-neutral-50"
                              : "text-neutral-400 hover:text-neutral-600 hover:bg-neutral-50"
                            }`}
                        >
                          <Icon className={`w-3.5 h-3.5 shrink-0 ${activeSection === section.id ? "text-violet-500" : ""}`} />
                          <span className="flex-1 truncate">{section.title}</span>
                          {isVisited && activeSection !== section.id && (
                            <Check className="w-3 h-3 text-emerald-500 shrink-0 opacity-70" />
                          )}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                <div className="pt-6 border-t border-neutral-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                      Sections Read
                    </span>
                    <span className="text-[12px] font-semibold text-violet-600">
                      {completionPercent}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${completionPercent}%` }}
                    />
                  </div>
                  <p className="mt-2 text-[11px] text-neutral-400">
                    {visitedSections.size} / {article.sections.length} sections
                  </p>
                </div>

                {/* Keyboard shortcut hint */}
                <div className="mt-6 pt-6 border-t border-neutral-100">
                  <p className="text-[11px] text-neutral-400 leading-relaxed">
                    <span className="font-medium">Tip:</span> Use <kbd className="px-1.5 py-0.5 bg-neutral-100 rounded text-[10px] font-mono border border-neutral-200">↑</kbd> <kbd className="px-1.5 py-0.5 bg-neutral-100 rounded text-[10px] font-mono border border-neutral-200">↓</kbd> to navigate sections
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>


      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-4 lg:right-8 z-40 w-10 h-10 rounded-full bg-neutral-900/90 text-white shadow-lg flex items-center justify-center hover:bg-neutral-800 transition-all duration-300 backdrop-blur-sm hover:scale-110"
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>


    </>
  );
}
