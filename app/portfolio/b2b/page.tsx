import type { Metadata } from "next";
import { ProgrammaticConceptPage } from "../../../features/portfolio/programmatic-pages/ProgrammaticConceptPage";

export const metadata: Metadata = {
  title: "AXIS Supply — B2B Configurator Concept",
  description: "An interactive B2B product configurator that turns application and volume requirements into a reviewable specification.",
};

export default function B2bPortfolioPage() {
  return <ProgrammaticConceptPage projectId="b2b" />;
}
