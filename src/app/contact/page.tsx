import { createPublicMetadata } from "@/modules/public-site/metadata";
import { ContactPageContent } from "@/modules/public-site/pages";

export const metadata = createPublicMetadata("contact");

export default function ContactPage() {
  return <ContactPageContent />;
}

