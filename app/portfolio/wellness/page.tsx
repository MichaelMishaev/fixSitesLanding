import type { Metadata } from "next";
import { WellnessConceptPage } from "../ExpansionConcepts";

export const metadata: Metadata = {
  title: "SOMA Wellness — Portfolio Concept",
  description: "An interactive wellness studio concept that turns goals and schedules into a clear class choice.",
};

export default function WellnessPage() {
  return <WellnessConceptPage />;
}
