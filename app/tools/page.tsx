import Link from "next/link";
import type { Metadata } from "next";
import {
    Image as ImageIcon,
    FileImage,
    Scan,
    Crop,
    Minimize2,
    FileText,
    Sparkles,
    ArrowRight,
    Zap,
    ShieldCheck,
    MonitorSmartphone,
} from "lucide-react";

export const metadata: Metadata = {
    title: "Free Online Image Tools | Image Resizer",
    description:
        "Explore free online image tools to resize photos, compress images, resize signatures, crop pictures, and convert image formats easily.",
    alternates: {
        canonical: "/tools",
    },
};

const tools = [
    {
        title: "Image Resizer",
        description:
            "Resize images by setting custom width and height according to your requirements.",
        icon: ImageIcon,
        href: "/image-resizer",

        color: "bg-blue-100 text-blue-600",
        popular: true,
    },
    {
        title: "Photo Resizer",
        description:
            "Resize your personal photos for applications, websites, and online forms.",
        icon: FileImage,
        href: "/photo-resizer",

        color: "bg-purple-100 text-purple-600",
        popular: true,
    },
    {
        title: "Image Compressor",
        description:
            "Reduce image file size while maintaining suitable image quality.",
        icon: Minimize2,
        href: "/image-compressor",

        color: "bg-green-100 text-green-600",
        popular: true,
    },
    {
        title: "Signature Resizer",
        description:
            "Adjust digital signature dimensions for online applications and documents.",
        icon: Scan,
        href: "/signature-resizer",

        color: "bg-orange-100 text-orange-600",
        popular: true,
    },
    {
        title: "Image Cropper",
        description:
            "Crop images to your preferred dimensions and remove unwanted areas.",
        icon: Crop,
        href: "/image-cropper",

        color: "bg-pink-100 text-pink-600",
        popular: false,
    },
    {
        title: "Image to PDF",
        description:
            "Convert PNG, JPG, JPEG and other images into a PDF.",
        icon: FileText,
        href: "/images-to-pdf",

        color: "bg-red-100 text-red-600",
        popular: false,
    },
];

const benefits = [
    {
        icon: Zap,
        title: "Fast Processing",
        description:
            "Complete everyday image editing tasks quickly.",
    },
    {
        icon: ShieldCheck,
        title: "Privacy Conscious",
        description:
            "Use browser-based processing wherever supported.",
    },
    {
        icon: MonitorSmartphone,
        title: "Works Everywhere",
        description:
            "Access our tools from mobile, tablet, and desktop devices.",
    },
];

export default function ToolsPage() {
    return (
        <main className="min-h-screen bg-gray-50">

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-600 to-indigo-800 px-4 py-20 text-center text-white">
                <div className="mx-auto max-w-4xl">

                    <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-sm">
                        <Sparkles size={16} />
                        All Image Tools in One Place
                    </span>

                    <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                        Free Online Image Tools
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-blue-100 md:text-lg">
                        Resize, compress, crop, and convert your images
                        with easy-to-use online tools. Choose the tool
                        you need and get started.
                    </p>

                    <Link
                        href="/image-resizer"
                        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
                    >
                        Start Resizing
                        <ArrowRight size={18} />
                    </Link>

                </div>
            </section>

            {/* Tools Grid */}
            <section className="mx-auto max-w-7xl px-4 py-16">

                <div className="mb-10 text-center">
                    <span className="font-semibold text-blue-600">
                        EXPLORE OUR TOOLS
                    </span>

                    <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
                        Choose Your Image Tool
                    </h2>

                    <p className="mt-4 text-gray-600">
                        Find the right tool for your image editing needs.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {tools.map((tool) => {
                        const Icon = tool.icon;

                        return (
                            <Link
                                key={tool.title}
                                href={tool.href}
                                className="group relative flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                            >

                                {tool.popular && (
                                    <span className="absolute right-4 top-4 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                                        Popular
                                    </span>
                                )}

                                <div
                                    className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl ${tool.color}`}
                                >
                                    <Icon size={29} />
                                </div>

                                <h3 className="mt-3 text-xl font-bold text-gray-900 transition group-hover:text-blue-600">
                                    {tool.title}
                                </h3>

                                <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">
                                    {tool.description}
                                </p>

                                <div className="mt-6 flex items-center gap-2 font-semibold text-blue-600">
                                    Use Tool
                                    <ArrowRight
                                        size={17}
                                        className="transition group-hover:translate-x-1"
                                    />
                                </div>

                            </Link>
                        );
                    })}

                </div>
            </section>

            {/* Benefits */}
            <section className="border-y bg-white px-4 py-16">
                <div className="mx-auto max-w-6xl">

                    <div className="mb-12 text-center">
                        <h2 className="text-3xl font-bold text-gray-900">
                            Why Use Our Online Tools?
                        </h2>

                        <p className="mt-3 text-gray-600">
                            Simple features designed to make image editing easier.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-3">

                        {benefits.map((benefit) => {
                            const Icon = benefit.icon;

                            return (
                                <div
                                    key={benefit.title}
                                    className="text-center"
                                >
                                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                                        <Icon size={32} />
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900">
                                        {benefit.title}
                                    </h3>

                                    <p className="mt-3 leading-7 text-gray-600">
                                        {benefit.description}
                                    </p>
                                </div>
                            );
                        })}

                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-16 text-center text-white">

                <div className="mx-auto max-w-3xl">
                    <h2 className="text-3xl font-bold md:text-4xl">
                        Ready to Edit Your Images?
                    </h2>

                    <p className="mt-4 leading-7 text-blue-100">
                        Choose your preferred tool and start resizing,
                        compressing, or converting images online.
                    </p>

                    <Link
                        href="/"
                        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
                    >
                        Explore Website
                        <ArrowRight size={18} />
                    </Link>
                </div>

            </section>

        </main>
    );
}
