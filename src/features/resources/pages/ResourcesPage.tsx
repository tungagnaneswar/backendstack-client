"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Compass,
  ExternalLink,
  Layers,
  Pin,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { developerResources, resourceCategories } from "../data/resourcesData";
import { DeveloperResource, ResourceCategory } from "../types";
import { Input } from "@/shared/ui/input";
import { Badge } from "@/shared/ui/badge";
import { EmptyState } from "@/shared/ui/empty-state";

const PINNED_STORAGE_KEY = "gnanadhan_pinned_resources";
const DEFAULT_PINNED = ["github", "dev-java", "shadcn-ui", "vercel"];

type StackPreset = "Interview Prep" | "Java Full-Stack" | "Next.js & React";

const STACK_PRESETS: { label: StackPreset; categories: ResourceCategory[] }[] = [
  {
    label: "Interview Prep",
    categories: ["DSA & Roadmaps", "Java & Backend", "SQL & Databases"],
  },
  {
    label: "Java Full-Stack",
    categories: ["Java & Backend", "SQL & Databases", "APIs & DevTools", "Cloud & Hosting"],
  },
  {
    label: "Next.js & React",
    categories: ["Frontend & UI", "AI & Coding Tools", "Auth, Email & Payments", "Cloud & Hosting"],
  },
];

function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ResourcesPage() {
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory | null>("DSA & Roadmaps");
  const [selectedStack, setSelectedStack] = useState<StackPreset | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [pinnedIds, setPinnedIds] = useState<string[]>(DEFAULT_PINNED);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Load pinned tools from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(PINNED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setPinnedIds(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Press "/" to focus search quickly
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const togglePin = (id: string) => {
    setPinnedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(PINNED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const pinnedResources = useMemo(() => {
    return pinnedIds
      .map((id) => developerResources.find((r) => r.id === id))
      .filter((r): r is DeveloperResource => Boolean(r));
  }, [pinnedIds]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of developerResources) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredResources = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const activeStackConfig = selectedStack
      ? STACK_PRESETS.find((s) => s.label === selectedStack)
      : undefined;

    return developerResources.filter((item) => {
      if (activeStackConfig) {
        if (!activeStackConfig.categories.includes(item.category)) {
          return false;
        }
      } else if (selectedCategory && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const domain = getDomain(item.url).toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        domain.includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory, selectedStack]);

  const handleSelectStack = (stack: StackPreset) => {
    setSelectedStack(stack);
    setSelectedCategory(null);
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 md:pt-28 md:pb-16">
      <div className="container-page space-y-6">
        {/* Compact Productivity Header */}
        <div className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-muted-foreground">
              <Compass className="h-3.5 w-3.5 text-primary" />
              External Ecosystem Launchpad
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Developer <span className="text-primary">Launchpad</span>
            </h1>
            <p className="max-w-2xl text-sm text-muted-foreground">
              Curated third-party docs, practice sheets, and cloud tools. Looking for Gnanadhan&apos;s
              own lessons?{" "}
              <Link href="/courses" className="font-semibold text-primary hover:underline">
                Explore Courses
              </Link>{" "}
              or{" "}
              <Link href="/interview-prep" className="font-semibold text-primary hover:underline">
                Interview Prep
              </Link>
              .
            </p>
          </div>

          {/* Quick Search with "/" shortcut */}
          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              ref={searchInputRef}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools or domains..."
              className="pl-9 pr-14"
              aria-label="Search external developer tools"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">
                /
              </kbd>
            )}
          </div>
        </div>

        {/* Pinned Quick-Launch Dock */}
        {pinnedResources.length > 0 && (
          <section aria-label="Pinned quick-launch tools" className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <Pin className="h-3.5 w-3.5 text-primary" />
                Pinned Quick-Launch ({pinnedResources.length})
              </h2>
              <span className="text-xs text-muted-foreground">
                Pin any tool below for 1-click access
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {pinnedResources.map((tool) => (
                <div
                  key={tool.id}
                  className="group flex items-center justify-between gap-2 rounded-xl border border-border bg-card px-3.5 py-2.5 transition-colors hover:border-primary/40"
                >
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-0 flex-1"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-sm font-semibold text-foreground group-hover:text-primary">
                        {tool.title}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-primary" />
                    </div>
                    <p className="truncate text-[11px] text-muted-foreground">
                      {getDomain(tool.url)}
                    </p>
                  </a>
                  <button
                    type="button"
                    onClick={() => togglePin(tool.id)}
                    aria-label={`Unpin ${tool.title}`}
                    className="rounded-md p-1 text-primary hover:bg-primary/10"
                  >
                    <Pin className="h-3.5 w-3.5 fill-primary" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Stack Presets Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card/60 px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground mr-1">
              <Layers className="h-3.5 w-3.5 text-primary" />
              Stack Preset:
            </span>
            {STACK_PRESETS.map((preset) => {
              const active = selectedStack === preset.label;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleSelectStack(preset.label)}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "bg-background text-muted-foreground hover:text-foreground border border-border"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
          <span className="text-xs font-medium text-muted-foreground">
            Showing <strong className="text-foreground">{filteredResources.length}</strong> external tools
          </span>
        </div>

        {/* Split-Pane Launchpad: Left Workflow Sidebar + Right Dense Rows */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Sidebar */}
          <aside className="lg:col-span-3">
            <div className="sticky top-20 space-y-1 rounded-xl border border-border bg-card p-2">
              <div className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Categories
              </div>
              {resourceCategories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(category);
                      setSelectedStack(null);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                      active
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                    }`}
                  >
                    <span className="truncate">{category}</span>
                    <span
                      className={`ml-2 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                        active
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {categoryCounts[category] ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Dense Tool List */}
          <main className="lg:col-span-9">
            {filteredResources.length === 0 ? (
              <EmptyState
                icon={Sparkles}
                title="No matching external tools"
                description="Try clearing your search or switching stack presets."
              />
            ) : (
              <div className="divide-y divide-border rounded-xl border border-border bg-card overflow-hidden">
                {filteredResources.map((resource) => {
                  const isPinned = pinnedIds.includes(resource.id);
                  const domain = getDomain(resource.url);
                  return (
                    <div
                      key={resource.id}
                      className="group flex flex-col gap-3 px-4 py-3.5 transition-colors hover:bg-muted/30 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-foreground hover:text-primary transition-colors"
                          >
                            {resource.title}
                            <ExternalLink className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100" />
                          </a>
                          <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                            {domain}
                          </span>
                          <Badge variant="secondary" className="text-[10px] font-medium">
                            {resource.pricing}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {resource.description}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span className="hidden xl:inline-block rounded-md border border-border px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                          {resource.category}
                        </span>
                        <button
                          type="button"
                          onClick={() => togglePin(resource.id)}
                          aria-label={isPinned ? `Unpin ${resource.title}` : `Pin ${resource.title}`}
                          className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                            isPinned
                              ? "border-primary/40 bg-primary/10 text-primary"
                              : "border-border bg-background text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          <Pin className={`h-3.5 w-3.5 ${isPinned ? "fill-primary" : ""}`} />
                        </button>
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                        >
                          Open
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
