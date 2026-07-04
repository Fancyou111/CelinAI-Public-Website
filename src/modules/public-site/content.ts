export type PublicPageId =
  | "home"
  | "product"
  | "features"
  | "amazonSellers"
  | "amazonSpApi"
  | "security"
  | "privacy"
  | "terms"
  | "contact"
  | "about";

export type PublicCard = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  detailKeys?: string[];
  tone?: "primary" | "secondary" | "cyan" | "slate";
};

export const publicBaseUrl = "https://celinai.com";
export const publicContactEmail = "aiskill@celinai.com";
export const publicContactPhone = "15974107516";

export const publicRoutes: Record<PublicPageId, string> = {
  home: "/",
  product: "/product",
  features: "/features",
  amazonSellers: "/solutions/amazon-sellers",
  amazonSpApi: "/integrations/amazon-sp-api",
  security: "/security",
  privacy: "/privacy",
  terms: "/terms",
  contact: "/contact",
  about: "/about",
};

export const publicReviewPaths = [
  publicRoutes.home,
  publicRoutes.product,
  publicRoutes.features,
  publicRoutes.amazonSellers,
  publicRoutes.amazonSpApi,
  publicRoutes.security,
  publicRoutes.privacy,
  publicRoutes.terms,
  publicRoutes.contact,
  publicRoutes.about,
];

export const publicNavLinks = [
  { href: publicRoutes.product, labelKey: "publicSite.nav.product" },
  { href: publicRoutes.features, labelKey: "publicSite.nav.features" },
  { href: publicRoutes.amazonSpApi, labelKey: "publicSite.nav.amazonSpApi" },
  { href: publicRoutes.security, labelKey: "publicSite.nav.security" },
  { href: publicRoutes.contact, labelKey: "publicSite.nav.contact" },
];

export const footerPrimaryLinks = [
  { href: publicRoutes.product, labelKey: "publicSite.footer.product" },
  { href: publicRoutes.features, labelKey: "publicSite.footer.features" },
  { href: publicRoutes.amazonSellers, labelKey: "publicSite.footer.amazonSellers" },
  { href: publicRoutes.amazonSpApi, labelKey: "publicSite.footer.amazonSpApi" },
];

export const footerTrustLinks = [
  { href: publicRoutes.security, labelKey: "publicSite.footer.security" },
  { href: publicRoutes.privacy, labelKey: "publicSite.footer.privacy" },
  { href: publicRoutes.terms, labelKey: "publicSite.footer.terms" },
  { href: publicRoutes.contact, labelKey: "publicSite.footer.contact" },
  { href: publicRoutes.about, labelKey: "publicSite.footer.about" },
];

export const homeCapabilityCards: PublicCard[] = [
  {
    id: "sales-listing",
    titleKey: "publicSite.home.capability.salesListing.title",
    descriptionKey: "publicSite.home.capability.salesListing.description",
    tone: "primary",
  },
  {
    id: "product-sku",
    titleKey: "publicSite.home.capability.productSku.title",
    descriptionKey: "publicSite.home.capability.productSku.description",
    tone: "secondary",
  },
  {
    id: "advertising",
    titleKey: "publicSite.home.capability.advertising.title",
    descriptionKey: "publicSite.home.capability.advertising.description",
    tone: "cyan",
  },
  {
    id: "fba-inventory",
    titleKey: "publicSite.home.capability.fbaInventory.title",
    descriptionKey: "publicSite.home.capability.fbaInventory.description",
    tone: "primary",
  },
  {
    id: "workflow-kpi",
    titleKey: "publicSite.home.capability.workflowKpi.title",
    descriptionKey: "publicSite.home.capability.workflowKpi.description",
    tone: "secondary",
  },
  {
    id: "finance-reports",
    titleKey: "publicSite.home.capability.financeReports.title",
    descriptionKey: "publicSite.home.capability.financeReports.description",
    tone: "slate",
  },
  {
    id: "ai-assisted",
    titleKey: "publicSite.home.capability.aiAssisted.title",
    descriptionKey: "publicSite.home.capability.aiAssisted.description",
    tone: "cyan",
  },
];

export const homeSecurityCards: PublicCard[] = [
  {
    id: "encrypted-credentials",
    titleKey: "publicSite.home.security.encryptedCredentials.title",
    descriptionKey: "publicSite.home.security.encryptedCredentials.description",
    tone: "primary",
  },
  {
    id: "role-access",
    titleKey: "publicSite.home.security.roleAccess.title",
    descriptionKey: "publicSite.home.security.roleAccess.description",
    tone: "secondary",
  },
  {
    id: "audit-logs",
    titleKey: "publicSite.home.security.auditLogs.title",
    descriptionKey: "publicSite.home.security.auditLogs.description",
    tone: "slate",
  },
  {
    id: "data-minimization",
    titleKey: "publicSite.home.security.dataMinimization.title",
    descriptionKey: "publicSite.home.security.dataMinimization.description",
    tone: "cyan",
  },
  {
    id: "secure-api",
    titleKey: "publicSite.home.security.secureApi.title",
    descriptionKey: "publicSite.home.security.secureApi.description",
    tone: "primary",
  },
];

export const productModules: PublicCard[] = [
  {
    id: "operations",
    titleKey: "publicSite.product.module.operations.title",
    descriptionKey: "publicSite.product.module.operations.description",
    tone: "primary",
  },
  {
    id: "creative",
    titleKey: "publicSite.product.module.creative.title",
    descriptionKey: "publicSite.product.module.creative.description",
    tone: "secondary",
  },
  {
    id: "products",
    titleKey: "publicSite.product.module.products.title",
    descriptionKey: "publicSite.product.module.products.description",
    tone: "cyan",
  },
  {
    id: "sales",
    titleKey: "publicSite.product.module.sales.title",
    descriptionKey: "publicSite.product.module.sales.description",
    tone: "primary",
  },
  {
    id: "advertising",
    titleKey: "publicSite.product.module.advertising.title",
    descriptionKey: "publicSite.product.module.advertising.description",
    tone: "secondary",
  },
  {
    id: "fba",
    titleKey: "publicSite.product.module.fba.title",
    descriptionKey: "publicSite.product.module.fba.description",
    tone: "cyan",
  },
  {
    id: "warehouse",
    titleKey: "publicSite.product.module.warehouse.title",
    descriptionKey: "publicSite.product.module.warehouse.description",
    tone: "slate",
  },
  {
    id: "analytics",
    titleKey: "publicSite.product.module.analytics.title",
    descriptionKey: "publicSite.product.module.analytics.description",
    tone: "primary",
  },
  {
    id: "finance",
    titleKey: "publicSite.product.module.finance.title",
    descriptionKey: "publicSite.product.module.finance.description",
    tone: "secondary",
  },
  {
    id: "workflow",
    titleKey: "publicSite.product.module.workflow.title",
    descriptionKey: "publicSite.product.module.workflow.description",
    tone: "cyan",
  },
  {
    id: "settings",
    titleKey: "publicSite.product.module.settings.title",
    descriptionKey: "publicSite.product.module.settings.description",
    tone: "slate",
  },
];

export const featureModules: PublicCard[] = [
  {
    id: "workflow",
    titleKey: "publicSite.features.workflow.title",
    descriptionKey: "publicSite.features.workflow.description",
    tone: "primary",
  },
  {
    id: "operations",
    titleKey: "publicSite.features.operations.title",
    descriptionKey: "publicSite.features.operations.description",
    tone: "secondary",
  },
  {
    id: "creative",
    titleKey: "publicSite.features.creative.title",
    descriptionKey: "publicSite.features.creative.description",
    tone: "cyan",
  },
  {
    id: "products",
    titleKey: "publicSite.features.products.title",
    descriptionKey: "publicSite.features.products.description",
    tone: "primary",
  },
  {
    id: "sales",
    titleKey: "publicSite.features.sales.title",
    descriptionKey: "publicSite.features.sales.description",
    tone: "secondary",
  },
  {
    id: "advertising",
    titleKey: "publicSite.features.advertising.title",
    descriptionKey: "publicSite.features.advertising.description",
    tone: "cyan",
  },
  {
    id: "fba",
    titleKey: "publicSite.features.fba.title",
    descriptionKey: "publicSite.features.fba.description",
    tone: "primary",
  },
  {
    id: "finance",
    titleKey: "publicSite.features.finance.title",
    descriptionKey: "publicSite.features.finance.description",
    tone: "secondary",
  },
  {
    id: "settings",
    titleKey: "publicSite.features.settings.title",
    descriptionKey: "publicSite.features.settings.description",
    tone: "slate",
  },
];

export const integrationScopes: PublicCard[] = [
  {
    id: "listings-catalog",
    titleKey: "publicSite.integration.scope.listingsCatalog.title",
    descriptionKey: "publicSite.integration.scope.listingsCatalog.description",
    tone: "primary",
  },
  {
    id: "orders",
    titleKey: "publicSite.integration.scope.orders.title",
    descriptionKey: "publicSite.integration.scope.orders.description",
    tone: "secondary",
  },
  {
    id: "reports",
    titleKey: "publicSite.integration.scope.reports.title",
    descriptionKey: "publicSite.integration.scope.reports.description",
    tone: "cyan",
  },
  {
    id: "fba-inventory",
    titleKey: "publicSite.integration.scope.fbaInventory.title",
    descriptionKey: "publicSite.integration.scope.fbaInventory.description",
    tone: "primary",
  },
  {
    id: "pricing-fees",
    titleKey: "publicSite.integration.scope.pricingFees.title",
    descriptionKey: "publicSite.integration.scope.pricingFees.description",
    tone: "secondary",
  },
  {
    id: "notifications",
    titleKey: "publicSite.integration.scope.notifications.title",
    descriptionKey: "publicSite.integration.scope.notifications.description",
    tone: "cyan",
  },
  {
    id: "feeds-listing-updates",
    titleKey: "publicSite.integration.scope.feedsListingUpdates.title",
    descriptionKey: "publicSite.integration.scope.feedsListingUpdates.description",
    tone: "slate",
  },
];

export const integrationCommitments = [
  "publicSite.integration.commitment.authorization",
  "publicSite.integration.commitment.noSale",
  "publicSite.integration.commitment.noBuyerMarketing",
  "publicSite.integration.commitment.credentialSecurity",
];

export const securityControls: PublicCard[] = [
  {
    id: "data-encryption",
    titleKey: "publicSite.security.control.dataEncryption.title",
    descriptionKey: "publicSite.security.control.dataEncryption.description",
    tone: "primary",
  },
  {
    id: "access-control",
    titleKey: "publicSite.security.control.accessControl.title",
    descriptionKey: "publicSite.security.control.accessControl.description",
    tone: "secondary",
  },
  {
    id: "audit-logs",
    titleKey: "publicSite.security.control.auditLogs.title",
    descriptionKey: "publicSite.security.control.auditLogs.description",
    tone: "cyan",
  },
  {
    id: "data-minimization",
    titleKey: "publicSite.security.control.dataMinimization.title",
    descriptionKey: "publicSite.security.control.dataMinimization.description",
    tone: "primary",
  },
  {
    id: "credential-protection",
    titleKey: "publicSite.security.control.credentialProtection.title",
    descriptionKey: "publicSite.security.control.credentialProtection.description",
    tone: "secondary",
  },
  {
    id: "incident-response",
    titleKey: "publicSite.security.control.incidentResponse.title",
    descriptionKey: "publicSite.security.control.incidentResponse.description",
    tone: "slate",
  },
  {
    id: "ai-data-safety",
    titleKey: "publicSite.security.control.aiDataSafety.title",
    descriptionKey: "publicSite.security.control.aiDataSafety.description",
    tone: "cyan",
  },
];

export const dataSafetyStatements = [
  "publicSite.security.statement.explicitAuthorization",
  "publicSite.security.statement.businessUse",
  "publicSite.security.statement.encryptsCredentials",
  "publicSite.security.statement.noThirdPartySale",
  "publicSite.security.statement.noBuyerMarketing",
];

export const privacySections: PublicCard[] = [
  {
    id: "data-collect",
    titleKey: "publicSite.privacy.section.dataCollect.title",
    descriptionKey: "publicSite.privacy.section.dataCollect.description",
    detailKeys: [
      "publicSite.privacy.section.dataCollect.sellerAccount",
      "publicSite.privacy.section.dataCollect.listing",
      "publicSite.privacy.section.dataCollect.order",
      "publicSite.privacy.section.dataCollect.inventory",
      "publicSite.privacy.section.dataCollect.advertising",
      "publicSite.privacy.section.dataCollect.userAccount",
      "publicSite.privacy.section.dataCollect.logs",
    ],
    tone: "primary",
  },
  {
    id: "data-use",
    titleKey: "publicSite.privacy.section.dataUse.title",
    descriptionKey: "publicSite.privacy.section.dataUse.description",
    detailKeys: [
      "publicSite.privacy.section.dataUse.erp",
      "publicSite.privacy.section.dataUse.listing",
      "publicSite.privacy.section.dataUse.orders",
      "publicSite.privacy.section.dataUse.inventory",
      "publicSite.privacy.section.dataUse.advertising",
      "publicSite.privacy.section.dataUse.finance",
      "publicSite.privacy.section.dataUse.workflow",
    ],
    tone: "secondary",
  },
  {
    id: "not-do",
    titleKey: "publicSite.privacy.section.notDo.title",
    descriptionKey: "publicSite.privacy.section.notDo.description",
    detailKeys: [
      "publicSite.privacy.section.notDo.noSale",
      "publicSite.privacy.section.notDo.noUnauthorizedSharing",
      "publicSite.privacy.section.notDo.noBuyerMarketing",
      "publicSite.privacy.section.notDo.noCredentialExposure",
    ],
    tone: "cyan",
  },
  {
    id: "security",
    titleKey: "publicSite.privacy.section.security.title",
    descriptionKey: "publicSite.privacy.section.security.description",
    tone: "primary",
  },
  {
    id: "retention",
    titleKey: "publicSite.privacy.section.retention.title",
    descriptionKey: "publicSite.privacy.section.retention.description",
    tone: "secondary",
  },
  {
    id: "user-access",
    titleKey: "publicSite.privacy.section.userAccess.title",
    descriptionKey: "publicSite.privacy.section.userAccess.description",
    tone: "slate",
  },
  {
    id: "contact",
    titleKey: "publicSite.privacy.section.contact.title",
    descriptionKey: "publicSite.privacy.section.contact.description",
    tone: "cyan",
  },
];

export const termsSections: PublicCard[] = [
  {
    id: "service-description",
    titleKey: "publicSite.terms.section.serviceDescription.title",
    descriptionKey: "publicSite.terms.section.serviceDescription.description",
    tone: "primary",
  },
  {
    id: "authorized-use",
    titleKey: "publicSite.terms.section.authorizedUse.title",
    descriptionKey: "publicSite.terms.section.authorizedUse.description",
    tone: "secondary",
  },
  {
    id: "user-responsibilities",
    titleKey: "publicSite.terms.section.userResponsibilities.title",
    descriptionKey: "publicSite.terms.section.userResponsibilities.description",
    tone: "cyan",
  },
  {
    id: "api-credentials",
    titleKey: "publicSite.terms.section.apiCredentials.title",
    descriptionKey: "publicSite.terms.section.apiCredentials.description",
    tone: "primary",
  },
  {
    id: "data-usage",
    titleKey: "publicSite.terms.section.dataUsage.title",
    descriptionKey: "publicSite.terms.section.dataUsage.description",
    tone: "secondary",
  },
  {
    id: "prohibited-use",
    titleKey: "publicSite.terms.section.prohibitedUse.title",
    descriptionKey: "publicSite.terms.section.prohibitedUse.description",
    tone: "cyan",
  },
  {
    id: "availability",
    titleKey: "publicSite.terms.section.availability.title",
    descriptionKey: "publicSite.terms.section.availability.description",
    tone: "slate",
  },
  {
    id: "liability",
    titleKey: "publicSite.terms.section.liability.title",
    descriptionKey: "publicSite.terms.section.liability.description",
    tone: "primary",
  },
  {
    id: "contact",
    titleKey: "publicSite.terms.section.contact.title",
    descriptionKey: "publicSite.terms.section.contact.description",
    tone: "secondary",
  },
];

export const contactDetailKeys = [
  "publicSite.contact.detail.email",
  "publicSite.contact.detail.phone",
  "publicSite.contact.detail.person",
  "publicSite.contact.detail.company",
  "publicSite.contact.detail.department",
  "publicSite.contact.detail.region",
];
