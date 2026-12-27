
"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { blogs } from "@/lib/blogs";
import { Search, Clock, Calendar, ArrowRight } from "lucide-react";

export default function BlogPage() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const categories = [
        "All",
        ...Array.from(new Set(blogs.map((blog) => blog.category))),
    ];

    const filteredBlogs = useMemo(() => {
        return blogs.filter((blog) => {
            const matchesSearch =
                blog.title.toLowerCase().includes(search.toLowerCase()) ||
                blog.description.toLowerCase().includes(search.toLowerCase());

            const matchesCategory =
                category === "All" || blog.category === category;

            return matchesSearch && matchesCategory;
        });
    }, [search, category]);

    return (
        <main className="min-h-screen bg-gray-50">
            {/* Hero */}
            <section className="bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-20 text-center text-white">
                <div className="mx-auto max-w-3xl">
                    <span className="mb-4 inline-block rounded-full bg-white/20 px-4 py-2 text-sm">
                        Our Blog
                    </span>

                    <h1 className="mb-5 text-4xl font-bold md:text-5xl">
                        Tips, Guides & Insights
                    </h1>

                    <p className="text-lg text-blue-100">
                        Explore helpful guides about image resizing,
                        compression, signatures, and image optimization.
                    </p>
                </div>
            </section>

            {/* Blogs */}
            <section className="mx-auto max-w-7xl px-4 py-14">

                {/* Search */}
                <div className="mx-auto mb-8 max-w-xl">
                    <div className="flex items-center gap-3 rounded-xl border bg-white px-4 py-3 shadow-sm">
                        <Search className="text-gray-400" size={20} />

                        <input
                            type="search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search articles..."
                            className="w-full bg-transparent text-gray-800 outline-none"
                        />
                    </div>
                </div>

                {/* Categories */}
                <div className="mb-10 flex flex-wrap justify-center gap-3">
                    {categories.map((item) => (
                        <button
                            key={item}
                            onClick={() => setCategory(item)}
                            className={`rounded-full px-5 py-2 text-sm font-medium transition ${category === item
                                    ? "bg-blue-600 text-white"
                                    : "border bg-white text-gray-700 hover:border-blue-500"
                                }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {/* Blog Grid */}
                {filteredBlogs.length > 0 ? (
                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredBlogs.map((blog) => (
                            <article
                                key={blog.id}
                                className="group overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <Link href={`/blog/${blog.slug}`}>
                                    <div className="relative h-56 overflow-hidden">
                                        <Image
                                            src={blog.image}
                                            alt={blog.title}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            className="object-cover transition duration-500 group-hover:scale-105"
                                        />
                                    </div>

                                    <div className="p-6">
                                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                                            {blog.category}
                                        </span>

                                        <h2 className="mt-4 text-xl font-bold text-gray-900 group-hover:text-blue-600">
                                            {blog.title}
                                        </h2>

                                        <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-600">
                                            {blog.description}
                                        </p>

                                        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-gray-500">
                                            <span className="flex items-center gap-1">
                                                <Calendar size={14} />
                                                {blog.date}
                                            </span>

                                            <span className="flex items-center gap-1">
                                                <Clock size={14} />
                                                {blog.readTime}
                                            </span>
                                        </div>

                                        <div className="mt-5 flex items-center gap-2 font-semibold text-blue-600">
                                            Read More
                                            <ArrowRight size={16} />
                                        </div>
                                    </div>
                                </Link>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="py-20 text-center">
                        <h2 className="text-xl font-semibold text-gray-800">
                            No articles found
                        </h2>
                        <p className="mt-2 text-gray-500">
                            Try searching with another keyword.
                        </p>
                    </div>
                )}
            </section>
        </main>
    );
}
