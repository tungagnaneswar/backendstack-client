"use client";

/* ═══════ Entry Card v2 — Collapsible + Drag + Duplicate + Numbering ═══════ */
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Trash2, GripVertical, ChevronDown, ChevronUp, Copy } from "lucide-react";

interface EntryCardProps {
  title: string;
  subtitle?: string;
  badge?: string;
  index?: number;
  onRemove: () => void;
  onDuplicate?: () => void;
  children: React.ReactNode;
  defaultExpanded?: boolean;
  /** HTML5 DnD props */
  draggable?: boolean;
  onDragStart?: (e: React.DragEvent) => void;
  onDragOver?: (e: React.DragEvent) => void;
  onDragEnd?: (e: React.DragEvent) => void;
  onDrop?: (e: React.DragEvent) => void;
}

export function EntryCard({
  title,
  subtitle,
  badge,
  index,
  onRemove,
  onDuplicate,
  children,
  defaultExpanded = true,
  draggable = false,
  onDragStart,
  onDragOver,
  onDragEnd,
  onDrop,
}: EntryCardProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div
      draggable={draggable}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
      onDrop={onDrop}
    >
      <motion.div
        layout
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12, scale: 0.95 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl border border-indigo-100/60 bg-white overflow-hidden group hover:border-indigo-200/80 transition-all duration-200 hover:shadow-md hover:shadow-indigo-500/5"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-slate-50/80 to-indigo-50/30 border-b border-indigo-50 cursor-pointer select-none"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            {draggable && (
              <div
                className="cursor-grab active:cursor-grabbing p-0.5 rounded hover:bg-indigo-100/50 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <GripVertical className="w-4 h-4 text-slate-300 group-hover:text-indigo-400 transition-colors" />
              </div>
            )}
            {typeof index === "number" && (
              <span className="flex items-center justify-center w-5 h-5 rounded-md bg-indigo-100/60 text-[10px] font-bold text-indigo-600 shrink-0">
                {index + 1}
              </span>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="text-[13px] font-semibold text-slate-800 truncate">
                  {title || "Untitled"}
                </h4>
                {badge && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-100 text-[10px] font-bold text-indigo-600 uppercase tracking-wider shrink-0">
                    {badge}
                  </span>
                )}
              </div>
              {subtitle && !isExpanded && (
                <p className="text-[11px] text-slate-400 truncate mt-0.5">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
            {onDuplicate && (
              <button
                onClick={onDuplicate}
                className="p-1.5 rounded-lg text-slate-300 hover:text-indigo-500 hover:bg-indigo-50 transition-all duration-200 opacity-0 group-hover:opacity-100"
                aria-label="Duplicate entry"
                title="Duplicate"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              onClick={onRemove}
              className="p-1.5 rounded-lg text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition-all duration-200 opacity-0 group-hover:opacity-100"
              aria-label="Remove entry"
              title="Delete"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-500 hover:bg-indigo-50/50 transition-all"
              aria-label={isExpanded ? "Collapse" : "Expand"}
            >
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Content — collapsible */}
        <motion.div
          initial={false}
          animate={{
            height: isExpanded ? "auto" : 0,
            opacity: isExpanded ? 1 : 0,
          }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="p-4 space-y-4">
            {children}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
