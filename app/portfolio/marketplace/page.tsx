import type { Metadata } from "next";
import { ProgrammaticConceptPage } from "../../../features/portfolio/programmatic-pages/ProgrammaticConceptPage";

export const metadata: Metadata = {
  title: "FIELD Market — Marketplace Concept",
  description: "An interactive marketplace concept with intent-led search, explainable comparison and saved shortlists.",
};

export default function MarketplacePortfolioPage() {
  return <ProgrammaticConceptPage projectId="marketplace" />;
}
