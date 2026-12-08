import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, Heart } from "lucide-react";
import { foundationPosts, getPostBySlug } from "../posts";

export function generateStaticParams() {
  return foundationPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: {
      canonical: `/foundation/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${post.title} | RAKVIH Foundation`,
      description: post.excerpt,
      url: `/foundation/blog/${post.slug}`,
      images: [
        {
          url: "/rakvih-foundation.png",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: ["/rakvih-foundation.png"],
    },
  };
}

export default async function FoundationBlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8FAF0] text-[#1C2410] dark:bg-black dark:text-slate-100">
      <section className="bg-[#1C2410] pt-10 pb-12 text-white sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-3xl px-6">
          <Link
            href="/foundation/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFC107] hover:underline"
          >
            <ArrowLeft size={14} /> Back to Transparency Journal
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-white/80">
            <span className="rounded-full bg-[#FFC107]/15 px-3 py-1 font-bold text-[#FFC107]">
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={12} /> {post.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} /> {post.readTime}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold leading-tight sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
            {post.excerpt}
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-6 py-10 sm:py-14">
        <div className="space-y-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-10">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-lg font-bold text-[#1C2410] dark:text-white sm:text-xl">
                {section.heading}
              </h2>
              {section.paragraphs.map((para) => (
                <p
                  key={para}
                  className="text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                >
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-3xl bg-[#798321] p-8 text-center text-white shadow-xl">
          <h3 className="text-xl font-bold sm:text-2xl">
            Ready to Make a Transparent Impact?
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-xs text-white/85 sm:text-sm">
            Choose an exact cause to support in Bengaluru or partner with us for CSR impact reporting.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/foundation/causes"
              className="inline-flex items-center gap-2 rounded-full bg-[#FFC107] px-6 py-3 text-xs font-bold text-[#1C2410] transition hover:scale-105"
            >
              Explore Ways to Give <Heart size={14} />
            </Link>
            <Link
              href="/foundation/csr"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-xs font-bold text-white transition hover:bg-white/20"
            >
              CSR Partnerships <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
