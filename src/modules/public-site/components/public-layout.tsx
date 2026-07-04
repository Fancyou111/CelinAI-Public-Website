"use client";

import { PublicSiteLanguageProvider } from "../public-site-language";
import { PublicFooter } from "./public-footer";
import { PublicHeader } from "./public-header";

export function PublicSiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <PublicSiteLanguageProvider>
      <div className="min-h-screen bg-[#F7F8FC] text-[#111827]">
        <PublicHeader />
        {children}
        <PublicFooter />
      </div>
    </PublicSiteLanguageProvider>
  );
}

