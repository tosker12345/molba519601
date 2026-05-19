
import { MetadataRoute } from "next";
import { env } from "@qwasdjxc/env/env.client";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/admin/",
    },
    sitemap: `${env.clientHttpUri}/sitemap.xml`,
  };
}
  