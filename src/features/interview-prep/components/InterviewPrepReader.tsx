"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, ChevronRight, Terminal, Server, Code2, Cpu, ChevronDown } from "lucide-react";

const TECH_CATEGORIES = [
  { id: "react", name: "React", icon: Code2, color: "text-blue-500", bg: "bg-blue-50" },
  { id: "node", name: "Node.js", icon: Server, color: "text-green-500", bg: "bg-green-50" },
  { id: "java", name: "Java", icon: Cpu, color: "text-orange-500", bg: "bg-orange-50" },
  { id: "js", name: "JavaScript", icon: Terminal, color: "text-yellow-500", bg: "bg-yellow-50" },
];

export function InterviewPrepReader({ questions }: { questions: Record<string, { q: string; a: string; example: string }[]> }) {
  const categories = Object.keys(questions).sort((a,b) => {
    const rank = (key: string) => key === "java" ? 0 : ["node","js","react"].includes(key) ? 2 : 1;
    return rank(a)-rank(b) || a.localeCompare(b);
  }).map(id =>
    TECH_CATEGORIES.find(item => item.id === id) ??
    { id, name: id, icon: BookOpen, color: "text-primary", bg: "bg-muted" }
  );
  const [activeCategory, setActiveCategory] = useState(categories[0]?.id);
  const [expandedId, setExpandedId] = useState<number | null>(0);

  const activeData = questions[activeCategory] || [];

  return (
    <div className="min-h-screen bg-background text-foreground pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-[32px] font-extrabold text-foreground tracking-tight flex items-center justify-center gap-3">
            <BookOpen className="w-8 h-8 text-primary" />
            Interview Question Bank
          </h1>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Read through curated technology-specific interview questions and answers, complete with real-world examples to help you explain concepts clearly in your interviews.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full lg:w-72 flex-shrink-0">
            <div className="bg-card rounded-2xl border border-border p-4 shadow-sm lg:sticky lg:top-28 max-h-80 overflow-y-auto lg:max-h-[calc(100dvh-9rem)] text-card-foreground">
              <h3 className="font-bold text-foreground mb-4 px-2">Technologies</h3>
              <div className="space-y-1">
                {categories.map((tech) => {
                  const Icon = tech.icon;
                  const isActive = activeCategory === tech.id;
                  return (
                    <button
                      key={tech.id}
                      onClick={() => {
                        setActiveCategory(tech.id);
                        setExpandedId(0);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${
                        isActive
                          ? "bg-primary/10 text-primary font-bold"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground font-medium"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded-lg ${isActive ? "bg-primary/20 text-primary" : `${tech.bg} dark:bg-muted`}`}>
                          <Icon className={`w-4 h-4 ${isActive ? "text-primary" : tech.color}`} />
                        </div>
                        {tech.name}
                      </div>
                      {isActive && <ChevronRight className="w-4 h-4 text-primary" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            <div className="space-y-4">
              {activeData.map((item, idx) => {
                const isExpanded = expandedId === idx;
                return (
                  <div key={idx} className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden transition-all hover:border-border/80 text-card-foreground">
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : idx)}
                      className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                    >
                      <h4 className={`text-lg font-bold pr-4 ${isExpanded ? "text-primary" : "text-foreground"}`}>
                        {item.q}
                      </h4>
                      <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform duration-300 flex-shrink-0 ${isExpanded ? "rotate-180 text-primary" : ""}`} />
                    </button>
                    
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pt-2 border-t border-border">
                            <div className="prose prose-slate dark:prose-invert max-w-none">
                              <p className="text-muted-foreground leading-relaxed text-[15px]">
                                {item.a}
                              </p>
                            </div>
                            
                            <div className="mt-5 bg-muted/40 border border-border rounded-xl p-5">
                              <h5 className="font-bold text-foreground mb-2 flex items-center gap-2 text-sm uppercase tracking-wider">
                                💡 Worked example
                              </h5>
                              <p className="text-muted-foreground text-[14.5px] leading-relaxed">
                                {item.example.replace("Real World Example: ", "")}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {activeData.length === 0 && (
                <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border text-card-foreground">
                  <p className="text-muted-foreground font-medium">More questions coming soon for this category!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
