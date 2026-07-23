import type { Metadata } from "next";
import { ProgrammaticConceptPage } from "../../../features/portfolio/programmatic-pages/ProgrammaticConceptPage";

export const metadata: Metadata = {
  title: "DAYMARK — Offline Mobile App Concept",
  description: "An interactive PWA concept that demonstrates network state, local action queues and clear synchronisation feedback.",
};

export default function MobileAppPortfolioPage() {
  return <ProgrammaticConceptPage projectId="mobile-app" />;
}
