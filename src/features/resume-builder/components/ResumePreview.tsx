"use client";

/* ═══════ Live Resume Preview ═══════ */
import React from "react";
import type { ResumeData, SkillCategory } from "../types/resume";
import { SKILL_CATEGORY_LABELS } from "../types/resume";
import { Mail, Phone, MapPin, Globe } from "lucide-react";
import { LinkedinIcon as Linkedin, GithubIcon as Github } from "./shared/BrandIcons";

interface ResumePreviewProps {
  data: ResumeData;
  innerRef?: React.RefObject<HTMLDivElement>;
}

export function ResumePreview({ data, innerRef }: ResumePreviewProps) {
  const p = data.personalInfo;

  // Group skills by category
  const skillGroups = data.skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill.name);
    return acc;
  }, {} as Record<SkillCategory, string[]>);

  const formatMonth = (monthStr: string) => {
    if (!monthStr) return "";
    const date = new Date(monthStr + "-01");
    if (isNaN(date.getTime())) return monthStr;
    return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  };

  const getContactString = () => {
    const list = [];
    if (p.phone) list.push(p.phone);
    if (p.email) list.push(p.email);
    if (p.location) list.push(p.location);
    return list;
  };

  return (
    <div className="w-full bg-slate-100/50 p-4 sm:p-5 rounded-3xl border border-indigo-100/40 overflow-y-auto max-h-[calc(100vh-12rem)]">
      {/* Paper Container */}
      <div
        ref={innerRef}
        id="resume-preview-document"
        className="w-full bg-white shadow-xl rounded-2xl border border-slate-200/50 mx-auto aspect-[1/1.414] p-[0.4in] text-[11px] leading-relaxed text-slate-800 font-sans"
        style={{ maxWidth: "8.5in" }}
      >
        {/* Header */}
        <div className="text-center border-b-2 border-indigo-600 pb-3 mb-4">
          <h1 className="text-[22px] font-bold text-slate-900 tracking-tight leading-none">
            {p.firstName || p.lastName ? `${p.firstName} ${p.lastName}` : "Your Name"}
          </h1>
          
          <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1 text-[10px] text-slate-500 mt-2 font-medium">
            {p.email && (
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3 text-slate-400" /> {p.email}
              </span>
            )}
            {p.phone && (
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3 text-slate-400" /> {p.phone}
              </span>
            )}
            {p.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-slate-400" /> {p.location}
              </span>
            )}
          </div>

          <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1 text-[10px] text-indigo-600 mt-1 font-medium">
            {p.linkedin && (
              <span className="flex items-center gap-1">
                <Linkedin className="w-3 h-3 text-indigo-400" /> {p.linkedin}
              </span>
            )}
            {p.github && (
              <span className="flex items-center gap-1">
                <Github className="w-3 h-3 text-indigo-400" /> {p.github}
              </span>
            )}
            {p.portfolio && (
              <span className="flex items-center gap-1">
                <Globe className="w-3 h-3 text-indigo-400" /> {p.portfolio}
              </span>
            )}
          </div>
        </div>

        {/* Summary */}
        {p.summary && (
          <div className="mb-4">
            <p className="text-[10.5px] text-slate-600 text-justify leading-relaxed whitespace-pre-line">
              {p.summary}
            </p>
          </div>
        )}

        {/* Education */}
        {data.education.length > 0 && (
          <div className="mb-4">
            <h3 className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">
              Education
            </h3>
            <div className="space-y-3">
              {data.education.map((edu) => (
                <div key={edu.id} className="space-y-1">
                  <div className="flex justify-between items-baseline font-semibold">
                    <span className="text-[11px] text-slate-900">{edu.institution || "Institution Name"}</span>
                    <span className="text-[10px] text-slate-500 font-medium">
                      {edu.startDate ? formatMonth(edu.startDate) : ""} -{" "}
                      {edu.current ? "Present" : edu.endDate ? formatMonth(edu.endDate) : ""}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline text-slate-600">
                    <span>
                      {edu.degree || "Degree"} {edu.field ? `in ${edu.field}` : ""}
                    </span>
                    {edu.gpa && (
                      <span className="text-[10px] text-slate-700 font-medium bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded">
                        GPA: {edu.gpa}
                      </span>
                    )}
                  </div>
                  {edu.coursework && (
                    <p className="text-[9.5px] text-slate-500 leading-normal mt-0.5">
                      <strong className="text-slate-600">Coursework:</strong> {edu.coursework}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Experience */}
        {data.experience.length > 0 && (
          <div className="mb-4">
            <h3 className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">
              Experience
            </h3>
            <div className="space-y-3">
              {data.experience.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex justify-between items-baseline font-semibold">
                    <span className="text-[11px] text-slate-900">{exp.company || "Company Name"}</span>
                    <span className="text-[10px] text-slate-500 font-medium">
                      {exp.startDate ? formatMonth(exp.startDate) : ""} -{" "}
                      {exp.current ? "Present" : exp.endDate ? formatMonth(exp.endDate) : ""}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline text-slate-600">
                    <span className="font-medium text-slate-750">{exp.role || "Role"}</span>
                    {exp.location && <span className="text-[9.5px] text-slate-400">{exp.location}</span>}
                  </div>
                  {exp.bullets.length > 0 && (
                    <ul className="list-disc pl-4 space-y-1 mt-1">
                      {exp.bullets.filter(Boolean).map((bullet, idx) => (
                        <li key={idx} className="text-[10px] text-slate-600 leading-relaxed">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {data.projects.length > 0 && (
          <div className="mb-4">
            <h3 className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">
              Projects
            </h3>
            <div className="space-y-3">
              {data.projects.map((proj) => (
                <div key={proj.id} className="space-y-1">
                  <div className="flex justify-between items-baseline font-semibold">
                    <span className="text-[11px] text-slate-900">{proj.name || "Project Name"}</span>
                    <span className="text-[10px] text-slate-500 font-medium">
                      {proj.startDate ? formatMonth(proj.startDate) : ""}
                      {proj.endDate ? ` - ${formatMonth(proj.endDate)}` : ""}
                    </span>
                  </div>
                  
                  {/* Links and tech stack */}
                  <div className="flex flex-wrap items-center gap-x-3 text-[9.5px] text-indigo-600 font-medium mt-0.5">
                    {proj.githubUrl && (
                      <a href={`https://${proj.githubUrl.replace(/https?:\/\//, "")}`} target="_blank" rel="noreferrer" className="hover:underline">
                        GitHub Link
                      </a>
                    )}
                    {proj.liveUrl && (
                      <a href={`https://${proj.liveUrl.replace(/https?:\/\//, "")}`} target="_blank" rel="noreferrer" className="hover:underline">
                        Live Demo
                      </a>
                    )}
                    {proj.techStack.length > 0 && (
                      <span className="text-slate-400 font-normal">
                        ({proj.techStack.join(", ")})
                      </span>
                    )}
                  </div>

                  {proj.description && (
                    <p className="text-[10px] text-slate-600 mt-1 text-justify">
                      {proj.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {Object.keys(skillGroups).length > 0 && (
          <div className="mb-2">
            <h3 className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">
              Skills
            </h3>
            <div className="space-y-1.5">
              {Object.entries(skillGroups).map(([cat, skills]) => (
                <div key={cat} className="flex gap-2 items-baseline">
                  <span className="text-[10.5px] font-semibold text-slate-800 shrink-0 w-24">
                    {SKILL_CATEGORY_LABELS[cat as SkillCategory]}:
                  </span>
                  <span className="text-[10px] text-slate-600">
                    {skills.join(", ")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
