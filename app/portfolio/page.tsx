import type { Metadata } from "next";
import PortfolioIndex from "./PortfolioIndex";

export const metadata: Metadata = {
  title: "Interactive Portfolio — Michael",
  description: "Seventeen interactive website, product, system, automation and AI concepts designed around clear customer journeys.",
};

export default function PortfolioPage() {
  return <PortfolioIndex />;
}
