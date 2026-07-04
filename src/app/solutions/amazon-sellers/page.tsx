import { createPublicMetadata } from "@/modules/public-site/metadata";
import { AmazonSellersPageContent } from "@/modules/public-site/pages";

export const metadata = createPublicMetadata("amazonSellers");

export default function AmazonSellersPage() {
  return <AmazonSellersPageContent />;
}

