import { createPublicMetadata } from "@/modules/public-site/metadata";
import { TermsPageContent } from "@/modules/public-site/pages";

export const metadata = createPublicMetadata("terms");

export default function TermsPage() {
  return <TermsPageContent />;
}

