
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";

const navigation = [
    { name: "Home", href: "/" },
    { name: "Tools", href: "/tools" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
];

export default function MobileMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsOpen(false);
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    return (
        <div className="md:hidden">
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                className="rounded-lg p-2 text-gray-700 hover:bg-gray-100"
            >
                {isOpen ? <X size={25} /> : <Menu size={25} />}
            </button>

            {isOpen &&
                createPortal(
                    <div className="fixed inset-0 z-50 md:hidden">
                        {/* Backdrop */}
                        <div
                            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
                            onClick={() => setIsOpen(false)}
                            aria-hidden="true"
                        />

                        {/* Left-side drawer */}
                        <aside className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[80vw] flex-col bg-white shadow-xl">
                            <div className="flex h-20 items-center justify-between border-b border-gray-100 px-4">
                                <Link
                                    href="/"
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center gap-1.5"
                                >
                                    <img
                                        src="/images/logo.avif"
                                        alt="Image Resizes"
                                        className="h-9 w-9 rounded-xl object-cover"
                                    />
                                    <span className="text-lg font-bold tracking-tight text-blue-600">
                                        Image Resizes
                                    </span>
                                </Link>

                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    aria-label="Close menu"
                                    className="rounded-lg p-2 text-gray-700 hover:bg-gray-100"
                                >
                                    <X size={22} />
                                </button>
                            </div>

                            <nav className="flex flex-col gap-1 px-4 py-4">
                                {navigation.map((item) => {
                                    const isActive =
                                        item.href === "/"
                                            ? pathname === "/"
                                            : pathname === item.href ||
                                              pathname.startsWith(
                                                  `${item.href}/`
                                              );

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => setIsOpen(false)}
                                            aria-current={
                                                isActive ? "page" : undefined
                                            }
                                            className={`rounded-lg px-4 py-3 transition hover:bg-blue-50 hover:text-blue-600 ${
                                                isActive
                                                    ? "bg-blue-50 font-semibold text-blue-600"
                                                    : "text-gray-700"
                                            }`}
                                        >
                                            {item.name}
                                        </Link>
                                    );
                                })}
                            </nav>
                        </aside>
                    </div>,
                    document.body
                )}
        </div>
    );
}
