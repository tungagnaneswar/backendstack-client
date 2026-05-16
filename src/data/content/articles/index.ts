import type { Article } from "@/features/articles/types";

const author = {
    name: "Gnanadhan Editorial",
    role: "AI Research Team",
};

export const articles: Article[] = [
    {
        slug: "claude-ai",
        title: "Claude AI: the thinking partner built for serious writing",
        excerpt:
            "When the stakes are high and the document is long, Claude delivers structured reasoning, careful tone, and writing that reads like it came from your best collaborator.",
        author,
        publishedAt: "May 16, 2026",
        readTime: "9 min read",
        tags: ["Reasoning", "Writing", "Safety"],
        coverTheme: "from-amber-100 via-orange-50 to-white",
        highlights: [
            { label: "Best at", value: "Long-form synthesis" },
            { label: "Tone", value: "Calm and precise" },
            { label: "Ideal for", value: "Docs, memos & strategy" },
        ],
        summary:
            "Claude is Anthropic's safety-focused AI built for high-stakes writing. It handles large, complex inputs — reports, policies, specs — and returns structured, nuanced output that saves hours of editing.",
        bestFor: [
            "Turning dense research into clear, structured summaries",
            "Drafting policy documents with careful, balanced tone",
            "Editing rough drafts into polished, executive-ready narratives",
        ],
        watchFor: [
            "Request numbered steps explicitly — Claude defaults to prose",
            "Provide source material when factual accuracy is non-negotiable",
        ],
        quickPrompts: [
            {
                title: "Executive brief",
                prompt:
                    "Summarize this report for a VP in 6 bullet points. Highlight the top risks, key decisions needed, and immediate next actions.",
            },
            {
                title: "Rewrite for clarity",
                prompt:
                    "Rewrite this paragraph so it is direct, confident, and under 120 words. Preserve the original meaning — just remove the noise.",
            },
            {
                title: "Decision memo",
                prompt:
                    "Draft a one-page decision memo covering: background context, three options with tradeoffs, and a clear recommendation with rationale.",
            },
        ],
        pricingOverview:
            "Claude offers a free tier for occasional use and a Pro plan for daily knowledge work with higher limits and access to its most capable reasoning models. Team and Enterprise plans add centralized billing, admin controls, and enterprise-grade compliance features.",
        modelTiers: [
            {
                name: "Free",
                bestFor: "Occasional writing tasks and quick drafts",
                notes: "Daily message limits apply; access to base models only.",
            },
            {
                name: "Pro",
                bestFor: "Daily knowledge work and long-form writing",
                notes: "Significantly higher limits with access to Claude's strongest reasoning models.",
            },
            {
                name: "Team / Enterprise",
                bestFor: "Organizations running shared AI workflows",
                notes: "Central billing, SSO, admin dashboards, and compliance support.",
            },
        ],
        updateCadence:
            "Claude improves in meaningful capability jumps rather than incremental weekly patches. Anthropic prioritizes safety validation before releases, so updates are less frequent but more substantial.",
        sections: [
            {
                type: "paragraphs",
                heading: "What working with Claude actually feels like",
                body: [
                    "Claude is the assistant you open when the writing session actually matters. It reads long inputs without losing the thread, responds with structured reasoning, and keeps its tone measured — even when your prompt is messy.",
                    "For anyone who works with documents, strategy decks, or policy drafts, Claude removes the cognitive load of organizing scattered ideas into a coherent, professional narrative.",
                ],
            },
            {
                type: "bullets",
                heading: "Where Claude clearly pulls ahead",
                items: [
                    "Maintains context across very long documents and multi-part instructions without degrading.",
                    "Produces outlines that feel considered and purposeful — not just a generic list of headers.",
                    "Holds a professional tone throughout without sounding robotic or losing warmth.",
                ],
            },
            {
                type: "bullets",
                heading: "Tasks where Claude is the right call",
                items: [
                    "Strategy documents, internal memos, and policy drafts that need careful framing.",
                    "Synthesizing interview notes or meeting transcripts into clear action plans.",
                    "Transforming bullet-point notes into a polished executive update.",
                ],
            },
            {
                type: "callout",
                tone: "note",
                title: "The workflow that gets the best results",
                body:
                    "Feed Claude the raw material first, ask for a structured outline, review it, then request the final draft with a specified audience and tone. Two-pass prompting consistently produces stronger output.",
            },
            {
                type: "steps",
                heading: "A reliable Claude workflow",
                items: [
                    "Paste the full context and ask for an outline with clear headings and subpoints.",
                    "Review the outline — adjust emphasis, reorder sections, or flag gaps.",
                    "Request the final draft with a specific audience, tone, and length target.",
                ],
            },
            {
                type: "quote",
                quote:
                    "Claude is the AI I reach for when the writing needs to feel human and precise — not just technically correct.",
                author: "Product Lead",
                role: "B2B SaaS",
            },
            {
                type: "bullets",
                heading: "Honest limitations to plan around",
                items: [
                    "Claude can be conservative — ask for direct recommendations explicitly if you want a clear opinion.",
                    "For data-heavy analysis, always verify outputs against your source data.",
                ],
            },
        ],
    },
    {
        slug: "gemini-ai",
        title: "Google Gemini: multimodal AI that lives where your work does",
        excerpt:
            "Gemini understands text, tables, images, and slides — and it connects directly to Google Workspace, making it the fastest way to go from raw data to finished output.",
        author,
        publishedAt: "May 16, 2026",
        readTime: "8 min read",
        tags: ["Multimodal", "Productivity", "Workspace"],
        coverTheme: "from-sky-100 via-blue-50 to-white",
        highlights: [
            { label: "Best at", value: "Multimodal insight" },
            { label: "Tone", value: "Direct and efficient" },
            { label: "Ideal for", value: "Docs, Sheets & Slides" },
        ],
        summary:
            "Gemini is Google's multimodal AI, built to work natively inside Google Workspace. If your work spans Docs, Sheets, and Slides, Gemini cuts the time between raw information and polished output dramatically.",
        bestFor: [
            "Turning spreadsheet data and documents into clear decisions",
            "Building slide decks with structured titles and speaker notes",
            "Combining text, charts, and tables into a single coherent output",
        ],
        watchFor: [
            "Specify your output format upfront — Gemini responds well to explicit structure requests",
            "Ask it to surface its assumptions when input data is incomplete",
        ],
        quickPrompts: [
            {
                title: "Slide outline",
                prompt:
                    "Create a 10-slide outline for this product update. Include a title, three key points, and speaker notes for each slide.",
            },
            {
                title: "Sheet insights",
                prompt:
                    "Analyze this dataset and summarize the top 3 trends, what's driving them, and one recommended action for each.",
            },
            {
                title: "Meeting recap",
                prompt:
                    "Convert these meeting notes into a structured recap: decisions made, open questions, action items with owners and due dates.",
            },
        ],
        pricingOverview:
            "Gemini is available free with usage limits and as Gemini Advanced for power users. Google Workspace Business and Enterprise plans bundle Gemini directly into Docs, Sheets, and Slides with team-wide access and admin controls.",
        modelTiers: [
            {
                name: "Free",
                bestFor: "Light summaries and everyday questions",
                notes: "Limited to base models with lower daily usage.",
            },
            {
                name: "Gemini Advanced",
                bestFor: "Power users across Docs, Sheets, and Slides",
                notes: "Access to Gemini Ultra with larger context and stronger reasoning.",
            },
            {
                name: "Workspace Business / Enterprise",
                bestFor: "Teams fully embedded in Google Workspace",
                notes: "Admin controls, security compliance, and collaborative AI features across the suite.",
            },
        ],
        updateCadence:
            "Gemini evolves alongside Google Workspace releases. New features typically ship alongside productivity updates, making the tool progressively more embedded in your day-to-day workflow.",
        sections: [
            {
                type: "paragraphs",
                heading: "Why Gemini feels different from other AI tools",
                body: [
                    "Most AI tools work alongside your workflow. Gemini works inside it. Built natively into Google Workspace, it reads your Docs, parses your Sheets, and helps build your Slides — without requiring you to copy and paste anything.",
                    "Its multimodal capability means you can hand it a mix of text, a chart, and a table in the same prompt, and it will synthesize all three into a single coherent output.",
                ],
            },
            {
                type: "bullets",
                heading: "Strengths that make it stand out",
                items: [
                    "Natively handles mixed inputs — text, images, tables, and charts in one prompt.",
                    "Converts raw data into presentation-ready insights faster than any manual workflow.",
                    "Excels at generating structured outputs: slide outlines, recap emails, data summaries.",
                ],
            },
            {
                type: "callout",
                tone: "tip",
                title: "Always specify your format",
                body:
                    "Gemini performs significantly better when you tell it exactly what you need: a table, a bullet list, slide titles with notes, or a numbered summary. Format specificity is the single biggest lever for output quality.",
            },
            {
                type: "steps",
                heading: "A fast, repeatable Gemini workflow",
                items: [
                    "Name your source material (a doc, a sheet, a deck) and state the exact outcome you need.",
                    "Specify the output format — table, outline, slide structure, or bullet list.",
                    "Refine with a follow-up: adjust tone, target audience, or ask for the top three takeaways.",
                ],
            },
            {
                type: "quote",
                quote:
                    "Gemini is the first AI that actually saves me time in Google Workspace — not just one more tab to manage.",
                author: "Operations Manager",
                role: "Retail Analytics",
            },
            {
                type: "bullets",
                heading: "Honest limitations to plan around",
                items: [
                    "Complex multi-step reasoning benefits from step-by-step prompting rather than one large ask.",
                    "Always validate AI-generated analytics before making business decisions on them.",
                ],
            },
        ],
    },
    {
        slug: "chatgpt",
        title: "ChatGPT: the versatile AI that adapts to almost any task",
        excerpt:
            "ChatGPT is the most flexible AI assistant available — equally useful for brainstorming, coding, copywriting, and rapid learning, all within a single conversation.",
        author,
        publishedAt: "May 16, 2026",
        readTime: "10 min read",
        tags: ["Generalist", "Coding", "Ideation"],
        coverTheme: "from-emerald-100 via-teal-50 to-white",
        highlights: [
            { label: "Best at", value: "Versatility" },
            { label: "Tone", value: "Adaptive" },
            { label: "Ideal for", value: "Exploration & coding" },
        ],
        summary:
            "ChatGPT is OpenAI's flagship assistant — and the most widely used AI tool in the world. Its strength is range: it shifts from creative brainstorming to technical debugging to product copywriting without missing a beat.",
        bestFor: [
            "Generating and expanding ideas across any topic or format",
            "Debugging code, explaining errors, and reviewing logic",
            "Rapidly summarizing new topics to get up to speed fast",
        ],
        watchFor: [
            "Be explicit about the depth you need — brief overview vs. detailed breakdown",
            "Always ask for sources or citations when factual accuracy is critical",
        ],
        quickPrompts: [
            {
                title: "Idea expansion",
                prompt:
                    "Generate 10 bold variations of this product idea. Group them by target user type and flag the two with the highest market potential.",
            },
            {
                title: "Debug session",
                prompt:
                    "Explain exactly why this code fails, then propose two different fixes. For each fix, describe the tradeoff between them.",
            },
            {
                title: "Learning plan",
                prompt:
                    "Build a 2-week learning plan for this topic. List daily subjects, one hands-on exercise per day, and resources to go deeper.",
            },
        ],
        pricingOverview:
            "ChatGPT is free with usage limits and available as ChatGPT Plus for daily power users. Team and Enterprise plans unlock admin controls, data privacy guarantees, and higher rate limits for organizational use.",
        modelTiers: [
            {
                name: "Free",
                bestFor: "Casual tasks and light exploration",
                notes: "Access to GPT-4o mini with lower message limits and slower priority.",
            },
            {
                name: "Plus",
                bestFor: "Daily use with the latest and most capable models",
                notes: "Priority access, higher message limits, and early access to new features.",
            },
            {
                name: "Team / Enterprise",
                bestFor: "Teams with shared workflows and security requirements",
                notes: "Admin console, data governance, custom GPTs, and no training on your data.",
            },
        ],
        updateCadence:
            "ChatGPT ships features at the fastest pace of any major AI tool. Expect meaningful model improvements and new capabilities multiple times per quarter.",
        sections: [
            {
                type: "paragraphs",
                heading: "Why ChatGPT remains the most-used AI tool",
                body: [
                    "ChatGPT's real advantage is how effortlessly it pivots. In a single session, you can go from brainstorming product names to reviewing a pull request to drafting a sales email — with no setup required between tasks.",
                    "If you value breadth and speed over a single deep specialization, ChatGPT is still the hardest AI to replace. It gets you 80% of the way there on almost anything, faster than any alternative.",
                ],
            },
            {
                type: "bullets",
                heading: "Strengths that make it the default choice",
                items: [
                    "Adapts instantly to new tasks, tones, and formats within the same conversation.",
                    "Exceptional at idea generation, reframing, and creative pivots.",
                    "Handles code, debugging, and technical explanations with impressive accuracy.",
                ],
            },
            {
                type: "callout",
                tone: "warning",
                title: "How to reduce hallucinations",
                body:
                    "Ask ChatGPT to explicitly list its assumptions and flag anything it is uncertain about before giving a final answer. This single habit dramatically reduces confident-but-wrong responses.",
            },
            {
                type: "steps",
                heading: "A fast, reliable ChatGPT workflow",
                items: [
                    "Define the task clearly and state whether you want a quick overview or deep detail.",
                    "Ask for an outline or plan first — review it before requesting the full response.",
                    "Request a second pass for tone, accuracy, or a shorter version if needed.",
                ],
            },
            {
                type: "quote",
                quote:
                    "When I need to go from zero to a solid starting point in under five minutes, ChatGPT is the only tool I open.",
                author: "Founder",
                role: "Startup Studio",
            },
            {
                type: "bullets",
                heading: "Honest limitations to plan around",
                items: [
                    "ChatGPT can sound confident even when it is wrong — always verify facts from external sources.",
                    "For specialized depth (legal, medical, financial), treat outputs as a starting point, not a final answer.",
                ],
            },
        ],
    },
];

export function getArticles(): Article[] {
    return articles;
}

export function getArticleBySlug(slug: string): Article | undefined {
    return articles.find((article) => article.slug === slug);
}
