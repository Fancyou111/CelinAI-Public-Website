import type { MetadataRoute } from "next";
import { publicBaseUrl } from "@/modules/public-site/content";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/product", "/features", "/solutions/amazon-sellers", "/integrations/amazon-sp-api", "/security", "/privacy", "/terms", "/contact", "/about"],
      disallow: ["/api/", "/dashboard/", "/growth/", "/settings/", "/operations/", "/creative/", "/products/", "/sales/", "/advertising/", "/fba/", "/warehouse/", "/analytics/", "/finance/", "/workflow/"],
    },
    sitemap: `${publicBaseUrl}/sitemap.xml`,
    host: publicBaseUrl,
  };
}
