/* ═══════ AI Templates — Local Fallback Suggestions ═══════ */

import type { SummaryTone } from "../types/resume";

/* ── Summary Templates by Role ── */
const SUMMARY_TEMPLATES: Record<string, Record<SummaryTone, string>> = {
  "frontend": {
    professional: "Results-driven frontend developer with expertise in building responsive, performant web applications using React, TypeScript, and modern CSS frameworks. Skilled in translating design mockups into pixel-perfect interfaces with a strong focus on accessibility and user experience.",
    enthusiastic: "Passionate frontend developer who thrives on crafting beautiful, interactive web experiences! Experienced with React, Next.js, and TypeScript, I love pushing the boundaries of what's possible in the browser while maintaining clean, maintainable code.",
    technical: "Frontend engineer specializing in React/Next.js architecture, performance optimization, and component-driven development. Proficient in TypeScript, state management patterns (Redux, Zustand), and modern build tools. Experienced with CI/CD pipelines and automated testing strategies.",
  },
  "backend": {
    professional: "Backend developer experienced in designing and implementing scalable server-side applications, RESTful APIs, and microservices architectures. Proficient in Node.js, Python, and cloud services with a strong focus on performance, security, and maintainability.",
    enthusiastic: "Backend developer passionate about building robust, scalable systems that power amazing user experiences! Experienced with Node.js, databases, and cloud infrastructure, I enjoy solving complex architectural challenges and optimizing system performance.",
    technical: "Backend engineer with expertise in distributed systems, API design (REST/GraphQL), and database optimization. Proficient in Node.js, Express, PostgreSQL, and containerization (Docker/Kubernetes). Experienced with event-driven architectures and message queues.",
  },
  "fullstack": {
    professional: "Full-stack developer with comprehensive experience in building end-to-end web applications. Skilled in React, Node.js, and cloud services, with a proven track record of delivering production-ready features that scale efficiently and enhance user engagement.",
    enthusiastic: "Versatile full-stack developer who loves building products from concept to deployment! With expertise in React, Node.js, and modern cloud platforms, I bring ideas to life with clean code, thoughtful architecture, and an eye for great UX.",
    technical: "Full-stack engineer experienced in React/Next.js frontend, Node.js/Express backend, and PostgreSQL/MongoDB databases. Proficient in TypeScript, Docker, CI/CD automation, and cloud deployment (AWS/GCP). Strong understanding of system design and performance optimization.",
  },
  "data": {
    professional: "Data-focused professional skilled in analysis, visualization, and machine learning. Experienced with Python, SQL, and BI tools, with a proven ability to transform complex datasets into actionable business insights and drive data-informed decision-making.",
    enthusiastic: "Data enthusiast passionate about uncovering insights from complex datasets! Skilled in Python, SQL, and machine learning, I love using data to tell compelling stories and drive impactful business decisions.",
    technical: "Data engineer/analyst proficient in Python (Pandas, NumPy, scikit-learn), SQL, and data pipeline orchestration. Experienced with ETL processes, data warehousing (Snowflake/BigQuery), and visualization tools (Tableau, Power BI). Familiar with MLOps workflows.",
  },
  "default": {
    professional: "Motivated and detail-oriented professional with strong technical skills and a passion for continuous learning. Experienced in collaborative environments, delivering high-quality solutions, and adapting quickly to new technologies and challenges.",
    enthusiastic: "Enthusiastic developer eager to apply technical skills and creativity to build impactful solutions! A fast learner with strong problem-solving abilities and a collaborative mindset, ready to contribute to innovative projects.",
    technical: "Software developer with practical experience in modern development workflows, version control, and agile methodologies. Proficient in multiple programming languages and frameworks with a focus on writing clean, testable, and maintainable code.",
  },
};

/* ── Bullet Point Templates ── */
export const BULLET_TEMPLATES = [
  "Developed and deployed {feature} using {technology}, resulting in {metric}% improvement in {area}",
  "Led the implementation of {feature} for {product}, serving {number}+ users daily",
  "Designed and built {component} from scratch, reducing {metric} by {number}%",
  "Collaborated with {team_size}-person team to deliver {project} {timeframe}",
  "Automated {process} workflow using {technology}, saving {number} hours per {period}",
  "Optimized {system} performance, achieving {number}% reduction in {metric}",
  "Implemented {feature} that increased {metric} by {number}% across {scope}",
  "Integrated {third_party} API into {product}, enabling {capability} for {users}",
  "Migrated {system} from {old_tech} to {new_tech}, improving {metric} by {number}%",
  "Built comprehensive test suite achieving {number}% code coverage for {component}",
];

/* ── Action Verbs by Category ── */
export const ACTION_VERBS = {
  technical: [
    "Architected", "Automated", "Built", "Configured", "Debugged", "Deployed",
    "Developed", "Engineered", "Implemented", "Integrated", "Migrated",
    "Optimized", "Programmed", "Refactored", "Resolved", "Scaled",
  ],
  leadership: [
    "Coordinated", "Directed", "Established", "Facilitated", "Led",
    "Managed", "Mentored", "Orchestrated", "Oversaw", "Spearheaded",
  ],
  analytical: [
    "Analyzed", "Assessed", "Audited", "Diagnosed", "Evaluated",
    "Identified", "Investigated", "Measured", "Monitored", "Researched",
  ],
  creative: [
    "Conceptualized", "Created", "Designed", "Developed", "Devised",
    "Founded", "Innovated", "Invented", "Pioneered", "Prototyped",
  ],
  results: [
    "Accelerated", "Achieved", "Boosted", "Delivered", "Enhanced",
    "Exceeded", "Improved", "Increased", "Maximized", "Streamlined",
  ],
};

/* ── Skill Suggestions by Existing Skills ── */
export const RELATED_SKILLS: Record<string, string[]> = {
  "react": ["Next.js", "Redux", "TypeScript", "React Router", "Zustand", "React Query"],
  "next.js": ["React", "TypeScript", "Tailwind CSS", "Prisma", "Vercel"],
  "node.js": ["Express", "MongoDB", "PostgreSQL", "REST APIs", "Docker"],
  "python": ["Django", "FastAPI", "Pandas", "NumPy", "Flask", "TensorFlow"],
  "typescript": ["React", "Node.js", "Next.js", "Angular", "Zod"],
  "java": ["Spring Boot", "Maven", "Hibernate", "JUnit", "Microservices"],
  "docker": ["Kubernetes", "CI/CD", "Linux", "AWS", "Terraform"],
  "aws": ["EC2", "S3", "Lambda", "CloudFormation", "Docker", "DynamoDB"],
  "mongodb": ["Mongoose", "Node.js", "Express", "Redis", "Aggregation"],
  "postgresql": ["SQL", "Prisma", "TypeORM", "Redis", "Database Design"],
  "git": ["GitHub", "CI/CD", "Branching Strategies", "Code Review"],
  "tailwindcss": ["CSS", "Responsive Design", "Figma", "UI/UX", "shadcn/ui"],
  "angular": ["TypeScript", "RxJS", "NgRx", "Jasmine", "Material Design"],
  "vue.js": ["Vuex", "Nuxt.js", "TypeScript", "Pinia", "Composition API"],
  "graphql": ["Apollo", "REST APIs", "Node.js", "TypeScript", "Prisma"],
  "firebase": ["Cloud Functions", "Firestore", "Authentication", "React", "Flutter"],
  "kubernetes": ["Docker", "Helm", "AWS EKS", "CI/CD", "Terraform"],
  "redis": ["Caching", "Node.js", "PostgreSQL", "MongoDB", "Session Management"],
};

/* ── Coursework Suggestions by Field ── */
export const COURSEWORK_SUGGESTIONS: Record<string, string[]> = {
  "computer science": [
    "Data Structures & Algorithms", "Operating Systems", "Computer Networks",
    "Database Management Systems", "Software Engineering", "Object-Oriented Programming",
    "Theory of Computation", "Compiler Design", "Artificial Intelligence",
    "Machine Learning", "Distributed Systems", "Computer Architecture",
  ],
  "information technology": [
    "Web Development", "Database Systems", "Network Security",
    "Cloud Computing", "Software Testing", "IT Project Management",
    "Data Analytics", "Cyber Security", "Mobile App Development",
  ],
  "electronics": [
    "Digital Electronics", "Signal Processing", "Embedded Systems",
    "VLSI Design", "Control Systems", "Microprocessors", "IoT",
    "Communication Systems", "Analog Circuits",
  ],
  "mechanical": [
    "Thermodynamics", "Fluid Mechanics", "Machine Design",
    "Manufacturing Processes", "Heat Transfer", "CAD/CAM",
    "Robotics", "Finite Element Analysis",
  ],
  "data science": [
    "Statistical Learning", "Machine Learning", "Deep Learning",
    "Natural Language Processing", "Big Data Analytics", "Data Visualization",
    "Time Series Analysis", "Probability & Statistics",
  ],
  "default": [
    "Programming Fundamentals", "Mathematics", "Statistics",
    "Technical Writing", "Project Management", "Research Methods",
  ],
};

/* ── Project Description Templates ── */
export const PROJECT_DESCRIPTION_TEMPLATES = [
  "Built a {type} application using {tech_stack} that enables users to {functionality}. Implemented {feature} and achieved {metric}.",
  "Developed a full-stack {type} platform with {tech_stack}, featuring {feature_1}, {feature_2}, and {feature_3}. Deployed on {platform}.",
  "Created a {type} tool that {purpose}, leveraging {tech_stack} for {benefit}. Reduced {metric} by {number}% compared to existing solutions.",
  "Engineered a {type} system using {tech_stack} that processes {volume} of data, implementing {pattern} architecture for scalability and reliability.",
];

/* ── Helper Functions ── */

/**
 * Get summary suggestions based on the user's skills and role
 */
export function getSummaryTemplate(
  skills: string[],
  role: string,
  tone: SummaryTone = "professional"
): string {
  // Detect role category from skills
  const lowerSkills = skills.map(s => s.toLowerCase());
  const lowerRole = role.toLowerCase();

  let category = "default";

  if (
    lowerSkills.some(s => ["react", "angular", "vue.js", "html", "css", "tailwindcss"].includes(s)) ||
    lowerRole.includes("frontend") || lowerRole.includes("front-end") || lowerRole.includes("ui")
  ) {
    category = "frontend";
  } else if (
    lowerSkills.some(s => ["node.js", "express", "django", "spring boot", "fastapi"].includes(s)) ||
    lowerRole.includes("backend") || lowerRole.includes("back-end") || lowerRole.includes("api")
  ) {
    category = "backend";
  } else if (
    lowerRole.includes("full") || lowerRole.includes("software") || lowerRole.includes("developer") ||
    (lowerSkills.some(s => ["react", "angular", "vue.js"].includes(s)) && lowerSkills.some(s => ["node.js", "express", "django"].includes(s)))
  ) {
    category = "fullstack";
  } else if (
    lowerSkills.some(s => ["python", "pandas", "tensorflow", "machine learning", "data"].includes(s)) ||
    lowerRole.includes("data") || lowerRole.includes("ml") || lowerRole.includes("analyst")
  ) {
    category = "data";
  }

  return SUMMARY_TEMPLATES[category]?.[tone] || SUMMARY_TEMPLATES["default"][tone];
}

/**
 * Get related skill suggestions based on existing skills
 */
export function getRelatedSkillSuggestions(existingSkills: string[], maxSuggestions: number = 6): string[] {
  const existingLower = new Set(existingSkills.map(s => s.toLowerCase()));
  const suggestions = new Set<string>();

  for (const skill of existingSkills) {
    const related = RELATED_SKILLS[skill.toLowerCase()];
    if (related) {
      for (const r of related) {
        if (!existingLower.has(r.toLowerCase()) && suggestions.size < maxSuggestions) {
          suggestions.add(r);
        }
      }
    }
  }

  return Array.from(suggestions).slice(0, maxSuggestions);
}

/**
 * Get coursework suggestions based on field of study
 */
export function getCourseworkSuggestions(field: string): string[] {
  const lowerField = field.toLowerCase();

  for (const [key, courses] of Object.entries(COURSEWORK_SUGGESTIONS)) {
    if (lowerField.includes(key) || key.includes(lowerField)) {
      return courses;
    }
  }

  return COURSEWORK_SUGGESTIONS["default"];
}

/**
 * Analyze bullet quality and return a score + feedback
 */
export function analyzeBulletQuality(bullet: string): {
  score: "strong" | "medium" | "weak";
  feedback: string;
} {
  const trimmed = bullet.trim();
  if (!trimmed) return { score: "weak", feedback: "Empty bullet point" };

  const words = trimmed.split(/\s+/);
  const firstWord = words[0].toLowerCase().replace(/[^a-z]/g, "");

  // Check for action verb start
  const allVerbs = Object.values(ACTION_VERBS).flat().map(v => v.toLowerCase());
  const startsWithAction = allVerbs.includes(firstWord);

  // Check for quantification
  const hasNumbers = /\d+/.test(trimmed);
  const hasPercentage = /%/.test(trimmed);
  const hasMetric = hasNumbers || hasPercentage;

  // Check length
  const goodLength = words.length >= 8 && words.length <= 30;

  // Score it
  let points = 0;
  if (startsWithAction) points += 2;
  if (hasMetric) points += 2;
  if (goodLength) points += 1;

  if (points >= 4) {
    return { score: "strong", feedback: "Great bullet point with action verb and metrics!" };
  }
  if (points >= 2) {
    const tips = [];
    if (!startsWithAction) tips.push("start with an action verb");
    if (!hasMetric) tips.push("add metrics or numbers");
    return { score: "medium", feedback: `Good start — try to ${tips.join(" and ")}` };
  }

  const tips = [];
  if (!startsWithAction) tips.push("Start with a strong action verb (e.g., Developed, Implemented)");
  if (!hasMetric) tips.push("Include measurable impact (e.g., improved by 30%)");
  if (!goodLength) tips.push(words.length < 8 ? "Add more detail" : "Keep it concise (under 30 words)");
  return { score: "weak", feedback: tips[0] || "Add more detail with action verbs and metrics" };
}

/** Trending/in-demand skills for badges */
export const TRENDING_SKILLS = new Set([
  "react", "next.js", "typescript", "python", "rust", "go",
  "kubernetes", "docker", "aws", "terraform", "graphql",
  "tailwindcss", "prisma", "openai", "langchain", "vercel",
  "supabase", "redis", "postgresql", "mongodb",
  "machine learning", "ai", "llm", "rag", "vector databases",
  "system design", "microservices", "ci/cd",
]);
