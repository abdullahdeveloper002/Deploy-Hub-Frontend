import { siteUrl } from "@/shared/lib/site";

// /robots.txt: tells Google where the sitemap is and which pages are private.
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/dashboard/settings", "/login", "/signup"] },
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
