"use client";

import Image from "next/image";
import Link from "next/link";
import { publicNavLinks, publicRoutes } from "../content";
import { usePublicSiteTranslation } from "../public-site-language";

export function PublicHeader() {
  const { language, setLanguage, t } = usePublicSiteTranslation();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E9EE] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link href={publicRoutes.home} className="flex items-center gap-3" aria-label={t("publicSite.header.homeLabel")}>
            <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-md border border-[#E6E9EE] bg-white shadow-sm">
              <Image src="/brand/celinai-logo.png" alt={t("publicSite.brandLogoAlt")} width={40} height={40} className="h-full w-full object-contain" priority />
            </span>
            <span className="text-lg font-semibold tracking-normal text-[#111827]">{t("publicSite.brand")}</span>
          </Link>

          <Link
            href="/login"
            className="inline-flex h-9 items-center justify-center rounded-md border border-[#DCD3FF] bg-white px-3 text-sm font-semibold text-[#6F5FE7] hover:bg-[#F8F6FF] lg:hidden"
          >
            {t("publicSite.nav.login")}
          </Link>
        </div>

        <nav className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 text-sm text-[#4B5563] lg:overflow-visible lg:pb-0" aria-label={t("publicSite.header.navLabel")}>
          {publicNavLinks.map((item) => (
            <Link key={item.href} href={item.href} className="shrink-0 rounded-md px-3 py-2 font-medium hover:bg-[#F7F8FC] hover:text-[#111827]">
              {t(item.labelKey)}
            </Link>
          ))}
          <div className="ml-0 flex shrink-0 items-center rounded-md border border-[#E6E9EE] bg-[#F7F8FC] p-1 lg:ml-2">
            <button
              type="button"
              aria-pressed={language === "en-US"}
              className={`h-8 rounded-[6px] px-3 text-xs font-semibold ${language === "en-US" ? "bg-white text-[#6F5FE7] shadow-sm" : "text-[#4B5563]"}`}
              onClick={() => setLanguage("en-US")}
            >
              {t("publicSite.language.english")}
            </button>
            <button
              type="button"
              aria-pressed={language === "zh-CN"}
              className={`h-8 rounded-[6px] px-3 text-xs font-semibold ${language === "zh-CN" ? "bg-white text-[#6F5FE7] shadow-sm" : "text-[#4B5563]"}`}
              onClick={() => setLanguage("zh-CN")}
            >
              {t("publicSite.language.chinese")}
            </button>
          </div>
          <Link
            href="/login"
            className="hidden h-9 items-center justify-center rounded-md bg-[#6F5FE7] px-4 text-sm font-semibold text-white shadow-sm hover:bg-[#5B4DD6] lg:inline-flex"
          >
            {t("publicSite.nav.login")}
          </Link>
        </nav>
      </div>
    </header>
  );
}
