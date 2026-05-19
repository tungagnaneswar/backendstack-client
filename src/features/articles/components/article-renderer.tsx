import Image from "next/image";
import type { ArticleSection } from "@/features/articles/types";
import { slugifyHeading } from "@/features/articles/utils/slugify";

const CALLOUT_STYLES: Record<
    "tip" | "note" | "warning",
    { container: string; bar: string; label: string; labelColor: string }
> = {
    tip: {
        container: "border-emerald-200 bg-emerald-50",
        bar: "bg-emerald-400",
        label: "Tip",
        labelColor: "text-emerald-700",
    },
    note: {
        container: "border-indigo-200 bg-indigo-50",
        bar: "bg-indigo-400",
        label: "Note",
        labelColor: "text-indigo-700",
    },
    warning: {
        container: "border-amber-200 bg-amber-50",
        bar: "bg-amber-400",
        label: "Watch out",
        labelColor: "text-amber-700",
    },
};

export function ArticleRenderer({ sections }: { sections: ArticleSection[] }) {
    return (
        <div
            className={[
                "prose prose-slate max-w-none",
                // Headings
                "prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-slate-900",
                "prose-h2:text-xl prose-h2:mt-10 prose-h2:mb-4",
                // Body text
                "prose-p:text-[15.5px] prose-p:leading-[1.85] prose-p:text-slate-600 prose-p:my-4",
                // Lists
                "prose-li:text-[15px] prose-li:leading-[1.8] prose-li:text-slate-600",
                "prose-ul:my-5 prose-ol:my-5",
                // Blockquote
                "prose-blockquote:border-l-4 prose-blockquote:border-indigo-300 prose-blockquote:bg-indigo-50/60 prose-blockquote:rounded-r-xl prose-blockquote:px-6 prose-blockquote:py-4 prose-blockquote:not-italic prose-blockquote:text-slate-700 prose-blockquote:font-normal",
                // Figcaption
                "prose-figcaption:text-[13px] prose-figcaption:text-slate-500 prose-figcaption:mt-2",
            ].join(" ")}
        >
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
                                    {section.author && <span className="font-semibold text-slate-700">{section.author}</span>}
                                    {section.role && (
                                        <span className="ml-2 text-slate-500">{section.role}</span>
                                    )}
                                </figcaption>
                            )}
                        </figure>
                    );
                }

                if (section.type === "image") {
                    return (
                        <figure key={`image-${index}`} className="my-10 not-prose">
                            <div className="relative w-full h-[400px] sm:h-[500px] rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                                <Image
                                    src={section.url}
                                    alt={section.alt}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            {section.caption && (
                                <figcaption className="mt-3 text-center text-[13px] text-slate-500 font-medium">
                                    {section.caption}
                                </figcaption>
                            )}
                        </figure>
                    );
                }

                const styles = CALLOUT_STYLES[section.tone];

                return (
                    <div key={`callout-${index}`} className="not-prose my-7">
                        <div className={`rounded-2xl border overflow-hidden ${styles.container}`}>
                            <div className={`h-1 w-full ${styles.bar}`} />
                            <div className="px-6 py-5">
                                <p className={`text-[10px] font-bold uppercase tracking-widest mb-2 ${styles.labelColor}`}>
                                    {styles.label}
                                </p>
                                <h3 className="text-[15px] font-bold text-slate-900 mb-2 leading-snug">{section.title}</h3>
                                <p className="text-[14px] text-slate-700 leading-[1.75]">{section.body}</p>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
