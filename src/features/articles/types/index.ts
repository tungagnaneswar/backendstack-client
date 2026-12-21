export type ArticleHighlight = {
    label: string;
    value: string;
};

export type ArticlePrompt = {
    title: string;
    prompt: string;
};

export type ArticleTier = {
    name: string;
    bestFor: string;
    notes: string;
};

export type ArticleSection =
    | {
        type: "paragraphs";
        heading?: string;
        body: string[];
    }
    | {
        type: "bullets";
        heading: string;
        items: string[];
    }
    | {
        type: "steps";
        heading: string;
        items: string[];
    }
    | {
        type: "quote";
        quote: string;
        author?: string;
        role?: string;
    }
    | {
        type: "callout";
        tone: "tip" | "note" | "warning";
        title: string;
        body: string;
    }
    | {
        type: "image";
        url: string;
        alt: string;
        caption?: string;
    };

export type Article = {
    kind?: "incident" | null;
    lesson?: string;
    slug: string;
    title: string;
    excerpt: string;
    author: {
        name: string;
        role: string;
        avatar?: string;
    };
    publishedAt: string;
    readTime: string;
    tags: string[];
    coverImage?: string;
    coverTheme: string;
    highlights: ArticleHighlight[];
    summary: string;
    bestFor: string[];
    watchFor: string[];
    quickPrompts: ArticlePrompt[];
    pricingOverview: string;
    modelTiers: ArticleTier[];
    updateCadence: string;
    sections: ArticleSection[];
};

export type ArticleSummary = Pick<Article, "kind" | "slug" | "title" | "excerpt" | "tags" | "coverImage" | "coverTheme" | "highlights" | "readTime">;
