import type { Metadata } from "next";
import { ProgrammaticConceptPage } from "../../../features/portfolio/programmatic-pages/ProgrammaticConceptPage";

export const metadata: Metadata = {
  title: "COMMON Ground — Community Platform Concept",
  description: "An interactive nonprofit concept that matches volunteers to clear, respectful participation pathways.",
};

export default function NonprofitPortfolioPage() {
  return <ProgrammaticConceptPage projectId="nonprofit" />;
}
