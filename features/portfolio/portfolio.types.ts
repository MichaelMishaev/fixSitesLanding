export type PortfolioLanguage = "he" | "en";
export type LocalizedText = Record<PortfolioLanguage, string>;
export type PortfolioGroup = "services" | "experience" | "commerce";

export type PortfolioProjectId =
  | "dental"
  | "restaurant"
  | "architecture"
  | "wellness"
  | "skincare"
  | "advisory"
  | "hotel"
  | "fashion"
  | "real-estate"
  | "saas"
  | "education"
  | "event"
  | "local-service"
  | "nonprofit"
  | "b2b"
  | "marketplace"
  | "mobile-app";

export type PortfolioProjectKind =
  | "marketing-site"
  | "commerce"
  | "booking"
  | "dashboard"
  | "platform"
  | "workflow"
  | "marketplace"
  | "mobile-product";

export type PortfolioCapability =
  | "websites"
  | "web-apps"
  | "mobile-products"
  | "dashboards"
  | "automation"
  | "integrations"
  | "ai-workflows"
  | "data-systems"
  | "testing"
  | "deployment";

export type PortfolioCatalogItem = {
  id: PortfolioProjectId;
  index: string;
  title: string;
  group: PortfolioGroup;
  kind: PortfolioProjectKind;
  image: string;
  accent: string;
  copy: Record<
    PortfolioLanguage,
    {
      category: string;
      promise: string;
      interaction: string;
      deliverable: string;
    }
  >;
  capabilities: PortfolioCapability[];
  tags: string[];
};

export type WorkflowOption = {
  id: string;
  label: LocalizedText;
  detail?: LocalizedText;
};

export type WorkflowState = {
  id: string;
  label: LocalizedText;
  description: LocalizedText;
};

export type ProgrammaticProjectSpec = {
  id: Extract<
    PortfolioProjectId,
    "saas" | "education" | "event" | "local-service" | "nonprofit" | "b2b" | "marketplace" | "mobile-app"
  >;
  code: string;
  theme: "terminal" | "academy" | "festival" | "field" | "community" | "industrial" | "market" | "mobile";
  hero: {
    eyebrow: string;
    title: LocalizedText;
    accent: LocalizedText;
    description: LocalizedText;
  };
  workflow: {
    title: LocalizedText;
    description: LocalizedText;
    primaryOptions: WorkflowOption[];
    secondaryOptions: WorkflowOption[];
    states: WorkflowState[];
    action: LocalizedText;
    reset: LocalizedText;
    completion: LocalizedText;
  };
  system: {
    title: LocalizedText;
    description: LocalizedText;
    capabilities: Array<{
      code: string;
      title: LocalizedText;
      detail: LocalizedText;
    }>;
  };
  nextProjectId: PortfolioProjectId;
};
