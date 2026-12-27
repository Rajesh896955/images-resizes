
import Link from "next/link";

export const metadata = {
    title: "Privacy Policy | Image Resizer",
    description:
        "Read our Privacy Policy to understand how we handle your personal information, uploaded images, cookies, and data security.",
};

export default function PrivacyPolicyPage() {
    const lastUpdated = "December 25, 2026";

    return (
        <main className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-16 text-center text-white">
                <div className="mx-auto max-w-3xl">
                    <h1 className="mb-4 text-4xl font-bold md:text-5xl">
                        Privacy Policy
                    </h1>
                    <p className="text-lg text-blue-100">
                        Your privacy matters to us. Learn how we protect
                        your information when you use our tools.
                    </p>
                    <p className="mt-4 text-sm text-blue-100">
                        Last Updated: {lastUpdated}
                    </p>
                </div>
            </section>

            {/* Policy Content */}
            <section className="mx-auto max-w-4xl px-4 py-12">
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-10">

                    <div className="space-y-9 text-gray-700 leading-7">

                        {/* Introduction */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                1. Introduction
                            </h2>
                            <p>
                                Welcome to our Image Resizer website. We respect
                                your privacy and are committed to protecting your
                                personal information.
                            </p>
                            <p className="mt-3">
                                This Privacy Policy explains what information we
                                collect, how we use it, and how we protect it when
                                you visit or use our website and services.
                            </p>
                        </section>

                        {/* Information Collection */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                2. Information We Collect
                            </h2>
                            <p>
                                We may collect the following types of information:
                            </p>

                            <ul className="mt-3 list-disc space-y-2 pl-6">
                                <li>
                                    <strong>Personal Information:</strong> Name,
                                    email address, and other details you voluntarily
                                    provide through our contact form.
                                </li>
                                <li>
                                    <strong>Uploaded Images:</strong> Images,
                                    photographs, and signature files you select
                                    for resizing or processing.
                                </li>
                                <li>
                                    <strong>Technical Information:</strong> Browser
                                    type, device information, IP address, and basic
                                    usage information where collected.
                                </li>
                            </ul>
                        </section>

                        {/* Image Processing */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                3. Image Processing and Storage
                            </h2>
                            <p>
                                Our website provides image resizing, photo resizing,
                                signature resizing, and image compression tools.
                            </p>
                            <p className="mt-3">
                                Images are designed to be processed directly in
                                your browser using client-side technologies
                                wherever possible. In that case, your selected
                                images do not need to be uploaded to our servers.
                            </p>
                            <p className="mt-3">
                                If any feature requires server-side processing,
                                we will handle the files only as necessary to
                                provide that feature and apply appropriate
                                safeguards.
                            </p>
                        </section>

                        {/* How We Use Information */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                4. How We Use Your Information
                            </h2>
                            <p>We may use collected information to:</p>

                            <ul className="mt-3 list-disc space-y-2 pl-6">
                                <li>Provide and improve our image editing tools.</li>
                                <li>Respond to questions and support requests.</li>
                                <li>Maintain website security and functionality.</li>
                                <li>Understand website usage and performance.</li>
                                <li>Prevent fraud, misuse, and unauthorized access.</li>
                                <li>Comply with applicable legal requirements.</li>
                            </ul>
                        </section>

                        {/* Cookies */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                5. Cookies and Tracking Technologies
                            </h2>
                            <p>
                                Our website may use cookies and similar
                                technologies to improve your browsing experience.
                            </p>
                            <p className="mt-3">
                                These technologies may help us understand website
                                traffic, remember preferences, measure performance,
                                and support advertising services where enabled.
                            </p>
                            <p className="mt-3">
                                You can manage or disable cookies through your
                                browser settings. Some website features may not
                                work as expected if cookies are disabled.
                            </p>
                        </section>

                        {/* Third Party */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                6. Third-Party Services
                            </h2>
                            <p>
                                We may use trusted third-party services to operate
                                and improve our website, including:
                            </p>

                            <ul className="mt-3 list-disc space-y-2 pl-6">
                                <li>Website hosting and content delivery services.</li>
                                <li>Website analytics services.</li>
                                <li>Advertising partners such as Google AdSense, if enabled.</li>
                                <li>Email and customer support services.</li>
                            </ul>

                            <p className="mt-3">
                                These third parties may process information
                                according to their own privacy policies and
                                applicable data protection requirements.
                            </p>
                        </section>

                        {/* Data Security */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                7. Data Security
                            </h2>
                            <p>
                                We take reasonable technical and organizational
                                measures to protect information against unauthorized
                                access, alteration, disclosure, or destruction.
                            </p>
                            <p className="mt-3">
                                However, no method of internet transmission or
                                electronic storage is completely secure.
                            </p>
                        </section>

                        {/* Data Retention */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                8. Data Retention
                            </h2>
                            <p>
                                We retain personal information only for as long
                                as necessary for the purposes described in this
                                policy or as required by applicable law.
                            </p>
                            <p className="mt-3">
                                Browser-processed images are not stored by our
                                servers as part of that processing.
                            </p>
                        </section>

                        {/* User Rights */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                9. Your Privacy Rights
                            </h2>
                            <p>
                                Depending on applicable laws, you may have the
                                right to:
                            </p>

                            <ul className="mt-3 list-disc space-y-2 pl-6">
                                <li>Request access to your personal information.</li>
                                <li>Request correction of inaccurate information.</li>
                                <li>Request deletion of eligible personal information.</li>
                                <li>Withdraw consent where processing is based on consent.</li>
                                <li>Ask questions about how your information is used.</li>
                            </ul>
                        </section>

                        {/* Children */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                10. Children's Privacy
                            </h2>
                            <p>
                                Our website is not specifically directed toward
                                children under the age of 13. We do not knowingly
                                collect personal information from children without
                                appropriate authorization where required by law.
                            </p>
                        </section>

                        {/* Changes */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                11. Changes to This Privacy Policy
                            </h2>
                            <p>
                                We may update this Privacy Policy from time to
                                time. Any changes will be published on this page
                                with an updated revision date.
                            </p>
                        </section>

                        {/* Contact */}
                        <section className="rounded-xl bg-blue-50 p-6">
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                12. Contact Us
                            </h2>

                            <p>
                                If you have any questions or concerns about
                                this Privacy Policy, please contact us:
                            </p>

                            <div className="mt-4 space-y-3">
                                <p>
                                    <strong>Email:</strong>{" "}
                                    <a
                                        href="mailto:shopprofile8969@gmail.com"
                                        className="text-blue-600 hover:underline"
                                    >
                                        shopprofile8969@gmail.com
                                    </a>
                                </p>

                                <p>
                                    <strong>Phone:</strong>{" "}
                                    <a
                                        href="tel:8920504484"
                                        className="text-blue-600 hover:underline"
                                    >
                                        8920504484
                                    </a>
                                </p>
                            </div>
                        </section>

                    </div>

                    {/* Footer Navigation */}
                    <div className="mt-10 border-t border-gray-200 pt-6">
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
