import type { Metadata } from "next";
import { notFound } from "next/navigation";

import "./showcase.css";
import "./expansion.css";
import "./experience-layer.css";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function PortfolioLayout() {
  notFound();
}
