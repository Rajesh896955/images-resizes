
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "./container";
import MobileMenu from "./mobileMenu";

const navigation = [
    { name: "Home", href: "/" },
    { name: "All Tools", href: "/tools" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
];

export default function Header() {
    const pathname = usePathname();

    return (
        <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
            <Container>
                <div className="relative flex h-20 items-center justify-start gap-3 md:justify-between">
                    {/* Mobile Navigation */}
                    <MobileMenu />

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-1.5">
                        <img
                            src="/images/logo.avif"
                            alt="Image Resizes"
                            className="h-10 w-10 rounded-xl object-cover"
                        />

                        <span className="bg-gradient-to-r from-[#007BFF] via-[#253BFF] to-[#8A00FF] bg-clip-text text-2xl font-bold tracking-tight text-transparent">
                            Image Resizes
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-16 md:flex">
                        {navigation.map((item) => {
                            const isActive =
                                item.href === "/"
                                    ? pathname === "/"
                                    : pathname === item.href ||
                                      pathname.startsWith(`${item.href}/`);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    aria-current={isActive ? "page" : undefined}
                                    className={`text-lg font-bold transition hover:text-blue-600 ${
                                        isActive
                                            ? "text-blue-600"
                                            : "text-gray-600"
                                    }`}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </Container>
        </header>
    );
}
