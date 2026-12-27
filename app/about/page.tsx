
import Link from "next/link";
import type { Metadata } from "next";
import {
    Image as ImageIcon,
    Zap,
    ShieldCheck,
    MonitorSmartphone,
    Target,
    Heart,
    Users,
    ArrowRight,
    CheckCircle,
    Mail,
    Phone,
    Sparkles,
    FileImage,
} from "lucide-react";

export const metadata: Metadata = {
    title: "About Us | Image Resizer",
    description:
        "Learn about our online image resizer platform. We provide simple, fast, and accessible tools for resizing images, compressing photos, and resizing signatures.",
    alternates: {
        canonical: "/about",
    },
};

export default function AboutPage() {
    const features = [
        {
            icon: ImageIcon,
            title: "Image Resizing",
            description:
                "Resize your photos and images to your desired dimensions quickly and easily.",
        },
        {
            icon: Zap,
            title: "Image Compression",
            description:
                "Reduce image file sizes while maintaining suitable visual quality.",
        },
        {
            icon: FileImage,
            title: "Signature Resizing",
            description:
                "Prepare digital signatures according to the dimensions required by online forms.",
        },
        {
            icon: MonitorSmartphone,
            title: "Easy to Use",
            description:
                "Use our tools from your desktop, laptop, tablet, or mobile device.",
        },
    ];

    const benefits = [
        "Simple and user-friendly interface",
        "No complicated software installation",
        "Fast and convenient image processing",
        "Works across modern browsers and devices",
        "Useful tools for everyday image editing",
        "Privacy-conscious image processing",
    ];

    return (
        <main className="min-h-screen bg-white">

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 px-4 pt-8 pb-12 text-white md:py-24">
                <div className="mx-auto max-w-5xl text-center">

                    <h1 className="mb-4 text-2xl font-bold leading-tight sm:mb-6 sm:text-4xl md:text-6xl">
                        <span className="whitespace-nowrap">Making Image Editing</span>
                        <span className="block text-blue-200">
                            Simple for Everyone
                        </span>
                    </h1>

                    <p className="mx-auto max-w-3xl text-sm leading-6 text-blue-100 sm:text-base sm:leading-8 md:text-xl">
                        We provide simple and convenient online tools to
                        resize images, compress photos, and prepare digital
                        signatures without complicated software.
                    </p>

                    <div className="mt-6 flex flex-wrap justify-center gap-3 sm:mt-9 sm:gap-4">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 sm:px-7 sm:py-3 sm:text-base"
                        >
                            Explore Our Tools
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            href="/contact"
                            className="rounded-lg border border-white/50 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="mx-auto max-w-6xl px-4 pt-8 pb-16 md:pt-12 md:pb-20">
                <div className="grid items-center gap-12 md:grid-cols-2">

                    <div>
                        <span className="font-semibold text-blue-600">
                            WHO WE ARE
                        </span>

                        <h2 className="mt-3 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
                            Your Simple Solution for Online Image Editing
                        </h2>

                        <p className="mt-6 leading-8 text-gray-600">
                            Our platform is designed to make everyday image
                            editing tasks easier and more accessible. Whether
                            you need to resize a photograph, reduce an image's
                            file size, or adjust a digital signature, our tools
                            help you complete these tasks online.
                        </p>

                        <p className="mt-4 leading-8 text-gray-600">
                            We believe image editing should be straightforward.
                            That's why we focus on creating easy-to-use tools
                            that work across modern devices and browsers.
                        </p>

                        <p className="mt-4 leading-8 text-gray-600">
                            Our goal is to continuously improve the platform
                            and provide useful solutions for students,
                            professionals, creators, and everyday users.
                        </p>
                    </div>

                    <div className="relative">
                        <div className="rounded-3xl bg-gradient-to-br from-blue-100 to-indigo-100 p-10">
                            <div className="rounded-2xl bg-white p-8 shadow-lg">
                                <div className="flex justify-center">
                                    <div className="rounded-2xl bg-blue-100 p-6 text-blue-600">
                                        <ImageIcon size={65} />
                                    </div>
                                </div>

                                <h3 className="mt-7 text-center text-2xl font-bold text-gray-900">
                                    Easy Image Tools
                                </h3>

                                <p className="mt-3 text-center leading-7 text-gray-600">
                                    Resize, compress, and prepare images
                                    with a simple online experience.
                                </p>

                                <div className="mt-6 space-y-3">
                                    {[
                                        "Resize Images",
                                        "Compress Photos",
                                        "Resize Signatures",
                                    ].map((item) => (
                                        <div
                                            key={item}
                                            className="flex items-center gap-3 rounded-lg bg-gray-50 p-3"
                                        >
                                            <CheckCircle
                                                size={19}
                                                className="text-green-600"
                                            />
                                            <span className="font-medium text-gray-700">
                                                {item}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* Mission and Vision */}
            <section className="bg-gray-50 px-4 pt-8 pb-16 md:pt-12 md:pb-20">
                <div className="mx-auto max-w-6xl">

                    <div className="mb-12 text-center">
                        <span className="font-semibold text-blue-600">
                            OUR PURPOSE
                        </span>

                        <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
                            Our Mission & Vision
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                            We aim to make everyday image editing tasks
                            accessible, convenient, and straightforward.
                        </p>
                    </div>

                    <div className="grid gap-7 md:grid-cols-2">

                        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                            <div className="mb-6 inline-flex rounded-xl bg-blue-100 p-4 text-blue-600">
                                <Target size={32} />
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900">
                                Our Mission
                            </h3>

                            <p className="mt-4 leading-8 text-gray-600">
                                Our mission is to provide easy-to-use online
                                image tools that help people resize, compress,
                                and prepare images without unnecessary
                                complexity.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                            <div className="mb-6 inline-flex rounded-xl bg-purple-100 p-4 text-purple-600">
                                <Heart size={32} />
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900">
                                Our Vision
                            </h3>

                            <p className="mt-4 leading-8 text-gray-600">
                                Our vision is to build a reliable and accessible
                                platform for everyday image editing needs,
                                continuously improving our tools and user
                                experience.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* What We Offer */}
            <section className="mx-auto max-w-6xl px-4 pt-8 pb-16 md:pt-12 md:pb-20">

                <div className="mb-12 text-center">
                    <span className="font-semibold text-blue-600">
                        OUR SERVICES
                    </span>

                    <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
                        What We Offer
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                        Useful online tools designed to simplify your
                        everyday image editing requirements.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="rounded-2xl border border-gray-200 bg-white p-3.5 transition hover:-translate-y-1 hover:shadow-lg sm:p-7"
                            >
                                <div className="mb-2.5 inline-flex rounded-xl bg-blue-50 p-2.5 text-blue-600 sm:mb-5 sm:p-4">
                                    <Icon className="h-5 w-5 sm:h-7 sm:w-7" />
                                </div>

                                <h3 className="text-sm font-bold text-gray-900 sm:text-xl">
                                    {feature.title}
                                </h3>

                                <p className="mt-1.5 text-xs leading-5 text-gray-600 sm:mt-3 sm:text-sm sm:leading-7">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="bg-gray-50 px-4 pt-8 pb-16 md:pt-12 md:pb-20">
                <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">

                    <div>
                        <span className="font-semibold text-blue-600">
                            WHY CHOOSE US
                        </span>

                        <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
                            Designed Around Your Needs
                        </h2>

                        <p className="mt-5 leading-8 text-gray-600">
                            We focus on simplicity, accessibility, and
                            convenience to help you complete image editing
                            tasks with less effort.
                        </p>
                    </div>

                    <div className="rounded-2xl border bg-white p-7 shadow-sm">
                        <div className="space-y-5">
                            {benefits.map((benefit) => (
                                <div
                                    key={benefit}
                                    className="flex items-start gap-3"
                                >
                                    <CheckCircle
                                        size={21}
                                        className="mt-1 shrink-0 text-green-600"
                                    />

                                    <p className="font-medium text-gray-700">
                                        {benefit}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            {/* Privacy */}
            <section className="mx-auto max-w-6xl px-4 py-20">
                <div className="rounded-3xl bg-blue-600 p-8 text-white md:p-14">

                    <div className="mx-auto max-w-3xl text-center">
                        <div className="mb-5 flex justify-center">
                            <div className="rounded-2xl bg-white/15 p-5">
                                <ShieldCheck size={45} />
                            </div>
                        </div>

                        <h2 className="text-3xl font-bold md:text-4xl">
                            Your Privacy Matters
                        </h2>

                        <p className="mt-5 leading-8 text-blue-100">
                            We understand the importance of protecting
                            your information. We aim to use privacy-conscious
                            technologies and appropriate safeguards when
                            providing our services.
                        </p>

                        <Link
                            href="/privacy-policy"
                            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
                        >
                            Read Our Privacy Policy
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                </div>
            </section>

            {/* Contact CTA */}
            <section className="border-t bg-white px-4 pt-8 pb-12 md:pt-10 md:pb-16">
                <div className="mx-auto max-w-4xl text-center">

                    <h2 className="text-3xl font-bold text-gray-900">
                        We'd Love to Hear From You
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
                        Have questions, suggestions, or feedback?
                        Get in touch with us. We're always happy to hear
                        from our users.
                    </p>

                    <div className="mt-7 flex flex-wrap justify-center gap-4">
                        <a
                            href="mailto:shopprofile8969@gmail.com"
                            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                        >
                            <Mail size={18} />
                            Email Us
                        </a>

                        <a
                            href="tel:8920504484"
                            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-800 hover:bg-gray-50"
                        >
                            <Phone size={18} />
                            Call Us
                        </a>
                    </div>

                    <div className="mt-10">
                        <Link
                            href="/"
                            className="font-semibold text-blue-600 hover:underline"
                        >
                            ← Back to Home
                        </Link>
                    </div>

                </div>
            </section>

        </main>
    );
}
