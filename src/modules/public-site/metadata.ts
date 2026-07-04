import type { Metadata } from "next";
import { translate } from "@/i18n";
import { publicBaseUrl, publicRoutes, type PublicPageId } from "./content";

export function getPublicText(key: string) {
  return translate(key, undefined, "en-US");
}

export function createPublicMetadata(pageId: PublicPageId): Metadata {
  const path = publicRoutes[pageId];
  const title = getPublicText(`publicSite.meta.${pageId}.title`);
  const description = getPublicText(`publicSite.meta.${pageId}.description`);
  const url = new URL(path, publicBaseUrl).toString();
  const siteName = getPublicText("publicSite.meta.siteName");

  return {
    metadataBase: new URL(publicBaseUrl),
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      type: "website",
      images: [
        {
          url: "/brand/celinai-public-hero.png",
          width: 1792,
          height: 1024,
          alt: getPublicText("publicSite.hero.imageAlt"),
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
