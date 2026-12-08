import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://sub2sub.com";

  const pages = [
    "/",
    "/video-discovery",
    "/youtube-growth",
    "/how-it-works",
    "/about",
    "/creators",
    "/topics",
    "/guides",
    "/glossary",
    "/faq",
    "/terms",
    "/privacy",
    "/refund",
    "/community-guidelines",
    "/contact",
    "/account-deletion",
    "/youtube-title-generator",
    "/youtube-tag-generator",
    "/youtube-thumbnail-maker",
    "/youtube-shorts-upload",
    "/youtube-watch-hours",
    "/tools/watch-time-calculator",
    "/tools/4000-watch-hours-planner",
    "/tools/views-to-watch-hours",
    "/tools/youtube-earnings-rpm",
    "/tools/title-tag-generator",
    "/tools/channel-growth-audit",
    "/tools",
    "/blog",
    "/blog/how-sub2sub-works",
    "/blog/how-to-get-1000-subscribers",
    "/blog/youtube-algorithm-tips",
    "/blog/increase-youtube-views-organically",
    "/blog/youtube-watch-time-tips",
    "/blog/free-youtube-promotion",
    "/blog/youtube-channel-growth",
    "/blog/how-to-monetize-youtube-fast",
    "/blog/youtube-seo-guide",
    "/creators/kailjeze",
  ];

  return pages.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: path === "/" ? "daily" : "weekly",
    priority: path === "/" ? 1.0 : path === "/how-it-works" ? 0.95 : 0.85,
  }));
}
