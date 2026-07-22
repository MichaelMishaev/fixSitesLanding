import type { Metadata } from "next";
import { SkincareConceptPage } from "../ExpansionConcepts";

export const metadata: Metadata = {
  title: "VELA Skin — Portfolio Concept",
  description: "An interactive skincare commerce concept that turns product overload into one understandable routine.",
};

export default function SkincarePage() {
  return <SkincareConceptPage />;
}
