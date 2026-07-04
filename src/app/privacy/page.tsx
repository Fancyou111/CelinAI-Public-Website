import { createPublicMetadata } from "@/modules/public-site/metadata";
import { PrivacyPageContent } from "@/modules/public-site/pages";

export const metadata = createPublicMetadata("privacy");

export default function PrivacyPage() {
  return <PrivacyPageContent />;
}

