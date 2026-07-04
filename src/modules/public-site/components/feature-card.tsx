"use client";

import type { PublicCard } from "../content";
import { usePublicSiteTranslation } from "../public-site-language";

const toneClasses: Record<NonNullable<PublicCard["tone"]>, string> = {
  primary: "border-[#DED9FF] bg-[#FFFFFF] text-[#6F5FE7]",
  secondary: "border-[#D6E1FF] bg-[#FFFFFF] text-[#4F7DF3]",
  cyan: "border-[#CFF5FF] bg-[#FFFFFF] text-[#0891B2]",
  slate: "border-[#E6E9EE] bg-[#FFFFFF] text-[#475569]",
};

export function LineIcon({ tone = "primary" }: { tone?: PublicCard["tone"] }) {
  return (
    <span
      aria-hidden="true"
      className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-md border ${toneClasses[tone ?? "primary"]}`}
    >
      <span className="absolute h-5 w-5 rounded-[6px] border-2 border-current" />
      <span className="absolute h-2 w-2 translate-x-[7px] -translate-y-[7px] rounded-full border-2 border-current bg-white" />
    </span>
  );
}

export function FeatureCard({ card }: { card: PublicCard }) {
  const { t } = usePublicSiteTranslation();

  return (
    <article className="h-full rounded-lg border border-[#E6E9EE] bg-white p-5 shadow-[0_10px_30px_rgba(17,24,39,0.04)]">
      <div className="flex items-start gap-4">
        <LineIcon tone={card.tone} />
        <div>
          <h3 className="text-base font-semibold text-[#111827]">{t(card.titleKey)}</h3>
          <p className="mt-2 text-sm leading-6 text-[#4B5563]">{t(card.descriptionKey)}</p>
        </div>
      </div>
      {card.detailKeys?.length ? (
        <ul className="mt-4 space-y-2 text-sm leading-6 text-[#4B5563]">
          {card.detailKeys.map((detailKey) => (
            <li key={detailKey} className="flex gap-2">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6F5FE7]" />
              <span>{t(detailKey)}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

