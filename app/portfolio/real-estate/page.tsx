import type { Metadata } from "next";
import { RealEstateConceptPage } from "../AdditionalConcepts";

export const metadata: Metadata = {
  title: "HABITAT Homes — Portfolio Concept",
  description: "An interactive real-estate concept that matches lifestyle and needs before preparing a tour.",
};

export default function RealEstatePage() {
  return <RealEstateConceptPage />;
}
