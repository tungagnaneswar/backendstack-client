/* ═══════ PDF Generator (Browser Print) ═══════ */

/**
 * Generates a PDF of the resume by opening a print-optimized window.
 * Uses @media print styles for clean output without extra dependencies.
 */
export function downloadResumePDF(previewHtml: string, fileName: string = "resume") {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("Please allow popups to download your resume as PDF.");
    return;
  }

  printWindow.document.write(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>${fileName}</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        
        *, *::before, *::after {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          color: #1e293b;
          line-height: 1.5;
          padding: 0;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        @page {
          size: A4;
          margin: 0.6in 0.7in;
        }

        @media print {
          body { padding: 0; }
        }

        .resume-page {
          max-width: 8.5in;
          margin: 0 auto;
          padding: 0.4in;
        }

        /* Header */
        .resume-header {
          text-align: center;
          margin-bottom: 16px;
          padding-bottom: 12px;
          border-bottom: 2px solid #4f46e5;
        }
        .resume-name {
          font-size: 26px;
          font-weight: 700;
          color: #1e293b;
          letter-spacing: -0.02em;
        }
        .resume-contact {
          font-size: 11px;
          color: #64748b;
          margin-top: 6px;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 6px 16px;
        }
        .resume-contact a {
          color: #4f46e5;
          text-decoration: none;
        }

        /* Summary */
        .resume-summary {
          font-size: 12px;
          color: #475569;
          line-height: 1.6;
          margin-bottom: 16px;
          text-align: justify;
        }

        /* Section */
        .resume-section {
          margin-bottom: 14px;
        }
        .resume-section-title {
          font-size: 13px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #4f46e5;
          border-bottom: 1px solid #e2e8f0;
          padding-bottom: 3px;
          margin-bottom: 8px;
        }

        /* Entry */
        .resume-entry {
          margin-bottom: 10px;
        }
        .resume-entry-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
        }
        .resume-entry-title {
          font-size: 13px;
          font-weight: 600;
          color: #1e293b;
        }
        .resume-entry-subtitle {
          font-size: 12px;
          color: #475569;
          font-style: italic;
        }
        .resume-entry-date {
          font-size: 11px;
          color: #64748b;
          white-space: nowrap;
        }
        .resume-entry-details {
          font-size: 11.5px;
          color: #64748b;
          margin-top: 2px;
        }

        /* Bullets */
        .resume-bullets {
          list-style: disc;
          padding-left: 18px;
          margin-top: 4px;
        }
        .resume-bullets li {
          font-size: 12px;
          color: #334155;
          line-height: 1.6;
          margin-bottom: 2px;
        }

        /* Skills */
        .resume-skills-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 4px 16px;
        }
        .resume-skill-group {
          margin-bottom: 4px;
        }
        .resume-skill-category {
          font-size: 12px;
          font-weight: 600;
          color: #1e293b;
        }
        .resume-skill-items {
          font-size: 12px;
          color: #475569;
        }

        /* Projects */
        .resume-project-tech {
          font-size: 11px;
          color: #6366f1;
          margin-top: 2px;
        }
        .resume-project-links {
          font-size: 11px;
          color: #4f46e5;
          margin-top: 2px;
        }
        .resume-project-links a {
          color: #4f46e5;
          text-decoration: none;
          margin-right: 12px;
        }
      </style>
    </head>
    <body>
      ${previewHtml}
      <script>
        window.onload = function() {
          setTimeout(function() {
            window.print();
            window.close();
          }, 250);
        };
      </script>
    </body>
    </html>
  `);
  printWindow.document.close();
}

import type { ResumeData, SkillCategory } from "../types/resume";
import { SKILL_CATEGORY_LABELS } from "../types/resume";

export function generateResumeHtml(data: ResumeData): string {
  const p = data.personalInfo;
  
  // Format Month Year
  const formatMonth = (monthStr: string) => {
    if (!monthStr) return "";
    const date = new Date(monthStr + "-01");
    if (isNaN(date.getTime())) return monthStr;
    return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  };

  // 1. Personal Header
  let contactHtml = "";
  const contactParts = [];
  if (p.email) contactParts.push(`<span>Email: ${p.email}</span>`);
  if (p.phone) contactParts.push(`<span>Phone: ${p.phone}</span>`);
  if (p.location) contactParts.push(`<span>Location: ${p.location}</span>`);
  if (p.linkedin) contactParts.push(`<a href="https://${p.linkedin.replace(/https?:\/\//, "")}" target="_blank">LinkedIn</a>`);
  if (p.github) contactParts.push(`<a href="https://${p.github.replace(/https?:\/\//, "")}" target="_blank">GitHub</a>`);
  if (p.portfolio) contactParts.push(`<a href="https://${p.portfolio.replace(/https?:\/\//, "")}" target="_blank">Portfolio</a>`);
  
  if (contactParts.length > 0) {
    contactHtml = `<div class="resume-contact">${contactParts.join(" | ")}</div>`;
  }

  const headerHtml = `
    <div class="resume-header">
      <div class="resume-name">${p.firstName} ${p.lastName}</div>
      ${contactHtml}
    </div>
  `;

  // 2. Summary
  const summaryHtml = p.summary 
    ? `<div class="resume-summary">${p.summary.replace(/\n/g, "<br/>")}</div>` 
    : "";

  // 3. Education
  let educationHtml = "";
  if (data.education.length > 0) {
    const entries = data.education.map(edu => {
      const dates = `${formatMonth(edu.startDate)} - ${edu.current ? 'Present' : formatMonth(edu.endDate)}`;
      const gpaDetail = edu.gpa ? ` | GPA/Percentage: ${edu.gpa}` : "";
      const courseworkDetail = edu.coursework ? `<div class="resume-entry-details"><strong>Relevant Coursework:</strong> ${edu.coursework}</div>` : "";
      
      return `
        <div class="resume-entry">
          <div class="resume-entry-header">
            <span class="resume-entry-title">${edu.institution}</span>
            <span class="resume-entry-date">${dates}</span>
          </div>
          <div class="resume-entry-subtitle">${edu.degree} in ${edu.field}${gpaDetail}</div>
          ${courseworkDetail}
        </div>
      `;
    }).join("");

    educationHtml = `
      <div class="resume-section">
        <h4 class="resume-section-title">Education</h4>
        ${entries}
      </div>
    `;
  }

  // 4. Experience
  let experienceHtml = "";
  if (data.experience.length > 0) {
    const entries = data.experience.map(exp => {
      const dates = `${formatMonth(exp.startDate)} - ${exp.current ? 'Present' : formatMonth(exp.endDate)}`;
      const bullets = exp.bullets.filter(b => b.trim()).map(b => `<li>${b}</li>`).join("");
      const bulletsList = bullets ? `<ul class="resume-bullets">${bullets}</ul>` : "";
      
      return `
        <div class="resume-entry">
          <div class="resume-entry-header">
            <span class="resume-entry-title">${exp.company}</span>
            <span class="resume-entry-date">${dates}</span>
          </div>
          <div class="resume-entry-subtitle">${exp.role}${exp.location ? ` | ${exp.location}` : ""}</div>
          ${bulletsList}
        </div>
      `;
    }).join("");

    experienceHtml = `
      <div class="resume-section">
        <h4 class="resume-section-title">Experience</h4>
        ${entries}
      </div>
    `;
  }

  // 5. Projects
  let projectsHtml = "";
  if (data.projects.length > 0) {
    const entries = data.projects.map(proj => {
      const dates = proj.startDate ? `${formatMonth(proj.startDate)}${proj.endDate ? ` - ${formatMonth(proj.endDate)}` : ""}` : "";
      const tech = proj.techStack.length > 0 ? `<div class="resume-project-tech"><strong>Technologies:</strong> ${proj.techStack.join(", ")}</div>` : "";
      
      const linkParts = [];
      if (proj.githubUrl) linkParts.push(`<a href="https://${proj.githubUrl.replace(/https?:\/\//, "")}" target="_blank">GitHub</a>`);
      if (proj.liveUrl) linkParts.push(`<a href="https://${proj.liveUrl.replace(/https?:\/\//, "")}" target="_blank">Live Demo</a>`);
      const links = linkParts.length > 0 ? `<div class="resume-project-links">${linkParts.join(" ")}</div>` : "";

      return `
        <div class="resume-entry">
          <div class="resume-entry-header">
            <span class="resume-entry-title">${proj.name}</span>
            <span class="resume-entry-date">${dates}</span>
          </div>
          ${tech}
          ${links}
          <div class="resume-entry-details">${proj.description}</div>
        </div>
      `;
    }).join("");

    projectsHtml = `
      <div class="resume-section">
        <h4 class="resume-section-title">Projects</h4>
        ${entries}
      </div>
    `;
  }

  // 6. Skills
  let skillsHtml = "";
  const skillGroups = data.skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill.name);
    return acc;
  }, {} as Record<SkillCategory, string[]>);

  if (Object.keys(skillGroups).length > 0) {
    const items = Object.entries(skillGroups).map(([cat, skills]) => {
      return `
        <div class="resume-skill-group">
          <span class="resume-skill-category">${SKILL_CATEGORY_LABELS[cat as SkillCategory]}:</span>
          <span class="resume-skill-items">${skills.join(", ")}</span>
        </div>
      `;
    }).join("");

    skillsHtml = `
      <div class="resume-section">
        <h4 class="resume-section-title">Skills</h4>
        <div class="resume-skills-grid">
          ${items}
        </div>
      </div>
    `;
  }

  return `
    <div class="resume-page">
      ${headerHtml}
      ${summaryHtml}
      ${educationHtml}
      ${experienceHtml}
      ${projectsHtml}
      ${skillsHtml}
    </div>
  `;
}
