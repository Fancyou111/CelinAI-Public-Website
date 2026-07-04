"use client";

import Link from "next/link";
import { footerPrimaryLinks, footerTrustLinks, publicContactEmail } from "../content";
import { usePublicSiteTranslation } from "../public-site-language";

export function PublicFooter() {
  const { t } = usePublicSiteTranslation();

  return (
    <footer className="border-t border-[#E6E9EE] bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <div className="text-lg font-semibold text-[#111827]">{t("publicSite.brand")}</div>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#4B5563]">{t("publicSite.footer.description")}</p>
          <a className="mt-4 inline-flex text-sm font-semibold text-[#6F5FE7] hover:text-[#5B4DD6]" href={`mailto:${publicContactEmail}`}>
            {publicContactEmail}
          </a>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-[#111827]">{t("publicSite.footer.platformTitle")}</h2>
          <div className="mt-3 grid gap-2">
            {footerPrimaryLinks.map((item) => (
              <Link key={item.href} className="text-sm text-[#4B5563] hover:text-[#111827]" href={item.href}>
                {t(item.labelKey)}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-[#111827]">{t("publicSite.footer.trustTitle")}</h2>
          <div className="mt-3 grid gap-2">
            {footerTrustLinks.map((item) => (
              <Link key={item.href} className="text-sm text-[#4B5563] hover:text-[#111827]" href={item.href}>
                {t(item.labelKey)}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-[#E6E9EE] py-4">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 text-xs text-[#6B7280] sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <span>{t("publicSite.footer.copyright")}</span>
          <span>{t("publicSite.footer.amazonNotice")}</span>
        </div>
      </div>
    </footer>
  );
}

