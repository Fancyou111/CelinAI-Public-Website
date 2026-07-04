"use client";

import { dataSafetyStatements, homeSecurityCards } from "../content";
import { usePublicSiteTranslation } from "../public-site-language";
import { FeatureCard } from "./feature-card";

export function SecuritySection() {
  const { t } = usePublicSiteTranslation();

  return (
    <section className="bg-[#F7F8FC] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-normal text-[#6F5FE7]">{t("publicSite.home.security.eyebrow")}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-normal text-[#111827]">{t("publicSite.home.security.title")}</h2>
          <p className="mt-4 text-base leading-7 text-[#4B5563]">{t("publicSite.home.security.description")}</p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {homeSecurityCards.map((card) => (
            <FeatureCard key={card.id} card={card} />
          ))}
        </div>

        <div className="mt-8 rounded-lg border border-[#DCD3FF] bg-white p-6">
          <h3 className="text-base font-semibold text-[#111827]">{t("publicSite.security.statement.title")}</h3>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {dataSafetyStatements.map((statementKey) => (
              <div key={statementKey} className="flex gap-3 text-sm leading-6 text-[#4B5563]">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#6F5FE7]" />
                <span>{t(statementKey)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

