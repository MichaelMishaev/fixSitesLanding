import type { Metadata } from "next";
import { ProgrammaticConceptPage } from "../../../features/portfolio/programmatic-pages/ProgrammaticConceptPage";

export const metadata: Metadata = {
  title: "MEND Home — Local Service Workflow Concept",
  description: "An interactive local-service intake concept that turns a problem into an actionable field-service brief.",
};

export default function LocalServicePortfolioPage() {
  return <ProgrammaticConceptPage projectId="local-service" />;
}
