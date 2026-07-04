"use client";

import Link from "next/link";
import {
  featureModules,
  homeCapabilityCards,
  integrationCommitments,
  integrationScopes,
  privacySections,
  productModules,
  publicRoutes,
  securityControls,
  dataSafetyStatements,
  termsSections,
  type PublicCard,
} from "./content";
import { usePublicSiteTranslation } from "./public-site-language";
import { ContactSection } from "./components/contact-section";
import { FeatureCard } from "./components/feature-card";
import { HeroSection } from "./components/hero-section";
import { SecuritySection } from "./components/security-section";

const amazonSellerSolutionCards: PublicCard[] = [
  {
    id: "operations",
    titleKey: "publicSite.solution.amazonSellers.card.operations.title",
    descriptionKey: "publicSite.solution.amazonSellers.card.operations.description",
    tone: "primary",
  },
  {
    id: "inventory",
    titleKey: "publicSite.solution.amazonSellers.card.inventory.title",
    descriptionKey: "publicSite.solution.amazonSellers.card.inventory.description",
    tone: "secondary",
  },
  {
    id: "profit",
    titleKey: "publicSite.solution.amazonSellers.card.profit.title",
    descriptionKey: "publicSite.solution.amazonSellers.card.profit.description",
    tone: "cyan",
  },
  {
    id: "governance",
    titleKey: "publicSite.solution.amazonSellers.card.governance.title",
    descriptionKey: "publicSite.solution.amazonSellers.card.governance.description",
    tone: "slate",
  },
];

const aboutCards: PublicCard[] = [
  {
    id: "focus",
    titleKey: "publicSite.about.card.focus.title",
    descriptionKey: "publicSite.about.card.focus.description",
    tone: "primary",
  },
  {
    id: "approach",
    titleKey: "publicSite.about.card.approach.title",
    descriptionKey: "publicSite.about.card.approach.description",
    tone: "secondary",
  },
  {
    id: "review",
    titleKey: "publicSite.about.card.review.title",
    descriptionKey: "publicSite.about.card.review.description",
    tone: "cyan",
  },
];

function SectionHeader({
  eyebrowKey,
  titleKey,
  descriptionKey,
}: {
  eyebrowKey: string;
  titleKey: string;
  descriptionKey: string;
}) {
  const { t } = usePublicSiteTranslation();

  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-normal text-[#6F5FE7]">{t(eyebrowKey)}</p>
      <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-normal text-[#111827] sm:text-5xl">{t(titleKey)}</h1>
      <p className="mt-4 text-base leading-7 text-[#4B5563]">{t(descriptionKey)}</p>
    </div>
  );
}

function StandardPageShell({
  eyebrowKey,
  titleKey,
  descriptionKey,
  children,
}: {
  eyebrowKey: string;
  titleKey: string;
  descriptionKey: string;
  children: React.ReactNode;
}) {
  return (
    <main>
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrowKey={eyebrowKey} titleKey={titleKey} descriptionKey={descriptionKey} />
        </div>
      </section>
      {children}
    </main>
  );
}

function CardGrid({ cards, columns = "three" }: { cards: PublicCard[]; columns?: "two" | "three" }) {
  return (
    <div className={columns === "two" ? "grid gap-4 md:grid-cols-2" : "grid gap-4 md:grid-cols-2 lg:grid-cols-3"}>
      {cards.map((card) => (
        <FeatureCard key={card.id} card={card} />
      ))}
    </div>
  );
}

function StatementList({ titleKey, statementKeys }: { titleKey: string; statementKeys: string[] }) {
  const { t } = usePublicSiteTranslation();

  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-[#DCD3FF] bg-[#FBFAFF] p-6">
          <h2 className="text-xl font-semibold text-[#111827]">{t(titleKey)}</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {statementKeys.map((statementKey) => (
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

export function HomePageContent() {
  const { t } = usePublicSiteTranslation();

  return (
    <main>
      <HeroSection />
      <section className="bg-[#F7F8FC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrowKey="publicSite.home.capabilities.eyebrow" titleKey="publicSite.home.capabilities.title" descriptionKey="publicSite.home.capabilities.description" />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {homeCapabilityCards.map((card) => (
              <FeatureCard key={card.id} card={card} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-normal text-[#6F5FE7]">{t("publicSite.home.integration.eyebrow")}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-[#111827]">{t("publicSite.home.integration.title")}</h2>
            <p className="mt-4 text-base leading-7 text-[#4B5563]">{t("publicSite.home.integration.description")}</p>
            <Link href={publicRoutes.amazonSpApi} className="mt-6 inline-flex h-11 items-center justify-center rounded-md bg-[#6F5FE7] px-5 text-sm font-semibold text-white hover:bg-[#5B4DD6]">
              {t("publicSite.home.integration.cta")}
            </Link>
          </div>
          <div className="rounded-lg border border-[#D6E1FF] bg-[#F6F9FF] p-6">
            <h3 className="text-lg font-semibold text-[#111827]">{t("publicSite.home.integration.cardTitle")}</h3>
            <p className="mt-4 text-base leading-7 text-[#4B5563]">{t("publicSite.home.integration.cardText")}</p>
          </div>
        </div>
      </section>

      <SecuritySection />
      <ContactSection compact />
    </main>
  );
}

export function ProductPageContent() {
  const { t } = usePublicSiteTranslation();

  return (
    <StandardPageShell eyebrowKey="publicSite.product.eyebrow" titleKey="publicSite.product.title" descriptionKey="publicSite.product.description">
      <section className="bg-[#F7F8FC] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CardGrid cards={productModules} />
        </div>
      </section>
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-[#E6E9EE] bg-white p-6">
            <h2 className="text-xl font-semibold text-[#111827]">{t("publicSite.product.dataUseTitle")}</h2>
            <p className="mt-4 text-base leading-7 text-[#4B5563]">{t("publicSite.product.dataUseDescription")}</p>
          </div>
        </div>
      </section>
    </StandardPageShell>
  );
}

export function FeaturesPageContent() {
  return (
    <StandardPageShell eyebrowKey="publicSite.features.eyebrow" titleKey="publicSite.features.title" descriptionKey="publicSite.features.description">
      <section className="bg-[#F7F8FC] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CardGrid cards={featureModules} />
        </div>
      </section>
    </StandardPageShell>
  );
}

export function AmazonSellersPageContent() {
  return (
    <StandardPageShell eyebrowKey="publicSite.solution.amazonSellers.eyebrow" titleKey="publicSite.solution.amazonSellers.title" descriptionKey="publicSite.solution.amazonSellers.description">
      <section className="bg-[#F7F8FC] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CardGrid cards={amazonSellerSolutionCards} columns="two" />
        </div>
      </section>
      <ContactSection compact />
    </StandardPageShell>
  );
}

export function AmazonSpApiPageContent() {
  const { t } = usePublicSiteTranslation();

  return (
    <StandardPageShell eyebrowKey="publicSite.integration.eyebrow" titleKey="publicSite.integration.title" descriptionKey="publicSite.integration.description">
      <section className="bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="max-w-4xl text-base leading-7 text-[#4B5563]">{t("publicSite.integration.body")}</p>
        </div>
      </section>
      <section className="bg-[#F7F8FC] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-[#111827]">{t("publicSite.integration.scopesTitle")}</h2>
          <div className="mt-6">
            <CardGrid cards={integrationScopes} />
          </div>
        </div>
      </section>
      <StatementList titleKey="publicSite.integration.commitmentTitle" statementKeys={integrationCommitments} />
    </StandardPageShell>
  );
}

export function SecurityPageContent() {
  return (
    <StandardPageShell eyebrowKey="publicSite.security.eyebrow" titleKey="publicSite.security.title" descriptionKey="publicSite.security.description">
      <section className="bg-[#F7F8FC] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CardGrid cards={securityControls} />
        </div>
      </section>
      <StatementList titleKey="publicSite.security.statement.title" statementKeys={dataSafetyStatements} />
    </StandardPageShell>
  );
}

export function PrivacyPageContent() {
  return (
    <StandardPageShell eyebrowKey="publicSite.privacy.eyebrow" titleKey="publicSite.privacy.title" descriptionKey="publicSite.privacy.description">
      <section className="bg-[#F7F8FC] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CardGrid cards={privacySections} columns="two" />
        </div>
      </section>
    </StandardPageShell>
  );
}

export function TermsPageContent() {
  return (
    <StandardPageShell eyebrowKey="publicSite.terms.eyebrow" titleKey="publicSite.terms.title" descriptionKey="publicSite.terms.description">
      <section className="bg-[#F7F8FC] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CardGrid cards={termsSections} columns="two" />
        </div>
      </section>
    </StandardPageShell>
  );
}

export function ContactPageContent() {
  return (
    <main>
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrowKey="publicSite.contact.eyebrow" titleKey="publicSite.contact.pageTitle" descriptionKey="publicSite.contact.pageDescription" />
        </div>
      </section>
      <ContactSection />
    </main>
  );
}

export function AboutPageContent() {
  const { t } = usePublicSiteTranslation();

  return (
    <StandardPageShell eyebrowKey="publicSite.about.eyebrow" titleKey="publicSite.about.title" descriptionKey="publicSite.about.description">
      <section className="bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="max-w-4xl text-base leading-7 text-[#4B5563]">{t("publicSite.about.body")}</p>
        </div>
      </section>
      <section className="bg-[#F7F8FC] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CardGrid cards={aboutCards} columns="three" />
        </div>
      </section>
    </StandardPageShell>
  );
}

export function NotFoundPageContent() {
  const { t } = usePublicSiteTranslation();

  return (
    <main className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-normal text-[#6F5FE7]">{t("publicSite.notFound.eyebrow")}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-normal text-[#111827]">{t("publicSite.notFound.title")}</h1>
        <p className="mt-4 text-base leading-7 text-[#4B5563]">{t("publicSite.notFound.description")}</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href={publicRoutes.home} className="inline-flex h-11 items-center justify-center rounded-md bg-[#6F5FE7] px-5 text-sm font-semibold text-white hover:bg-[#5B4DD6]">
            {t("publicSite.notFound.home")}
          </Link>
          <Link href={publicRoutes.contact} className="inline-flex h-11 items-center justify-center rounded-md border border-[#D6E1FF] bg-white px-5 text-sm font-semibold text-[#4F7DF3] hover:bg-[#F6F9FF]">
            {t("publicSite.notFound.contact")}
          </Link>
        </div>
      </div>
    </main>
  );
}

