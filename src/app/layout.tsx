import type { Metadata } from "next";
import { PublicSiteLayout } from "@/modules/public-site/components/public-layout";
import { getPublicText } from "@/modules/public-site/metadata";
import "./globals.css";

const siteName = getPublicText("publicSite.meta.siteName");

export const metadata: Metadata = {
  metadataBase: new URL("https://celinai.com"),
  title: {
    default: getPublicText("publicSite.meta.home.title"),
    template: `%s | ${siteName}`,
  },
  description: getPublicText("publicSite.meta.home.description"),
  icons: {
    icon: "/brand/celinai-logo.png",
  },
  openGraph: {
    title: getPublicText("publicSite.meta.home.title"),
    description: getPublicText("publicSite.meta.home.description"),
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
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US">
      <body>
        <PublicSiteLayout>{children}</PublicSiteLayout>
      </body>
    </html>
  );
}
