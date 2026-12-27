
export interface Blog {
    id: number;
    title: string;
    slug: string;
    description: string;
    category: string;
    image: string;
    author: string;
    date: string;
    readTime: string;
    content: string[];
    keywords: string[];
}

export const blogs: Blog[] = [
    {
        id: 1,
        title: "How to Resize an Image Without Losing Quality",
        slug: "resize-image-without-losing-quality",
        description:
            "Learn how to resize images online while maintaining their original quality using simple and effective techniques.",
        category: "Image Resizing",
        image:
            "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900",
        author: "Admin",
        date: "December 20, 2026",
        readTime: "5 min read",
        content: [
            "Images play an important role in websites, social media, documents, and digital communication. However, large images can increase loading times and make sharing difficult.",
            "Image resizing allows you to change the width and height of an image according to your requirements. To maintain quality, use the correct dimensions and avoid repeatedly resizing the same image.",
            "Choose a suitable image format such as JPEG, PNG, or WebP depending on the image type and intended use.",
            "You can use our online image resizer to adjust image dimensions quickly and easily without installing additional software."
        ],
        keywords: [
            "resize image online",
            "image resizing",
            "resize image without losing quality"
        ]
    },
    {
        id: 2,
        title: "How to Compress Images for Faster Website Loading",
        slug: "compress-images-for-faster-website",
        description:
            "Discover how image compression reduces file size and improves website performance.",
        category: "Image Compression",
        image:
            "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900",
        author: "Admin",
        date: "December 18, 2026",
        readTime: "4 min read",
        content: [
            "Website performance is important for user experience. Large images can increase page loading times and consume more bandwidth.",
            "Image compression reduces image file size while maintaining acceptable visual quality.",
            "Formats such as WebP and optimized JPEG can help reduce image sizes.",
            "Compress your images before uploading them to your website for better performance."
        ],
        keywords: [
            "compress images online",
            "image compression",
            "optimize website images"
        ]
    },
    {
        id: 3,
        title: "How to Resize a Signature for Online Documents",
        slug: "resize-signature-for-online-documents",
        description:
            "Learn how to resize your digital signature to meet the size requirements of online forms and documents.",
        category: "Signature Resizing",
        image:
            "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900",
        author: "Admin",
        date: "December 15, 2026",
        readTime: "4 min read",
        content: [
            "Digital signatures are commonly used for online applications, documents, and forms.",
            "Different websites may require different signature dimensions and file sizes.",
            "Before uploading a signature, check the required width, height, format, and file size.",
            "An online signature resizer can help you prepare your signature according to the required dimensions."
        ],
        keywords: [
            "resize signature online",
            "signature image resize",
            "digital signature size"
        ]
    },
    {
        id: 4,
        title: "JPG vs PNG vs WebP: Which Image Format Should You Use?",
        slug: "jpg-vs-png-vs-webp",
        description:
            "Understand the differences between JPG, PNG, and WebP image formats and when to use each.",
        category: "Image Formats",
        image:
            "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=900",
        author: "Admin",
        date: "December 12, 2026",
        readTime: "6 min read",
        content: [
            "Choosing the right image format can improve image quality, file size, and website performance.",
            "JPG is commonly used for photographs and images with many colors.",
            "PNG is useful for graphics requiring transparency and lossless image quality.",
            "WebP supports lossy and lossless compression and can provide smaller file sizes for web images.",
            "Choose the format that best matches your image quality and performance requirements."
        ],
        keywords: [
            "JPG vs PNG",
            "WebP format",
            "image formats"
        ]
    }
];

export function getBlogBySlug(slug: string) {
    return blogs.find((blog) => blog.slug === slug);
}
