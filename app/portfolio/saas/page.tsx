import type { Metadata } from "next";
import { ProgrammaticConceptPage } from "../../../features/portfolio/programmatic-pages/ProgrammaticConceptPage";

export const metadata: Metadata = {
  title: "ORBIT Ops — SaaS Operations Concept",
  description: "An interactive SaaS operations concept with role-aware dashboards, workflow automation and explicit system states.",
};

export default function SaasPortfolioPage() {
  return <ProgrammaticConceptPage projectId="saas" />;
}
