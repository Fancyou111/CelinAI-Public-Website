import { createPublicMetadata } from "@/modules/public-site/metadata";
import { SecurityPageContent } from "@/modules/public-site/pages";

export const metadata = createPublicMetadata("security");

export default function SecurityPage() {
  return <SecurityPageContent />;
}

