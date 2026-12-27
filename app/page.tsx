import Link from "next/link";
import HomeSearchBar from "./components/HomeSearchBar";
import HomeFaq from "./components/HomeFaq";
import {
  FileText,
  Maximize2,
  Minimize2,
  PenTool,
  Camera,
  Crop,
  ArrowRight,
  Check,
  Zap,
  Rocket,
  ShieldCheck,
  ThumbsUp,
  Infinity as InfinityIcon,
  CloudUpload,
  Settings,
  Download,
  Star,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
} from "lucide-react";

const popularTools = [
  {
    title: "Image to PDF",
    description: "Convert images to PDF",
    href: "/images-to-pdf",
    icon: FileText,
    iconBg: "bg-rose-50 text-rose-500 border-rose-100",
  },
  {
    title: "Image Resizer",
    description: "Resize your images",
    href: "/image-resizer",
    icon: Maximize2,
    iconBg: "bg-blue-50 text-blue-600 border-blue-100",
  },
  {
    title: "Image Compressor",
    description: "Reduce image size",
    href: "/image-compressor",
    icon: Minimize2,
    iconBg: "bg-emerald-50 text-emerald-600 border-emerald-100",
  },
  {
    title: "Signature Resizer",
    description: "Resize your signature",
    href: "/signature-resizer",
    icon: PenTool,
    iconBg: "bg-violet-50 text-violet-600 border-violet-100",
  },
  {
    title: "Photo Resizer",
    description: "Resize photos easily",
    href: "/photo-resizer",
    icon: Camera,
    iconBg: "bg-amber-50 text-amber-500 border-amber-100",
  },
  {
    title: "Image Cropper",
    description: "Crop images online",
    href: "/image-cropper",
    icon: Crop,
    iconBg: "bg-teal-50 text-teal-600 border-teal-100",
  },
];

const features = [
  {
    icon: Rocket,
    title: "Lightning Fast",
    description: "Get results instantly",
  },
  {
    icon: ShieldCheck,
    title: "100% Secure",
    description: "Your data is safe",
  },
  {
    icon: ThumbsUp,
    title: "Easy to Use",
    description: "No technical skills",
  },
  {
    icon: InfinityIcon,
    title: "Unlimited Use",
    description: "Use as much as you want",
  },
];

const steps = [
  {
    number: "1",
    icon: CloudUpload,
    title: "Choose a Tool",
    description: "Select the tool you need from our collection.",
  },
  {
    number: "2",
    icon: Settings,
    title: "Upload & Edit",
    description: "Upload your file and make changes if needed.",
  },
  {
    number: "3",
    icon: Download,
    title: "Download",
    description: "Get your result instantly.",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    initials: "PS",
    avatarBg: "bg-rose-100 text-rose-700",
    quote:
      "“This platform is amazing! I can convert and resize images so easily.”",
  },
  {
    name: "Rohit Kumar",
    initials: "RK",
    avatarBg: "bg-blue-100 text-blue-700",
    quote: "“Super fast and very easy to use. Highly recommended!”",
  },
  {
    name: "Sneha Gupta",
    initials: "SG",
    avatarBg: "bg-emerald-100 text-emerald-700",
    quote: "“A complete toolkit in one place. Great experience!”",
  },
];

const faqs = [
  {
    question: "Are these tools free to use?",
    answer:
      "Yes, all our image and PDF tools are completely free to use online with no software installation or sign-up required.",
  },
  {
    question: "Is my data safe and private?",
    answer:
      "Yes. Your images are processed directly in your browser wherever possible, keeping your files private and secure.",
  },
  {
    question: "Can I use these tools on mobile?",
    answer:
      "Yes, our website is fully responsive and works smoothly on mobile phones, tablets, and desktop computers.",
  },
  {
    question: "Do you support multiple file formats?",
    answer:
      "Yes, we support popular image formats including JPG, JPEG, PNG, and WEBP, as well as converting images to PDF.",
  },
];

export default function Home() {
  return (
    <div className="overflow-hidden bg-[#f8faff] text-[16px] text-slate-900 md:text-[17px] lg:text-[18px]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#eef4ff] via-[#f6f8ff] to-[#e8efff] pt-10 pb-10 sm:pt-14 sm:pb-12">
        {/* Subtle decorative blobs */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-blue-700 shadow-xs backdrop-blur-xs">
              <Zap className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
              <span>Free Online Tools</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]">
              All-in-One
              <br />
              <span className="text-blue-600">Image &amp; PDF</span> Tools
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
              Edit, convert, compress and manage your files with our
              easy-to-use online tools.
            </p>

            {/* Trust Badges */}
            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm font-medium text-slate-700">
              {["Fast", "Secure", "100% Free"].map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span>{badge}</span>
                </div>
              ))}
            </div>

            {/* Search Bar */}
            <HomeSearchBar />
          </div>

          {/* Right Column: Laptop + Floating Tool Cards */}
          <div className="relative mx-auto flex w-full max-w-lg items-center justify-center lg:col-span-6">
            <div className="relative w-full pt-2 pb-6 sm:pt-10">
              {/* Floating Tool Cards */}
              <div className="mb-4 grid grid-cols-2 gap-3 sm:mb-0 sm:block">
                <Link
                  href="/images-to-pdf"
                  className="flex flex-col items-center rounded-2xl border border-white/80 bg-white/95 p-3 text-center shadow-lg shadow-blue-900/5 backdrop-blur-xs transition hover:-translate-y-1 sm:absolute sm:top-0 sm:left-4 sm:z-10 sm:w-28 sm:-rotate-6"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500 text-white shadow-sm">
                    <FileText className="h-5 w-5" />
                  </span>
                  <span className="mt-2 text-sm font-bold leading-tight text-slate-800">
                    Image to PDF
                  </span>
                </Link>

                <Link
                  href="/image-resizer"
                  className="flex flex-col items-center rounded-2xl border border-white/80 bg-white/95 p-3 text-center shadow-lg shadow-blue-900/5 backdrop-blur-xs transition hover:-translate-y-1 sm:absolute sm:-top-4 sm:left-1/3 sm:z-10 sm:w-28 sm:rotate-2"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                    <Maximize2 className="h-5 w-5" />
                  </span>
                  <span className="mt-2 text-sm font-bold leading-tight text-slate-800">
                    Image Resizer
                  </span>
                </Link>

                <Link
                  href="/image-compressor"
                  className="flex flex-col items-center rounded-2xl border border-white/80 bg-white/95 p-3 text-center shadow-lg shadow-blue-900/5 backdrop-blur-xs transition hover:-translate-y-1 sm:absolute sm:top-0 sm:right-14 sm:z-10 sm:w-28 sm:rotate-6"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-sm">
                    <Minimize2 className="h-5 w-5" />
                  </span>
                  <span className="mt-2 text-sm font-bold leading-tight text-slate-800">
                    Image Compressor
                  </span>
                </Link>

                <Link
                  href="/signature-resizer"
                  className="flex flex-col items-center rounded-2xl border border-white/80 bg-white/95 p-3 text-center shadow-lg shadow-blue-900/5 backdrop-blur-xs transition hover:-translate-y-1 sm:absolute sm:top-24 sm:right-0 sm:z-10 sm:w-28 sm:rotate-12"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white shadow-sm">
                    <PenTool className="h-5 w-5" />
                  </span>
                  <span className="mt-2 text-sm font-bold leading-tight text-slate-800">
                    Signature Resizer
                  </span>
                </Link>
              </div>

              {/* Laptop Mockup */}
              <div className="mx-auto mt-2 w-full max-w-sm sm:mt-20">
                <div className="rounded-t-2xl border-[6px] border-slate-800 bg-slate-900 p-1 shadow-2xl">
                  <div className="relative h-44 w-full overflow-hidden rounded-lg bg-slate-900">
                    <img
                      src="/images/front.avif"
                      alt="Image Resizes preview"
                      className="h-full w-full object-cover"
                    />

                  </div>
                </div>
                <div className="mx-auto h-3 w-[108%] -ml-[4%] rounded-b-xl bg-gradient-to-b from-slate-300 to-slate-400 shadow-md" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Tools Section */}
      <section className="mx-auto max-w-7xl px-4 pt-6 pb-6 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700 md:text-base">
            Our Popular Tools
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Popular Tools
          </h2>
          <p className="mt-2 text-base text-slate-600 md:text-[17px] lg:text-lg">
            Choose from our most used tools below
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popularTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.title}
                href={tool.href}
                className="group flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${tool.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 md:text-[17px]">
                      {tool.title}
                    </h3>
                    <p className="text-sm text-slate-500 md:text-[15px]">
                      {tool.description}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600" />
              </Link>
            );
          })}
        </div>

        {/* Features Banner Strip */}
        <div className="mt-12 rounded-2xl border border-blue-100 bg-gradient-to-r from-[#eef4ff] via-[#f4f7ff] to-[#e6efff] px-6 py-7 shadow-xs">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-0 md:divide-x md:divide-blue-200/70">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="flex flex-col items-center px-4 text-center"
                >
                  <Icon className="h-6 w-6 text-blue-600" />
                  <h3 className="mt-2.5 text-base font-bold text-slate-900 md:text-[17px]">
                    {feature.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600 md:text-[15px]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="mx-auto max-w-7xl px-4 pt-4 pb-6 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="hidden h-px w-16 bg-gradient-to-r from-transparent to-blue-300 sm:block" />
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              How It Works
            </h2>
            <span className="hidden h-px w-16 bg-gradient-to-l from-transparent to-blue-300 sm:block" />
          </div>
          <p className="mt-2 text-base text-slate-600 md:text-[17px] lg:text-lg">
            Get started in just 3 simple steps
          </p>
        </div>

        <div className="mt-10 grid items-center gap-6 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="relative flex items-center">
                <div className="relative w-full rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-xs">
                  <span className="absolute top-4 left-4 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                    {step.number}
                  </span>
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900 md:text-[19px]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-base text-slate-600 md:text-[17px]">
                    {step.description}
                  </p>
                </div>

                {index < steps.length - 1 && (
                  <ArrowRight className="mx-2 hidden h-5 w-5 shrink-0 text-blue-400 md:block" />
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="mx-auto max-w-7xl px-4 pt-4 pb-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            What Our Users Say
          </h2>
          <p className="mt-2 text-base text-slate-600 md:text-[17px] lg:text-lg">
            Trusted by millions worldwide
          </p>
        </div>

        <div className="mt-10 flex items-center gap-3">
          <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 lg:flex">
            <ChevronLeft className="h-4 w-4" />
          </span>

          <div className="grid flex-1 gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <div
                key={item.name}
                className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-base font-bold ${item.avatarBg}`}
                >
                  {item.initials}
                </div>
                <div>
                  <p className="text-base leading-relaxed text-slate-700 md:text-[17px] lg:text-lg">
                    {item.quote}
                  </p>
                  <div className="mt-2.5 flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-slate-900 md:text-[15px]">
                    {item.name}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 lg:flex">
            <ChevronRight className="h-4 w-4" />
          </span>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-3xl border border-slate-200/70 bg-white/70 p-6 shadow-xs sm:p-8 lg:grid-cols-12">
          {/* Left Got Questions Card */}
          <div className="flex flex-col items-start justify-center rounded-2xl bg-gradient-to-br from-[#eaf1ff] to-[#dfeaff] p-6 sm:p-8 lg:col-span-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-600/20">
              <HelpCircle className="h-8 w-8" />
            </div>
            <h3 className="mt-5 text-xl font-extrabold text-slate-900">
              Got Questions?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Find answers to common questions about our tools.
            </p>
            <Link
              href="/faq"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              <span>View FAQ</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Right FAQ Accordion */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Frequently Asked Questions
              </h2>
              <Link
                href="/faq"
                className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 md:text-base"
              >
                <span>View All</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <HomeFaq faqs={faqs} />
          </div>
        </div>
      </section>
    </div>
  );
}
