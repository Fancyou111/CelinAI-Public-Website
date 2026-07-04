import { createPublicMetadata } from "@/modules/public-site/metadata";
import { AboutPageContent } from "@/modules/public-site/pages";

export const metadata = createPublicMetadata("about");

export default function AboutPage() {
  return <AboutPageContent />;
}

