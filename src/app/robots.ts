import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: ["/"], disallow: ["/api/", "/auth/"] },
    ],
    sitemap: "https://sub2sub.com/sitemap.xml",
  };
}
