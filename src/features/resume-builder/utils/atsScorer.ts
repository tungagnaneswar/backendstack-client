/* ═══════ ATS Score Calculator (v2 — Prioritized Tips + Enhanced Scoring) ═══════ */
import type { ResumeData, ATSResult, ATSSectionScore, ATSTip, ATSTipPriority, ResumeStep } from "../types/resume";

const ACTION_VERBS = [
  "achieved", "built", "created", "designed", "developed", "engineered",
  "established", "implemented", "improved", "increased", "launched", "led",
  "managed", "optimized", "orchestrated", "reduced", "refactored",
  "resolved", "scaled", "streamlined", "delivered", "deployed", "automated",
  "integrated", "collaborated", "analyzed", "architected", "configured",
  "documented", "maintained", "mentored", "migrated", "monitored",
  "published", "researched", "tested", "transformed", "upgraded",
];

/* ── Helper: create a typed tip ── */
function tip(text: string, priority: ATSTipPriority, step: ResumeStep): ATSTip {
  return { text, priority, step };
}

function scoreContactInfo(data: ResumeData): ATSSectionScore {
  const p = data.personalInfo;
  let score = 0;
  const tips: ATSTip[] = [];

  if (p.firstName && p.lastName) score += 3;
  else tips.push(tip("Add your full name", "critical", "personal"));

  if (p.email) {
    score += 3;
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(p.email)) {
      tips.push(tip("Fix your email format (e.g., name@example.com)", "critical", "personal"));
    }
  } else {
    tips.push(tip("Add your email address", "critical", "personal"));
  }

  if (p.phone) score += 3;
  else tips.push(tip("Add your phone number", "critical", "personal"));

  if (p.location) score += 2;
  else tips.push(tip("Add your location (city, state)", "recommended", "personal"));

  if (p.linkedin) score += 2;
  else tips.push(tip("Add your LinkedIn profile URL", "recommended", "personal"));

  if (p.github || p.portfolio) score += 2;
  else tips.push(tip("Add a GitHub or portfolio link to showcase your work", "nice-to-have", "personal"));

  return { label: "Contact Info", score, maxScore: 15, tips };
}

function scoreSummary(data: ResumeData): ATSSectionScore {
  const summary = data.personalInfo.summary.trim();
  let score = 0;
  const tips: ATSTip[] = [];

  if (!summary) {
    tips.push(tip("Write a professional summary (2-4 sentences)", "critical", "personal"));
    return { label: "Professional Summary", score: 0, maxScore: 15, tips };
  }

  const wordCount = summary.split(/\s+/).length;

  if (wordCount >= 20) score += 5;
  else tips.push(tip("Expand your summary to at least 20 words", "critical", "personal"));

  if (wordCount >= 40) score += 4;
  else if (wordCount >= 20) tips.push(tip("Aim for 40+ words for a strong summary", "recommended", "personal"));

  if (wordCount <= 80) score += 3;
  else tips.push(tip("Keep your summary under 80 words for readability", "nice-to-have", "personal"));

  // Check for action-oriented language
  const lowerSummary = summary.toLowerCase();
  const hasActionWords = ACTION_VERBS.some((v) => lowerSummary.includes(v));
  if (hasActionWords) score += 3;
  else tips.push(tip("Use action verbs in your summary (e.g., developed, built, led)", "recommended", "personal"));

  return { label: "Professional Summary", score, maxScore: 15, tips };
}

function scoreEducation(data: ResumeData): ATSSectionScore {
  let score = 0;
  const tips: ATSTip[] = [];

  if (data.education.length === 0) {
    tips.push(tip("Add at least one education entry", "critical", "education"));
    return { label: "Education", score: 0, maxScore: 15, tips };
  }

  // Has at least one entry
  score += 5;

  const firstEdu = data.education[0];

  if (firstEdu.institution) score += 3;
  else tips.push(tip("Add your institution name", "critical", "education"));

  if (firstEdu.degree && firstEdu.field) score += 3;
  else tips.push(tip("Specify both your degree and field of study", "critical", "education"));

  if (firstEdu.startDate && (firstEdu.endDate || firstEdu.current)) score += 2;
  else tips.push(tip("Add start and end dates for your education", "recommended", "education"));

  if (firstEdu.gpa) score += 1;
  else tips.push(tip("Include your GPA if it's 3.0+ (or 7.0+ on 10-point scale)", "nice-to-have", "education"));

  if (firstEdu.coursework) score += 1;
  else tips.push(tip("Add relevant coursework to strengthen your profile", "nice-to-have", "education"));

  return { label: "Education", score, maxScore: 15, tips };
}

function scoreExperience(data: ResumeData): ATSSectionScore {
  let score = 0;
  const tips: ATSTip[] = [];

  // For freshers, experience can be empty but still get partial credit
  if (data.experience.length === 0) {
    // Check if they have projects instead (fresher-friendly)
    if (data.projects.length >= 2) {
      score += 5;
      tips.push(tip("Consider adding internships or volunteering experience", "nice-to-have", "experience"));
    } else {
      tips.push(tip("Add work experience, internships, or volunteering roles", "recommended", "experience"));
    }
    return { label: "Experience", score, maxScore: 15, tips };
  }

  score += 5;

  for (const exp of data.experience) {
    if (exp.company && exp.role) score += 1;
    if (exp.startDate) score += 0.5;

    // Check bullet points
    if (exp.bullets.length >= 2) {
      score += 1;
      const bulletsText = exp.bullets.join(" ").toLowerCase();
      const usesActionVerbs = ACTION_VERBS.some((v) => bulletsText.includes(v));
      if (usesActionVerbs) score += 1;

      // Check for quantification (numbers, percentages)
      const hasMetrics = exp.bullets.some(b => /\d+/.test(b));
      if (hasMetrics) score += 0.5;
    }
  }

  score = Math.min(score, 15);

  if (data.experience.some((e) => e.bullets.length < 2)) {
    tips.push(tip("Add at least 2 bullet points per experience", "recommended", "experience"));
  }

  const allBullets = data.experience.flatMap((e) => e.bullets).join(" ").toLowerCase();
  if (!ACTION_VERBS.some((v) => allBullets.includes(v))) {
    tips.push(tip("Start bullet points with strong action verbs (e.g., Developed, Implemented)", "critical", "experience"));
  }

  // Check for metrics/quantification
  const hasAnyMetrics = data.experience.some(e =>
    e.bullets.some(b => /\d+/.test(b))
  );
  if (!hasAnyMetrics && data.experience.length > 0) {
    tips.push(tip("Add measurable results to bullets (e.g., 'improved performance by 30%')", "recommended", "experience"));
  }

  return { label: "Experience", score, maxScore: 15, tips };
}

function scoreSkills(data: ResumeData): ATSSectionScore {
  let score = 0;
  const tips: ATSTip[] = [];

  if (data.skills.length === 0) {
    tips.push(tip("Add your technical and soft skills", "critical", "skills"));
    return { label: "Skills", score: 0, maxScore: 15, tips };
  }

  if (data.skills.length >= 3) score += 4;
  else tips.push(tip("Add at least 3 skills", "critical", "skills"));

  if (data.skills.length >= 6) score += 3;
  else if (data.skills.length >= 3) tips.push(tip("Add more skills (aim for 6+)", "recommended", "skills"));

  if (data.skills.length >= 10) score += 2;

  // Category diversity
  const categories = new Set(data.skills.map((s) => s.category));
  if (categories.size >= 3) score += 3;
  else tips.push(tip("Diversify skill categories (languages, frameworks, tools, etc.)", "recommended", "skills"));

  // Has proficiency levels set
  const withProficiency = data.skills.filter((s) => s.proficiency !== "beginner");
  if (withProficiency.length >= 3) score += 3;
  else tips.push(tip("Set proficiency levels for your skills", "nice-to-have", "skills"));

  score = Math.min(score, 15);

  return { label: "Skills", score, maxScore: 15, tips };
}

function scoreProjects(data: ResumeData): ATSSectionScore {
  let score = 0;
  const tips: ATSTip[] = [];

  if (data.projects.length === 0) {
    tips.push(tip("Add at least one project to showcase your work", "critical", "projects"));
    return { label: "Projects", score: 0, maxScore: 15, tips };
  }

  if (data.projects.length >= 1) score += 4;
  if (data.projects.length >= 2) score += 2;
  if (data.projects.length >= 3) score += 1;

  for (const proj of data.projects) {
    if (proj.description && proj.description.split(/\s+/).length >= 15) score += 1;
    if (proj.techStack.length >= 2) score += 1;
    if (proj.githubUrl || proj.liveUrl) score += 1;
  }

  score = Math.min(score, 15);

  if (data.projects.some((p) => !p.description || p.description.split(/\s+/).length < 15)) {
    tips.push(tip("Write detailed project descriptions (15+ words each)", "recommended", "projects"));
  }

  if (data.projects.some((p) => p.techStack.length < 2)) {
    tips.push(tip("Add tech stack tags to each project", "recommended", "projects"));
  }

  if (data.projects.some((p) => !p.githubUrl && !p.liveUrl)) {
    tips.push(tip("Add links (GitHub/live demo) to your projects", "nice-to-have", "projects"));
  }

  return { label: "Projects", score, maxScore: 15, tips };
}

function scoreFormatting(data: ResumeData): ATSSectionScore {
  let score = 0;
  const tips: ATSTip[] = [];

  // Check overall completeness
  const sections = [
    data.personalInfo.firstName,
    data.education.length > 0,
    data.skills.length > 0,
    data.projects.length > 0 || data.experience.length > 0,
  ];

  const filledSections = sections.filter(Boolean).length;
  score += filledSections * 2;

  if (filledSections < 4) {
    tips.push(tip("Complete all resume sections for the best ATS score", "critical", "review"));
  }

  // Consistent date formatting
  const allDates = [
    ...data.education.map((e) => e.startDate),
    ...data.education.map((e) => e.endDate),
    ...data.experience.map((e) => e.startDate),
    ...data.experience.map((e) => e.endDate),
  ].filter(Boolean);

  if (allDates.length > 0) score += 2;

  score = Math.min(score, 10);

  return { label: "Formatting & Completeness", score, maxScore: 10, tips };
}

export function calculateATSScore(data: ResumeData): ATSResult {
  const sections: ATSSectionScore[] = [
    scoreContactInfo(data),
    scoreSummary(data),
    scoreEducation(data),
    scoreExperience(data),
    scoreSkills(data),
    scoreProjects(data),
    scoreFormatting(data),
  ];

  const totalScore = sections.reduce((sum, s) => sum + s.score, 0);
  const allTips = sections.flatMap((s) => s.tips);

  // Sort tips by priority: critical first, then recommended, then nice-to-have
  const priorityOrder: Record<ATSTipPriority, number> = {
    critical: 0,
    recommended: 1,
    "nice-to-have": 2,
  };
  allTips.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  return {
    overall: Math.round(totalScore),
    sections,
    tips: allTips,
  };
}

export function getScoreColor(score: number): string {
  if (score <= 40) return "#ef4444";
  if (score <= 60) return "#f97316";
  if (score <= 75) return "#eab308";
  return "#22c55e";
}

export function getScoreLabel(score: number): string {
  if (score <= 40) return "Needs Work";
  if (score <= 60) return "Fair";
  if (score <= 75) return "Good";
  if (score <= 90) return "Strong";
  return "Excellent";
}

export function getTipPriorityColor(priority: ATSTipPriority): string {
  switch (priority) {
    case "critical": return "#ef4444";
    case "recommended": return "#f59e0b";
    case "nice-to-have": return "#6366f1";
  }
}

export function getTipPriorityLabel(priority: ATSTipPriority): string {
  switch (priority) {
    case "critical": return "Critical";
    case "recommended": return "Recommended";
    case "nice-to-have": return "Nice to Have";
  }
}
