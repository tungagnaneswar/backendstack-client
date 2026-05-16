import type { ArticleSection } from "@/features/articles/types";
import { slugifyHeading } from "@/features/articles/utils/slugify";

const CALLOUT_STYLES: Record<
    "tip" | "note" | "warning",
    { container: string; label: string }
> = {
    tip: {
        container: "border-emerald-200 bg-emerald-50 text-emerald-900",
        label: "Tip",
    },
    note: {
        container: "border-indigo-200 bg-indigo-50 text-indigo-900",
        label: "Note",
    },
    warning: {
        container: "border-amber-200 bg-amber-50 text-amber-900",
        label: "Watch",
    },
};

export function ArticleRenderer({ sections }: { sections: ArticleSection[] }) {
    return (
        <div className="prose prose-lg max-w-none prose-headings:tracking-tight prose-headings:text-slate-900 prose-p:text-slate-600 prose-li:text-slate-600">
            {sections.map((section, index) => {
                if (section.type === "paragraphs") {
                    const headingId = section.heading ? slugifyHeading(section.heading) : undefined;
                    return (
                        <section key={`${section.heading ?? "section"}-${index}`}>
                            {section.heading && <h2 id={headingId}>{section.heading}</h2>}
                            {section.body.map((paragraph, paragraphIndex) => (
                                <p key={paragraphIndex}>{paragraph}</p>
                            ))}
                        </section>
                    );
                }

                if (section.type === "bullets") {
                    const headingId = slugifyHeading(section.heading);
                    return (
                        <section key={`${section.heading}-${index}`}>
                            <h2 id={headingId}>{section.heading}</h2>
                            <ul>
                                {section.items.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </section>
                    );
                }

                if (section.type === "steps") {
                    const headingId = slugifyHeading(section.heading);
                    return (
                        <section key={`${section.heading}-${index}`}>
                            <h2 id={headingId}>{section.heading}</h2>
                            <ol>
                                {section.items.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ol>
                        </section>
                    );
                }

                if (section.type === "quote") {
                    return (
                        <figure key={`quote-${index}`}>
                            <blockquote>
                                <p>{section.quote}</p>
                            </blockquote>
                            {(section.author || section.role) && (
                                <figcaption>
                                    {section.author && <span>{section.author}</span>}
                                    {section.role && (
                                        <span className="ml-2 text-slate-500">{section.role}</span>
                                    )}
                                </figcaption>
                            )}
                        </figure>
                    );
                }

                const styles = CALLOUT_STYLES[section.tone];

                return (
                    <div key={`callout-${index}`} className="not-prose">
                        <div className={`rounded-2xl border p-5 ${styles.container}`}>
                            <p className="text-xs font-semibold uppercase tracking-wider mb-2">
                                {styles.label}
                            </p>
                            <h3 className="text-base font-bold mb-2">{section.title}</h3>
                            <p className="text-sm leading-relaxed">{section.body}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
