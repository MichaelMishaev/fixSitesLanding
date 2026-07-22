import type { Metadata } from "next";
import { HotelConceptPage } from "../AdditionalConcepts";

export const metadata: Metadata = {
  title: "MARÉ House — Portfolio Concept",
  description: "An interactive boutique hotel concept that matches the stay before presenting the room.",
};

export default function HotelPage() {
  return <HotelConceptPage />;
}
