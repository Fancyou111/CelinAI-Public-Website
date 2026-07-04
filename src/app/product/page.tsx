import { createPublicMetadata } from "@/modules/public-site/metadata";
import { ProductPageContent } from "@/modules/public-site/pages";

export const metadata = createPublicMetadata("product");

export default function ProductPage() {
  return <ProductPageContent />;
}

