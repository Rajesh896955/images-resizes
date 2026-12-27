
import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { blogs, getBlogBySlug } from "@/lib/blogs";
import { Calendar, Clock, ArrowLeft } from "lucide-react";

interface BlogDetailsProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return blogs.map((blog) => ({
        slug: blog.slug,
    }));
}

export async function generateMetadata({
    params,
}: BlogDetailsProps): Promise<Metadata> {
    const { slug } = await params;
    const blog = getBlogBySlug(slug);

    if (!blog) {
        return {
            title: "Blog Not Found",
        };
    }

    return {
        title: `${blog.title} | Image Resizer Blog`,
        description: blog.description,
        keywords: blog.keywords,
        alternates: {
            canonical: `/blog/${blog.slug}`,
        },
        openGraph: {
            title: blog.title,
            description: blog.description,
            type: "article",
            images: [blog.image],
        },
    };
}

export default function BlogDetailsPage({
    params,
}: BlogDetailsProps) {
    return (
        <Suspense
            fallback={
                <main className="min-h-screen bg-gray-50">
                    <section className="bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-16 text-white">
                        <div className="mx-auto max-w-4xl animate-pulse space-y-4">
                            <div className="h-4 w-24 rounded bg-white/20" />
                            <div className="h-8 w-32 rounded-full bg-white/20" />
                            <div className="h-12 w-3/4 rounded bg-white/20" />
                            <div className="h-6 w-2/3 rounded bg-white/20" />
                        </div>
                    </section>
                </main>
            }
        >
            <BlogDetailsContent params={params} />
        </Suspense>
    );
}

async function BlogDetailsContent({
    params,
}: BlogDetailsProps) {
    const { slug } = await params;
    const blog = getBlogBySlug(slug);

    if (!blog) {
        notFound();
    }

    const relatedBlogs = blogs
        .filter(
            (item) =>
                item.slug !== blog.slug &&
                item.category === blog.category
        )
        .slice(0, 3);

    return (
        <main className="min-h-screen bg-gray-50">

            {/* Header */}
            <section className="bg-gradient-to-r from-blue-600 to-indigo-700 px-4 pt-6 pb-12 text-white">
                <div className="mb-4">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-sm text-blue-100 hover:text-white"
                    >
                        <ArrowLeft size={17} />
                        Back to Blog
                    </Link>
                </div>

                <div className="mx-auto max-w-4xl">
                    <h1 className="mb-5 text-3xl font-bold leading-tight md:text-5xl">
                        {blog.title}
                    </h1>

                    <p className="text-lg leading-8 text-blue-100">
                        {blog.description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-5 text-sm text-blue-100">
                        <span className="flex items-center gap-2">
                            <Calendar size={16} />
                            {blog.date}
                        </span>

                        <span className="flex items-center gap-2">
                            <Clock size={16} />
                            {blog.readTime}
                        </span>

                        <span>By {blog.author}</span>
                    </div>
                </div>
            </section>

            {/* Article */}
            <section className="mx-auto max-w-4xl px-4 py-12">
                <article className="overflow-hidden rounded-2xl border bg-white shadow-sm">

                    <div className="relative h-64 w-full md:h-[450px]">
                        <Image
                            src={blog.image}
                            alt={blog.title}
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 896px"
                            className="object-cover"
                        />
                    </div>

                    <div className="p-6 md:p-10">
                        <div className="mb-8 border-b pb-6">
                            <p className="text-lg leading-8 text-gray-600">
                                {blog.description}
                            </p>
                        </div>

                        <div className="space-y-7">
                            {blog.content.map((paragraph, index) => (
                                <section key={index}>
                                    <p className="text-base leading-8 text-gray-700">
                                        {paragraph}
                                    </p>
                                </section>
                            ))}
                        </div>

                        {/* Keywords */}
                        <div className="mt-10 border-t pt-7">
                            <h3 className="mb-4 font-bold text-gray-900">
                                Related Keywords
                            </h3>

                            <div className="flex flex-wrap gap-2">
                                {blog.keywords.map((keyword) => (
                                    <span
                                        key={keyword}
                                        className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-600"
                                    >
                                        {keyword}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="mt-8">
                            <Link
                                href="/blog"
                                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                            >
                                <ArrowLeft size={17} />
                                Back to All Articles
                            </Link>
                        </div>
                    </div>
                </article>

                {/* Related Blogs */}
                {relatedBlogs.length > 0 && (
                    <section className="mt-14">
                        <h2 className="mb-7 text-2xl font-bold text-gray-900">
                            Related Articles
                        </h2>

                        <div className="grid gap-6 sm:grid-cols-2">
                            {relatedBlogs.map((item) => (
                                <Link
                                    key={item.id}
                                    href={`/blog/${item.slug}`}
                                    className="overflow-hidden rounded-xl border bg-white transition hover:shadow-md"
                                >
                                    <div className="relative h-48">
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            sizes="(max-width: 640px) 100vw, 50vw"
                                            className="object-cover"
                                        />
                                    </div>

                                    <div className="p-5">
                                        <span className="text-xs font-semibold text-blue-600">
                                            {item.category}
                                        </span>

                                        <h3 className="mt-2 font-bold text-gray-900">
                                            {item.title}
                                        </h3>

                                        <p className="mt-2 text-sm text-gray-600">
                                            {item.description}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </section>
        </main>
    );
}
