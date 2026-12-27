
import type { Metadata } from "next";
import "./globals.css";


import Footer from "./components/footer";
import Header from "./components/header";


export const metadata: Metadata = {
  title: "ResizeTools - Free Online Image Resizing Tools",
  description:
    "Resize, compress, crop and convert images online for free. Easy-to-use photo and signature resizing tools.",
  icons: {
    icon: "/images/logo.avif",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
