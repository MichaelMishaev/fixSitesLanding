import type { Metadata } from "next";
import PortfolioIndex from "./PortfolioIndex";

export const metadata: Metadata = {
  title: "Interactive Portfolio — Michael",
  description: "Six interactive Hebrew portfolio concepts designed around clear customer journeys.",
};

export default function PortfolioPage() {
  return <PortfolioIndex />;
}
