import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Share2 } from "lucide-react";
import { FaTwitter, FaLinkedin } from "react-icons/fa";
// import { MDXRemote } from "next-mdx-remote/rsc"; // Uncomment when using next-mdx-remote
// import { getArticleBySlug } from "@/data/articles"; // Example data fetcher

// NOTE: This is a starter boilerplate.
// Ensure you have @tailwindcss/typography installed and configured in tailwind.config.ts / postcss
// e.g., require('@tailwindcss/typography')

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // const article = await getArticleBySlug(slug);
  
  // Placeholder data for the boilerplate
  const article = {
    title: "The Future of Web Development with React Server Components",
    excerpt: "Learn how React Server Components are revolutionizing the way we build web applications by shifting the rendering paradigm and improving performance.",
    author: {
      name: "Alex Developer",
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
      role: "Senior Engineer",
    },
    publishedAt: "May 10, 2026",
    readTime: "8 min read",
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    tags: ["React", "Next.js", "Web Dev"],
    content: "Content goes here. In reality, you would render this using <MDXRemote source={article.content} />."
  };

  return (
    <article className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      {/* Hero Section */}
      <header className="relative w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 pt-32 pb-16">
        <div className="container-page max-w-4xl mx-auto px-6">
          <Link href="/articles" className="inline-flex items-center text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors mb-8 group">
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Articles
          </Link>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {article.tags.map(tag => (
              <span key={tag} className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 dark:text-indigo-400 dark:bg-indigo-950/50 rounded-full">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.1] mb-6">
            {article.title}
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed font-light">
            {article.excerpt}
          </p>

          <div className="flex items-center justify-between flex-wrap gap-6 border-t border-slate-200 dark:border-slate-800 pt-8">
            <div className="flex items-center gap-4">
              {/* Using standard img for external placeholder to avoid Next.js domain config errors in boilerplate */}
              <img 
                src={article.author.avatar} 
                alt={article.author.name} 
                width={56} 
                height={56} 
                className="rounded-full ring-4 ring-white dark:ring-slate-900 shadow-lg object-cover"
              />
              <div>
                <p className="text-base font-bold text-slate-900 dark:text-white">
                  {article.author.name}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {article.author.role}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm font-medium text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {article.publishedAt}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {article.readTime}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Cover Image */}
      <div className="container-page max-w-5xl mx-auto px-6 -mt-10 relative z-10 mb-16">
        <div className="w-full aspect-video md:aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl relative bg-slate-200 dark:bg-slate-800">
          <img 
            src={article.coverImage} 
            alt="Article cover" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container-page max-w-4xl mx-auto px-6 flex flex-col lg:flex-row gap-12 relative">
        
        {/* Article Body */}
        <main className="flex-1 w-full max-w-none prose prose-lg prose-slate dark:prose-invert prose-headings:font-bold prose-headings:tracking-tight prose-a:text-indigo-600 dark:prose-a:text-indigo-400 hover:prose-a:text-indigo-500 prose-img:rounded-xl prose-img:shadow-lg prose-pre:bg-slate-900 prose-pre:shadow-xl">
          <div className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800">
            <p className="lead text-xl text-slate-600 dark:text-slate-400 mb-8">
              Welcome to the placeholder content for this boilerplate. In a real implementation, you would replace this section with your MDX renderer.
            </p>
            
            <pre className="not-prose bg-slate-950 text-slate-50 p-6 rounded-xl overflow-x-auto my-8 border border-slate-800">
              <code>{`// Replace the hardcoded content below with:
<MDXRemote source={article.content} components={components} />`}</code>
            </pre>
            
            <h2>Why Use MDX?</h2>
            <p>
              MDX allows you to seamlessly integrate <strong>JSX components</strong> within your Markdown content. This means you can create interactive articles with charts, embedded code playgrounds, and custom UI elements without leaving your familiar authoring environment.
            </p>
            
            <blockquote className="border-l-4 border-indigo-500 pl-6 italic my-8 text-slate-700 dark:text-slate-300">
              "The boundary between content and application is blurring. MDX is the bridge that brings them together seamlessly."
            </blockquote>
            
            <h3>Implementation Details</h3>
            <p>
              By leveraging the <code>next-mdx-remote</code> package along with Tailwind Typography (<code>@tailwindcss/typography</code>), you get beautifully formatted prose out of the box, with deep dark mode support via the <code>dark:prose-invert</code> utility. Ensure you have the typography plugin installed and added to your Tailwind config.
            </p>
          </div>
        </main>

        {/* Sidebar Actions / TOC */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-32 space-y-8">
            <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">Share this article</h3>
              <div className="flex gap-4">
                <button aria-label="Share on Twitter" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-indigo-100 hover:text-indigo-600 dark:hover:bg-indigo-900/50 dark:hover:text-indigo-400 transition-colors">
                  <FaTwitter className="w-4 h-4" />
                </button>
                <button aria-label="Share on LinkedIn" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-indigo-100 hover:text-indigo-600 dark:hover:bg-indigo-900/50 dark:hover:text-indigo-400 transition-colors">
                  <FaLinkedin className="w-4 h-4" />
                </button>
                <button aria-label="Copy link" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-indigo-100 hover:text-indigo-600 dark:hover:bg-indigo-900/50 dark:hover:text-indigo-400 transition-colors">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">On this page</h3>
              <nav aria-label="Table of contents">
                <ul className="space-y-3 text-sm">
                  <li><a href="#" className="text-indigo-600 dark:text-indigo-400 font-medium">Introduction</a></li>
                  <li><a href="#" className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">Why Use MDX?</a></li>
                  <li><a href="#" className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">Implementation Details</a></li>
                </ul>
              </nav>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
