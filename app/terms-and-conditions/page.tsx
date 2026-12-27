
import Link from "next/link";

export const metadata = {
    title: "Terms and Conditions | Image Resizer",
    description:
        "Read the Terms and Conditions for using our online image resizing, photo resizing, signature resizing, and image compression tools.",
};

export default function TermsAndConditionsPage() {
    const lastUpdated = "December 25, 2026";

    return (
        <main className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-16 text-center text-white">
                <div className="mx-auto max-w-3xl">
                    <h1 className="mb-4 text-4xl font-bold md:text-5xl">
                        Terms & Conditions
                    </h1>

                    <p className="text-lg text-blue-100">
                        Please read these terms carefully before using
                        our website and online image editing tools.
                    </p>

                    <p className="mt-4 text-sm text-blue-100">
                        Last Updated: {lastUpdated}
                    </p>
                </div>
            </section>

            {/* Terms Content */}
            <section className="mx-auto max-w-4xl px-4 py-12">
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-10">

                    <div className="space-y-9 leading-7 text-gray-700">

                        {/* Introduction */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                1. Introduction
                            </h2>

                            <p>
                                Welcome to our Image Resizer website. These
                                Terms and Conditions govern your access to
                                and use of our website and services.
                            </p>

                            <p className="mt-3">
                                By accessing or using our website, you agree
                                to comply with these Terms and Conditions.
                                If you do not agree with any part of these
                                terms, please discontinue using our services.
                            </p>
                        </section>

                        {/* Services */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                2. Our Services
                            </h2>

                            <p>
                                Our website provides online tools that allow
                                users to process digital images, including:
                            </p>

                            <ul className="mt-3 list-disc space-y-2 pl-6">
                                <li>Image resizing and photo resizing.</li>
                                <li>Image compression and optimization.</li>
                                <li>Signature resizing.</li>
                                <li>Image format conversion.</li>
                                <li>Image cropping and other image editing features.</li>
                            </ul>

                            <p className="mt-3">
                                We reserve the right to modify, improve,
                                suspend, or discontinue any feature or service
                                at any time.
                            </p>
                        </section>

                        {/* User Responsibilities */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                3. User Responsibilities
                            </h2>

                            <p>
                                By using our website, you agree that:
                            </p>

                            <ul className="mt-3 list-disc space-y-2 pl-6">
                                <li>
                                    You will use the website only for lawful purposes.
                                </li>
                                <li>
                                    You will not upload illegal, harmful, or
                                    unauthorized content.
                                </li>
                                <li>
                                    You have the necessary rights or permissions
                                    to use the images you upload.
                                </li>
                                <li>
                                    You will not attempt to damage, disrupt, or
                                    interfere with our website or services.
                                </li>
                                <li>
                                    You will not misuse our tools or attempt
                                    unauthorized access to our systems.
                                </li>
                            </ul>
                        </section>

                        {/* Intellectual Property */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                4. Intellectual Property Rights
                            </h2>

                            <p>
                                All website content, including branding,
                                logos, website design, text, graphics, and
                                software, is protected by applicable
                                intellectual property laws.
                            </p>

                            <p className="mt-3">
                                You retain ownership of images and files
                                that you upload. We do not claim ownership
                                of your uploaded content.
                            </p>

                            <p className="mt-3">
                                You are responsible for ensuring that your
                                use of uploaded content does not violate
                                the rights of others.
                            </p>
                        </section>

                        {/* Image Uploads */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                5. Image Uploads and Processing
                            </h2>

                            <p>
                                Our tools are designed to help users resize,
                                compress, and edit images.
                            </p>

                            <p className="mt-3">
                                Where processing takes place directly in your
                                browser, your images are processed locally
                                rather than being uploaded to our servers.
                            </p>

                            <p className="mt-3">
                                Some features may involve server-side
                                processing. Please review our Privacy Policy
                                to understand how uploaded files and personal
                                information are handled.
                            </p>

                            <p className="mt-3">
                                You are responsible for keeping your original
                                copies of important images and documents.
                            </p>
                        </section>

                        {/* Acceptable Use */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                6. Acceptable Use Policy
                            </h2>

                            <p>You must not use our website to:</p>

                            <ul className="mt-3 list-disc space-y-2 pl-6">
                                <li>Perform illegal or fraudulent activities.</li>
                                <li>Distribute malicious files or harmful software.</li>
                                <li>Violate copyright or intellectual property rights.</li>
                                <li>Attempt to access restricted website resources.</li>
                                <li>Overload or disrupt website infrastructure.</li>
                                <li>Engage in activities that violate applicable laws.</li>
                            </ul>

                            <p className="mt-3">
                                We reserve the right to restrict access to
                                users who violate these requirements.
                            </p>
                        </section>

                        {/* Disclaimer */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                7. Disclaimer of Warranties
                            </h2>

                            <p>
                                Our website and services are provided on an
                                "as is" and "as available" basis, to the
                                extent permitted by applicable law.
                            </p>

                            <p className="mt-3">
                                We do not guarantee that the website will
                                always be available, uninterrupted, error-free,
                                or compatible with every device or image format.
                            </p>

                            <p className="mt-3">
                                We also do not guarantee that processed images
                                will meet every user's specific requirements.
                            </p>
                        </section>

                        {/* Limitation of Liability */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                8. Limitation of Liability
                            </h2>

                            <p>
                                To the extent permitted by applicable law,
                                we will not be responsible for indirect,
                                incidental, or consequential losses arising
                                from the use or inability to use our website.
                            </p>

                            <p className="mt-3">
                                This includes losses arising from image
                                processing errors, service interruptions,
                                or unauthorized access beyond our reasonable
                                control.
                            </p>

                            <p className="mt-3">
                                Nothing in these terms excludes liability
                                that cannot legally be excluded.
                            </p>
                        </section>

                        {/* Third Party Links */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                9. Third-Party Links and Services
                            </h2>

                            <p>
                                Our website may contain links to third-party
                                websites, tools, or services.
                            </p>

                            <p className="mt-3">
                                We do not control or take responsibility
                                for the content, privacy practices, or
                                policies of external websites.
                            </p>

                            <p className="mt-3">
                                Users should review the applicable terms
                                and privacy policies of third-party services.
                            </p>
                        </section>

                        {/* Advertisements */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                10. Advertisements
                            </h2>

                            <p>
                                Our website may display advertisements
                                provided by third-party advertising networks.
                            </p>

                            <p className="mt-3">
                                These advertising partners may use cookies
                                or similar technologies according to their
                                own policies and applicable laws.
                            </p>
                        </section>

                        {/* Changes */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                11. Changes to These Terms
                            </h2>

                            <p>
                                We may update or modify these Terms and
                                Conditions at any time.
                            </p>

                            <p className="mt-3">
                                Updated terms will be published on this page
                                along with a revised last-updated date.
                                Continued use of our website after changes
                                take effect is subject to applicable law.
                            </p>
                        </section>

                        {/* Governing Law */}
                        <section>
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                12. Governing Law
                            </h2>

                            <p>
                                These Terms and Conditions are governed by
                                the applicable laws of India, subject to
                                applicable consumer protection and other
                                mandatory legal rights.
                            </p>
                        </section>

                        {/* Contact */}
                        <section className="rounded-xl bg-blue-50 p-6">
                            <h2 className="mb-3 text-2xl font-bold text-gray-900">
                                13. Contact Us
                            </h2>

                            <p>
                                If you have any questions about these
                                Terms and Conditions, please contact us:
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
