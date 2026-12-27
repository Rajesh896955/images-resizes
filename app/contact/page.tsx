
"use client";

import { useState } from "react";
import {
    Mail,
    Phone,
    MessageCircle,
    Send,
    MapPin,
    CheckCircle,
    Image as ImageIcon,
} from "lucide-react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [status, setStatus] = useState("");

    const email = "shopprofile8969@gmail.com";
    const phone = "8920504484";

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const subject = encodeURIComponent(formData.subject);
        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        );

        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;

        setStatus("Your email application is opening.");
        setFormData({
            name: "",
            email: "",
            subject: "",
            message: "",
        });
    };

    return (
        <main className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-20 text-center text-white">
                <div className="mx-auto max-w-3xl">
                    <div className="mb-5 flex justify-center">
                        <div className="rounded-2xl bg-white/20 p-4">
                            <MessageCircle size={35} />
                        </div>
                    </div>

                    <h1 className="mb-4 text-4xl font-bold md:text-5xl">
                        Contact Us
                    </h1>

                    <p className="text-lg text-blue-100">
                        Have questions or need help? We are always happy to
                        hear from you. Get in touch with our team.
                    </p>
                </div>
            </section>

            {/* Contact Content */}
            <section className="mx-auto max-w-6xl px-4 py-16">
                <div className="grid gap-10 md:grid-cols-2">

                    {/* Contact Information */}
                    <div>
                        <h2 className="mb-4 text-3xl font-bold text-gray-900">
                            Get in Touch
                        </h2>

                        <p className="mb-8 leading-7 text-gray-600">
                            Whether you have a question about our image resizing
                            tools, need technical support, or want to share
                            feedback, feel free to contact us.
                        </p>

                        <div className="space-y-5">

                            {/* Email */}
                            <a
                                href={`mailto:${email}`}
                                className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 transition hover:shadow-md"
                            >
                                <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                                    <Mail size={25} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Email Us
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                        {email}
                                    </p>
                                </div>
                            </a>

                            {/* Phone */}
                            <a
                                href={`tel:${phone}`}
                                className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 transition hover:shadow-md"
                            >
                                <div className="rounded-xl bg-green-100 p-3 text-green-600">
                                    <Phone size={25} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Call Us
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                        {phone}
                                    </p>
                                </div>
                            </a>

                            {/* WhatsApp */}
                            <a
                                href={`https://wa.me/91${phone}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 transition hover:shadow-md"
                            >
                                <div className="rounded-xl bg-green-100 p-3 text-green-600">
                                    <MessageCircle size={25} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        WhatsApp Us
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                        Chat with our support team
                                    </p>
                                </div>
                            </a>
                        </div>

                        <div className="mt-8 rounded-xl bg-blue-50 p-6">
                            <h3 className="mb-2 font-semibold text-gray-900">
                                We're Here to Help!
                            </h3>
                            <p className="text-sm leading-6 text-gray-600">
                                Contact us for technical support, suggestions,
                                feedback, or business inquiries. We will try to
                                respond as soon as possible.
                            </p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
                        <h2 className="mb-2 text-2xl font-bold text-gray-900">
                            Send Us a Message
                        </h2>

                        <p className="mb-6 text-sm text-gray-500">
                            Fill out the form below to get in touch with us.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-5">

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Enter subject"
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Your Message
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message here..."
                                    rows={5}
                                    required
                                    className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            <button
                                type="submit"
                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                            >
                                <Send size={18} />
                                Send Message
                            </button>

                            {status && (
                                <p className="text-center text-sm text-green-600">
                                    {status}
                                </p>
                            )}
                        </form>
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="border-t bg-white px-4 py-10 text-center">
                <div className="mx-auto max-w-3xl">
                    <h2 className="mb-3 text-2xl font-bold text-gray-900">
                        Thank You for Choosing Us!
                    </h2>
                    <p className="text-gray-600">
                        We appreciate your trust. We look forward to
                        helping you with your image resizing needs.
                    </p>
                </div>
            </section>
        </main>
    );
}
