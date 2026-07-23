import type { Metadata } from "next";
import { ProgrammaticConceptPage } from "../../../features/portfolio/programmatic-pages/ProgrammaticConceptPage";

export const metadata: Metadata = {
  title: "PULSE Live — Event Platform Concept",
  description: "An interactive event experience with programme discovery, accessible ticket choices and clear confirmation states.",
};

export default function EventPortfolioPage() {
  return <ProgrammaticConceptPage projectId="event" />;
}
