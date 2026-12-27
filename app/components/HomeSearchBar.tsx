"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

const toolRoutes = [
  { name: "Image to PDF", keywords: ["pdf", "convert", "image to pdf"], href: "/images-to-pdf" },
  { name: "Image Resizer", keywords: ["resize", "resizer", "dimensions", "width", "height"], href: "/image-resizer" },
  { name: "Image Compressor", keywords: ["compress", "compressor", "reduce", "size", "kb"], href: "/image-compressor" },
  { name: "Signature Resizer", keywords: ["signature", "sign"], href: "/signature-resizer" },
  { name: "Photo Resizer", keywords: ["photo", "passport", "form"], href: "/photo-resizer" },
  { name: "Image Cropper", keywords: ["crop", "cropper", "cut"], href: "/image-cropper" },
];

export default function HomeSearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) {
      router.push("/tools");
      return;
    }

    const match = toolRoutes.find(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.keywords.some((kw) => kw.includes(q) || q.includes(kw))
    );

    if (match) {
      router.push(match.href);
    } else {
      router.push("/tools");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-7 flex max-w-lg items-center rounded-full border border-slate-200/80 bg-white p-1.5 shadow-lg shadow-blue-100/50 transition focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-100"
    >
      <Search className="ml-3.5 h-5 w-5 shrink-0 text-slate-400" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for tools... (e.g. Image to PDF)"
        aria-label="Search for tools"
        className="w-full bg-transparent px-3 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
      >
        Search
      </button>
    </form>
  );
}
