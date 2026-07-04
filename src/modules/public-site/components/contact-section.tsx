"use client";

import { contactDetailKeys, publicContactEmail, publicContactPhone } from "../content";
import { usePublicSiteTranslation } from "../public-site-language";

export function ContactSection({ compact = false }: { compact?: boolean }) {
  const { t } = usePublicSiteTranslation();

  return (
    <section className={compact ? "bg-white py-12" : "bg-white py-16"}>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-normal text-[#6F5FE7]">{t("publicSite.contact.eyebrow")}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-normal text-[#111827]">{t("publicSite.contact.title")}</h2>
          <p className="mt-4 text-base leading-7 text-[#4B5563]">{t("publicSite.contact.description")}</p>
          <div className="mt-6 grid gap-3">
            {contactDetailKeys.map((detailKey) => (
              <div key={detailKey} className="rounded-lg border border-[#E6E9EE] bg-[#F7F8FC] p-4 text-sm leading-6 text-[#4B5563]">
                {t(detailKey, { email: publicContactEmail, phone: publicContactPhone })}
              </div>
            ))}
          </div>
        </div>

        <form action={`mailto:${publicContactEmail}`} method="post" encType="text/plain" className="rounded-lg border border-[#E6E9EE] bg-white p-5 shadow-[0_10px_30px_rgba(17,24,39,0.04)]">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold text-[#111827]">
              {t("publicSite.contact.form.name")}
              <input name="name" className="h-11 rounded-md border border-[#E6E9EE] px-3 text-sm font-normal text-[#111827] outline-none focus:border-[#6F5FE7]" placeholder={t("publicSite.contact.form.namePlaceholder")} />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-[#111827]">
              {t("publicSite.contact.form.email")}
              <input
                name="email"
                type="email"
                className="h-11 rounded-md border border-[#E6E9EE] px-3 text-sm font-normal text-[#111827] outline-none focus:border-[#6F5FE7]"
                placeholder={t("publicSite.contact.form.emailPlaceholder")}
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-[#111827] sm:col-span-2">
              {t("publicSite.contact.form.company")}
              <input name="company" className="h-11 rounded-md border border-[#E6E9EE] px-3 text-sm font-normal text-[#111827] outline-none focus:border-[#6F5FE7]" placeholder={t("publicSite.contact.form.companyPlaceholder")} />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-[#111827] sm:col-span-2">
              {t("publicSite.contact.form.message")}
              <textarea
                name="message"
                rows={5}
                className="rounded-md border border-[#E6E9EE] px-3 py-3 text-sm font-normal text-[#111827] outline-none focus:border-[#6F5FE7]"
                placeholder={t("publicSite.contact.form.messagePlaceholder")}
              />
            </label>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs leading-5 text-[#6B7280]">{t("publicSite.contact.form.notice", { email: publicContactEmail })}</p>
            <button type="submit" className="inline-flex h-11 items-center justify-center rounded-md bg-[#6F5FE7] px-5 text-sm font-semibold text-white hover:bg-[#5B4DD6]">
              {t("publicSite.contact.form.submit")}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
