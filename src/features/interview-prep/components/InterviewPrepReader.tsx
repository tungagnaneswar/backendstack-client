"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, ChevronRight, Terminal, Server, Code2, Cpu, ChevronDown } from "lucide-react";

// Hardcoded data for demonstration
const TECH_CATEGORIES = [
  { id: "react", name: "React", icon: Code2, color: "text-blue-500", bg: "bg-blue-50" },
  { id: "node", name: "Node.js", icon: Server, color: "text-green-500", bg: "bg-green-50" },
  { id: "java", name: "Java", icon: Cpu, color: "text-orange-500", bg: "bg-orange-50" },
  { id: "js", name: "JavaScript", icon: Terminal, color: "text-yellow-500", bg: "bg-yellow-50" },
];

const QA_DATA: Record<string, { q: string; a: string; example: string }[]> = {
  react: [
    {
      q: "Explain Virtual DOM in React.",
      a: "The Virtual DOM is a lightweight copy of the actual DOM in memory. React uses it to improve performance by doing a 'diffing' process between the updated Virtual DOM and a pre-update version. Only the changed elements are then updated in the real browser DOM, which is much faster than re-rendering everything.",
      example: "Real World Example: Imagine a large data table with 1000 rows. If one cell's data changes, updating the real DOM might require re-rendering the whole table. With Virtual DOM, React computes that only that specific cell changed (the diff) and updates just that single <td> element in the browser, making the UI feel snappy."
    },
    {
      q: "What are React Hooks?",
      a: "Hooks are functions that let you 'hook into' React state and lifecycle features from function components. They allow you to use state and other React features without writing a class.",
      example: "Real World Example: Instead of writing a bulky class component with 'componentDidMount' to fetch user data, you can use a simple function component with 'useEffect' to fetch the data when the component loads, keeping the code clean and easy to read."
    }
  ],
  node: [
    {
      q: "What is the Event Loop in Node.js?",
      a: "The event loop is what allows Node.js to perform non-blocking I/O operations — despite the fact that JavaScript is single-threaded — by offloading operations to the system kernel whenever possible.",
      example: "Real World Example: If Node.js is handling 100 simultaneous requests to read a file from the disk, it doesn't wait for each file read to finish before starting the next. It tells the OS to read the files, continues handling other requests, and when the OS finishes reading a file, a callback is placed in the event queue to process the result."
    }
  ],
  java: [
    {
      q: "What is Polymorphism in Java?",
      a: "Polymorphism is the ability of an object to take on many forms. In Java, this typically occurs when a parent class reference is used to refer to a child class object. It allows methods to do different things based on the object that it is acting upon.",
      example: "Real World Example: A 'PaymentGateway' interface has a 'processPayment()' method. You can have classes like 'PayPalGateway' and 'StripeGateway' that implement it. The checkout code just calls 'gateway.processPayment()' without knowing the specific gateway type, and the correct logic executes."
    }
  ],
  js: [
    {
      q: "Explain Closures in JavaScript.",
      a: "A closure is the combination of a function bundled together (enclosed) with references to its surrounding state (the lexical environment). In other words, a closure gives you access to an outer function's scope from an inner function.",
      example: "Real World Example: You can use closures to create private variables. If you have a 'createCounter()' function that defines a 'count' variable and returns an inner function that increments it, the inner function retains access to 'count', but code outside 'createCounter' cannot directly modify 'count'."
    }
  ]
};

export function InterviewPrepReader() {
  const [activeCategory, setActiveCategory] = useState(TECH_CATEGORIES[0].id);
  const [expandedId, setExpandedId] = useState<number | null>(0);

  const activeData = QA_DATA[activeCategory] || [];

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-[32px] font-extrabold text-slate-900 tracking-tight flex items-center justify-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-600" />
            Interview Question Bank
          </h1>
          <p className="text-slate-500 mt-2 max-w-2xl mx-auto">
            Read through curated technology-specific interview questions and answers, complete with real-world examples to help you explain concepts clearly in your interviews.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-slate-200/60 p-4 shadow-sm sticky top-28">
              <h3 className="font-bold text-slate-800 mb-4 px-2">Technologies</h3>
              <div className="space-y-1">
                {TECH_CATEGORIES.map((tech) => {
                  const Icon = tech.icon;
                  const isActive = activeCategory === tech.id;
                  return (
                    <button
                      key={tech.id}
                      onClick={() => {
                        setActiveCategory(tech.id);
                        setExpandedId(0);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all ${
                        isActive ? "bg-indigo-50 text-indigo-700 font-bold" : "text-slate-600 hover:bg-slate-50 font-medium"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded-lg ${isActive ? "bg-indigo-100" : tech.bg}`}>
                          <Icon className={`w-4 h-4 ${isActive ? "text-indigo-700" : tech.color}`} />
                        </div>
                        {tech.name}
                      </div>
                      {isActive && <ChevronRight className="w-4 h-4 text-indigo-500" />}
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
                  <div key={idx} className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden transition-all hover:border-indigo-100">
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : idx)}
                      className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                    >
                      <h4 className={`text-lg font-bold pr-4 ${isExpanded ? "text-indigo-700" : "text-slate-800"}`}>
                        {item.q}
                      </h4>
                      <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ${isExpanded ? "rotate-180 text-indigo-500" : ""}`} />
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
                          <div className="px-6 pb-6 pt-2 border-t border-slate-50">
                            <div className="prose prose-slate max-w-none">
                              <p className="text-slate-600 leading-relaxed text-[15px]">
                                {item.a}
                              </p>
                            </div>
                            
                            <div className="mt-6 bg-indigo-50/50 border border-indigo-100 rounded-xl p-5">
                              <h5 className="font-bold text-indigo-800 mb-2 flex items-center gap-2 text-sm uppercase tracking-wider">
                                💡 Real World Application
                              </h5>
                              <p className="text-indigo-900/80 text-[14.5px] leading-relaxed">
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
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
                  <p className="text-slate-500 font-medium">More questions coming soon for this category!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
