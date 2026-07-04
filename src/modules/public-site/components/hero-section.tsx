"use client";

import Image from "next/image";
import Link from "next/link";
import { publicRoutes } from "../content";
import { usePublicSiteTranslation } from "../public-site-language";

export function HeroSection() {
  const { t } = usePublicSiteTranslation();

  return (
    <section className="relative isolate overflow-hidden bg-white">
      <div className="absolute inset-0 -z-10">
        <Image src="/brand/celinai-public-hero.png" alt={t("publicSite.hero.imageAlt")} fill sizes="100vw" className="object-cover object-center" priority />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.98)_0%,rgba(255,255,255,0.9)_38%,rgba(255,255,255,0.32)_72%,rgba(255,255,255,0.62)_100%)]" />
      </div>

      <div className="mx-auto flex min-h-[430px] max-w-7xl items-center px-4 py-10 sm:min-h-[540px] sm:px-6 sm:py-12 lg:min-h-[600px] lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-normal text-[#6F5FE7]">{t("publicSite.hero.eyebrow")}</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-normal text-[#111827] sm:text-5xl lg:text-6xl">
            {t("publicSite.hero.title")}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#374151] sm:text-lg sm:leading-8">{t("publicSite.hero.subtitle")}</p>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#4B5563] sm:text-base sm:leading-7">{t("publicSite.hero.chineseSupport")}</p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            <Link href={publicRoutes.contact} className="inline-flex h-10 items-center justify-center rounded-md bg-[#6F5FE7] px-5 text-sm font-semibold text-white shadow-sm hover:bg-[#5B4DD6] sm:h-11">
              {t("publicSite.hero.requestDemo")}
            </Link>
            <Link href={publicRoutes.contact} className="inline-flex h-10 items-center justify-center rounded-md border border-[#D6E1FF] bg-white px-5 text-sm font-semibold text-[#4F7DF3] hover:bg-[#F6F9FF] sm:h-11">
              {t("publicSite.hero.contactUs")}
            </Link>
            <Link href="/login" className="inline-flex h-10 items-center justify-center rounded-md border border-[#E6E9EE] bg-white px-5 text-sm font-semibold text-[#111827] hover:bg-[#F7F8FC] sm:h-11">
              {t("publicSite.hero.login")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
