
import Link from "next/link";
import Container from "./container";


export default async function Footer() {
    "use cache";
    return (
        <footer className="bg-gray-800 text-gray-300">
            <Container>
                <div className="grid grid-cols-2 gap-8 pt-8 pb-6 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">

                    {/* Brand */}
                    <div className="col-span-2 sm:col-span-1">
                        <Link href="/" className="flex items-center gap-2">
                            <img
                                src="/images/logo.avif"
                                alt="Image Resizes"
                                className="h-9 w-9 rounded-lg object-cover"
                            />
                            <span className="bg-gradient-to-r from-[#007BFF] via-[#253BFF] to-[#8A00FF] bg-clip-text text-2xl font-bold tracking-tight text-transparent">
                                Image Resizes
                            </span>
                        </Link>

                        <p className="mt-4 max-w-xs text-[18px] leading-7 text-gray-400 md:text-[19px] lg:text-[20px]">
                            Resize, compress, crop and convert your images easily with
                            our free online image tools.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-2 text-base font-semibold text-white">Quick Links</h3>
                        <ul className="space-y-1.5 text-[16px] md:text-[17px] lg:text-[18px]">
                            <li><Link href="/" className="hover:text-blue-400">Home</Link></li>
                            <li><Link href="/tools" className="hover:text-blue-400">All Tools</Link></li>
                            <li><Link href="/about" className="hover:text-blue-400">About Us</Link></li>
                            <li><Link href="/blog" className="hover:text-blue-400">Blog</Link></li>
                            <li><Link href="/faq" className="hover:text-blue-400">FAQ</Link></li>
                            <li><Link href="/contact" className="hover:text-blue-400">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Popular Tools */}
                    <div>
                        <h3 className="mb-4 text-base font-semibold text-white">Popular Tools</h3>
                        <ul className="space-y-3 text-[16px] md:text-[17px] lg:text-[18px]">
                            <li><Link href="/image-resizer" className="hover:text-blue-400">Image Resizer</Link></li>
                            <li><Link href="/photo-resizer" className="hover:text-blue-400">Photo Resizer</Link></li>
                            <li><Link href="/image-compressor" className="hover:text-blue-400">Image Compressor</Link></li>
                            <li><Link href="/signature-resizer" className="hover:text-blue-400">Signature Resizer</Link></li>
                            <li><Link href="/image-cropper" className="hover:text-blue-400">Image Cropper</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="col-span-2 sm:col-span-1">
                        <h3 className="mb-4 text-base font-semibold text-white">Contact Us</h3>
                        <ul className="space-y-3 text-[16px] md:text-[17px] lg:text-[18px]">
                            <li>
                                <a href="mailto:shopprofile8969@gmail.com" className="break-all hover:text-blue-400">
                                    shopprofile8969@gmail.com
                                </a>
                            </li>
                            <li>
                                <a href="tel:+918920504484" className="hover:text-blue-400">
                                    +91 8920504484
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col justify-between gap-4 border-t border-gray-800 py-6 text-[16px] sm:flex-row md:text-[17px] lg:text-[18px]">
                    <p>© {new Date().getFullYear()} ResizeTools. All rights reserved.</p>

                    <div className="flex flex-wrap gap-5">
                        <Link href="/privacy-policy" className="hover:text-blue-400">
                            Privacy Policy
                        </Link>
                        <Link href="/terms-and-conditions" className="hover:text-blue-400">
                            Terms & Conditions
                        </Link>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
