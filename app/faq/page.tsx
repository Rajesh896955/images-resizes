import Link from "next/link";

const faqs = [
    {
        question: "Are ResizeTools image tools completely free to use?",
        answer: "Yes, all tools on ResizeTools are 100% free to use with no hidden charges, subscriptions, or watermarks.",
    },
    {
        question: "Do I need to install any software or create an account?",
        answer: "No installation or sign-up is required. Everything works directly in your web browser on desktop and mobile devices.",
    },
    {
        question: "Are my uploaded images safe and private?",
        answer: "Yes, your privacy is important to us. Images are processed securely in your browser and are not permanently stored on our servers.",
    },
    {
        question: "Which image formats are supported?",
        answer: "You can resize, compress, crop, and convert popular formats including JPG, JPEG, PNG, and WEBP.",
    },
    {
        question: "Will resizing or compressing reduce my image quality?",
        answer: "Our tools are optimized to preserve visual clarity while reducing file size or adjusting dimensions to your exact requirements.",
    },
    {
        question: "Can I resize photos and signatures for government or exam forms?",
        answer: "Yes, you can adjust exact pixel dimensions and target file sizes in KB to match requirements for passport, exam, and job application forms.",
    },
];

export default function FaqPage() {
    return (
        <section className="bg-gray-50 px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
                <div className="mb-12 text-center">
                    <span className="font-semibold text-blue-600">FAQ</span>
                    <h1 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
                        Frequently Asked Questions
                    </h1>
                    <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600">
                        Find answers to common questions about resizing, compressing, and
                        editing your images with ResizeTools.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq) => (
                        <div
                            key={faq.question}
                            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                        >
                            <h2 className="text-lg font-bold text-gray-900">
                                {faq.question}
                            </h2>
                            <p className="mt-3 text-sm leading-7 text-gray-600">
                                {faq.answer}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-12 rounded-2xl bg-blue-600 p-8 text-center text-white">
                    <h2 className="text-2xl font-bold">Still have questions?</h2>
                    <p className="mt-2 text-sm text-blue-100">
                        Reach out to our team and we will be happy to help.
                    </p>
                    <Link
                        href="/contact"
                        className="mt-5 inline-block rounded-xl bg-white px-6 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                    >
                        Contact Us
                    </Link>
                </div>
            </div>
        </section>
    );
}
