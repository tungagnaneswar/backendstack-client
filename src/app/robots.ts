import { siteUrl } from "@/shared/constants/site";
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin", "/analytics", "/users", "/content", "/profile", "/dashboard", "/login", "/register"],
    },
    sitemap: siteUrl("/sitemap.xml"),
  };
}
