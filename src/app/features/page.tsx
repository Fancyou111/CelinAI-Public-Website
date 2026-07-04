import { createPublicMetadata } from "@/modules/public-site/metadata";
import { FeaturesPageContent } from "@/modules/public-site/pages";

export const metadata = createPublicMetadata("features");

export default function FeaturesPage() {
  return <FeaturesPageContent />;
}

