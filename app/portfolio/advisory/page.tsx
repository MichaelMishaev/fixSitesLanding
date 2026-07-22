import type { Metadata } from "next";
import { AdvisoryConceptPage } from "../ExpansionConcepts";

export const metadata: Metadata = {
  title: "NORTH Advisory — Portfolio Concept",
  description: "An interactive professional-services concept that prepares a focused first conversation without collecting sensitive details.",
};

export default function AdvisoryPage() {
  return <AdvisoryConceptPage />;
}
