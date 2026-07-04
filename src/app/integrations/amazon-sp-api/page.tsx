import { createPublicMetadata } from "@/modules/public-site/metadata";
import { AmazonSpApiPageContent } from "@/modules/public-site/pages";

export const metadata = createPublicMetadata("amazonSpApi");

export default function AmazonSpApiPage() {
  return <AmazonSpApiPageContent />;
}

