import type { Metadata } from "next";
import { ProgrammaticConceptPage } from "../../../features/portfolio/programmatic-pages/ProgrammaticConceptPage";

export const metadata: Metadata = {
  title: "ATLAS Learn — Education Platform Concept",
  description: "An interactive learning-platform concept with distinct learner, parent and teacher journeys.",
};

export default function EducationPortfolioPage() {
  return <ProgrammaticConceptPage projectId="education" />;
}
