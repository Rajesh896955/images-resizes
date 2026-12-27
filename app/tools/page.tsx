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
            <section className="bg-gradient-to-br from-blue-600 to-indigo-800 px-3 py-10 text-center text-white sm:px-4 sm:py-20">
                <div className="mx-auto max-w-4xl">

                    <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs sm:mb-5 sm:gap-2 sm:px-5 sm:py-2 sm:text-sm">
                        <Sparkles size={15} />
                        All Image Tools in One Place
                    </span>

                    <h1 className="text-2xl font-bold leading-tight sm:text-4xl md:text-6xl">
                        Free Online Image Tools
                    </h1>

                    <p className="mx-auto mt-3 max-w-2xl text-xs leading-6 text-blue-100 sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
                        Resize, compress, crop, and convert your images
                        with easy-to-use online tools. Choose the tool
                        you need and get started.
                    </p>

                    <Link
                        href="/image-resizer"
                        className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 sm:mt-8 sm:px-7 sm:py-3 sm:text-base"
                    >
                        Start Resizing
                        <ArrowRight size={17} />
                    </Link>

                </div>
            </section>

            {/* Tools Grid */}
            <section className="mx-auto max-w-7xl px-3 py-8 sm:px-4 sm:py-16">

                <div className="mb-6 text-center sm:mb-10">
                    <span className="text-xs font-semibold text-blue-600 sm:text-base">
                        EXPLORE OUR TOOLS
                    </span>

                    <h2 className="mt-2 text-xl font-bold text-gray-900 sm:mt-3 sm:text-3xl md:text-4xl">
                        Choose Your Image Tool
                    </h2>

                    <p className="mt-2 text-xs text-gray-600 sm:mt-4 sm:text-base">
                        Find the right tool for your image editing needs.
                    </p>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">

                    {tools.map((tool) => {
                        const Icon = tool.icon;

                        return (
                            <Link
                                key={tool.title}
                                href={tool.href}
                                className="group relative flex flex-col rounded-2xl border border-gray-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl sm:p-6"
                            >

                                {tool.popular && (
                                    <span className="absolute right-3 top-3 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-600 sm:right-4 sm:top-4 sm:px-3 sm:py-1 sm:text-xs">
                                        Popular
                                    </span>
                                )}

                                <div
                                    className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl sm:mb-5 sm:h-14 sm:w-14 ${tool.color}`}
                                >
                                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                                </div>

                                <h3 className="mt-1 text-base font-bold text-gray-900 transition group-hover:text-blue-600 sm:mt-3 sm:text-xl">
                                    {tool.title}
                                </h3>

                                <p className="mt-1.5 flex-1 text-xs leading-5 text-gray-600 sm:mt-3 sm:text-sm sm:leading-7">
                                    {tool.description}
                                </p>

                                <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-blue-600 sm:mt-6 sm:gap-2 sm:text-base">
                                    Use Tool
                                    <ArrowRight
                                        size={16}
                                        className="transition group-hover:translate-x-1"
                                    />
                                </div>

                            </Link>
                        );
                    })}

                </div>
            </section>

            {/* Benefits */}
            <section className="border-y bg-white px-3 py-8 sm:px-4 sm:py-16">
                <div className="mx-auto max-w-6xl">

                    <div className="mb-6 text-center sm:mb-12">
                        <h2 className="text-xl font-bold text-gray-900 sm:text-3xl">
                            Why Use Our Online Tools?
                        </h2>

                        <p className="mt-2 text-xs text-gray-600 sm:mt-3 sm:text-base">
                            Simple features designed to make image editing easier.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:gap-8 md:grid-cols-3">

                        {benefits.map((benefit) => {
                            const Icon = benefit.icon;

                            return (
                                <div
                                    key={benefit.title}
                                    className="text-center"
                                >
                                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 sm:mb-5 sm:h-16 sm:w-16">
                                        <Icon className="h-6 w-6 sm:h-8 sm:w-8" />
                                    </div>

                                    <h3 className="text-base font-bold text-gray-900 sm:text-xl">
                                        {benefit.title}
                                    </h3>

                                    <p className="mt-1.5 text-xs leading-5 text-gray-600 sm:mt-3 sm:text-base sm:leading-7">
                                        {benefit.description}
                                    </p>
                                </div>
                            );
                        })}

                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-gradient-to-r from-blue-600 to-indigo-700 px-3 py-10 text-center text-white sm:px-4 sm:py-16">

                <div className="mx-auto max-w-3xl">
                    <h2 className="text-xl font-bold sm:text-3xl md:text-4xl">
                        Ready to Edit Your Images?
                    </h2>

                    <p className="mt-2 text-xs leading-5 text-blue-100 sm:mt-4 sm:text-base sm:leading-7">
                        Choose your preferred tool and start resizing,
                        compressing, or converting images online.
                    </p>

                    <Link
                        href="/"
                        className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 sm:mt-8 sm:px-7 sm:py-3 sm:text-base"
                    >
                        Explore Website
                        <ArrowRight size={17} />
                    </Link>
                </div>

            </section>

        </main>
    );
}
