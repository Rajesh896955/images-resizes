
import type { MetadataRoute } from "next";

const SITE_URL = "https://www.yourdomain.com";

export default function sitemap(): MetadataRoute.Sitemap {
    const currentDate = new Date();

    const staticPages = [
        "",
        "/about",
        "/contact",
        "/tools",
        "/blog",
        "/privacy-policy",
        "/terms-and-conditions",
    ];

    return staticPages.map((page) => ({
        url: `${SITE_URL}${page}`,
        lastModified: currentDate,
        changeFrequency: page === "" ? "daily" : "monthly",
        priority: page === "" ? 1 : 0.7,
    }));
}