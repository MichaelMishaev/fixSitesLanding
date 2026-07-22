import type { Metadata } from "next";
import { FashionConceptPage } from "../AdditionalConcepts";

export const metadata: Metadata = {
  title: "FORM Edit — Portfolio Concept",
  description: "An interactive fashion commerce concept that turns context and fit into one confident product choice.",
};

export default function FashionPage() {
  return <FashionConceptPage />;
}
