import { createPublicMetadata } from "@/modules/public-site/metadata";
import { HomePageContent } from "@/modules/public-site/pages";

export const metadata = createPublicMetadata("home");

export default function HomePage() {
  return <HomePageContent />;
}

